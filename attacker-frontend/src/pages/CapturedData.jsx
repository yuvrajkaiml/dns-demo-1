import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000";

export default function CapturedData() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_URL}/api/attacker/captured`);
      const json = await res.json();
      if (json.success) setData(json.data);
    } catch (err) {
      console.error("Error fetching captured data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000); // Poll every 3 seconds
    return () => clearInterval(interval);
  }, []);

  const clearData = async () => {
    if (!window.confirm("Clear all captured credentials?")) return;
    try {
      await fetch(`${API_URL}/api/attacker/captured`, { method: "DELETE" });
      setData([]);
    } catch (err) {
      console.error("Error clearing data:", err);
    }
  };

  return (
    <div className="captured-page">
      {/* Header */}
      <div className="captured-header">
        <div>
          <h1>🔴 Captured Credentials</h1>
          <p>
            These credentials were stolen from users who logged into the fake
            site.
          </p>
        </div>
        <button
          className="btn btn-outline"
          style={{ color: "white", borderColor: "rgba(255,255,255,0.5)" }}
          onClick={clearData}
        >
          Clear All
        </button>
      </div>

      {/* Stats */}
      <div className="captured-stats">
        <div className="captured-stat">
          <h3>{data.length}</h3>
          <p>Credentials Captured</p>
        </div>
        <div className="captured-stat">
          <h3>{new Set(data.map((d) => d.username)).size}</h3>
          <p>Unique Users</p>
        </div>
        <div className="captured-stat">
          <h3>{data.length > 0 ? "Active" : "Waiting"}</h3>
          <p>Attack Status</p>
        </div>
      </div>

      {/* Table */}
      <div className="captured-table-wrapper">
        {data.length === 0 ? (
          <div className="empty-state">
            <h3>No credentials captured yet</h3>
            <p>
              Go to the fake login page and enter some credentials to see them
              appear here.
            </p>
          </div>
        ) : (
          <table className="captured-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Username</th>
                <th>Password</th>
                <th>Timestamp</th>
                <th>IP Address</th>
              </tr>
            </thead>
            <tbody>
              {data.map((entry, i) => (
                <tr key={entry.id || i}>
                  <td>{i + 1}</td>
                  <td>
                    <strong>{entry.username}</strong>
                  </td>
                  <td>
                    <span className="captured-password">{entry.password}</span>
                  </td>
                  <td>{new Date(entry.timestamp).toLocaleString()}</td>
                  <td>{entry.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Explanation */}
      <div
        style={{
          background: "#fef3c7",
          border: "1px solid #fde68a",
          borderLeft: "4px solid #d97706",
          borderRadius: "8px",
          padding: "16px 20px",
          marginTop: "24px",
          fontSize: "0.95rem",
          color: "#92400e",
          lineHeight: 1.6,
        }}
      >
        <strong>⚠️ Educational Demo:</strong> This page demonstrates how a DNS
        hijacking attack captures user credentials. In a real attack, this data
        would be sent to the attacker's remote server. The victim would have no
        idea their credentials were stolen because the fake site looks identical
        to the real one.
      </div>
    </div>
  );
}