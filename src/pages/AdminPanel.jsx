// src/pages/AdminPanel.jsx
import React from "react";
import DoctorForm from "../components/DoctorForm";
import PatientForm from "../components/PatientForm";

function AdminPanel({
  doctors,
  patients,
  appointments,
  addDoctor,
  updateDoctor,
  deleteDoctor,
  addPatient,
  updateAppointment,
  togglePaid,
}) {
  const totalRevenue = appointments.reduce(
    (sum, a) => sum + (a.bill || 0),
    0
  );
  const paidRevenue = appointments
    .filter((a) => a.paid)
    .reduce((sum, a) => sum + (a.bill || 0), 0);

  const unpaidRevenue = totalRevenue - paidRevenue;
  const paidPercentage =
    totalRevenue > 0 ? Math.round((paidRevenue / totalRevenue) * 100) : 0;

  return (
    <div className="container-fluid">
      {/* Top header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="mb-1 text-light fw-semibold">
            Admin Control Center
          </h3>
          <p className="text-muted mb-0">
            Manage doctors, patients, appointments and billing in one place.
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <span className="badge bg-gradient-primary px-3 py-2">
            {appointments.length} Appointments
          </span>
          <span className="badge bg-gradient-success px-3 py-2">
            {doctors.length} Doctors
          </span>
          <span className="badge bg-gradient-info px-3 py-2">
            {patients.length} Patients
          </span>
        </div>
      </div>

      <div className="row g-4">
        {/* LEFT COLUMN */}
        <div className="col-lg-4">
          <div className="card glass-card h-100 slide-up mb-3">
            <div className="card-header border-0 d-flex align-items-center justify-content-between">
              <h5 className="card-title mb-0">Add Doctor</h5>
              <span className="badge bg-secondary-soft text-uppercase small">
                New
              </span>
            </div>
            <div className="card-body">
              <DoctorForm onSubmit={addDoctor} />
            </div>
          </div>

         
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-lg-8">
          {/* Overview */}
          <div className="card glass-card slide-up delay-1 mb-3">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title mb-0">Hospital Overview</h5>
                <span className="badge bg-primary">
                  {appointments.length} total appointments
                </span>
              </div>

              <div className="row g-3 text-slate-200">
                <div className="col-md-3 col-6">
                  <div className="metric-pill">
                    <div className="text-muted small">Doctors</div>
                    <strong className="fs-4">{doctors.length}</strong>
                    <small className="d-block text-success">Active</small>
                  </div>
                </div>

                <div className="col-md-3 col-6">
                  <div className="metric-pill">
                    <div className="text-muted small">Patients</div>
                    <strong className="fs-4">{patients.length}</strong>
                    <small className="d-block text-info">Registered</small>
                  </div>
                </div>

                <div className="col-md-3 col-6">
                  <div className="metric-pill">
                    <div className="text-muted small">Revenue</div>
                    <strong className="fs-5">Rs {totalRevenue}</strong>
                    <small className="d-block text-success">
                      Paid: Rs {paidRevenue}
                    </small>
                    <small className="d-block text-warning">
                      Pending: Rs {unpaidRevenue}
                    </small>
                  </div>
                </div>

                <div className="col-md-3 col-6">
                  <div className="metric-pill">
                    <div className="text-muted small">Payment Ratio</div>
                    <strong className="fs-4">{paidPercentage}%</strong>
                    <div className="progress mt-1" style={{ height: "6px" }}>
                      <div
                        className="progress-bar bg-success"
                        role="progressbar"
                        style={{ width: `${paidPercentage}%` }}
                        aria-valuenow={paidPercentage}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Appointments & Billing */}
          <div className="card glass-card slide-up delay-2">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title mb-0">Appointments & Billing</h5>
                <span className="text-muted small">
                  Update bills and mark payments in real-time.
                </span>
              </div>

              {appointments.length === 0 ? (
                <p className="text-muted mb-0">
                  No appointments yet. New bookings will appear here.
                </p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-dark table-hover align-middle mb-0">
                    <thead className="table-gradient">
                      <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Doctor</th>
                        <th>Patient</th>
                        <th>Status</th>
                        <th>Bill (Rs)</th>
                        <th>Paid</th>
                        <th className="text-end">ID</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.map((a) => (
                        <tr key={a.id}>
                          <td>{a.date}</td>
                          <td>{a.time}</td>
                          <td>{a.doctorName}</td>
                          <td>{a.patientName}</td>
                          <td>
                            <span
                              className={
                                "badge rounded-pill px-3 " +
                                (a.status === "Confirmed"
                                  ? "bg-success"
                                  : a.status === "Cancelled"
                                  ? "bg-danger"
                                  : "bg-warning text-dark")
                              }
                            >
                              {a.status}
                            </span>
                          </td>
                          <td style={{ maxWidth: 110 }}>
                            <input
                              type="number"
                              className="form-control form-control-sm bg-transparent text-light border-secondary"
                              value={a.bill || ""}
                              min={0}
                              onChange={(e) =>
                                updateAppointment({
                                  ...a,
                                  bill: Number(e.target.value || 0),
                                })
                              }
                            />
                          </td>
                          <td>
                            <button
                              className={
                                "btn btn-sm rounded-pill px-3 " +
                                (a.paid
                                  ? "btn-success"
                                  : "btn-outline-light")
                              }
                              onClick={() => togglePaid(a.id)}
                            >
                              {a.paid ? "Paid" : "Mark Paid"}
                            </button>
                          </td>
                          <td className="text-end small text-muted">
                            #{a.id.slice(-4)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Doctor Directory */}
          <div className="card glass-card mt-3 slide-up delay-3">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title mb-0">Doctor Directory</h5>
                <span className="text-muted small">
                  Charges and daily availability.
                </span>
              </div>

              {doctors.length === 0 ? (
                <p className="text-muted mb-0">
                  No doctors added yet. Use the form on the left to add one.
                </p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-dark table-striped align-middle mb-0">
                    <thead className="table-gradient">
                      <tr>
                        <th>Name</th>
                        <th>Speciality</th>
                        <th>Phone</th>
                        <th>Fee (Rs)</th>
                        <th>Availability</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doctors.map((d) => (
                        <tr key={d.id}>
                          <td>{d.name}</td>
                          <td>{d.speciality}</td>
                          <td>{d.phone}</td>
                          <td>{d.fee || "-"}</td>
                          <td>
                            {d.availableFrom && d.availableTo
                              ? `${d.availableFrom} - ${d.availableTo}`
                              : "Not set"}
                          </td>
                          <td className="text-end">
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => deleteDoctor(d.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
