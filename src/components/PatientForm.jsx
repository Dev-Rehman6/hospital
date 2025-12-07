import React, { useEffect, useState } from "react";

function PatientForm({ onSubmit, editingPatient, cancelEdit }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
  });

  useEffect(() => {
    if (editingPatient) {
      setForm({
        name: editingPatient.name,
        age: editingPatient.age,
        gender: editingPatient.gender,
        phone: editingPatient.phone,
      });
    } else {
      setForm({ name: "", age: "", gender: "", phone: "" });
    }
  }, [editingPatient]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;

    const payload = editingPatient
      ? { ...editingPatient, ...form }
      : form;

    onSubmit(payload);
    setForm({ name: "", age: "", gender: "", phone: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
        <label className="form-label">Name</label>
        <input
          className="form-control"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-2">
        <label className="form-label">Age</label>
        <input
          type="number"
          className="form-control"
          name="age"
          value={form.age}
          onChange={handleChange}
        />
      </div>
      <div className="mb-2">
        <label className="form-label">Gender</label>
        <select
          className="form-select"
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="">Select...</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Phone</label>
        <input
          className="form-control"
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {editingPatient ? "Update Patient" : "Add Patient"}
        </button>
        {editingPatient && (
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

export default PatientForm;
