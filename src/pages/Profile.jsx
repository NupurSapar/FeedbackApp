import { useState } from "react";
import Icon from "../components/Icon";

const Profile = () => {

  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    name: "Dr. Nupur Sapar",
    email: "nupur.sapar@university.edu",
    institution: "State University",
    role: "Research Director",
    bio: "Specialized in educational psychology and feedback analysis methodologies."
  });

  const [notifications, setNotifications] = useState({
    responses: true,
    weekly: true,
    insights: true,
    updates: false
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const toggleNotification = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key]
    });
  };

  const initials = form.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="fade-in" style={{ maxWidth: 720 }}>

      <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>
        Profile Settings
      </h1>

      <p style={{ color: "#64748B", fontSize: 14, marginBottom: 28 }}>
        Manage your account and preferences
      </p>

      {/* Profile Card */}
      <div className="card" style={{ padding: 28, marginBottom: 20 }}>

        <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 28 }}>

          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #4F46E5, #0D9488)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 26,
              fontWeight: 800
            }}
          >
            {initials}
          </div>

          <div>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: "#0F172A", marginBottom: 2 }}>
              {form.name}
            </h2>

            <p style={{ fontSize: 13.5, color: "#64748B" }}>
              {form.email}
            </p>

            <span className="badge badge-indigo" style={{ marginTop: 6, display: "inline-flex" }}>
              Pro Plan
            </span>
          </div>

          <button
            className="btn-secondary"
            style={{ marginLeft: "auto", fontSize: 13 }}
          >
            Change Photo
          </button>

        </div>

        {/* Profile Fields */}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>

          {[
            ["Full Name", "name", "text"],
            ["Email", "email", "email"],
            ["Institution", "institution", "text"],
            ["Role", "role", "text"]
          ].map(([label, key, type]) => (

            <div key={key}>

              <label
                style={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: "#374151",
                  display: "block",
                  marginBottom: 6
                }}
              >
                {label}
              </label>

              <input
                className="input-field"
                type={type}
                value={form[key]}
                onChange={(e) =>
                  setForm({ ...form, [key]: e.target.value })
                }
              />

            </div>

          ))}

        </div>

        <div style={{ marginBottom: 20 }}>

          <label
            style={{
              fontSize: 12.5,
              fontWeight: 700,
              color: "#374151",
              display: "block",
              marginBottom: 6
            }}
          >
            Bio
          </label>

          <textarea
            className="textarea-field"
            rows={3}
            value={form.bio}
            onChange={(e) =>
              setForm({ ...form, bio: e.target.value })
            }
          />

        </div>

        <button
          className="btn-primary"
          style={{ padding: "11px 24px" }}
          onClick={handleSave}
        >

          {saved ? (
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Icon name="check" size={14} color="white" />
              Saved!
            </span>
          ) : (
            "Save Changes"
          )}

        </button>

      </div>

      {/* Usage */}

      <div className="card" style={{ padding: 24, marginBottom: 20 }}>

        <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 16 }}>
          Usage & Plan
        </h3>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 16 }}>

          {[
            ["Forms Created", "24 / 50", 48],
            ["Responses", "1,847 / 5,000", 37],
            ["AI Queries", "142 / 500", 28]
          ].map(([label, val, pct]) => (

            <div key={label} style={{ background: "#F8FAFC", borderRadius: 10, padding: "12px 14px" }}>

              <div style={{ fontSize: 12, color: "#64748B", marginBottom: 4 }}>
                {label}
              </div>

              <div style={{ fontSize: 15, fontWeight: 700, color: "#1E293B", marginBottom: 6 }}>
                {val}
              </div>

              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>

            </div>

          ))}

        </div>

        <button className="btn-teal" style={{ fontSize: 13, padding: "9px 18px" }}>
          Upgrade to Enterprise →
        </button>

      </div>

      {/* Notifications */}

      <div className="card" style={{ padding: 24 }}>

        <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 16 }}>
          Notification Preferences
        </h3>

        {[
          ["responses", "New form responses"],
          ["weekly", "Weekly analytics digest"],
          ["insights", "AI insight alerts"],
          ["updates", "Product updates"]
        ].map(([key, label]) => (

          <div
            key={key}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 0",
              borderBottom: "1px solid #F8FAFC"
            }}
          >

            <span style={{ fontSize: 13.5, color: "#475569" }}>
              {label}
            </span>

            <div
              onClick={() => toggleNotification(key)}
              style={{
                width: 40,
                height: 22,
                background: notifications[key] ? "#4F46E5" : "#CBD5E1",
                borderRadius: 11,
                cursor: "pointer",
                position: "relative",
                transition: "background 0.2s"
              }}
            >

              <div
                style={{
                  width: 16,
                  height: 16,
                  background: "white",
                  borderRadius: "50%",
                  position: "absolute",
                  top: 3,
                  left: notifications[key] ? 21 : 3,
                  transition: "left 0.2s",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.2)"
                }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Profile;