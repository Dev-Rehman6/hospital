import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function useQuery() {
  const { search } = useLocation();
  return new URLSearchParams(search);
}

function LoginPage({ onLogin, defaultRole }) {
  const query = useQuery();
  const [role, setRole] = useState(defaultRole || "doctor");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const r = query.get("role");
    if (r === "admin" || r === "doctor") setRole(r);
  }, [query]);

  const submit = (e) => {
    e.preventDefault();
    const ok = onLogin(role, password);
    if (!ok) setError("Wrong password.");
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5 col-lg-4">
        <div className="card glass-card slide-up">
          <div className="card-body">
            <h4 className="mb-3 text-center">
              {role === "admin" ? "Admin Panel Login" : "Doctor Panel Login"}
            </h4>
            <p className="text-muted small text-center mb-3">
              Demo only: password is stored in browser memory.
            </p>
            <form onSubmit={submit} className="vstack gap-3">
              <div>
                <label className="form-label">Role</label>
                <select
                  className="form-select"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  {/* <option value="doctor">Doctor</option> */}
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <div className="alert alert-danger py-1 small mb-0">
                  {error}
                </div>
              )}
              <button className="btn btn-gradient w-100 py-2">
                Enter Panel
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
