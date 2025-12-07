import React, { useEffect, useState } from "react";

function AppointmentForm({
  doctors,
  patients,
  onSubmit,
  editingAppointment,
  cancelEdit,
}) {
  const [form, setForm] = useState({
    doctorId: "",
    patientId: "",
    date: "",
    time: "",
    notes: "",
  });

  useEffect(() => {
    if (editingAppointment) {
      setForm({
        doctorId: editingAppointment.doctorId,
        patientId: editingAppointment.patientId,
        date: editingAppointment.date,
        time: editingAppointment.time,
        notes: editingAppointment.notes || "",
      });
    } else {
      setForm({
        doctorId: "",
        patientId: "",
        date: "",
        time: "",
        notes: "",
      });
    }
  }, [editingAppointment]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.doctorId || !form.patientId || !form.date || !form.time) return;

    const payload = editingAppointment
      ? { ...editingAppointment, ...form }
      : form;

    onSubmit(payload);
    setForm({
      doctorId: "",
      patientId: "",
      date: "",
      time: "",
      notes: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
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
      <div className="mb-2">
        <label className="form-label">Patient</label>
        <select
          className="form-select"
          name="patientId"
          value={form.patientId}
          onChange={handleChange}
          required
        >
          <option value="">Select patient...</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-2">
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
      <div className="mb-2">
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
      <div className="mb-3">
        <label className="form-label">Notes</label>
        <textarea
          className="form-control"
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows="2"
        />
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {editingAppointment ? "Update Appointment" : "Book Appointment"}
        </button>
        {editingAppointment && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={cancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default AppointmentForm;
