import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [sharedLinks, setSharedLinks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateLinkModal, setShowCreateLinkModal] = useState(false);
  const [selectedDocForLink, setSelectedDocForLink] = useState(null);
  const [linkExpires, setLinkExpires] = useState("");
  const [maxDownloads, setMaxDownloads] = useState("");
  const [linkCreating, setLinkCreating] = useState(false);
  const [linkError, setLinkError] = useState("");
  const [linkSuccess, setLinkSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const userToken = localStorage.getItem("userToken");
        const userEmail = localStorage.getItem("userEmail");

        if (!userToken) {
          navigate("/login-user");
          return;
        }

        // Ia detaliile userului
        const usersRes = await fetch("http://127.0.0.1:8000/api/users/");
        const usersData = await usersRes.json();
        const currentUser = usersData.find(u => u.id === userToken);
        setUser(currentUser);

        // Ia abonamentul userului - CAUTA ABONAMENTUL ACTIV, nu orice
        const subsRes = await fetch("http://127.0.0.1:8000/api/subscriptions/");
        const subsData = await subsRes.json();
        const userSubs = subsData.filter(s => s.user === userToken);
        
        // Ia cea mai recentă subscription (sorted by end_date descending)
        const activeSub = userSubs.sort((a, b) => new Date(b.end_date) - new Date(a.end_date))[0];
        setSubscription(activeSub);

        // Ia documentele userului
        const docsRes = await fetch("http://127.0.0.1:8000/api/documents/");
        const docsData = await docsRes.json();
        const userDocs = docsData.filter(d => d.user === userToken);
        setDocuments(userDocs);

        // Ia link-urile partajate
        const linksRes = await fetch("http://127.0.0.1:8000/api/shared-links/");
        const linksData = await linksRes.json();
        const userLinks = linksData.filter(l => l.user === userToken);
        setSharedLinks(userLinks);

        // Ia statisticile utilizatorului (stocare și linkuri) - optional, nu bloca
        try {
          const statsRes = await fetch(`http://127.0.0.1:8000/api/users/${userToken}/stats/`);
          if (statsRes.ok) {
            const statsData = await statsRes.json();
            setStats(statsData);
          }
        } catch (statsErr) {
          console.warn("Eroare la încărcarea statisticilor:", statsErr);
        }

        setLoading(false);
      } catch (err) {
        console.error("Eroare la încărcarea datelor:", err);
        setLoading(false);
      }
    };

    loadUserData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const handleCreateLink = async () => {
    if (!selectedDocForLink) {
      setLinkError("Selectează un document");
      return;
    }

    // Validări OBLIGATORII
    if (!linkExpires) {
      setLinkError("Data expirării este obligatorie");
      return;
    }

    if (!maxDownloads || parseInt(maxDownloads) < 1) {
      setLinkError("Numărul de descărcări este obligatoriu (minim 1)");
      return;
    }

    // Verifică dacă data e în viitor
    if (new Date(linkExpires) <= new Date()) {
      setLinkError("Data expirării trebuie să fie în viitor");
      return;
    }

    setLinkCreating(true);
    setLinkError("");
    setLinkSuccess("");

    try {
      const userToken = localStorage.getItem("userToken");
      
      // Convertește datetime-local la ISO format cu timezone
      const expiresDate = new Date(linkExpires);
      const isoExpires = expiresDate.toISOString();
      
      const response = await fetch("http://127.0.0.1:8000/api/links/create/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          document_id: selectedDocForLink.id,
          user_id: userToken,
          expires_at: isoExpires,
          max_downloads: parseInt(maxDownloads),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Eroare la crearea linkului");
      }

      const data = await response.json();
      setLinkSuccess(`✅ Link creat cu succes! Token: ${data.token}`);
      
      // Reîncarcă linkurile
      setTimeout(() => {
        setShowCreateLinkModal(false);
        setSelectedDocForLink(null);
        setLinkExpires("");
        setMaxDownloads("");
        window.location.reload(); // Reîncarcă pentru a vedea noul link
      }, 2000);
    } catch (err) {
      setLinkError(err.message || "Eroare la crearea linkului");
    } finally {
      setLinkCreating(false);
    }
  };

  if (loading) {
    return (
      <div style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
        fontSize: "18px",
        color: "#667eea",
      }}>
        ⏳ Se încarcă datele...
      </div>
    );
  }

  return (
    <div style={{
      height: "100vh",
      width: "100vw",
      background: "#f5f7fa",
      margin: 0,
      padding: 0,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        background: "white",
        borderBottom: "2px solid #e0e0e0",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexShrink: 0,
      }}>
        <div>
          <h1 style={{ margin: "0 0 5px 0", color: "#333", fontSize: "28px" }}>
            👤 Bun venit, {user?.name || "User"}!
          </h1>
          <p style={{ margin: 0, color: "#999", fontSize: "14px" }}>
            {user?.email}
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => navigate("/user-plans")}
            style={{
              padding: "10px 20px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "600",
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#5568d3")}
            onMouseLeave={(e) => (e.target.style.background = "#667eea")}
          >
            💳 Planuri
          </button>
          <button
            onClick={handleLogout}
            style={{
              padding: "10px 20px",
              background: "#f44",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "600",
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#d33")}
            onMouseLeave={(e) => (e.target.style.background = "#f44")}
          >
            🚪 Deconectare
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ 
        flex: 1,
        overflowY: "auto",
        overflowX: "hidden",
        paddingTop: "30px",
        paddingBottom: "30px",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", paddingLeft: "40px", paddingRight: "40px" }}>
        
        {/* Subscription Section */}
        <div style={{
          background: "white",
          borderRadius: "12px",
          padding: "25px",
          marginBottom: "30px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        }}>
          <h2 style={{ margin: "0 0 20px 0", color: "#333", fontSize: "22px", display: "flex", alignItems: "center", gap: "10px" }}>
            💳 Abonament
          </h2>
          
          {subscription ? (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
            }}>
              <div style={{ padding: "15px", background: "#f0f0ff", borderRadius: "8px", border: "1px solid #e0e0ff" }}>
                <p style={{ margin: "0 0 5px 0", color: "#999", fontSize: "12px" }}>📋 Plan</p>
                <p style={{ margin: 0, color: "#333", fontSize: "18px", fontWeight: "bold" }}>
                  {subscription.plan?.name || "N/A"}
                </p>
              </div>
              <div style={{ padding: "15px", background: "#fff0f0", borderRadius: "8px", border: "1px solid #ffe0e0" }}>
                <p style={{ margin: "0 0 5px 0", color: "#999", fontSize: "12px" }}>📅 Data inceput</p>
                <p style={{ margin: 0, color: "#333", fontSize: "18px", fontWeight: "bold" }}>
                  {new Date(subscription.start_date).toLocaleDateString("ro-RO")}
                </p>
              </div>
              <div style={{ padding: "15px", background: "#f0fff0", borderRadius: "8px", border: "1px solid #e0ffe0" }}>
                <p style={{ margin: "0 0 5px 0", color: "#999", fontSize: "12px" }}>⏳ Data expirare</p>
                <p style={{ margin: 0, color: "#333", fontSize: "18px", fontWeight: "bold" }}>
                  {new Date(subscription.end_date).toLocaleDateString("ro-RO")}
                </p>
              </div>
              <div style={{ padding: "15px", background: "#f0f0f0", borderRadius: "8px", border: "1px solid #e0e0e0" }}>
                <p style={{ margin: "0 0 5px 0", color: "#999", fontSize: "12px" }}>✅ Status</p>
                <p style={{ 
                  margin: 0, 
                  color: subscription.status === "active" ? "#2d8" : "#d44", 
                  fontSize: "18px", 
                  fontWeight: "bold" 
                }}>
                  {subscription.status === "active" ? "🟢 Activ" : "🔴 Inactiv"}
                </p>
              </div>
            </div>
          ) : (
            <div style={{
              padding: "20px",
              background: "#ffeee0",
              border: "2px dashed #f44",
              borderRadius: "8px",
              textAlign: "center",
              color: "#d44",
            }}>
              <p style={{ margin: 0, fontWeight: "bold" }}>⚠️ Nu ai un abonament activ. <a href="/user-plans" style={{ color: "#f44", textDecoration: "underline", cursor: "pointer" }}>Vezi planuri disponibile</a></p>
            </div>
          )}
        </div>

        {/* Storage & Shared Links Stats Section */}
        {stats && (
          <div style={{
            background: "white",
            borderRadius: "12px",
            padding: "25px",
            marginBottom: "30px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          }}>
            <h2 style={{ margin: "0 0 20px 0", color: "#333", fontSize: "22px", display: "flex", alignItems: "center", gap: "10px" }}>
              📊 Utilizarea resurselor
            </h2>
            
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}>
              {/* Storage Progress */}
              <div style={{ padding: "20px", background: "#f8f9ff", borderRadius: "8px", border: "1px solid #e0e0ff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                  <p style={{ margin: 0, color: "#333", fontWeight: "bold", fontSize: "14px" }}>💾 Spațiu de stocare</p>
                  <p style={{ margin: 0, color: "#667eea", fontWeight: "bold", fontSize: "12px" }}>
                    {stats.storage.used_mb}MB / {stats.storage.max_mb}MB
                  </p>
                </div>
                <div style={{ 
                  width: "100%", 
                  height: "12px", 
                  background: "#e0e0e0", 
                  borderRadius: "6px",
                  overflow: "hidden",
                  border: "1px solid #d0d0d0"
                }}>
                  <div style={{
                    width: `${stats.storage.percentage}%`,
                    height: "100%",
                    background: stats.storage.percentage > 90 ? "#f44" : "#667eea",
                    borderRadius: "6px",
                    transition: "width 0.3s ease"
                  }}/>
                </div>
                <p style={{ margin: "8px 0 0 0", color: "#999", fontSize: "11px" }}>
                  {stats.storage.available_mb}MB disponibili ({stats.storage.percentage}% utilizat)
                </p>
              </div>

              {/* Shared Links Progress */}
              <div style={{ padding: "20px", background: "#f0fff0", borderRadius: "8px", border: "1px solid #e0ffe0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                  <p style={{ margin: 0, color: "#333", fontWeight: "bold", fontSize: "14px" }}>🔗 Link-uri de partajare</p>
                  <p style={{ margin: 0, color: "#2d8", fontWeight: "bold", fontSize: "12px" }}>
                    {stats.shared_links.active_links}/{stats.shared_links.max_links}
                  </p>
                </div>
                <div style={{ 
                  width: "100%", 
                  height: "12px", 
                  background: "#e0e0e0", 
                  borderRadius: "6px",
                  overflow: "hidden",
                  border: "1px solid #d0d0d0"
                }}>
                  <div style={{
                    width: `${stats.shared_links.percentage}%`,
                    height: "100%",
                    background: stats.shared_links.percentage > 90 ? "#f44" : "#2d8",
                    borderRadius: "6px",
                    transition: "width 0.3s ease"
                  }}/>
                </div>
                <p style={{ margin: "8px 0 0 0", color: "#999", fontSize: "11px" }}>
                  {stats.shared_links.available_links} linkuri disponibile ({stats.shared_links.percentage}% utilizate)
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Documents Section */}
        <div style={{
          background: "white",
          borderRadius: "12px",
          padding: "25px",
          marginBottom: "30px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h2 style={{ margin: 0, color: "#333", fontSize: "22px", display: "flex", alignItems: "center", gap: "10px" }}>
              📄 Documentele mele ({documents.length})
            </h2>
            <button
              onClick={() => navigate("/document-upload")}
              style={{
                padding: "8px 16px",
                background: "#667eea",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: "600",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#5568d3")}
              onMouseLeave={(e) => (e.target.style.background = "#667eea")}
            >
              📤 Încarcă document
            </button>
          </div>
          
          {documents.length > 0 ? (
            <div style={{
              overflowX: "auto",
            }}>
              <table style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "14px",
              }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #e0e0e0", background: "#f9f9f9" }}>
                    <th style={{ padding: "12px", textAlign: "left", color: "#666", fontWeight: "600" }}>Nume fișier</th>
                    <th style={{ padding: "12px", textAlign: "left", color: "#666", fontWeight: "600" }}>Data upload</th>
                    <th style={{ padding: "12px", textAlign: "left", color: "#666", fontWeight: "600" }}>Dimensiune</th>
                    <th style={{ padding: "12px", textAlign: "left", color: "#666", fontWeight: "600" }}>Acțiuni</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((doc, idx) => (
                    <tr key={idx} style={{ borderBottom: "1px solid #e0e0e0" }}>
                      <td style={{ padding: "12px", color: "#333" }}>📎 {doc.file_name || "Document"}</td>
                      <td style={{ padding: "12px", color: "#666" }}>
                        {new Date(doc.uploaded_at).toLocaleDateString("ro-RO")}
                      </td>
                      <td style={{ padding: "12px", color: "#666" }}>
                        {(doc.size / (1024 * 1024)).toFixed(2)} MB
                      </td>
                      <td style={{ padding: "12px" }}>
                        <button
                          onClick={() => {
                            setSelectedDocForLink(doc);
                            setShowCreateLinkModal(true);
                          }}
                          style={{
                            padding: "6px 12px",
                            background: "#2d8",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "12px",
                            fontWeight: "600",
                            transition: "background 0.3s",
                          }}
                          onMouseEnter={(e) => (e.target.style.background = "#1d7")}
                          onMouseLeave={(e) => (e.target.style.background = "#2d8")}
                        >
                          🔗 Crează link
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{
              padding: "30px",
              background: "#f9f9f9",
              border: "2px dashed #ddd",
              borderRadius: "8px",
              textAlign: "center",
              color: "#999",
            }}>
              <p style={{ margin: 0 }}>📭 Nu ai niciun document. Înregistrează-ți primele documente pentru a le partaja!</p>
            </div>
          )}
        </div>

        {/* Shared Links Section */}
        <div style={{
          background: "white",
          borderRadius: "12px",
          padding: "25px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        }}>
          <h2 style={{ margin: "0 0 20px 0", color: "#333", fontSize: "22px", display: "flex", alignItems: "center", gap: "10px" }}>
            🔗 Link-uri partajate ({sharedLinks.length})
          </h2>
          
          {sharedLinks.length > 0 ? (
            <div style={{
              overflowX: "auto",
            }}>
              <table style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "14px",
              }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #e0e0e0", background: "#f9f9f9" }}>
                    <th style={{ padding: "12px", textAlign: "left", color: "#666", fontWeight: "600" }}>Document</th>
                    <th style={{ padding: "12px", textAlign: "left", color: "#666", fontWeight: "600" }}>Link</th>
                    <th style={{ padding: "12px", textAlign: "left", color: "#666", fontWeight: "600" }}>Data creare</th>
                    <th style={{ padding: "12px", textAlign: "left", color: "#666", fontWeight: "600" }}>Data expirare</th>
                  </tr>
                </thead>
                <tbody>
                  {sharedLinks.map((link, idx) => (
                    <tr key={idx} style={{ borderBottom: "1px solid #e0e0e0" }}>
                      <td style={{ padding: "12px", color: "#333" }}>📄 {link.document?.filename || "Document"}</td>
                      <td style={{ padding: "12px", color: "#667eea" }}>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(link.share_url);
                            alert("✅ Link copiat în clipboard!");
                          }}
                          style={{
                            background: "none",
                            border: "1px solid #667eea",
                            color: "#667eea",
                            cursor: "pointer",
                            fontSize: "14px",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            transition: "all 0.2s",
                          }}
                          onMouseEnter={(e) => { e.target.style.background = "#f0f0ff"; e.target.style.transform = "scale(1.05)"; }}
                          onMouseLeave={(e) => { e.target.style.background = "none"; e.target.style.transform = "scale(1)"; }}
                          title="Copiază link-ul"
                        >
                          🔗 Copiază
                        </button>
                      </td>
                      <td style={{ padding: "12px", color: "#666" }}>
                        {new Date(link.created_at).toLocaleDateString("ro-RO")}
                      </td>
                      <td style={{ padding: "12px", color: link.expires_at && new Date(link.expires_at) < new Date() ? "#dc3545" : "#28a745", fontWeight: "600" }}>
                        {link.expires_at 
                          ? new Date(link.expires_at).toLocaleString("ro-RO", { 
                              year: "numeric", 
                              month: "2-digit", 
                              day: "2-digit",
                              hour: "2-digit",
                              minute: "2-digit"
                            })
                          : "Fără expirare"
                        }
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{
              padding: "30px",
              background: "#f9f9f9",
              border: "2px dashed #ddd",
              borderRadius: "8px",
              textAlign: "center",
              color: "#999",
            }}>
              <p style={{ margin: 0 }}>🔗 Nu ai niciun link partajat. Creează link-uri pentru documentele tale!</p>
            </div>
          )}
        </div>
        </div>
      </div>

      {/* Modal pentru Creare Link */}
      {showCreateLinkModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0, 0, 0, 0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
        }}>
          <div style={{
            background: "white",
            borderRadius: "12px",
            padding: "30px",
            maxWidth: "400px",
            width: "90%",
            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
          }}>
            <h2 style={{ margin: "0 0 20px 0", color: "#333", fontSize: "20px" }}>
              🔗 Crează Link Securizat
            </h2>
            
            <p style={{ color: "#666", marginBottom: "15px" }}>
              📄 Document: <strong>{selectedDocForLink?.file_name}</strong>
            </p>

            {/* Expirare - OBLIGATORIU */}
            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", color: "#333", fontWeight: "600", marginBottom: "5px", fontSize: "13px" }}>
                ⏰ Data Expirare <span style={{ color: "#dc3545" }}>*</span>
              </label>
              <input
                type="datetime-local"
                value={linkExpires}
                onChange={(e) => setLinkExpires(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: linkExpires ? "2px solid #667eea" : "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "15px",
                  boxSizing: "border-box",
                  background: "#ffffff",
                  color: "#000000",
                }}
              />
            </div>

            {/* Max Downloads - OBLIGATORIU */}
            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", color: "#333", fontWeight: "600", marginBottom: "5px", fontSize: "13px" }}>
                📥 Maxim Descărcări <span style={{ color: "#dc3545" }}>*</span>
              </label>
              <input
                type="number"
                min="1"
                value={maxDownloads}
                onChange={(e) => setMaxDownloads(e.target.value)}
                placeholder="Ex: 5"
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: maxDownloads ? "2px solid #667eea" : "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "15px",
                  boxSizing: "border-box",
                  background: "#ffffff",
                  color: "#000000",
                }}
              />
            </div>

            {/* Error */}
            {linkError && (
              <div style={{
                padding: "10px",
                background: "#fee",
                border: "1px solid #fcc",
                borderRadius: "6px",
                color: "#c33",
                marginBottom: "15px",
                fontSize: "12px",
              }}>
                {linkError}
              </div>
            )}

            {/* Success */}
            {linkSuccess && (
              <div style={{
                padding: "10px",
                background: "#efe",
                border: "1px solid #cfc",
                borderRadius: "6px",
                color: "#3c3",
                marginBottom: "15px",
                fontSize: "12px",
              }}>
                {linkSuccess}
              </div>
            )}

            {/* Buttons */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={handleCreateLink}
                disabled={linkCreating}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: linkCreating ? "#999" : "#667eea",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: linkCreating ? "not-allowed" : "pointer",
                  fontWeight: "600",
                  fontSize: "14px",
                  transition: "background 0.3s",
                }}
              >
                {linkCreating ? "⏳ Se creează..." : "✅ Crează Link"}
              </button>
              <button
                onClick={() => {
                  setShowCreateLinkModal(false);
                  setSelectedDocForLink(null);
                  setLinkExpires("");
                  setMaxDownloads("");
                  setLinkError("");
                  setLinkSuccess("");
                }}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "#f44",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                ❌ Anulează
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
