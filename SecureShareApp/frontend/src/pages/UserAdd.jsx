import { useState } from "react";
import { createUser } from "../api/users";
import { useNavigate } from "react-router-dom";

export default function UserAdd() {
  const [form, setForm] = useState({ name: "", email: "", password_hash: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    createUser(form)
      .then(() => {
        navigate("/users");
      })
      .catch((err) => {
        setError(err.message || "Eroare la salvarea utilizatorului");
        setLoading(false);
      });
  }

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
          }}>👤 Adaugă Utilizator</h1>
          <p style={{
            fontSize: "14px",
            color: "#999",
            margin: "0",
          }}>Completează formularul pentru a crea un nou utilizator</p>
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
            {/* Name Field */}
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "600",
                color: "#1a202c",
              }}>
                Nume
              </label>
              <input
                type="text"
                placeholder="ex. Ion Popescu"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                  e.currentTarget.style.borderColor = "#667eea";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e5e7eb";
                  e.currentTarget.style.boxShadow = "none";
                }}
                required
              />
            </div>

            {/* Email Field */}
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "600",
                color: "#1a202c",
              }}>
                Email
              </label>
              <input
                type="email"
                placeholder="ex. ion@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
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
                  e.currentTarget.style.borderColor = "#667eea";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e5e7eb";
                  e.currentTarget.style.boxShadow = "none";
                }}
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                fontWeight: "600",
                color: "#1a202c",
              }}>
                Parolă
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password_hash}
                onChange={(e) => setForm({ ...form, password_hash: e.target.value })}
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
                  e.currentTarget.style.borderColor = "#667eea";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e5e7eb";
                  e.currentTarget.style.boxShadow = "none";
                }}
                required
              />
            </div>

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
                  backgroundColor: loading ? "#d1d5db" : "#667eea",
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
                    e.currentTarget.style.backgroundColor = "#5568d3";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.currentTarget.style.backgroundColor = "#667eea";
                    e.currentTarget.style.transform = "translateY(0)";
                  }
                }}
              >
                {loading ? "Se salvează..." : "💾 Salvează"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/users")}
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
          backgroundColor: "#eef2ff",
          borderLeft: "4px solid #667eea",
          borderRadius: "8px",
          fontSize: "13px",
          color: "#1a202c",
          lineHeight: "1.6",
        }}>
          <strong>💡 Sfat:</strong> Utilizatorul va putea să-și schimbe parola după prima autentificare.
        </div>
      </div>
    </div>
  );
}
