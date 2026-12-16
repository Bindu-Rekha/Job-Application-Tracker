import React, { useEffect, useState, useMemo } from "react";
import "./App.css";

const API = "http://localhost:5000/api/applications";
const h = React.createElement;
const COLORS = {
  Applied: { bg: "#e0f2fe", text: "#0369a1", bar: "#0284c7" },
  Interview: { bg: "#fef3c7", text: "#b45309", bar: "#f59e0b" },
  Selected: { bg: "#dcfce7", text: "#15803d", bar: "#16a34a" },
  Rejected: { bg: "#fee2e2", text: "#b91c1c", bar: "#dc2626" },
};

export default function App() {
  const [apps, setApps] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [notes, setNotes] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API).then((r) => r.json()).then(setApps).catch(() => setError("Backend connection failed on port 5000"));
  }, []);

  const addApp = async (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return setError("Company and Role are required.");
    setError("");
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company, role, status, notes }),
    });
    const created = await res.json();
    setApps([created, ...apps]);
    setCompany(""); setRole(""); setStatus("Applied"); setNotes("");
  };

  const updateStatus = async (id, newStatus) => {
    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    const updated = await res.json();
    setApps(apps.map((a) => (a._id === id ? updated : a)));
  };

  const deleteApp = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setApps(apps.filter((a) => a._id !== id));
  };

  const stats = useMemo(() => {
    const total = apps.length;
    const count = (s) => apps.filter((a) => a.status === s).length;
    const rate = total ? Math.round(((count("Interview") + count("Selected")) / total) * 100) : 0;
    return { total, Applied: count("Applied"), Interview: count("Interview"), Selected: count("Selected"), Rejected: count("Rejected"), rate };
  }, [apps]);

  const list = apps.filter((a) =>
    (filter === "All" || a.status === filter) &&
    (a.company.toLowerCase().includes(search.toLowerCase()) || a.role.toLowerCase().includes(search.toLowerCase()))
  );

  const box = { background: "#fff", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" };
  const inp = { width: "100%", padding: "9px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", boxSizing: "border-box" };

  return h("div", { style: { maxWidth: "1080px", margin: "0 auto", padding: "20px", fontFamily: "system-ui, sans-serif", color: "#1e293b" } },
    h("div", { style: { background: "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff", padding: "22px", borderRadius: "14px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" } },
      h("div", null, h("h1", { style: { margin: 0, fontSize: "24px" } }, "JobTrack"), h("p", { style: { margin: "4px 0 0", opacity: 0.85, fontSize: "13px" } }, "MERN Job Application & Pipeline Tracker")),
      h("div", { style: { background: "rgba(255,255,255,0.12)", padding: "8px 14px", borderRadius: "10px", textAlign: "right" } },
        h("div", { style: { fontSize: "11px", opacity: 0.85 } }, "Interview Rate"),
        h("div", { style: { fontSize: "20px", fontWeight: "bold", color: "#38bdf8" } }, `${stats.rate}%`)
      )
    ),
    error && h("div", { style: { background: "#fee2e2", color: "#991b1b", padding: "10px", borderRadius: "8px", marginBottom: "14px" } }, error),
    h("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: "12px", marginBottom: "16px" } },
      [["Total", stats.total, "#0f172a"], ["Applied", stats.Applied, "#0284c7"], ["Interview", stats.Interview, "#d97706"], ["Selected", stats.Selected, "#16a34a"], ["Rejected", stats.Rejected, "#dc2626"]].map(([lbl, val, col]) =>
        h("div", { key: lbl, style: box }, h("div", { style: { fontSize: "12px", color: "#64748b" } }, lbl), h("div", { style: { fontSize: "24px", fontWeight: "bold", color: col } }, val))
      )
    ),
    stats.total > 0 && h("div", { style: { ...box, marginBottom: "20px" } },
      h("div", { style: { fontSize: "12px", fontWeight: "600", marginBottom: "6px" } }, "Pipeline Breakdown"),
      h("div", { style: { display: "flex", height: "10px", borderRadius: "99px", overflow: "hidden", background: "#f1f5f9" } },
        ["Applied", "Interview", "Selected", "Rejected"].map((s) => stats[s] > 0 && h("div", { key: s, style: { width: `${(stats[s] / stats.total) * 100}%`, background: COLORS[s].bar } }))
      )
    ),
    h("div", { style: { display: "grid", gridTemplateColumns: "300px 1fr", gap: "20px", alignItems: "start" } },
      h("form", { onSubmit: addApp, style: box },
        h("h3", { style: { marginTop: 0 } }, "Add Application"),
        h("input", { placeholder: "Company Name *", value: company, onChange: (e) => setCompany(e.target.value), style: inp }),
        h("input", { placeholder: "Job Role *", value: role, onChange: (e) => setRole(e.target.value), style: inp }),
        h("select", { value: status, onChange: (e) => setStatus(e.target.value), style: inp }, ["Applied", "Interview", "Selected", "Rejected"].map((o) => h("option", { key: o }, o))),
        h("textarea", { rows: 3, placeholder: "Notes...", value: notes, onChange: (e) => setNotes(e.target.value), style: inp }),
        h("button", { type: "submit", style: { width: "100%", padding: "10px", background: "#1d4ed8", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "600", cursor: "pointer" } }, "+ Add Application")
      ),
      h("div", null,
        h("div", { style: { ...box, marginBottom: "12px", display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "space-between" } },
          h("input", { placeholder: "Search company or role...", value: search, onChange: (e) => setSearch(e.target.value), style: { flex: "1 1 180px", padding: "7px 10px", borderRadius: "8px", border: "1px solid #cbd5e1" } }),
          h("div", { style: { display: "flex", gap: "5px" } }, ["All", "Applied", "Interview", "Selected", "Rejected"].map((t) =>
            h("button", { key: t, onClick: () => setFilter(t), style: { padding: "5px 10px", borderRadius: "99px", border: "1px solid #cbd5e1", background: filter === t ? "#0f172a" : "#fff", color: filter === t ? "#fff" : "#334155", fontSize: "12px", cursor: "pointer" } }, t)
          ))
        ),
        list.length === 0 ? h("div", { style: { ...box, textAlign: "center", color: "#64748b" } }, "No matching applications found.") :
        list.map((a) => {
          const c = COLORS[a.status] || COLORS.Applied;
          return h("div", { key: a._id, style: { ...box, marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" } },
            h("div", null, h("strong", null, a.company), h("div", { style: { fontSize: "13px", color: "#475569" } }, a.role), a.notes && h("div", { style: { fontSize: "12px", color: "#64748b", marginTop: "4px" } }, a.notes)),
            h("div", { style: { display: "flex", gap: "8px" } },
              h("select", { value: a.status, onChange: (e) => updateStatus(a._id, e.target.value), style: { padding: "5px 8px", borderRadius: "8px", border: "none", background: c.bg, color: c.text, fontWeight: "600", cursor: "pointer" } }, ["Applied", "Interview", "Selected", "Rejected"].map((o) => h("option", { key: o }, o))),
              h("button", { onClick: () => deleteApp(a._id), style: { padding: "5px 9px", background: "#fee2e2", color: "#b91c1c", border: "none", borderRadius: "8px", cursor: "pointer" } }, "Delete")
            )
          );
        })
      )
    )
  );
}