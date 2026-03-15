import { useNavigate, Outlet, useLocation } from "react-router-dom";
import Icon from "./Icon.jsx";

const AppLayout = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/dashboard", icon: "home", label: "Dashboard" },
    { path: "/my-forms", icon: "forms", label: "My Forms" },
    { path: "/create-form", icon: "plus", label: "Create Form" },
    { path: "/analytics", icon: "analytics", label: "Analytics" },
    { path: "/profile", icon: "profile", label: "Profile" },
    { path: "/settings", icon: "settings", label: "Settings" }
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      <aside className="sidebar">

        {/* Logo */}
        <div style={{ padding: "20px 16px 14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 32,
                height: 32,
                background: "linear-gradient(135deg, #4F46E5, #0D9488)",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
              onClick={() => navigate("/")}
            >
              <Icon name="brain" size={16} color="white" />
              
            </div>

            <span style={{ fontWeight: 800, fontSize: 15, color: "#1E293B" }}>
              InsightForm <span style={{ color: "#4F46E5" }}>AI</span>
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ padding: "8px 10px", flex: 1 }}>
          {navItems.map((item) => (

            <div
              key={item.path}
              className={`nav-item ${
                location.pathname === item.path ? "active" : ""
              }`}
              onClick={() => navigate(item.path)}
            >

              <Icon name={item.icon} size={17} />

              {item.label}

              {item.path === "/create-form" && (
                <span
                  className="badge badge-indigo"
                  style={{
                    marginLeft: "auto",
                    fontSize: 10,
                    padding: "1px 7px"
                  }}
                >
                  New
                </span>
              )}

            </div>

          ))}
        </nav>

        {/* Profile */}
        <div style={{ padding: "12px 10px", borderTop: "1px solid #F1F5F9" }}>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 14px",
              borderRadius: 10,
              background: "#F8FAFC",
              marginBottom: 6
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #4F46E5, #6366F1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: 700,
                fontSize: 13
              }}
            >
              NS
            </div>

            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1E293B" }}>
                Dr. Nupur Sapar
              </div>

              <div style={{ fontSize: 11, color: "#94A3B8" }}>
                Pro Plan
              </div>
            </div>
          </div>

          {/* Sign out */}
          <div
            className="nav-item"
            onClick={() => navigate("/")}
            style={{ color: "#EF4444" }}
          >
            <Icon name="logout" size={16} color="#EF4444" />
            Sign Out
          </div>

        </div>

      </aside>

      {/* IMPORTANT: This renders the pages */}
      <main className="main-content mesh-bg">
        <Outlet />
      </main>

    </div>
  );
};

export default AppLayout;