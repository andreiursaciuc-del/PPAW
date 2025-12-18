import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DocumentUpload() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
      setError("");
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError("Selectează un fișier!");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const userId = localStorage.getItem("userToken");

      if (!userId) {
        navigate("/login-user");
        return;
      }

      // Crează FormData pentru multipart upload
      const formData = new FormData();
      formData.append("file", file);
      formData.append("user_id", userId);

      const response = await fetch("http://127.0.0.1:8000/api/documents/upload/", {
        method: "POST",
        body: formData,
        // Nu setează Content-Type - browser va face asta automat cu multipart/form-data
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Eroare la upload");
      }

      setSuccess(true);
      setTimeout(() => {
        navigate("/user-dashboard");
      }, 2000);
    } catch (err) {
      setError(err.message || "Eroare la upload document");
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
        {!success ? (
          <>
            <h1 style={{ margin: "0 0 10px 0", color: "#333", fontSize: "28px" }}>
              📤 Încarcă document
            </h1>
            <p style={{ margin: "0 0 30px 0", color: "#666", fontSize: "14px" }}>
              Alege un fișier din calculatorul tău
            </p>

            <form onSubmit={handleUpload}>
              {/* File Input */}
              <div style={{
                marginBottom: "25px",
              }}>
                <label style={{
                  display: "block",
                  marginBottom: "12px",
                  color: "#333",
                  fontWeight: "600",
                  fontSize: "14px",
                }}>
                  Selectează fișier
                </label>
                
                {/* Drag & Drop Area */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.currentTarget.style.background = "#f0f0ff";
                    e.currentTarget.style.borderColor = "#667eea";
                  }}
                  onDragLeave={(e) => {
                    e.currentTarget.style.background = "#f9f9f9";
                    e.currentTarget.style.borderColor = "#e0e0e0";
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const droppedFile = e.dataTransfer.files?.[0];
                    if (droppedFile) {
                      setFile(droppedFile);
                      setFileName(droppedFile.name);
                      setError("");
                    }
                  }}
                  style={{
                    border: "2px dashed #e0e0e0",
                    borderRadius: "8px",
                    padding: "30px",
                    textAlign: "center",
                    cursor: "pointer",
                    background: "#f9f9f9",
                    transition: "all 0.3s",
                  }}
                >
                  <input
                    type="file"
                    onChange={handleFileSelect}
                    style={{
                      display: "none",
                    }}
                    id="fileInput"
                  />
                  
                  <label htmlFor="fileInput" style={{
                    cursor: "pointer",
                    display: "block",
                  }}>
                    <div style={{ fontSize: "40px", marginBottom: "10px" }}>📁</div>
                    <div style={{ color: "#333", fontWeight: "600", marginBottom: "5px" }}>
                      {fileName ? `📎 ${fileName}` : "Trage fișierul aici sau click"}
                    </div>
                    <div style={{ color: "#999", fontSize: "12px" }}>
                      (orice format, max 100 MB)
                    </div>
                  </label>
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

              {/* Upload Button */}
              <button
                type="submit"
                disabled={loading || !file}
                style={{
                  width: "100%",
                  padding: "14px",
                  background: loading || !file ? "#ccc" : "#667eea",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: loading || !file ? "not-allowed" : "pointer",
                  transition: "background 0.3s",
                  opacity: loading || !file ? 0.7 : 1,
                }}
                onMouseEnter={(e) => !loading && file && (e.target.style.background = "#5568d3")}
                onMouseLeave={(e) => !loading && file && (e.target.style.background = "#667eea")}
              >
                {loading ? "⏳ Se încarcă..." : "📤 Încarcă document"}
              </button>

              {/* Back Button */}
              <button
                type="button"
                onClick={() => navigate("/user-dashboard")}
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
          </>
        ) : (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "64px", marginBottom: "20px" }}>✅</div>
            <h2 style={{ color: "#2d8", margin: "0 0 15px 0" }}>Upload reușit!</h2>
            <p style={{ color: "#666", marginBottom: "10px" }}>
              Documentul tău a fost salvat cu succes.
            </p>
            <p style={{ color: "#999", fontSize: "13px" }}>
              Te redirecționez...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
