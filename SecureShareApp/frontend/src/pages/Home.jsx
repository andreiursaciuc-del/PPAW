import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../api/users";
import { getPlans } from "../api/plans";
import { getSubscriptions } from "../api/subscriptions";
import { getDocuments } from "../api/documents";
import { getSharedLinks } from "../api/sharedlinks";

export default function Home() {
  const [stats, setStats] = useState({ users: 0, plans: 0, subscriptions: 0, documents: 0, sharedLinks: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([getUsers(), getPlans(), getSubscriptions(), getDocuments(), getSharedLinks()])
      .then(([usersRes, plansRes, subsRes, docsRes, linksRes]) => {
        setStats({
          users: usersRes.length,
          plans: plansRes.length,
          subscriptions: subsRes.length,
          documents: docsRes.length,
          sharedLinks: linksRes.length,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading stats:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
      {/* Header */}
      <header style={{
        background: "rgba(0, 0, 0, 0.3)",
        padding: "20px 40px",
        color: "white",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      }}>
        <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "bold" }}>🔒 SecureShare Admin</h1>
        <p style={{ margin: "5px 0 0 0", opacity: 0.9 }}>Manage users, plans, and secure sharing</p>
      </header>

      {/* Main Content */}
      <main style={{ padding: "60px 40px", maxWidth: "1200px", margin: "0 auto" }}>
        {/* Hero Section */}
        <div style={{
          background: "white",
          borderRadius: "10px",
          padding: "40px",
          marginBottom: "40px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
        }}>
          <h2 style={{ fontSize: "32px", color: "#333", marginTop: 0 }}>
            Bine ai venit în SecureShare Admin Dashboard! 👋
          </h2>
          <p style={{ fontSize: "16px", color: "#666", lineHeight: "1.6" }}>
            Aceasta este o platformă de management completă pentru administrarea utilizatorilor, planurilor de abonament și linkurilor de partajare securizate.
          </p>
        </div>

        {/* Stats Section */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}>
          {/* Users Card */}
          <div style={{
            background: "white",
            borderRadius: "12px",
            padding: "30px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
            cursor: "pointer",
            transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s",
            border: "2px solid transparent",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.15)";
            e.currentTarget.style.borderColor = "#667eea";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)";
            e.currentTarget.style.borderColor = "transparent";
          }}
          onClick={() => navigate("/users")}
          >
            <div style={{ fontSize: "48px", marginBottom: "15px" }}>👥</div>
            <h3 style={{ 
              margin: "0 0 8px 0", 
              color: "#1a202c",
              fontSize: "18px",
              fontWeight: "600",
              fontFamily: "'Segoe UI', 'Roboto', sans-serif",
              letterSpacing: "0.5px"
            }}>Utilizatori</h3>
            <p style={{ 
              fontSize: "32px", 
              color: "#667eea", 
              margin: "10px 0 0 0", 
              fontWeight: "700",
              fontFamily: "'Segoe UI', 'Roboto', sans-serif"
            }}>
              {loading ? "..." : stats.users}
            </p>
          </div>

          {/* Plans Card */}
          <div style={{
            background: "white",
            borderRadius: "12px",
            padding: "30px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
            cursor: "pointer",
            transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s",
            border: "2px solid transparent",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.15)";
            e.currentTarget.style.borderColor = "#764ba2";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)";
            e.currentTarget.style.borderColor = "transparent";
          }}
          onClick={() => navigate("/plans")}
          >
            <div style={{ fontSize: "48px", marginBottom: "15px" }}>📋</div>
            <h3 style={{ 
              margin: "0 0 8px 0", 
              color: "#1a202c",
              fontSize: "18px",
              fontWeight: "600",
              fontFamily: "'Segoe UI', 'Roboto', sans-serif",
              letterSpacing: "0.5px"
            }}>Planuri</h3>
            <p style={{ 
              fontSize: "32px", 
              color: "#764ba2", 
              margin: "10px 0 0 0", 
              fontWeight: "700",
              fontFamily: "'Segoe UI', 'Roboto', sans-serif"
            }}>
              {loading ? "..." : stats.plans}
            </p>
          </div>

          {/* Subscriptions Card */}
          <div style={{
            background: "white",
            borderRadius: "10px",
            padding: "30px",
            boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
            cursor: "pointer",
            transition: "transform 0.3s, box-shadow 0.3s",
            border: "2px solid transparent",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.15)";
            e.currentTarget.style.borderColor = "#f59e0b";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
            e.currentTarget.style.borderColor = "transparent";
          }}
          onClick={() => navigate("/subscriptions")}
          >
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>🔔</div>
            <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>Abonamente</h3>
            <p style={{ fontSize: "28px", color: "#f59e0b", margin: "0", fontWeight: "bold" }}>
              {loading ? "..." : stats.subscriptions}
            </p>
          </div>

          {/* Documents Card */}
          <div style={{
            background: "white",
            borderRadius: "10px",
            padding: "30px",
            boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
            cursor: "pointer",
            transition: "transform 0.3s, box-shadow 0.3s",
            border: "2px solid transparent",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.15)";
            e.currentTarget.style.borderColor = "#10b981";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
            e.currentTarget.style.borderColor = "transparent";
          }}
          onClick={() => navigate("/documents")}
          >
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>📄</div>
            <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>Documente</h3>
            <p style={{ fontSize: "28px", color: "#10b981", margin: "0", fontWeight: "bold" }}>
              {loading ? "..." : stats.documents}
            </p>
          </div>

          {/* SharedLinks Card */}
          <div style={{
            background: "white",
            borderRadius: "10px",
            padding: "30px",
            boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
            cursor: "pointer",
            transition: "transform 0.3s, box-shadow 0.3s",
            border: "2px solid transparent",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.15)";
            e.currentTarget.style.borderColor = "#ec4899";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
            e.currentTarget.style.borderColor = "transparent";
          }}
          onClick={() => navigate("/links")}
          >
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>🔗</div>
            <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>Link-uri Partajate</h3>
            <p style={{ fontSize: "28px", color: "#ec4899", margin: "0", fontWeight: "bold" }}>
              {loading ? "..." : stats.sharedLinks}
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div style={{
          background: "white",
          borderRadius: "10px",
          padding: "40px",
          boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
        }}>
          <h2 style={{ fontSize: "24px", color: "#333", marginTop: 0 }}>Caracteristici principale</h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginTop: "20px",
          }}>
            <div>
              <h4 style={{ color: "#667eea" }}>👤 Gestiune Utilizatori</h4>
              <p style={{ color: "#666", fontSize: "14px" }}>Adaugă, editează și șterge utilizatori cu ușurință</p>
            </div>
            <div>
              <h4 style={{ color: "#764ba2" }}>📦 Planuri Flexibile</h4>
              <p style={{ color: "#666", fontSize: "14px" }}>Creează și personalizează planurile de abonament</p>
            </div>
            <div>
              <h4 style={{ color: "#667eea" }}>🔒 Partajare Sigură</h4>
              <p style={{ color: "#666", fontSize: "14px" }}>Generează linkuri sigure pentru partajarea documentelor</p>
            </div>
            <div>
              <h4 style={{ color: "#764ba2" }}>📊 Statistici</h4>
              <p style={{ color: "#666", fontSize: "14px" }}>Urmărește metricile și activitatea platformei</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        background: "rgba(0, 0, 0, 0.3)",
        color: "white",
        textAlign: "center",
        padding: "20px",
        marginTop: "60px",
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
      }}>
        <p style={{ margin: 0 }}>© 2025 SecureShare. Toate drepturile rezervate.</p>
      </footer>
    </div>
  );
}
