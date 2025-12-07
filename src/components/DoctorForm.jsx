import React, { useEffect, useState } from "react";

function DoctorForm({ onSubmit, editingDoctor, cancelEdit }) {
  const [form, setForm] = useState({
    name: "",
    speciality: "",
    phone: "",
  });

  useEffect(() => {
    if (editingDoctor) {
      setForm({
        name: editingDoctor.name,
        speciality: editingDoctor.speciality,
        phone: editingDoctor.phone,
      });
    } else {
      setForm({ name: "", speciality: "", phone: "" });
    }
  }, [editingDoctor]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.speciality) return;

    const payload = editingDoctor
      ? { ...editingDoctor, ...form }
      : form;

    onSubmit(payload);
    setForm({ name: "", speciality: "", phone: "" });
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
        <label className="form-label">Speciality</label>
        <input
          className="form-control"
          name="speciality"
          value={form.speciality}
          onChange={handleChange}
          required
        />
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
          {editingDoctor ? "Update Doctor" : "Add Doctor"}
        </button>
        {editingDoctor && (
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

export default DoctorForm;
