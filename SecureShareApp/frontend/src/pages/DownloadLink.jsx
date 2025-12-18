import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function DownloadLink() {
  const { token } = useParams();
  const [status, setStatus] = useState("loading"); // loading, success, error, expired, limit_exceeded
  const [message, setMessage] = useState("");
  const [linkInfo, setLinkInfo] = useState(null);

  useEffect(() => {
    const downloadFile = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/links/${token}/download/`);

        if (response.status === 404) {
          try {
            const errorData = await response.json();
            const errorMsg = errorData.detail || "";
            
            if (errorMsg.toLowerCase().includes("expirat")) {
              setStatus("expired");
              setMessage("❌ Acest link a expirat și nu mai este disponibil pentru descărcare.");
            } else if (errorMsg.toLowerCase().includes("limita")) {
              setStatus("limit_exceeded");
              setMessage("❌ Limita de descărcări pentru acest link a fost atinsă.");
            } else {
              setStatus("error");
              setMessage("❌ Linkul nu este valid sau a fost șters.");
            }
          } catch {
            const text = await response.text();
            if (text.toLowerCase().includes("expirat")) {
              setStatus("expired");
              setMessage("❌ Acest link a expirat și nu mai este disponibil pentru descărcare.");
            } else if (text.toLowerCase().includes("limita")) {
              setStatus("limit_exceeded");
              setMessage("❌ Limita de descărcări pentru acest link a fost atinsă.");
            } else {
              setStatus("error");
              setMessage("❌ Linkul nu este valid sau a fost șters.");
            }
          }
          return;
        }

        if (!response.ok) {
          setStatus("error");
          setMessage("❌ Eroare la descărcare. Încercați din nou mai târziu.");
          return;
        }

        // Descarcă fișierul
        const blob = await response.blob();
        const contentDisposition = response.headers.get("content-disposition");
        let filename = "download";
        
        if (contentDisposition) {
          const match = contentDisposition.match(/filename="(.+?)"/);
          if (match) filename = match[1];
        }

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        setStatus("success");
        setMessage("✅ Fișierul a fost descărcat cu succes!");
      } catch (err) {
        setStatus("error");
        setMessage("❌ Eroare la descărcare: " + err.message);
      }
    };

    if (token) {
      downloadFile();
    }
  }, [token]);

  return (
    <div style={{
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      boxSizing: "border-box",
    }}>
      <div style={{
        background: "white",
        borderRadius: "12px",
        padding: "40px 30px",
        maxWidth: "500px",
        width: "100%",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
        textAlign: "center",
      }}>
        {status === "loading" && (
          <>
            <div style={{ fontSize: "48px", marginBottom: "20px" }}>⏳</div>
            <h1 style={{ color: "#333", fontSize: "24px", margin: "0 0 15px 0" }}>
              Se descarcă fișierul...
            </h1>
            <p style={{ color: "#666", fontSize: "16px", margin: 0 }}>
              Vă rugăm așteptați...
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <div style={{ fontSize: "48px", marginBottom: "20px" }}>✅</div>
            <h1 style={{ color: "#28a745", fontSize: "24px", margin: "0 0 15px 0" }}>
              Descărcare Reușită!
            </h1>
            <p style={{ color: "#666", fontSize: "16px", margin: 0 }}>
              {message}
            </p>
          </>
        )}

        {status === "expired" && (
          <>
            <div style={{ fontSize: "48px", marginBottom: "20px" }}>⏰</div>
            <h1 style={{ color: "#dc3545", fontSize: "24px", margin: "0 0 15px 0" }}>
              Link Expirat
            </h1>
            <p style={{ color: "#666", fontSize: "16px", margin: "0 0 15px 0" }}>
              {message}
            </p>
            <p style={{ color: "#999", fontSize: "14px", margin: 0 }}>
              Contactați proprietarul pentru a obține un link nou.
            </p>
          </>
        )}

        {status === "limit_exceeded" && (
          <>
            <div style={{ fontSize: "48px", marginBottom: "20px" }}>📥</div>
            <h1 style={{ color: "#dc3545", fontSize: "24px", margin: "0 0 15px 0" }}>
              Limita Atinsă
            </h1>
            <p style={{ color: "#666", fontSize: "16px", margin: "0 0 15px 0" }}>
              {message}
            </p>
            <p style={{ color: "#999", fontSize: "14px", margin: 0 }}>
              Acest link nu mai permite descărcări suplimentare.
            </p>
          </>
        )}

        {status === "error" && (
          <>
            <div style={{ fontSize: "48px", marginBottom: "20px" }}>❌</div>
            <h1 style={{ color: "#dc3545", fontSize: "24px", margin: "0 0 15px 0" }}>
              Eroare
            </h1>
            <p style={{ color: "#666", fontSize: "16px", margin: 0 }}>
              {message}
            </p>
          </>
        )}

        <a
          href="/"
          style={{
            display: "inline-block",
            marginTop: "25px",
            padding: "12px 24px",
            background: "#667eea",
            color: "white",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: "600",
            transition: "background 0.3s",
          }}
          onMouseEnter={(e) => e.target.style.background = "#5568d3"}
          onMouseLeave={(e) => e.target.style.background = "#667eea"}
        >
          🏠 Acasă
        </a>
      </div>
    </div>
  );
}
