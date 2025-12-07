import React, { useState } from "react";

function PatientPanel({ doctors, patients, appointments, addAppointment }) {
  const [form, setForm] = useState({
    doctorId: "",
    patientName: "",
    date: "",
    time: "",
    notes: "",
    bill: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    const d = doctors.find((x) => x.id === form.doctorId);
    if (!d) return;
    addAppointment({
      doctorId: d.id,
      doctorName: d.name,
      patientName: form.patientName,
      date: form.date,
      time: form.time,
      notes: form.notes,
      bill: Number(form.bill || 0),
    });
    setForm({
      doctorId: "",
      patientName: "",
      date: "",
      time: "",
      notes: "",
      bill: "",
    });
  };

  const myAppointments = appointments.filter(
    (a) => a.patientName.toLowerCase() === form.patientName.toLowerCase()
  );

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <div className="section-title mb-3">
          <h3>Available Doctors</h3>
          <p className="text-muted">
            Tap a doctor card or choose from the list while booking.
          </p>
        </div>
        <div className="row g-3">
          {doctors.map((d) => (
            <div key={d.id} className="col-md-6">
              <div
                className={
                  "card doctor-card glass-card hover-lift " +
                  (form.doctorId === d.id ? "selected-card" : "")
                }
                onClick={() =>
                  setForm((f) => ({ ...f, doctorId: d.id }))
                }
              >
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="avatar-circle me-3">
                      {d.name.slice(0, 1)}
                    </div>
                    <div>
                      <h6 className="mb-1">{d.name}</h6>
                      <small className="text-primary">
                        {d.speciality}
                      </small>
                    </div>
                  </div>
                  <div className="mt-3 small text-slate-200">
                    <div>Phone: {d.phone || "N/A"}</div>
                    <div>Timings: 10:00 – 18:00</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {doctors.length === 0 && (
            <p className="text-muted">
              No doctors added yet. Please ask admin to add doctors.
            </p>
          )}
        </div>
      </div>

      <div className="col-lg-5">
        <div className="card glass-card slide-up">
          <div className="card-body">
            <h5 className="card-title mb-3">Book Appointment</h5>
            <form onSubmit={submit} className="vstack gap-3">
              <div>
                <label className="form-label">Your Name</label>
                <input
                  className="form-control"
                  name="patientName"
                  value={form.patientName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="form-label">Doctor</label>
                <select
                  className="form-select"
                  name="doctorId"
                  value={form.doctorId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select doctor...</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.speciality})
                    </option>
                  ))}
                </select>
              </div>
              <div className="d-flex gap-2">
                <div className="flex-fill">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    className="form-control"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="flex-fill">
                  <label className="form-label">Time</label>
                  <input
                    type="time"
                    className="form-control"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="form-label">Approx Bill (Rs)</label>
                <input
                  type="number"
                  className="form-control"
                  name="bill"
                  value={form.bill}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="form-label">Notes</label>
                <textarea
                  className="form-control"
                  rows="2"
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                />
              </div>
              <button className="btn btn-gradient w-100 py-2">
                Book Appointment
              </button>
            </form>
          </div>
        </div>

        {myAppointments.length > 0 && (
          <div className="card glass-card mt-3 slide-up delay-1">
            <div className="card-body">
              <h6 className="mb-2">
                Your Appointments ({form.patientName || "type your name"})
              </h6>
              <ul className="list-group list-group-flush small">
                {myAppointments.map((a) => (
                  <li
                    key={a.id}
                    className="list-group-item bg-transparent d-flex justify-content-between align-items-center text-slate-200"
                  >
                    <div>
                      <div>
                        {a.date} {a.time} with {a.doctorName}
                      </div>
                      <div>
                        Status:{" "}
                        <span
                          className={
                            a.status === "Confirmed"
                              ? "text-success"
                              : a.status === "Cancelled"
                              ? "text-danger"
                              : "text-warning"
                          }
                        >
                          {a.status}
                        </span>
                      </div>
                    </div>
                    <div className="text-end">
                      <div>Bill: Rs {a.bill || 0}</div>
                      <div className={a.paid ? "text-success" : "text-muted"}>
                        {a.paid ? "Paid" : "Unpaid"}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientPanel;
