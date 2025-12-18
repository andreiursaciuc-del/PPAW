import { useEffect, useState } from "react";
import { getUsers } from "../api/users";
import { getPlans } from "../api/plans";
import { getSubscriptions } from "../api/subscriptions";
import { getDocuments } from "../api/documents";
import { getSharedLinks } from "../api/sharedlinks";

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    plans: 0,
    subscriptions: 0,
    documents: 0,
    sharedLinks: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getUsers(),
      getPlans(),
      getSubscriptions(),
      getDocuments(),
      getSharedLinks(),
    ])
      .then(([usersRes, plansRes, subsRes, docsRes, linksRes]) => {
        setStats({
          users: Array.isArray(usersRes) ? usersRes.length : usersRes.data?.length || 0,
          plans: Array.isArray(plansRes) ? plansRes.length : plansRes.data?.length || 0,
          subscriptions: Array.isArray(subsRes) ? subsRes.length : subsRes.data?.length || 0,
          documents: Array.isArray(docsRes) ? docsRes.length : docsRes.data?.length || 0,
          sharedLinks: Array.isArray(linksRes) ? linksRes.length : linksRes.data?.length || 0,
        });
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading dashboard:", err);
        setLoading(false);
      });
  }, []);

  const StatCard = ({ title, value, icon, color }) => (
    <div style={{
      background: "white",
      borderRadius: "12px",
      padding: "25px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      border: "2px solid #e2e8f0",
      cursor: "pointer",
      transition: "all 0.3s",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.12)";
      e.currentTarget.style.borderColor = color;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
      e.currentTarget.style.borderColor = "#e2e8f0";
    }}
    >
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div>
          <p style={{
            margin: "0 0 10px 0",
            color: "#718096",
            fontSize: "13px",
            fontWeight: "600",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}>
            {title}
          </p>
          <p style={{
            margin: "0",
            fontSize: "32px",
            fontWeight: "bold",
            color: "#1a202c",
          }}>
            {value}
          </p>
        </div>
        <div style={{
          fontSize: "48px",
          opacity: 0.15,
        }}>
          {icon}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{
      padding: "40px",
      background: "#f8f9fa",
      minHeight: "100vh",
      width: "100%",
      boxSizing: "border-box",
    }}>
      {/* Header */}
      <div style={{ marginBottom: "40px" }}>
        <h1 style={{
          fontSize: "36px",
          margin: "0 0 10px 0",
          color: "#1a202c",
        }}>
          Dashboard
        </h1>
        <p style={{
          margin: "0",
          color: "#718096",
          fontSize: "16px",
        }}>
          Bine ai venit în SecureShare Admin! 👋
        </p>
      </div>

      {/* Stats */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <p>⏳ Se încarcă...</p>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}>
            <StatCard
              title="Total Users"
              value={stats.users}
              icon="👥"
              color="#667eea"
            />
            <StatCard
              title="Total Plans"
              value={stats.plans}
              icon="💳"
              color="#f093fb"
            />
            <StatCard
              title="Subscriptions"
              value={stats.subscriptions}
              icon="📋"
              color="#4facfe"
            />
            <StatCard
              title="Documents"
              value={stats.documents}
              icon="📁"
              color="#43e97b"
            />
            <StatCard
              title="Shared Links"
              value={stats.sharedLinks}
              icon="🔗"
              color="#fa709a"
            />
          </div>

          {/* Welcome Section */}
          <div style={{
            background: "white",
            borderRadius: "12px",
            padding: "30px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}>
            <h2 style={{
              margin: "0 0 15px 0",
              color: "#1a202c",
            }}>
              Bun venit! 🚀
            </h2>
            <p style={{
              margin: "0",
              color: "#718096",
              lineHeight: "1.6",
              maxWidth: "600px",
            }}>
              Folosește meniul din stânga pentru a gestiona utilizatori, planuri, abonamente, documente și linkuri partajate. Toate modificările sunt salvate în timp real.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
