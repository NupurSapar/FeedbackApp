import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "../components/Icon";
import css from "../styles/global";

const AuthPage = ({ type }) => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    name: ""
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");
    }, 1500);

  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
      <style>{css}</style>

      {/* Left panel */}
      <div
        style={{
          background: "linear-gradient(135deg, #4338CA 0%, #0F766E 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 56px",
          position: "relative",
          overflow: "hidden"
        }}
      >

        <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, background: "rgba(255,255,255,0.06)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 240, height: 240, background: "rgba(255,255,255,0.04)", borderRadius: "50%" }} />

        <div style={{ position: "relative" }}>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 48 }}>
            <div
              style={{
                width: 36,
                height: 36,
                background: "rgba(255,255,255,0.2)",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Icon name="brain" size={20} color="white" />
            </div>

            <span style={{ color: "white", fontWeight: 800, fontSize: 18 }}>
              InsightForm AI
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 42,
              color: "white",
              lineHeight: 1.2,
              marginBottom: 20
            }}
          >
            Understand your
            <br />
            audience deeply
          </h2>

          <p
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: 15,
              lineHeight: 1.7,
              marginBottom: 40
            }}
          >
            AI-powered feedback analytics that reveals sentiment, detects
            contradictions, and generates actionable insights automatically.
          </p>

          {[
            ["74%", "Average sentiment accuracy"],
            ["3.2x", "More insights than traditional tools"],
            ["2 min", "Average form creation time"]
          ].map(([val, label]) => (
            <div key={val} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: "#A5F3FC" }}>
                {val}
              </span>
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
                {label}
              </span>
            </div>
          ))}

        </div>
      </div>

      {/* Right panel */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F8FAFC",
          padding: 40
        }}
      >

        <div className="card fade-up" style={{ width: 400, padding: 36 }}>

          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 6 }}>
            {type === "login" ? "Welcome back" : "Create your account"}
          </h2>

          <p style={{ color: "#64748B", fontSize: 14, marginBottom: 28 }}>
            {type === "login"
              ? "Sign in to your InsightForm AI account"
              : "Start analyzing feedback with AI today"}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

            {type === "signup" && (
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block" }}>
                  Full Name
                </label>

                <input
                  className="input-field"
                  placeholder="Dr. Nupur Sapar"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>
            )}

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block" }}>
                Email Address
              </label>

              <input
                className="input-field"
                type="email"
                placeholder="nupur@university.edu"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block" }}>
                Password
              </label>

              <input
                className="input-field"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </div>

            {type === "login" && (
              <div style={{ textAlign: "right" }}>
                <span
                  style={{
                    fontSize: 13,
                    color: "#4F46E5",
                    cursor: "pointer",
                    fontWeight: 600
                  }}
                >
                  Forgot password?
                </span>
              </div>
            )}

            <button
              className="btn-primary"
              style={{ width: "100%", padding: "12px", marginTop: 4, fontSize: 15 }}
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <span className="loading-dots">
                  <span />
                  <span />
                  <span />
                </span>
              ) : type === "login" ? (
                "Sign In"
              ) : (
                "Create Account"
              )}
            </button>

            <div style={{ textAlign: "center", fontSize: 13.5, color: "#64748B" }}>
              {type === "login"
                ? "Don't have an account? "
                : "Already have an account? "}

              <span
                style={{ color: "#4F46E5", fontWeight: 600, cursor: "pointer" }}
                onClick={() =>
                  navigate(type === "login" ? "/signup" : "/login")
                }
              >
                {type === "login" ? "Sign up free" : "Sign in"}
              </span>
            </div>

          </div>

          <div
  style={{
    marginTop: 20,
    paddingTop: 20,
    borderTop: "1px solid #F1F5F9",
    display: "flex",
    gap: 10
  }}
>
  <button
    className="btn-secondary"
    style={{
      flex: 1,
      padding: "10px",
      fontSize: 13,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8
    }}
  >
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
      alt="Google"
      style={{ width: 18, height: 18 }}
    />
    Continue with Google
  </button>

</div>

        </div>

      </div>
    </div>
  );
};

export default AuthPage;