import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    navigate("/");
  };

  return (
    <aside style={{
      width: "260px",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "white",
      padding: "0",
      minHeight: "100vh",
      boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
      position: "sticky",
      top: "0",
    }}>
      {/* Header */}
      <div style={{
        padding: "25px 20px",
        borderBottom: "2px solid rgba(255,255,255,0.2)",
      }}>
        <h2 style={{
          margin: "0 0 5px 0",
          fontSize: "24px",
          fontWeight: "bold",
        }}>
          🔒 SecureShare
        </h2>
        <p style={{
          margin: "0",
          fontSize: "12px",
          opacity: 0.8,
        }}>
          Admin Panel
        </p>
      </div>

      {/* Navigation */}
      <nav style={{
        padding: "20px 0",
        flex: "1",
        overflowY: "auto",
      }}>
        <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
          <li>
            <Link
              to="/dashboard"
              style={{
                display: "block",
                padding: "12px 20px",
                color: "white",
                textDecoration: "none",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => e.target.style.background = "rgba(255,255,255,0.15)"}
              onMouseLeave={(e) => e.target.style.background = "transparent"}
            >
              📊 Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/users"
              style={{
                display: "block",
                padding: "12px 20px",
                color: "white",
                textDecoration: "none",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => e.target.style.background = "rgba(255,255,255,0.15)"}
              onMouseLeave={(e) => e.target.style.background = "transparent"}
            >
              👥 Users
            </Link>
          </li>
          <li>
            <Link
              to="/plans"
              style={{
                display: "block",
                padding: "12px 20px",
                color: "white",
                textDecoration: "none",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => e.target.style.background = "rgba(255,255,255,0.15)"}
              onMouseLeave={(e) => e.target.style.background = "transparent"}
            >
              💳 Plans
            </Link>
          </li>
          <li>
            <Link
              to="/subscriptions"
              style={{
                display: "block",
                padding: "12px 20px",
                color: "white",
                textDecoration: "none",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => e.target.style.background = "rgba(255,255,255,0.15)"}
              onMouseLeave={(e) => e.target.style.background = "transparent"}
            >
              📋 Subscriptions
            </Link>
          </li>
          <li>
            <Link
              to="/documents"
              style={{
                display: "block",
                padding: "12px 20px",
                color: "white",
                textDecoration: "none",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => e.target.style.background = "rgba(255,255,255,0.15)"}
              onMouseLeave={(e) => e.target.style.background = "transparent"}
            >
              📁 Documents
            </Link>
          </li>
          <li>
            <Link
              to="/links"
              style={{
                display: "block",
                padding: "12px 20px",
                color: "white",
                textDecoration: "none",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => e.target.style.background = "rgba(255,255,255,0.15)"}
              onMouseLeave={(e) => e.target.style.background = "transparent"}
            >
              🔗 Shared Links
            </Link>
          </li>
        </ul>
      </nav>

      {/* Footer - Logout Button */}
      <div style={{
        padding: "20px",
        borderTop: "2px solid rgba(255,255,255,0.2)",
      }}>
        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "12px 16px",
            background: "rgba(255,255,255,0.2)",
            color: "white",
            border: "2px solid white",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "white";
            e.target.style.color = "#667eea";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(255,255,255,0.2)";
            e.target.style.color = "white";
          }}
        >
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}
