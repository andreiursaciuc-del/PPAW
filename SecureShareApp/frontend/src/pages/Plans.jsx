import { useEffect, useState } from "react";
import { getPlans, deletePlan } from "../api/plans";
import { Link, useNavigate } from "react-router-dom";

export default function Plans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const data = await getPlans();
        setPlans(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handleDelete = async (planId) => {
    if (!window.confirm("Ești sigur că vrei să ștergi acest plan?")) return;
    
    try {
      await deletePlan(planId);
      setPlans(plans.filter(p => p.id !== planId));
    } catch (err) {
      alert("Eroare la ștergere: " + err.message);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        minHeight: "100vh", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        backgroundColor: "#f8f9fa",
        fontFamily: "'Segoe UI', 'Roboto', sans-serif",
      }}>
        <p style={{ fontSize: "18px", color: "#666" }}>Se încarcă...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        minHeight: "100vh", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        backgroundColor: "#f8f9fa",
        fontFamily: "'Segoe UI', 'Roboto', sans-serif",
      }}>
        <p style={{ fontSize: "18px", color: "#dc3545" }}>Eroare: {error}</p>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: "100vh", 
      backgroundColor: "#f8f9fa",
      padding: "40px 20px",
      fontFamily: "'Segoe UI', 'Roboto', sans-serif",
    }}>
      {/* Header */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        marginBottom: "40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <h1 style={{
          fontSize: "36px",
          fontWeight: "700",
          color: "#1a202c",
          margin: "0",
          letterSpacing: "0.5px",
        }}>📋 Planuri</h1>
        
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "12px 24px",
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "14px",
            transition: "background-color 0.3s, transform 0.2s",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#5a6268";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#6c757d";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          ← Înapoi
        </button>
      </div>

      {/* Add Button */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        marginBottom: "20px",
      }}>
        <Link to="/plans/add" style={{
          display: "inline-block",
          padding: "12px 24px",
          backgroundColor: "#764ba2",
          color: "white",
          textDecoration: "none",
          borderRadius: "8px",
          fontWeight: "600",
          fontSize: "14px",
          transition: "background-color 0.3s, transform 0.2s",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#653a8f";
          e.currentTarget.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#764ba2";
          e.currentTarget.style.transform = "translateY(0)";
        }}
        >
          + Adaugă Plan
        </Link>
      </div>

      {/* Table Container */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        overflow: "hidden",
      }}>
        {plans.length === 0 ? (
          <div style={{
            padding: "60px 20px",
            textAlign: "center",
            color: "#999",
            fontSize: "16px",
          }}>
            Nu sunt planuri disponibile.
          </div>
        ) : (
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
          }}>
            <thead>
              <tr style={{
                backgroundColor: "#764ba2",
                color: "white",
              }}>
                <th style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  fontSize: "14px",
                  borderBottom: "2px solid #653a8f",
                  letterSpacing: "0.5px",
                }}>Nume</th>
                <th style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  fontSize: "14px",
                  borderBottom: "2px solid #653a8f",
                  letterSpacing: "0.5px",
                }}>Preț Lunar</th>
                <th style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  fontSize: "14px",
                  borderBottom: "2px solid #653a8f",
                  letterSpacing: "0.5px",
                }}>Max Link-uri</th>
                <th style={{
                  padding: "16px",
                  textAlign: "center",
                  fontWeight: "600",
                  fontSize: "14px",
                  borderBottom: "2px solid #653a8f",
                  letterSpacing: "0.5px",
                }}>Acțiuni</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p, idx) => (
                <tr
                  key={p.id}
                  style={{
                    backgroundColor: idx % 2 === 0 ? "#f9f9f9" : "white",
                    borderBottom: "1px solid #e5e7eb",
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f0f0f0";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = idx % 2 === 0 ? "#f9f9f9" : "white";
                  }}
                >
                  <td style={{
                    padding: "16px",
                    color: "#1a202c",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}>{p.name}</td>
                  <td style={{
                    padding: "16px",
                    color: "#1a202c",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}>
                    <span style={{
                      padding: "6px 12px",
                      backgroundColor: "#e8d5f2",
                      color: "#764ba2",
                      borderRadius: "6px",
                      fontSize: "13px",
                      fontWeight: "600",
                    }}>
                      ${p.price_monthly || "0"}
                    </span>
                  </td>
                  <td style={{
                    padding: "16px",
                    color: "#1a202c",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}>
                    <span style={{
                      display: "inline-block",
                      padding: "6px 12px",
                      backgroundColor: "#764ba2",
                      color: "white",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}>
                      {p.max_links || "-"}
                    </span>
                  </td>
                  <td style={{
                    padding: "16px",
                    textAlign: "center",
                  }}>
                    <button
                      onClick={() => handleDelete(p.id)}
                      style={{
                        padding: "8px 16px",
                        backgroundColor: "#dc3545",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        fontWeight: "600",
                        fontSize: "12px",
                        cursor: "pointer",
                        transition: "background-color 0.2s, transform 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#c82333";
                        e.currentTarget.style.transform = "translateY(-2px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#dc3545";
                        e.currentTarget.style.transform = "translateY(0)";
                      }}
                    >
                      🗑️ Șterge
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Footer Stats */}
      <div style={{
        maxWidth: "1200px",
        margin: "20px auto 0 auto",
        padding: "16px",
        textAlign: "right",
        color: "#999",
        fontSize: "14px",
        fontWeight: "500",
      }}>
        Total: <span style={{ color: "#1a202c", fontWeight: "700", fontSize: "16px" }}>{plans.length}</span> planuri
      </div>
    </div>
  );
}
