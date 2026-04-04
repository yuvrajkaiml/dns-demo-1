import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000";

export default function Dashboard() {
  const { user } = useAuth();
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [accRes, txRes] = await Promise.all([
          fetch(`${API_URL}/api/account/${user?.id || 1}`),
          fetch(`${API_URL}/api/transactions`),
        ]);
        const accData = await accRes.json();
        const txData = await txRes.json();

        if (accData.success) setAccount(accData);
        if (txData.success) setTransactions(txData.transactions);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [user]);

  if (loading) {
    return (
      <div className="dashboard">
        <div className="page-loading">Loading your accounts...</div>
      </div>
    );
  }

  const checking = account?.accounts?.checking;
  const savings = account?.accounts?.savings;

  return (
    <div className="dashboard">
      {/* Welcome */}
      <div className="dashboard-welcome">
        <h1>Welcome back, {user?.name || "User"} 👋</h1>
        <p>Here's an overview of your accounts and recent activity.</p>
      </div>

      {/* Balance Cards */}
      <div className="dashboard-cards">
        <div className="balance-card primary">
          <div className="card-label">Checking Account</div>
          <div className="card-amount">
            ${checking?.balance?.toLocaleString("en-US", { minimumFractionDigits: 2 }) || "0.00"}
          </div>
          <div className="card-account">Account {checking?.number || "****0000"}</div>
        </div>

        <div className="balance-card">
          <div className="card-label" style={{ color: "var(--text-muted)" }}>
            Savings Account
          </div>
          <div className="card-amount" style={{ color: "var(--text)" }}>
            ${savings?.balance?.toLocaleString("en-US", { minimumFractionDigits: 2 }) || "0.00"}
          </div>
          <div className="card-account" style={{ color: "var(--text-muted)" }}>
            Account {savings?.number || "****0000"}
          </div>
        </div>

        <div className="balance-card">
          <div className="card-label" style={{ color: "var(--text-muted)" }}>
            Total Balance
          </div>
          <div className="card-amount" style={{ color: "var(--success)" }}>
            $
            {(
              (checking?.balance || 0) + (savings?.balance || 0)
            ).toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <div className="card-account" style={{ color: "var(--text-muted)" }}>
            All Accounts
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <Link to="/transfer">
          <button className="quick-action-btn">💸 Transfer Money</button>
        </Link>
        <button className="quick-action-btn">💳 Pay Bills</button>
        <button className="quick-action-btn">📊 Statements</button>
        <button className="quick-action-btn">⚙️ Settings</button>
      </div>

      {/* Transactions */}
      <div className="transactions-section">
        <div className="transactions-header">
          <h2>Recent Transactions</h2>
          <button className="btn btn-secondary btn-sm">View All</button>
        </div>
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th style={{ textAlign: "right" }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td>{tx.date}</td>
                <td>{tx.description}</td>
                <td>
                  <span className="tx-category">{tx.category}</span>
                </td>
                <td style={{ textAlign: "right" }}>
                  <span className={`tx-amount ${tx.type}`}>
                    {tx.type === "credit" ? "+" : ""}$
                    {Math.abs(tx.amount).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}