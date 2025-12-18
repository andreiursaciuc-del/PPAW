import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validare locală
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("Toate câmpurile sunt obligatorii");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Parolele nu se potrivesc");
      return;
    }

    if (form.password.length < 6) {
      setError("Parola trebuie să aibă cel puțin 6 caractere");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/users/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password_hash: form.password,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || data.email?.[0] || "Înregistrare eșuată");
      }

      const data = await response.json();
      setSuccess("✅ Cont creat cu succes! Te redirecționez...");
      
      // Auto-redirect după 2 secunde
      setTimeout(() => {
        navigate("/login-user");
      }, 2000);
    } catch (err) {
      setError(err.message || "Eroare la înregistrare");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      height: "100vh",
      width: "100vw",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      margin: 0,
      overflow: "hidden",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "40px", color: "white" }}>
        <h1 style={{ fontSize: "32px", margin: "0 0 10px 0" }}>👤 Înregistrare</h1>
        <p style={{ margin: 0, opacity: 0.9 }}>Crează-ți un cont gratuit</p>
      </div>

      {/* Register Form */}
      <div style={{
        background: "white",
        borderRadius: "12px",
        padding: "40px",
        width: "100%",
        maxWidth: "450px",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
      }}>
        <form onSubmit={handleRegister}>
          {/* Name Input */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "#333",
              fontWeight: "600",
              fontSize: "14px",
            }}>
              Nume Complet
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="ex. Ion Popescu"
              required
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

          {/* Email Input */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "#333",
              fontWeight: "600",
              fontSize: "14px",
            }}>
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="ex. ion@example.com"
              required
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

          {/* Password Input */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "#333",
              fontWeight: "600",
              fontSize: "14px",
            }}>
              Parolă
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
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

          {/* Confirm Password Input */}
          <div style={{ marginBottom: "30px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "#333",
              fontWeight: "600",
              fontSize: "14px",
            }}>
              Confirmă Parola
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              required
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

          {/* Success Message */}
          {success && (
            <div style={{
              background: "#efe",
              color: "#3c3",
              padding: "12px",
              borderRadius: "6px",
              marginBottom: "20px",
              fontSize: "14px",
              border: "1px solid #cfc",
            }}>
              {success}
            </div>
          )}

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              background: loading ? "#ccc" : "#667eea",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "background 0.3s",
              opacity: loading ? 0.7 : 1,
            }}
            onMouseEnter={(e) => !loading && (e.target.style.background = "#5568d3")}
            onMouseLeave={(e) => !loading && (e.target.style.background = "#667eea")}
          >
            {loading ? "⏳ Se înregistrează..." : "✓ Înregistrare"}
          </button>
        </form>

        {/* Back to Login */}
        <button
          onClick={() => navigate("/")}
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
            marginTop: "15px",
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
      </div>

      {/* Terms */}
      <div style={{
        marginTop: "30px",
        textAlign: "center",
        color: "rgba(255, 255, 255, 0.8)",
        fontSize: "12px",
        maxWidth: "450px",
      }}>
        <p style={{ margin: 0, lineHeight: "1.5" }}>
          Prin înregistrare, accepți Termenii de Serviciu și Politica de Confidențialitate
        </p>
      </div>
    </div>
  );
}
