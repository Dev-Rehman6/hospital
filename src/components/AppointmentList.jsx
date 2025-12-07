import React from "react";

function AppointmentList({ appointments, onEdit, onDelete }) {
  if (!appointments.length) {
    return <p>No appointments booked.</p>;
  }

  return (
    <table className="table table-striped table-bordered">
      <thead className="table-light">
        <tr>
          <th>Date</th>
          <th>Time</th>
          <th>Doctor</th>
          <th>Patient</th>
          <th>Notes</th>
          <th style={{ width: "160px" }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {appointments.map((a) => (
          <tr key={a.id}>
            <td>{a.date}</td>
            <td>{a.time}</td>
            <td>
              {a.doctorName} ({a.doctorSpeciality})
            </td>
            <td>{a.patientName}</td>
            <td>{a.notes}</td>
            <td>
              <button
                className="btn btn-sm btn-warning me-2"
                onClick={() => onEdit(a)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onDelete(a.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AppointmentList;
