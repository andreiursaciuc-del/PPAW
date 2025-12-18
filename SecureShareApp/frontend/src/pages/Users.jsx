import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/users";
import { Link } from "react-router-dom";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteUser(id);
      setUsers(users.filter(u => u.id !== id));
      setShowDeleteModal(null);
    } catch (err) {
      alert("Eroare la ștergerea utilizatorului: " + err.message);
    } finally {
      setDeletingId(null);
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
      }}>
        <h1 style={{
          fontSize: "36px",
          fontWeight: "700",
          color: "#1a202c",
          margin: "0 0 20px 0",
          letterSpacing: "0.5px",
        }}>👥 Utilizatori</h1>
        
        <Link to="/users/add" style={{
          display: "inline-block",
          padding: "12px 24px",
          backgroundColor: "#667eea",
          color: "white",
          textDecoration: "none",
          borderRadius: "8px",
          fontWeight: "600",
          fontSize: "14px",
          transition: "background-color 0.3s, transform 0.2s",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#5568d3";
          e.currentTarget.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#667eea";
          e.currentTarget.style.transform = "translateY(0)";
        }}
        >
          + Adaugă Utilizator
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
        {users.length === 0 ? (
          <div style={{
            padding: "60px 20px",
            textAlign: "center",
            color: "#999",
            fontSize: "16px",
          }}>
            Nu sunt utilizatori disponibili.
          </div>
        ) : (
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
          }}>
            <thead>
              <tr style={{
                backgroundColor: "#667eea",
                color: "white",
              }}>
                <th style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  fontSize: "14px",
                  borderBottom: "2px solid #5568d3",
                  letterSpacing: "0.5px",
                }}>ID</th>
                <th style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  fontSize: "14px",
                  borderBottom: "2px solid #5568d3",
                  letterSpacing: "0.5px",
                }}>Email</th>
                <th style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  fontSize: "14px",
                  borderBottom: "2px solid #5568d3",
                  letterSpacing: "0.5px",
                }}>Nume</th>
                <th style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  fontSize: "14px",
                  borderBottom: "2px solid #5568d3",
                  letterSpacing: "0.5px",
                }}>Plan</th>
                <th style={{
                  padding: "16px",
                  textAlign: "center",
                  fontWeight: "600",
                  fontSize: "14px",
                  borderBottom: "2px solid #5568d3",
                  letterSpacing: "0.5px",
                }}>Acțiuni</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, idx) => (
                <tr
                  key={u.id}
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
                    fontWeight: "500",
                  }}>
                    <code style={{
                      backgroundColor: "#f0f0f0",
                      padding: "4px 8px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontFamily: "'Courier New', monospace",
                    }}>
                      {u.id.substring(0, 8)}...
                    </code>
                  </td>
                  <td style={{
                    padding: "16px",
                    color: "#1a202c",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}>{u.email}</td>
                  <td style={{
                    padding: "16px",
                    color: "#1a202c",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}>{u.name}</td>
                  <td style={{
                    padding: "16px",
                  }}>
                    <span style={{
                      display: "inline-block",
                      padding: "6px 12px",
                      backgroundColor: "#667eea",
                      color: "white",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}>
                      Plan {u.plan || "-"}
                    </span>
                  </td>
                  <td style={{
                    padding: "16px",
                    textAlign: "center",
                  }}>
                    <button
                      onClick={() => setShowDeleteModal(u)}
                      disabled={deletingId !== null}
                      style={{
                        padding: "6px 12px",
                        backgroundColor: "#dc2626",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: "600",
                        cursor: deletingId !== null ? "not-allowed" : "pointer",
                        opacity: deletingId !== null ? 0.6 : 1,
                        transition: "background-color 0.3s, transform 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        if (deletingId === null) {
                          e.currentTarget.style.backgroundColor = "#b91c1c";
                          e.currentTarget.style.transform = "scale(1.05)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (deletingId === null) {
                          e.currentTarget.style.backgroundColor = "#dc2626";
                          e.currentTarget.style.transform = "scale(1)";
                        }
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
        Total: <span style={{ color: "#1a202c", fontWeight: "700", fontSize: "16px" }}>{users.length}</span> utilizatori
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
        }}>
          <div style={{
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
            padding: "40px",
            maxWidth: "400px",
            width: "90%",
            animation: "slideUp 0.3s ease-out",
          }}>
            {/* Icon */}
            <div style={{
              fontSize: "48px",
              textAlign: "center",
              marginBottom: "20px",
            }}>
              ⚠️
            </div>

            {/* Title */}
            <h2 style={{
              fontSize: "20px",
              fontWeight: "700",
              color: "#1a202c",
              margin: "0 0 10px 0",
              textAlign: "center",
            }}>
              Confirmare ștergere
            </h2>

            {/* Message */}
            <p style={{
              fontSize: "14px",
              color: "#666",
              textAlign: "center",
              margin: "0 0 20px 0",
              lineHeight: "1.6",
            }}>
              Ești sigur că vrei să ștergi utilizatorul <strong>{showDeleteModal.name}</strong> ({showDeleteModal.email})? <br/>
              <span style={{ color: "#dc2626", fontWeight: "600" }}>Această acțiune nu poate fi anulată.</span>
            </p>

            {/* Buttons */}
            <div style={{
              display: "flex",
              gap: "12px",
            }}>
              <button
                onClick={() => setShowDeleteModal(null)}
                disabled={deletingId !== null}
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  backgroundColor: "#f3f4f6",
                  color: "#1a202c",
                  border: "1.5px solid #e5e7eb",
                  borderRadius: "8px",
                  fontWeight: "600",
                  fontSize: "14px",
                  cursor: deletingId !== null ? "not-allowed" : "pointer",
                  opacity: deletingId !== null ? 0.6 : 1,
                  transition: "background-color 0.3s, border-color 0.3s",
                }}
                onMouseEnter={(e) => {
                  if (deletingId === null) {
                    e.currentTarget.style.backgroundColor = "#e5e7eb";
                    e.currentTarget.style.borderColor = "#d1d5db";
                  }
                }}
                onMouseLeave={(e) => {
                  if (deletingId === null) {
                    e.currentTarget.style.backgroundColor = "#f3f4f6";
                    e.currentTarget.style.borderColor = "#e5e7eb";
                  }
                }}
              >
                ← Anulează
              </button>

              <button
                onClick={() => handleDelete(showDeleteModal.id)}
                disabled={deletingId !== null}
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  backgroundColor: "#dc2626",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  fontSize: "14px",
                  cursor: deletingId !== null ? "not-allowed" : "pointer",
                  opacity: deletingId !== null ? 0.6 : 1,
                  transition: "background-color 0.3s",
                }}
                onMouseEnter={(e) => {
                  if (deletingId === null) {
                    e.currentTarget.style.backgroundColor = "#b91c1c";
                  }
                }}
                onMouseLeave={(e) => {
                  if (deletingId === null) {
                    e.currentTarget.style.backgroundColor = "#dc2626";
                  }
                }}
              >
                {deletingId === showDeleteModal.id ? "Se șterge..." : "🗑️ Șterge"}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
