import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "../components/Icon";
import { mockForms } from "../data/mockData";
import css from "../styles/global";

const MyForms = () => {

  const navigate = useNavigate();

  const [forms, setForms] = useState(() => {
  const saved = JSON.parse(localStorage.getItem("forms") || "{}");
  

  return Object.entries(saved).map(([id, form]) => ({
    id,
    title: form.title,
    questions: form.questions.length,
    responses: 0,
    sentiment: 80,
    status: "active",
    created: "Just now"
  }));
});
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = forms.filter(f => {
    if (filter !== "all" && f.status !== filter) return false;
    if (search && !f.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const closeForm = (id) => {
    setForms(prev =>
      prev.map(form =>
        form.id === id ? { ...form, status: "closed" } : form
      )
    );
  };
  const deleteForm = (id) => {

  if (!window.confirm("Are you sure you want to delete this form?")) {
    return;
  }

  const saved = JSON.parse(localStorage.getItem("forms") || "{}");

  delete saved[id];

  localStorage.setItem("forms", JSON.stringify(saved));

  setForms(prev => prev.filter(form => form.id !== id));
};

  return (
    <div className="fade-in">

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>
            My Forms
          </h1>

          <p style={{ color: "#64748B", fontSize: 14 }}>
            {forms.length} forms · {forms.reduce((a, f) => a + f.responses, 0).toLocaleString()} total responses
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => navigate("/create-form")}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="plus" size={15} color="white" />
            New Form
          </span>
        </button>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 24, alignItems: "center" }}>

        <input
          className="input-field"
          style={{ width: 260 }}
          placeholder="🔍  Search forms..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div style={{ background: "#F1F5F9", borderRadius: 10, padding: 3, display: "flex", gap: 2 }}>
          {["all", "active", "closed"].map(f => (
            <button
              key={f}
              className={`tab-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
              style={{ textTransform: "capitalize" }}
            >
              {f}
            </button>
          ))}
        </div>

      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>

        {filtered.map((form, i) => (

          <div
            key={form.id}
            className="card fade-up"
            style={{ padding: 20, animationDelay: `${i * 0.08}s` }}
          >

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>

              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1E293B", marginBottom: 4 }}>
                  {form.title}
                </h3>

                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span className={`badge ${form.status === "active" ? "badge-green" : "badge-amber"}`}>
                    {form.status}
                  </span>

                  <span style={{ fontSize: 12, color: "#94A3B8" }}>
                    {form.questions} questions
                  </span>

                  <span style={{ fontSize: 12, color: "#94A3B8" }}>
                    {form.created}
                  </span>
                </div>
              </div>

              <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 16 }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#4F46E5" }}>
                  {form.responses}
                </div>

                <div style={{ fontSize: 11, color: "#94A3B8" }}>
                  responses
                </div>
              </div>

            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>

                <span style={{ fontSize: 12, color: "#64748B" }}>
                  Sentiment Score
                </span>

                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: form.sentiment > 70 ? "#0D9488" : "#D97706"
                  }}
                >
                  {form.sentiment}%
                </span>

              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${form.sentiment}%` }}
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: 8 }}>

              <button
                className="btn-secondary"
                style={{ flex: 1, padding: "8px 10px", fontSize: 12 }}
                onClick={() => navigate("/analytics")}
              >
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                  <Icon name="analytics" size={13} />
                  Analytics
                </span>
              </button>

              <button
                className="btn-secondary"
                style={{ flex: 1, padding: "8px 10px", fontSize: 12 }}
                onClick={() => navigate(`/take-form/${form.id}`)}
              >
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                  <Icon name="eye" size={13} />
                  Preview
                </span>
              </button>

              <button
                className="btn-secondary"
                style={{ padding: "8px 12px", fontSize: 12 }}
                onClick={() => navigate("/create-form")}
              >
                <Icon name="edit" size={14} />
              </button>

              {/* CLOSE FORM BUTTON (ADDED) */}
              <button
                className="btn-secondary"
                style={{ padding: "8px 12px", fontSize: 12 }}
                onClick={() => closeForm(form.id)}
              >
                Close
              </button>

              <button
  className="btn-secondary"
  style={{ padding: "8px 12px", fontSize: 12, color: "#EF4444", borderColor: "#FEE2E2" }}
  onClick={() => deleteForm(form.id)}
>
  <Icon name="trash" size={14} color="#EF4444" />
</button>

            </div>

          </div>
          

        ))}
        

      </div>

    </div>
  );
};

export default MyForms;