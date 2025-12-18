import { useEffect, useState } from "react";
import { getDocuments } from "../api/documents";

export default function Documents() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const data = await getDocuments();
        setDocuments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDocuments();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <p>Se încarcă...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "40px", color: "red", textAlign: "center" }}>
        <p>Eroare: {error}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px", backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <h1 style={{ 
        marginBottom: "30px", 
        color: "#1a202c",
        fontSize: "32px",
        fontWeight: "700",
        fontFamily: "'Segoe UI', 'Roboto', sans-serif",
      }}>📄 Documente</h1>

      {documents.length === 0 ? (
        <div
          style={{
            padding: "40px",
            textAlign: "center",
            backgroundColor: "#f0f0f0",
            borderRadius: "10px",
            color: "#666",
          }}
        >
          <p>Nu sunt documente momentan.</p>
        </div>
      ) : (
        <div
          style={{
            overflowX: "auto",
            backgroundColor: "white",
            borderRadius: "10px",
            boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
            }}
          >
            <thead>
              <tr style={{ 
                backgroundColor: "#10b981", 
                color: "white",
                fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                fontWeight: "600",
                fontSize: "14px",
              }}>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  ID
                </th>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  Nume Fișier
                </th>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  User
                </th>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  Data Încărcare
                </th>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  Dimensiune
                </th>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  Tip
                </th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc, idx) => (
                <tr
                  key={doc.id}
                  style={{
                    backgroundColor: idx % 2 === 0 ? "#f9f9f9" : "white",
                    borderBottom: "1px solid #e5e7eb",
                    fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                    fontSize: "14px",
                  }}
                >
                  <td style={{ padding: "15px", color: "#1a202c" }}>{doc.id}</td>
                  <td style={{ padding: "15px", color: "#1a202c" }}>{doc.filename || "-"}</td>
                  <td style={{ padding: "15px", color: "#1a202c" }}>{doc.user_id || "-"}</td>
                  <td style={{ padding: "15px", color: "#1a202c" }}>
                    {doc.upload_date
                      ? new Date(doc.upload_date).toLocaleDateString("ro-RO")
                      : "-"}
                  </td>
                  <td style={{ padding: "15px", color: "#1a202c" }}>
                    {doc.file_size ? `${(doc.file_size / 1024).toFixed(2)} KB` : "-"}
                  </td>
                  <td style={{ padding: "15px" }}>
                    <span
                      style={{
                        padding: "6px 12px",
                        backgroundColor: "#10b981",
                        color: "white",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: "600",
                        fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                      }}
                    >
                      {doc.file_type || "Necunoscut"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
