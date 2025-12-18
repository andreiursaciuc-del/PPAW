import { useEffect, useState } from "react";
import { getSharedLinks } from "../api/sharedlinks";

export default function SharedLinks() {
  const [sharedLinks, setSharedLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSharedLinks = async () => {
      try {
        const data = await getSharedLinks();
        setSharedLinks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchSharedLinks();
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
      }}>🔗 Link-uri Partajate</h1>

      {sharedLinks.length === 0 ? (
        <div
          style={{
            padding: "40px",
            textAlign: "center",
            backgroundColor: "#f0f0f0",
            borderRadius: "10px",
            color: "#666",
          }}
        >
          <p>Nu sunt link-uri partajate momentan.</p>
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
                backgroundColor: "#ec4899", 
                color: "white",
                fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                fontWeight: "600",
                fontSize: "14px",
              }}>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  ID
                </th>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  Document
                </th>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  Token
                </th>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  Data Creare
                </th>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  Expirare
                </th>
                <th style={{ padding: "15px", borderBottom: "2px solid #ddd", textAlign: "left" }}>
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {sharedLinks.map((link, idx) => (
                <tr
                  key={link.id}
                  style={{
                    backgroundColor: idx % 2 === 0 ? "#f9f9f9" : "white",
                    borderBottom: "1px solid #e5e7eb",
                    fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                    fontSize: "14px",
                  }}
                >
                  <td style={{ padding: "15px", color: "#1a202c" }}>{link.id}</td>
                  <td style={{ padding: "15px", color: "#1a202c" }}>{link.document_id || "-"}</td>
                  <td style={{ padding: "15px" }}>
                    <code style={{ 
                      backgroundColor: "#f0f0f0", 
                      padding: "5px 10px", 
                      borderRadius: "5px",
                      fontFamily: "'Courier New', monospace",
                      fontSize: "12px",
                      color: "#1a202c",
                    }}>
                      {link.token?.substring(0, 10)}...
                    </code>
                  </td>
                  <td style={{ padding: "15px", color: "#1a202c" }}>
                    {link.created_at
                      ? new Date(link.created_at).toLocaleDateString("ro-RO")
                      : "-"}
                  </td>
                  <td style={{ padding: "15px", color: "#1a202c" }}>
                    {link.expiration_date
                      ? new Date(link.expiration_date).toLocaleDateString("ro-RO")
                      : "Niciodată"}
                  </td>
                  <td style={{ padding: "15px" }}>
                    <span
                      style={{
                        padding: "6px 12px",
                        backgroundColor: "#ec4899",
                        color: "white",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: "600",
                        fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                      }}
                    >
                      Activ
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
