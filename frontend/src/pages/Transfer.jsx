import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000";

export default function Transfer() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    fromAccount: "checking",
    toAccount: "",
    amount: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/transfer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        setSuccess(data);
        setForm({ fromAccount: "checking", toAccount: "", amount: "", description: "" });
      } else {
        setError(data.message || "Transfer failed");
      }
    } catch (err) {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transfer-page">
      <div className="transfer-card">
        <h1>Transfer Funds</h1>
        <p className="transfer-subtitle">
          Send money to any account securely and instantly.
        </p>

        {success && (
          <div className="success-message">
            <h3>✅ Transfer Successful!</h3>
            <p>
              ${parseFloat(success.amount).toFixed(2)} sent to {success.toAccount}
            </p>
            <p style={{ fontSize: "0.8rem", marginTop: "4px", opacity: 0.8 }}>
              Reference: {success.referenceId}
            </p>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>From Account</label>
            <select
              className="form-select"
              name="fromAccount"
              value={form.fromAccount}
              onChange={handleChange}
            >
              <option value="checking">Checking (****4521) — $24,850.75</option>
              <option value="savings">Savings (****8834) — $12,340.00</option>
            </select>
          </div>

          <div className="form-group">
            <label>Recipient Account Number</label>
            <input
              type="text"
              className="form-input"
              name="toAccount"
              placeholder="Enter recipient account number"
              value={form.toAccount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Amount ($)</label>
            <input
              type="number"
              className="form-input"
              name="amount"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description (Optional)</label>
            <input
              type="text"
              className="form-input"
              name="description"
              placeholder="e.g. Rent payment"
              value={form.description}
              onChange={handleChange}
            />
          </div>

          {form.toAccount && form.amount && (
            <div className="transfer-summary">
              <div className="summary-row">
                <span className="label">From:</span>
                <span className="value">
                  {form.fromAccount === "checking" ? "Checking ****4521" : "Savings ****8834"}
                </span>
              </div>
              <div className="summary-row">
                <span className="label">To:</span>
                <span className="value">{form.toAccount}</span>
              </div>
              <div className="summary-row">
                <span className="label">Amount:</span>
                <span className="value">
                  ${parseFloat(form.amount || 0).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary login-btn"
            disabled={loading}
          >
            {loading ? "Processing..." : "Send Transfer"}
          </button>
        </form>

        <div className="login-security" style={{ marginTop: "20px" }}>
          🔒 All transfers are encrypted and FDIC insured
        </div>
      </div>
    </div>
  );
}