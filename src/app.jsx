import React, { useState } from "react";
import { Routes, Route, NavLink, useNavigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AdminPanel from "./pages/AdminPanel";
// import DoctorPanel from "./pages/DoctorPanel";
import PatientPanel from "./pages/PatientPanel";
import LoginPage from "./pages/LoginPage";
import "./styles.css";

function App() {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [reviews, setReviews] = useState([
    { id: 1, name: "Ali", text: "VIP rooms and very fast service.", rating: 5 },
    { id: 2, name: "Sara", text: "Online booking is very easy.", rating: 4 },
  ]);

  const ADMIN_PASSWORD = "admin123";
  const DOCTOR_PASSWORD = "doctor123";

  const [authRole, setAuthRole] = useState(null); // "admin" | "doctor" | null
  const navigate = useNavigate();

  // CRUD helpers
  const addDoctor = (d) =>
    setDoctors((prev) => [...prev, { ...d, id: crypto.randomUUID() }]);

  const updateDoctor = (d) =>
    setDoctors((prev) => prev.map((x) => (x.id === d.id ? d : x)));

  const deleteDoctor = (id) => {
    setDoctors((prev) => prev.filter((x) => x.id !== id));
    setAppointments((prev) => prev.filter((a) => a.doctorId !== id));
  };

  const addPatient = (p) =>
    setPatients((prev) => [...prev, { ...p, id: crypto.randomUUID() }]);

  const addAppointment = (a) =>
    setAppointments((prev) => [
      ...prev,
      {
        ...a,
        id: crypto.randomUUID(),
        status: "Pending",
        bill: Number(a.bill || 0),
        paid: false,
      },
    ]);

  const updateAppointment = (a) =>
    setAppointments((prev) => prev.map((x) => (x.id === a.id ? a : x)));

  const updateAppointmentStatus = (id, status) =>
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );

  const togglePaid = (id) =>
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, paid: !a.paid } : a
      )
    );

  const addReview = (review) =>
    setReviews((prev) => [...prev, { ...review, id: Date.now() }]);

  // very simple in‑memory login
  const handleLogin = (role, password) => {
    if (role === "admin" && password === ADMIN_PASSWORD) {
      setAuthRole("admin");
      navigate("/admin");
      return true;
    }
    if (role === "doctor" && password === DOCTOR_PASSWORD) {
      setAuthRole("doctor");
      navigate("/doctor");
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setAuthRole(null);
    navigate("/");
  };

  return (
    <div className="app-shell">
      <aside className="side-nav shadow-lg">
        <div className="brand mb-4">
          <span className="logo-pill">HB</span>
          <div>
            <div className="brand-title">Hospital Booking</div>
            <div className="brand-sub">VIP System</div>
          </div>
        </div>

        <nav className="nav flex-column">
          <NavLink className="nav-link" to="/">
            Home
          </NavLink>
          <NavLink className="nav-link" to="/patient">
            Patient Panel
          </NavLink>
          {/* <NavLink className="nav-link" to="/login?role=doctor">
            Doctor Panel (Login)
          </NavLink> */}
          <NavLink className="nav-link" to="/login?role=admin">
            Admin Panel (Login)
          </NavLink>
        </nav>

        {authRole && (
          <button
            className="btn btn-sm btn-outline-light mt-4"
            onClick={handleLogout}
          >
            Logout ({authRole})
          </button>
        )}
      </aside>

      <main className="main-content">
        <header className="topbar shadow-sm">
          <h2 className="mb-0">Smart Hospital</h2>
          <span className="badge bg-success rounded-pill px-3 py-2">
            Online
          </span>
        </header>

        <section className="page-container fade-in">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  reviews={reviews}
                  addReview={addReview}
                  doctors={doctors}
                />
              }
            />
            <Route
              path="/patient"
              element={
                <PatientPanel
                  doctors={doctors}
                  patients={patients}
                  appointments={appointments}
                  addAppointment={addAppointment}
                />
              }
            />
            <Route
              path="/login"
              element={<LoginPage onLogin={handleLogin} />}
            />
            {/* <Route
              path="/doctor"
              element={
                authRole === "doctor" ? (
                  <DoctorPanel
                    doctors={doctors}
                    appointments={appointments}
                    updateStatus={updateAppointmentStatus}
                  />
                ) : (
                  <LoginPage onLogin={handleLogin} defaultRole="doctor" />
                )
              }
            /> */}
            <Route
              path="/admin"
              element={
                authRole === "admin" ? (
                  <AdminPanel
                    doctors={doctors}
                    patients={patients}
                    appointments={appointments}
                    addDoctor={addDoctor}
                    updateDoctor={updateDoctor}
                    deleteDoctor={deleteDoctor}
                    addPatient={addPatient}
                    updateAppointment={updateAppointment}
                    togglePaid={togglePaid}
                  />
                ) : (
                  <LoginPage onLogin={handleLogin} defaultRole="admin" />
                )
              }
            />
          </Routes>
        </section>
      </main>
    </div>
  );
}

export default App;
