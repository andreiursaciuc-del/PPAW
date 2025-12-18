import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function PlansList() {
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/plans/");
        const data = await response.json();
        setPlans(data);
        setLoading(false);
      } catch (err) {
        console.error("Eroare la încărcarea planurilor:", err);
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  if (loading) {
    return (
      <div style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
        fontSize: "18px",
        color: "#667eea",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}>
        ⏳ Se încarcă planurile...
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      width: "100%",
      background: "#f5f7fa",
      margin: 0,
      padding: "20px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Back Button & Header */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        width: "100%",
        marginBottom: "20px",
      }}>
        <button
          onClick={() => navigate("/user-dashboard")}
          style={{
            background: "#667eea",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "background 0.3s",
            marginBottom: "20px",
          }}
          onMouseEnter={(e) => e.target.style.background = "#5568d3"}
          onMouseLeave={(e) => e.target.style.background = "#667eea"}
        >
          ← Înapoi
        </button>
        
        <h1 style={{ color: "#333", fontSize: "clamp(24px, 6vw, 36px)", margin: "0 0 10px 0" }}>
          💳 Planuri și Abonamente
        </h1>
        <p style={{ color: "#666", fontSize: "clamp(14px, 3vw, 16px)", margin: 0 }}>
          Alege un plan și abonează-te la serviciile premium
        </p>
      </div>

      {/* Plans Grid */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        width: "100%",
        flex: 1,
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              style={{
                background: "white",
                borderRadius: "12px",
                padding: "25px 20px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.3s, box-shadow 0.3s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(102, 126, 234, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
              }}
            >
              {/* Plan Name */}
              <h2 style={{
                margin: "0 0 15px 0",
                color: "#333",
                fontSize: "clamp(18px, 4vw, 24px)",
                fontWeight: "bold",
              }}>
                {plan.name}
              </h2>

              {/* Price */}
              <div style={{
                display: "flex",
                alignItems: "baseline",
                marginBottom: "15px",
              }}>
                <span style={{
                  fontSize: "clamp(28px, 6vw, 36px)",
                  fontWeight: "bold",
                  color: "#667eea",
                }}>
                  ${plan.price_monthly}
                </span>
                <span style={{
                  color: "#999",
                  fontSize: "13px",
                  marginLeft: "8px",
                }}>
                  /lună
                </span>
              </div>

              {/* Features List */}
              <ul style={{
                listStyle: "none",
                padding: 0,
                margin: "15px 0",
                flex: 1,
              }}>
                <li style={{
                  padding: "8px 0",
                  color: "#666",
                  borderBottom: "1px solid #eee",
                  fontSize: "13px",
                }}>
                  📁 {plan.max_storage_mb}MB
                </li>
                <li style={{
                  padding: "8px 0",
                  color: "#666",
                  borderBottom: "1px solid #eee",
                  fontSize: "13px",
                }}>
                  🔗 {plan.max_links} link-uri
                </li>
                <li style={{
                  padding: "8px 0",
                  color: "#666",
                  fontSize: "13px",
                }}>
                  ⏱️ {plan.duration_days} zile
                </li>
              </ul>

              {/* Buy Button */}
              <button
                onClick={() => {
                  setSelectedPlan(plan);
                  navigate(`/payment/${plan.id}`);
                }}
                style={{
                  background: "#667eea",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "background 0.3s",
                  marginTop: "15px",
                  width: "100%",
                }}
                onMouseEnter={(e) => e.target.style.background = "#5568d3"}
                onMouseLeave={(e) => e.target.style.background = "#667eea"}
              >
                💳 Cumpără
              </button>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div style={{
          background: "white",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          marginBottom: "40px",
        }}>
          <div style={{ padding: "20px", borderBottom: "2px solid #e0e0e0", background: "#f9f9f9" }}>
            <h3 style={{ color: "#333", fontSize: "clamp(16px, 4vw, 20px)", margin: 0 }}>
              📊 Comparație Planuri
            </h3>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "400px",
            }}>
              <thead>
                <tr style={{ background: "#f9f9f9", borderBottom: "2px solid #e0e0e0" }}>
                  <th style={{ padding: "12px", textAlign: "left", color: "#333", fontWeight: "600", fontSize: "13px" }}>
                    Caracteristică
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.id}
                      style={{
                        padding: "12px",
                        textAlign: "center",
                        color: "#667eea",
                        fontWeight: "600",
                        fontSize: "13px",
                      }}
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px", color: "#666", fontSize: "13px" }}>💰 Preț/Lună</td>
                  {plans.map((plan) => (
                    <td key={plan.id} style={{ padding: "12px", textAlign: "center", color: "#333", fontWeight: "bold", fontSize: "13px" }}>
                      ${plan.price_monthly}
                    </td>
                  ))}
                </tr>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px", color: "#666", fontSize: "13px" }}>📁 Spațiu</td>
                  {plans.map((plan) => (
                    <td key={plan.id} style={{ padding: "12px", textAlign: "center", color: "#333", fontSize: "13px" }}>
                      {plan.max_storage_mb}MB
                    </td>
                  ))}
                </tr>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px", color: "#666", fontSize: "13px" }}>🔗 Link-uri</td>
                  {plans.map((plan) => (
                    <td key={plan.id} style={{ padding: "12px", textAlign: "center", color: "#333", fontSize: "13px" }}>
                      {plan.max_links}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td style={{ padding: "12px", color: "#666", fontSize: "13px" }}>⏱️ Durată</td>
                  {plans.map((plan) => (
                    <td key={plan.id} style={{ padding: "12px", textAlign: "center", color: "#333", fontSize: "13px" }}>
                      {plan.duration_days} zile
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
