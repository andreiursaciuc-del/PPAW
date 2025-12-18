import { useState } from "react";
import { addPlan } from "../api/plans";
import { useNavigate } from "react-router-dom";

export default function PlanAdd() {
  const [form, setForm] = useState({ 
    name: "", 
    price_monthly: "", 
    max_links: "", 
    max_storage_mb: "",
    duration_days: "30"
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    addPlan(form)
      .then(() => navigate("/plans"))
      .catch((err) => {
        setError(err.message || "Eroare la salvarea planului");
        setLoading(false);
      });
  }

  const inputFields = [
    { label: "Nume Plan", key: "name", placeholder: "ex. Premium", type: "text", required: true },
    { label: "Preț Lunar ($)", key: "price_monthly", placeholder: "ex. 9.99", type: "number", step: "0.01" },
    { label: "Max Link-uri", key: "max_links", placeholder: "ex. 100", type: "number" },
    { label: "Max Storage (MB)", key: "max_storage_mb", placeholder: "ex. 5000", type: "number" },
    { label: "Durata (zile)", key: "duration_days", placeholder: "ex. 30", type: "number", hint: "30 = 1 lună, 365 = 1 an" },
  ];

  return (
    <div style={{ 
      minHeight: "100vh", 
      backgroundColor: "#f8f9fa",
      padding: "40px 20px",
      fontFamily: "'Segoe UI', 'Roboto', sans-serif",
    }}>
      {/* Container */}
      <div style={{
        maxWidth: "500px",
        margin: "0 auto",
      }}>
        {/* Header */}
        <div style={{
          marginBottom: "40px",
        }}>
          <h1 style={{
            fontSize: "36px",
            fontWeight: "700",
            color: "#1a202c",
            margin: "0 0 10px 0",
            letterSpacing: "0.5px",
          }}>📋 Adaugă Plan</h1>
          <p style={{
            fontSize: "14px",
            color: "#999",
            margin: "0",
          }}>Creează un nou plan de abonament</p>
        </div>

        {/* Form Card */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
          padding: "40px",
        }}>
          {error && (
            <div style={{
              padding: "12px 16px",
              backgroundColor: "#fee2e2",
              color: "#dc2626",
              borderRadius: "8px",
              marginBottom: "20px",
              fontSize: "14px",
              fontWeight: "500",
            }}>
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}>
            {/* Input Fields */}
            {inputFields.map((field) => (
              <div key={field.key}>
                <label style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#1a202c",
                }}>
                  {field.label}
                  {field.required && <span style={{ color: "#dc2626" }}>*</span>}
                </label>
                <input
                  type={field.type}
                  step={field.step}
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "1.5px solid #e5e7eb",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                    boxSizing: "border-box",
                    transition: "border-color 0.3s, box-shadow 0.3s",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#764ba2";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(118, 75, 162, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#e5e7eb";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  required={field.required}
                />
                {field.hint && (
                  <p style={{
                    fontSize: "12px",
                    color: "#999",
                    margin: "6px 0 0 0",
                  }}>
                    💡 {field.hint}
                  </p>
                )}
              </div>
            ))}

            {/* Buttons */}
            <div style={{
              display: "flex",
              gap: "12px",
              marginTop: "20px",
            }}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  flex: 1,
                  padding: "12px 24px",
                  backgroundColor: loading ? "#d1d5db" : "#764ba2",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  fontSize: "14px",
                  cursor: loading ? "not-allowed" : "pointer",
                  transition: "background-color 0.3s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.backgroundColor = "#653a8f";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.currentTarget.style.backgroundColor = "#764ba2";
                    e.currentTarget.style.transform = "translateY(0)";
                  }
                }}
              >
                {loading ? "Se salvează..." : "💾 Salvează"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/plans")}
                style={{
                  flex: 1,
                  padding: "12px 24px",
                  backgroundColor: "#f3f4f6",
                  color: "#1a202c",
                  border: "1.5px solid #e5e7eb",
                  borderRadius: "8px",
                  fontWeight: "600",
                  fontSize: "14px",
                  cursor: "pointer",
                  transition: "background-color 0.3s, border-color 0.3s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#e5e7eb";
                  e.currentTarget.style.borderColor = "#d1d5db";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#f3f4f6";
                  e.currentTarget.style.borderColor = "#e5e7eb";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                ← Înapoi
              </button>
            </div>
          </form>
        </div>

        {/* Info Box */}
        <div style={{
          marginTop: "30px",
          padding: "16px",
          backgroundColor: "#f3e8ff",
          borderLeft: "4px solid #764ba2",
          borderRadius: "8px",
          fontSize: "13px",
          color: "#1a202c",
          lineHeight: "1.6",
        }}>
          <strong>💡 Sfat:</strong> Completează cel puțin Nume și Preț Lunar. Celelalte câmpuri sunt opționale.
        </div>
      </div>
    </div>
  );
}
