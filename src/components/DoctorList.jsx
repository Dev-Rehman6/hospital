import React from "react";

function DoctorList({ doctors, onEdit, onDelete }) {
  if (!doctors.length) {
    return <p>No doctors added.</p>;
  }

  return (
    <table className="table table-striped table-bordered">
      <thead className="table-light">
        <tr>
          <th>Name</th>
          <th>Speciality</th>
          <th>Phone</th>
          <th style={{ width: "140px" }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {doctors.map((d) => (
          <tr key={d.id}>
            <td>{d.name}</td>
            <td>{d.speciality}</td>
            <td>{d.phone}</td>
            <td>
              <button
                className="btn btn-sm btn-warning me-2"
                onClick={() => onEdit(d)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onDelete(d.id)}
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

export default DoctorList;
