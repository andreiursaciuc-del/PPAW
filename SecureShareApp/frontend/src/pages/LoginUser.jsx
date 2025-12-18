import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginUser() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Trimite email și password la backend pentru verificare
      const response = await fetch("http://127.0.0.1:8000/api/users/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Email sau parolă incorectă");
      }

      const data = await response.json();

      // Salvează info user în localStorage
      localStorage.setItem("userToken", data.user.id);
      localStorage.setItem("userEmail", data.user.email);
      localStorage.setItem("userName", data.user.name || "User");
      
      navigate("/user-dashboard");
    } catch (err) {
      setError(err.message || "Eroare la conectare");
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
        <h1 style={{ fontSize: "32px", margin: "0 0 10px 0" }}>👤 Login Utilizator</h1>
        <p style={{ margin: 0, opacity: 0.9 }}>Accesează-ți contul SecureShare</p>
      </div>

      {/* Login Form */}
      <div style={{
        background: "white",
        borderRadius: "12px",
        padding: "40px",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
      }}>
        <form onSubmit={handleLogin}>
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
          <div style={{ marginBottom: "30px" }}>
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

          {/* Login Button */}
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
            {loading ? "⏳ Se conectează..." : "🔓 Conectare"}
          </button>
        </form>

        {/* Back Button */}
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

      {/* Info */}
      <div style={{
        marginTop: "30px",
        textAlign: "center",
        color: "rgba(255, 255, 255, 0.8)",
        fontSize: "14px",
      }}>
        <p style={{ margin: 0 }}>Nu ai cont? <a href="/" style={{ color: "white", textDecoration: "underline", cursor: "pointer" }}>Înregistrează-te aici</a></p>
      </div>
    </div>
  );
}
