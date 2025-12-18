import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Payment() {
  const { planId } = useParams();
  const [plan, setPlan] = useState(null);
  const [formData, setFormData] = useState({
    cardNumber: "",
    cardHolder: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
  });
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/plans/");
        const plans = await response.json();
        const planIdNum = parseInt(planId, 10); // Convert string to number
        const selectedPlan = plans.find((p) => p.id === planIdNum);
        setPlan(selectedPlan);
        setLoading(false);
      } catch (err) {
        console.error("Eroare la încărcarea planului:", err);
        setLoading(false);
      }
    };

    fetchPlan();
  }, [planId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setError("");
    setProcessing(true);

    // Validări
    if (!formData.cardNumber || formData.cardNumber.length < 13) {
      setError("Numărul de card invalid");
      setProcessing(false);
      return;
    }

    if (!formData.cardHolder.trim()) {
      setError("Nume titular obligatoriu");
      setProcessing(false);
      return;
    }

    if (!formData.expiryMonth || !formData.expiryYear) {
      setError("Data expirării incorectă");
      setProcessing(false);
      return;
    }

    if (!formData.cvv || formData.cvv.length < 3) {
      setError("CVV invalid");
      setProcessing(false);
      return;
    }

    try {
      // Simulare plată - in realitate ar merge la un payment gateway
      // Aici doar creez subscription
      const userToken = localStorage.getItem("userToken");
      
      // Get today's date in YYYY-MM-DD format
      const today = new Date();
      const startDate = today.toISOString().split('T')[0];

      const response = await fetch("http://127.0.0.1:8000/api/subscriptions/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user: userToken,
          plan: planId,
          start_date: startDate,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Eroare la creare abonament");
      }

      setSuccess(true);
      setTimeout(() => {
        navigate("/user-dashboard");
      }, 2000);
    } catch (err) {
      setError(err.message || "Eroare la plată");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}>
        ⏳ Se încarcă...
      </div>
    );
  }

  if (!plan) {
    return (
      <div style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}>
        ❌ Planul nu a fost găsit
      </div>
    );
  }

  return (
    <div style={{
      height: "100vh",
      width: "100vw",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      margin: 0,
      overflow: "hidden",
    }}>
      <div style={{
        background: "white",
        borderRadius: "12px",
        padding: "40px",
        maxWidth: "500px",
        width: "100%",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
      }}>
        {/* Header */}
        {!success && (
          <>
            <h1 style={{ margin: "0 0 10px 0", color: "#333", fontSize: "28px" }}>
              💳 Plată
            </h1>
            <p style={{ margin: "0 0 30px 0", color: "#666", fontSize: "14px" }}>
              Planul: <strong>{plan.name}</strong> - ${plan.price_monthly}/lună
            </p>
          </>
        )}

        {success ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "64px", marginBottom: "20px" }}>✅</div>
            <h2 style={{ color: "#2d8", margin: "0 0 15px 0" }}>Plată reușită!</h2>
            <p style={{ color: "#666", marginBottom: "10px" }}>
              Abonamentul tău a fost activat cu succes.
            </p>
            <p style={{ color: "#999", fontSize: "13px" }}>
              Te redirecționez în 2 secunde...
            </p>
          </div>
        ) : (
          <form onSubmit={handlePayment}>
            {/* Card Number */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{
                display: "block",
                marginBottom: "8px",
                color: "#333",
                fontWeight: "600",
                fontSize: "14px",
              }}>
                Numărul cardului
              </label>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                placeholder="4532 1234 5678 9010"
                maxLength="19"
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "2px solid #e0e0e0",
                  borderRadius: "6px",
                  fontSize: "14px",
                  boxSizing: "border-box",
                  transition: "border-color 0.3s",
                }}
                onFocus={(e) => e.target.style.borderColor = "#667eea"}
                onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
              />
              <small style={{ color: "#999", fontSize: "12px", marginTop: "5px", display: "block" }}>
                Exemplu: 4532123456789010
              </small>
            </div>

            {/* Card Holder */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{
                display: "block",
                marginBottom: "8px",
                color: "#333",
                fontWeight: "600",
                fontSize: "14px",
              }}>
                Titularul cardului
              </label>
              <input
                type="text"
                name="cardHolder"
                value={formData.cardHolder}
                onChange={handleChange}
                placeholder="ION POPESCU"
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "2px solid #e0e0e0",
                  borderRadius: "6px",
                  fontSize: "14px",
                  boxSizing: "border-box",
                  transition: "border-color 0.3s",
                }}
                onFocus={(e) => e.target.style.borderColor = "#667eea"}
                onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
              />
            </div>

            {/* Expiry & CVV */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "15px", marginBottom: "20px" }}>
              {/* Expiry Month */}
              <div>
                <label style={{
                  display: "block",
                  marginBottom: "8px",
                  color: "#333",
                  fontWeight: "600",
                  fontSize: "13px",
                }}>
                  Lună
                </label>
                <select
                  name="expiryMonth"
                  value={formData.expiryMonth}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "2px solid #e0e0e0",
                    borderRadius: "6px",
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  <option value="">MM</option>
                  {Array.from({ length: 12 }, (_, i) =>
                    String(i + 1).padStart(2, "0")
                  ).map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>
              </div>

              {/* Expiry Year */}
              <div>
                <label style={{
                  display: "block",
                  marginBottom: "8px",
                  color: "#333",
                  fontWeight: "600",
                  fontSize: "13px",
                }}>
                  An
                </label>
                <select
                  name="expiryYear"
                  value={formData.expiryYear}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "2px solid #e0e0e0",
                    borderRadius: "6px",
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  <option value="">AA</option>
                  {Array.from({ length: 10 }, (_, i) =>
                    new Date().getFullYear() + i
                  ).map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              {/* CVV */}
              <div>
                <label style={{
                  display: "block",
                  marginBottom: "8px",
                  color: "#333",
                  fontWeight: "600",
                  fontSize: "13px",
                }}>
                  CVV
                </label>
                <input
                  type="password"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  placeholder="123"
                  maxLength="4"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "2px solid #e0e0e0",
                    borderRadius: "6px",
                    fontSize: "13px",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div style={{
                background: "#fee",
                color: "#c33",
                padding: "12px",
                borderRadius: "6px",
                marginBottom: "20px",
                fontSize: "14px",
                border: "1px solid #fcc",
              }}>
                ⚠️ {error}
              </div>
            )}

            {/* Pay Button */}
            <button
              type="submit"
              disabled={processing}
              style={{
                width: "100%",
                padding: "14px",
                background: processing ? "#ccc" : "#667eea",
                color: "white",
                border: "none",
                borderRadius: "6px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: processing ? "not-allowed" : "pointer",
                transition: "background 0.3s",
                opacity: processing ? 0.7 : 1,
              }}
              onMouseEnter={(e) => !processing && (e.target.style.background = "#5568d3")}
              onMouseLeave={(e) => !processing && (e.target.style.background = "#667eea")}
            >
              {processing ? "⏳ Se procesează..." : `💳 Plăteste $${plan.price_monthly}`}
            </button>

            {/* Test Info */}
            <div style={{
              background: "#f0f0ff",
              padding: "15px",
              borderRadius: "6px",
              marginTop: "20px",
              fontSize: "12px",
              color: "#667eea",
              border: "1px solid #e0e0ff",
            }}>
              <strong>🧪 Mod test (simulat):</strong>
              <div>Card: 4532123456789010</div>
              <div>Expiry: orice dată viitoare</div>
              <div>CVV: orice 3 cifre</div>
            </div>

            {/* Back Button */}
            <button
              type="button"
              onClick={() => navigate("/user-plans")}
              style={{
                width: "100%",
                padding: "10px",
                background: "transparent",
                color: "#667eea",
                border: "2px solid #667eea",
                borderRadius: "6px",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                marginTop: "10px",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#f0f0ff";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
              }}
            >
              ← Înapoi
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
