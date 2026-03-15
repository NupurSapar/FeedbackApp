import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "../components/Icon";
import { mockForms, mockInsights } from "../data/mockData";

const Dashboard = () => {

  const navigate = useNavigate();

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  const stats = [
    { label: "Total Forms", value: "24", change: "+3 this month", icon: "forms", color: "#4F46E5", bg: "#EEF2FF" },
    { label: "Total Responses", value: "1,847", change: "+234 this week", icon: "users", color: "#0D9488", bg: "#F0FDFA" },
    { label: "Avg Sentiment", value: "74%", change: "+5% vs last month", icon: "trending", color: "#7C3AED", bg: "#F5F3FF" },
    { label: "Engagement Rate", value: "86%", change: "Top 10% of users", icon: "zap", color: "#D97706", bg: "#FFFBEB" }
  ];

  const barData = [45, 62, 78, 55, 88, 72, 94, 67, 82, 90, 73, 86];

  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  return (

    <div className="fade-in">

      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>
          Good morning, Dr. Nupur 👋
        </h1>

        <p style={{ color: "#64748B", fontSize: 14 }}>
          Here's what's happening with your feedback forms today.
        </p>
      </div>

      {/* Stats */}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>

        {stats.map((s, i) => (

          <div
            key={i}
            className="card"
            style={{
              padding: 20,
              opacity: animate ? 1 : 0,
              transform: animate ? "none" : "translateY(16px)",
              transition: `all 0.5s ease ${i * 0.08}s`
            }}
          >

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>

              <div style={{ width: 40, height: 40, background: s.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={s.icon} size={20} color={s.color} />
              </div>

              <span style={{ fontSize: 11, color: "#10B981", fontWeight: 600, background: "#F0FDF4", padding: "2px 8px", borderRadius: 6 }}>
                ↑
              </span>

            </div>

            <div style={{ fontSize: 26, fontWeight: 800, color: "#0F172A", marginBottom: 2 }}>
              {s.value}
            </div>

            <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 500 }}>
              {s.label}
            </div>

            <div style={{ fontSize: 11.5, color: "#64748B", marginTop: 4 }}>
              {s.change}
            </div>

          </div>

        ))}

      </div>

      {/* Charts */}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 20 }}>

        {/* Bar chart */}

        <div className="card" style={{ padding: 20, gridColumn: "span 2", opacity: animate ? 1 : 0, transition: "all 0.6s ease 0.3s" }}>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>

            <div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>
                Response Sentiment Over Time
              </h3>

              <p style={{ fontSize: 12, color: "#94A3B8" }}>
                Monthly average sentiment score
              </p>
            </div>

            <span className="badge badge-teal">2024</span>

          </div>

          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 130, paddingBottom: 4 }}>

            {barData.map((h, i) => (

              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%" }}>

                <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "flex-end" }}>
                  <div
                    style={{
                      width: "100%",
                      height: animate ? `${h}%` : "0%",
                      background: h > 80
                        ? "linear-gradient(180deg, #0D9488, #14B8A6)"
                        : "linear-gradient(180deg, #6366F1, #4F46E5)",
                      borderRadius: "4px 4px 0 0",
                      transition: `height 0.8s ease ${i * 0.05}s`,
                      opacity: 0.85
                    }}
                  />
                </div>

                <span style={{ fontSize: 9, color: "#94A3B8" }}>
                  {months[i]}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* Sentiment donut */}

        <div className="card" style={{ padding: 20, opacity: animate ? 1 : 0, transition: "all 0.6s ease 0.4s" }}>

          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 16 }}>
            Sentiment Distribution
          </h3>

          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <svg width="110" height="110" viewBox="0 0 42 42">

              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#F1F5F9" strokeWidth="6"/>

              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#4F46E5" strokeWidth="6" strokeDasharray="74 26" strokeDashoffset="25"/>

              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#0D9488" strokeWidth="6" strokeDasharray="18 82" strokeDashoffset="-49"/>

              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#EF4444" strokeWidth="6" strokeDasharray="8 92" strokeDashoffset="-67"/>

              <text x="21" y="24" textAnchor="middle" fontSize="7" fontWeight="800" fill="#1E293B">
                74%
              </text>

            </svg>
          </div>
{[
  ["Positive", "74%", "#4F46E5"],
  ["Neutral", "18%", "#0D9488"],
  ["Negative", "8%", "#EF4444"]
].map(([label, value, color]) => (
  <div
    key={label}
    style={{
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 6
    }}
  >
    <div
      style={{
        width: 10,
        height: 10,
        borderRadius: "50%",
        background: color,
        flexShrink: 0
      }}
    />

    <span style={{ fontSize: 12.5, color: "#475569", flex: 1 }}>
      {label}
    </span>

    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#1E293B" }}>
      {value}
    </span>
  </div>
))}
        </div>

      </div>

      {/* Bottom section */}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

        {/* AI Insights */}

        <div className="card" style={{ padding: 20 }}>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>

            <div style={{ width: 28, height: 28, background: "linear-gradient(135deg, #4F46E5, #0D9488)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="brain" size={14} color="white" />
            </div>

            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>
              AI Insights
            </h3>

          </div>

          {mockInsights.map((ins, i) => (

            <div key={i} style={{ display: "flex", gap: 10, padding: "10px 12px", borderRadius: 10, marginBottom: 8 }}>

              <Icon name={ins.icon} size={15} />

              <p style={{ fontSize: 12.5, color: "#475569", lineHeight: 1.5 }}>
                {ins.text}
              </p>

            </div>

          ))}

        </div>

        {/* Recent Forms */}

        <div className="card" style={{ padding: 20 }}>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>

            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>
              Recent Forms
            </h3>

            <span
              style={{ fontSize: 12.5, color: "#4F46E5", cursor: "pointer", fontWeight: 600 }}
              onClick={() => navigate("/my-forms")}
            >
              View all →
            </span>

          </div>

          {mockForms.slice(0, 3).map((form, i) => (

            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0" }}>

              <div style={{ width: 36, height: 36, borderRadius: 10, background: "#EEF2FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="forms" size={17} color="#4F46E5" />
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>
                  {form.title}
                </div>

                <div style={{ fontSize: 11.5, color: "#94A3B8" }}>
                  {form.responses} responses · {form.created}
                </div>
              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );

};

export default Dashboard;