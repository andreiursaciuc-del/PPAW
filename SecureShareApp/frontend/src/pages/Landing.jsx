import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  // Redirect daca admin e logat
  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken");
    const userToken = localStorage.getItem("userToken");
    
    if (adminToken) {
      navigate("/dashboard");
    } else if (userToken) {
      navigate("/user-dashboard");
    }
  }, [navigate]);

  return (
    <div style={{
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      flexDirection: "column",
      margin: "0",
      padding: "0",
      boxSizing: "border-box",
    }}>
      {/* Header */}
      <header style={{
        padding: "15px 20px",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        minHeight: "60px",
      }}>
        <h1 style={{ margin: 0, fontSize: "clamp(20px, 5vw, 28px)", fontWeight: "bold" }}>🔒 SecureShare</h1>
      </header>

      {/* Main Content */}
      <main style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        boxSizing: "border-box",
        width: "100%",
      }}>
        <div style={{ maxWidth: "1200px", width: "100%", textAlign: "center" }}>
          {/* Hero */}
          <h2 style={{
            fontSize: "clamp(28px, 8vw, 48px)",
            color: "white",
            marginBottom: "15px",
            marginTop: "0",
            fontWeight: "bold",
            lineHeight: "1.2",
          }}>
            Partajare Securizată de Fișiere
          </h2>
          <p style={{
            fontSize: "clamp(14px, 4vw, 20px)",
            color: "rgba(255, 255, 255, 0.9)",
            marginBottom: "30px",
            lineHeight: "1.6",
          }}>
            Crează-ți un cont, abonează-te la un plan și partajează fișierele tale în siguranță cu oricine.
          </p>

          {/* Buttons */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginBottom: "30px",
            width: "100%",
          }}>
            {/* User Register Card */}
            <div style={{
              background: "white",
              borderRadius: "12px",
              padding: "30px 20px",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              transition: "transform 0.3s",
              cursor: "pointer",
              minHeight: "300px",
              justifyContent: "space-between",
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ fontSize: "40px" }}>📝</div>
              <h3 style={{
                fontSize: "clamp(18px, 4vw, 24px)",
                color: "#333",
                margin: "0",
              }}>
                Înregistrare User
              </h3>
              <p style={{
                fontSize: "clamp(12px, 3vw, 14px)",
                color: "#666",
                margin: "0",
                lineHeight: "1.5",
              }}>
                Crează un cont gratuit și beneficiază imediat de stocarea securizată.
              </p>
              <button
                onClick={() => navigate("/register")}
                style={{
                  background: "#667eea",
                  color: "white",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "background 0.3s",
                  marginTop: "auto",
                }}
                onMouseEnter={(e) => e.target.style.background = "#5568d3"}
                onMouseLeave={(e) => e.target.style.background = "#667eea"}
              >
                📝 Înregistrare
              </button>
            </div>

            {/* User Login Card */}
            <div style={{
              background: "white",
              borderRadius: "12px",
              padding: "30px 20px",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              transition: "transform 0.3s",
              cursor: "pointer",
              minHeight: "300px",
              justifyContent: "space-between",
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ fontSize: "40px" }}>🔓</div>
              <h3 style={{
                fontSize: "clamp(18px, 4vw, 24px)",
                color: "#333",
                margin: "0",
              }}>
                Login User
              </h3>
              <p style={{
                fontSize: "clamp(12px, 3vw, 14px)",
                color: "#666",
                margin: "0",
                lineHeight: "1.5",
              }}>
                Deja ai cont? Conectează-te la platformă și accesează fișierele tale.
              </p>
              <button
                onClick={() => navigate("/login-user")}
                style={{
                  background: "#28a745",
                  color: "white",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "background 0.3s",
                  marginTop: "auto",
                }}
                onMouseEnter={(e) => e.target.style.background = "#218838"}
                onMouseLeave={(e) => e.target.style.background = "#28a745"}
              >
                🔓 Conectare
              </button>
            </div>

            {/* Admin Login Card */}
            <div style={{
              background: "rgba(255, 255, 255, 0.95)",
              borderRadius: "12px",
              padding: "30px 20px",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              border: "2px solid white",
              transition: "transform 0.3s",
              cursor: "pointer",
              minHeight: "300px",
              justifyContent: "space-between",
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ fontSize: "40px" }}>⚙️</div>
              <h3 style={{
                fontSize: "clamp(18px, 4vw, 24px)",
                color: "#333",
                margin: "0",
              }}>
                Admin Panel
              </h3>
              <p style={{
                fontSize: "clamp(12px, 3vw, 14px)",
                color: "#666",
                margin: "0",
                lineHeight: "1.5",
              }}>
                Accesează panoul de control pentru a gestiona utilizatori și planuri.
              </p>
              <button
                onClick={() => navigate("/login-admin")}
                style={{
                  background: "#764ba2",
                  color: "white",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "background 0.3s",
                  marginTop: "auto",
                }}
                onMouseEnter={(e) => e.target.style.background = "#6a3d93"}
                onMouseLeave={(e) => e.target.style.background = "#764ba2"}
              >
                🔐 Admin Login
              </button>
            </div>
          </div>

          {/* Features */}
          <div style={{
            background: "rgba(255, 255, 255, 0.1)",
            borderRadius: "12px",
            padding: "25px 20px",
            backdropFilter: "blur(10px)",
            marginTop: "20px",
          }}>
            <h4 style={{
              color: "white",
              fontSize: "clamp(14px, 4vw, 18px)",
              marginBottom: "15px",
              marginTop: 0,
            }}>
              ✨ Caracteristici Principale
            </h4>
            <ul style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: "12px",
              listStyle: "none",
              padding: 0,
              margin: 0,
              color: "white",
              fontSize: "clamp(12px, 3vw, 14px)",
            }}>
              <li>🔐 Criptare end-to-end</li>
              <li>📁 Stocare nelimitată</li>
              <li>🔗 Link-uri partajate</li>
              <li>👥 Management utilizatori</li>
              <li>💳 Plăți sigure</li>
              <li>⚡ Performanță rapidă</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        padding: "15px 20px",
        color: "rgba(255, 255, 255, 0.7)",
        fontSize: "12px",
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        marginTop: "auto",
      }}>
        <p style={{ margin: 0 }}>© 2025 SecureShare. Toate drepturile rezervate.</p>
      </footer>
    </div>
  );
}
