import { useEffect, useState } from "react";
import { getUsers } from "../api/users";
import { getPlans } from "../api/plans";
import { createSubscription } from "../api/subscriptions";
import { useNavigate } from "react-router-dom";

export default function Subscriptions() {
  const [users, setUsers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersData, plansData] = await Promise.all([
          getUsers(),
          getPlans(),
        ]);
        setUsers(usersData);
        setPlans(plansData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAssignPlan = async () => {
    if (!selectedUser || !selectedPlan || !startDate) {
      alert("Completează email, plan și data început!");
      return;
    }

    // Calculează end_date din start_date + duration_days din plan
    const plan = plans.find(p => p.id === selectedPlan);
    if (!plan) {
      alert("Plan invalid!");
      return;
    }

    try {
      const start = new Date(startDate + 'T00:00:00Z');
      const end = new Date(start);
      end.setDate(end.getDate() + parseInt(plan.duration_days));
      const calculatedEndDate = end.toISOString().split('T')[0];

      await createSubscription({
        user: selectedUser.id,
        plan: selectedPlan,
        start_date: startDate,
        end_date: calculatedEndDate,
        status: "active",
      });
      alert(`Abonament asignat cu succes! Expiră pe: ${end.toLocaleDateString('ro-RO')}`);
      setShowModal(false);
      setSelectedUser(null);
      setSelectedPlan("");
      setStartDate("");
      setEndDate("");
    } catch (err) {
      alert("Eroare la asignare: " + err.message);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8f9fa",
          fontFamily: "'Segoe UI', 'Roboto', sans-serif",
        }}
      >
        <p style={{ fontSize: "18px", color: "#666" }}>Se încarcă...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8f9fa",
          fontFamily: "'Segoe UI', 'Roboto', sans-serif",
        }}
      >
        <p style={{ fontSize: "18px", color: "#dc3545" }}>Eroare: {error}</p>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        padding: "40px 20px",
        fontFamily: "'Segoe UI', 'Roboto', sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          marginBottom: "40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            fontSize: "36px",
            fontWeight: "700",
            color: "#1a202c",
            margin: "0",
            letterSpacing: "0.5px",
          }}
        >
          🔔 Abonamente
        </h1>

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={() => setShowModal(true)}
            style={{
              padding: "12px 24px",
              backgroundColor: "#764ba2",
              color: "white",
              border: "none",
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
            + Asignează Plan
          </button>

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
      </div>

      {/* Table Container */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          backgroundColor: "white",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
          overflow: "hidden",
        }}
      >
        {users.length === 0 ? (
          <div
            style={{
              padding: "60px 20px",
              textAlign: "center",
              color: "#999",
              fontSize: "16px",
            }}
          >
            Nu sunt utilizatori disponibili.
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#764ba2", color: "white" }}>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: "600",
                    fontSize: "14px",
                    borderBottom: "2px solid #653a8f",
                    letterSpacing: "0.5px",
                  }}
                >
                  Email
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: "600",
                    fontSize: "14px",
                    borderBottom: "2px solid #653a8f",
                    letterSpacing: "0.5px",
                  }}
                >
                  Nume
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: "600",
                    fontSize: "14px",
                    borderBottom: "2px solid #653a8f",
                    letterSpacing: "0.5px",
                  }}
                >
                  Plan Curent
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "center",
                    fontWeight: "600",
                    fontSize: "14px",
                    borderBottom: "2px solid #653a8f",
                    letterSpacing: "0.5px",
                  }}
                >
                  Acțiuni
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, idx) => (
                <tr
                  key={user.id}
                  style={{
                    backgroundColor: idx % 2 === 0 ? "#f9f9f9" : "white",
                    borderBottom: "1px solid #e5e7eb",
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f0f0f0";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      idx % 2 === 0 ? "#f9f9f9" : "white";
                  }}
                >
                  <td
                    style={{
                      padding: "16px",
                      color: "#1a202c",
                      fontSize: "14px",
                      fontWeight: "600",
                    }}
                  >
                    {user.email}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      color: "#1a202c",
                      fontSize: "14px",
                    }}
                  >
                    {user.name || "-"}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      color: "#1a202c",
                      fontSize: "14px",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        padding: "6px 12px",
                        backgroundColor: user.plan ? "#e8d5f2" : "#e9ecef",
                        color: user.plan ? "#764ba2" : "#6c757d",
                        borderRadius: "6px",
                        fontSize: "13px",
                        fontWeight: "600",
                      }}
                    >
                      {user.plan ? user.plan.name : "Fără Plan"}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      textAlign: "center",
                    }}
                  >
                    <button
                      onClick={() => {
                        setSelectedUser(user);
                        setShowModal(true);
                      }}
                      style={{
                        padding: "8px 16px",
                        backgroundColor: "#764ba2",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        fontWeight: "600",
                        fontSize: "12px",
                        cursor: "pointer",
                        transition: "background-color 0.2s, transform 0.2s",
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
                      📋 Asignează
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          style={{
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
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "30px",
              maxWidth: "500px",
              width: "90%",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginTop: 0, color: "#1a202c", fontSize: "24px" }}>
              Asignează Plan
            </h2>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                  color: "#1a202c",
                }}
              >
                Utilizator
              </label>
              <select
                value={selectedUser ? selectedUser.id : ""}
                onChange={(e) => {
                  const user = users.find((u) => u.id === e.target.value);
                  setSelectedUser(user);
                }}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              >
                <option value="">-- Selectează Utilizator --</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.email} ({u.name || "Fără Nume"})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                  color: "#1a202c",
                }}
              >
                Plan
              </label>
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              >
                <option value="">-- Selectează Plan --</option>
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (${p.price_monthly}/lună)
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                  color: "#1a202c",
                }}
              >
                Data Început
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              />
              {startDate && selectedPlan && (
                <div style={{ marginTop: "12px", padding: "12px", backgroundColor: "#e8d5f2", borderRadius: "6px", color: "#653a8f", fontSize: "13px", fontWeight: "600" }}>
                  📅 Expiră automat pe: {new Date(new Date(startDate).getTime() + plans.find(p => p.id === selectedPlan)?.duration_days * 24 * 60 * 60 * 1000).toLocaleDateString('ro-RO')}
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={handleAssignPlan}
                style={{
                  flex: 1,
                  padding: "12px",
                  backgroundColor: "#764ba2",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  fontSize: "14px",
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#653a8f";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#764ba2";
                }}
              >
                ✓ Asignează
              </button>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  flex: 1,
                  padding: "12px",
                  backgroundColor: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  fontSize: "14px",
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#5a6268";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#6c757d";
                }}
              >
                ✕ Anulează
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
