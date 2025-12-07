import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function HomePage({ reviews, addReview, doctors }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", text: "", rating: 5 });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.text) return;
    addReview(form);
    setForm({ name: "", text: "", rating: 5 });
  };

  return (
    <div className="home-hero">
      <div className="row g-4 align-items-center mb-4">
        <div className="col-lg-7">
          <div className="badge badge-soft mb-3">
            24/7 Digital Hospital • VIP
          </div>
          <h1 className="display-5 fw-bold text-white mb-3">
            Premium Care, One Click Away
          </h1>
          <p className="lead text-slate-300 mb-4">
            Book appointments, manage records, and handle billing in a single
            smart hospital platform.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <button
              className="btn btn-gradient px-4 py-2"
              onClick={() => navigate("/patient")}
            >
              Book as Patient
            </button>
            {/* <button
              className="btn btn-outline-light px-4 py-2"
              onClick={() => navigate("/login?role=doctor")}
            >
              Doctor Panel
            </button> */}
            <button
              className="btn btn-outline-light px-4 py-2"
              onClick={() => navigate("/login?role=admin")}
            >
              Admin Panel
            </button>
          </div>
          <div className="mt-4 small text-slate-400">
            {doctors.length} doctors currently active in system.
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card glass-card slide-up">
            <div className="card-body">
              <h5 className="card-title mb-3">Patient Reviews</h5>
              <div className="reviews-list mb-3">
                {reviews.map((r) => (
                  <div key={r.id} className="review-pill hover-lift">
                    <div className="avatar-circle me-3">
                      {r.name.slice(0, 1)}
                    </div>
                    <div>
                      <div className="d-flex justify-content-between">
                        <span className="fw-semibold">{r.name}</span>
                        <span className="text-warning small">
                          {"★".repeat(r.rating)}
                        </span>
                      </div>
                      <div className="small text-slate-200">{r.text}</div>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={submit} className="vstack gap-2">
                <input
                  className="form-control"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                />
                <textarea
                  className="form-control"
                  rows="2"
                  placeholder="Share your experience..."
                  value={form.text}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, text: e.target.value }))
                  }
                />
                <select
                  className="form-select form-select-sm"
                  value={form.rating}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, rating: Number(e.target.value) }))
                  }
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
                <button className="btn btn-sm btn-gradient align-self-end">
                  Add Review
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3 mt-3 slide-up delay-1">
        <div className="col-md-4">
          <div className="info-card">
            <h6>Instant Booking</h6>
            <p>Patients can book and pay within seconds from any device.</p>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="info-card">
            <h6>Admin Control</h6>
            <p>Admin manages records, billing, and full hospital stats.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
