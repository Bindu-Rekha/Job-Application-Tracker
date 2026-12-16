import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/applications";

function App() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    notes: "",
  });
  const [error, setError] = useState("");

  async function loadApplications() {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error("Could not load applications");
      setApplications(await res.json());
      setError("");
    } catch {
      setError("Cannot connect to the backend. Check that your server is running.");
    }
  }

  useEffect(() => {
    loadApplications();
  }, []);

  async function addApplication(e) {
    e.preventDefault();
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not save application");
      setApplications((prev) => [data, ...prev]);
      setForm({ company: "", role: "", status: "Applied", notes: "" });
      setError("");
    } catch (err) {
      setError(err.message || "Could not connect to the backend");
    }
  }

  const counts = {
    Total: applications.length,
    Applied: applications.filter((a) => a.status === "Applied").length,
    Interview: applications.filter((a) => a.status === "Interview").length,
    Selected: applications.filter((a) => a.status === "Selected").length,
    Rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  return (
    <main className="dashboard">
      <header className="topbar">
        <div className="brand"><span>JT</span> JobTrack</div>
        <span className="subtitle">Your career, organized.</span>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">JOB SEARCH DASHBOARD</p>
          <h1>Track every opportunity.</h1>
          <p>Keep your applications organized and stay on top of your job search.</p>
        </div>
      </section>

      <section className="stats">
        {Object.entries(counts).map(([name, value]) => (
          <article className="stat" key={name}>
            <p>{name === "Total" ? "Total Applications" : name}</p>
            <h2>{value}</h2>
          </article>
        ))}
      </section>

      <div className="content">
        <section className="panel">
          <h2>Add an application</h2>
          <p className="muted">Record a new job opportunity.</p>

          <form onSubmit={addApplication}>
            <label>Company name *</label>
            <input
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              placeholder="e.g. Microsoft"
              required
            />

            <label>Job role *</label>
            <input
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              placeholder="e.g. Software Developer Intern"
              required
            />

            <label>Application status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              {["Applied", "Interview", "Selected", "Rejected"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <label>Notes</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Interview date, job link, or other notes"
              rows="3"
            />

            <button type="submit">+ Add application</button>
          </form>
        </section>

        <section className="panel applications">
          <h2>Your applications</h2>
          <p className="muted">Your saved opportunities appear here.</p>

          {error && <p className="error">{error}</p>}

          {applications.length === 0 && !error ? (
            <div className="empty">
              <div className="empty-icon">📋</div>
              <h3>No applications yet</h3>
              <p>Add your first job application using the form.</p>
            </div>
          ) : (
            <div className="application-list">
              {applications.map((a) => (
                <article className="job-card" key={a._id}>
                  <div className="job-heading">
                    <div>
                      <h3>{a.role}</h3>
                      <p>{a.company}</p>
                    </div>
                    <span className={"status " + a.status.toLowerCase()}>
                      {a.status}
                    </span>
                  </div>
                  {a.notes && <p className="notes">{a.notes}</p>}
                  <small>
                    Applied: {new Date(a.appliedDate || a.createdAt).toLocaleDateString()}
                  </small>
                </article>
              ))}
            </div>
          )}

          <button className="refresh" onClick={loadApplications}>
            Refresh applications
          </button>
        </section>
      </div>
      <footer>JobTrack · Built with the MERN stack</footer>
    </main>
  );
}

export default App;