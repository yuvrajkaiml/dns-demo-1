const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ─── In-memory data ───────────────────────────────────────────
const users = [
  {
    id: 1,
    username: "demo",
    password: "password123",
    name: "John Doe",
    email: "john.doe@safebank.local",
  },
  {
    id: 2,
    username: "jane",
    password: "secure456",
    name: "Jane Smith",
    email: "jane.smith@safebank.local",
  },
];

const accounts = {
  1: {
    checking: { number: "****4521", balance: 24850.75 },
    savings: { number: "****8834", balance: 12340.0 },
  },
  2: {
    checking: { number: "****7712", balance: 8920.5 },
    savings: { number: "****3301", balance: 45200.0 },
  },
};

const transactions = [
  { id: 1, date: "2026-04-15", description: "Salary Deposit – TechCorp", amount: 5000.0, type: "credit", category: "Income" },
  { id: 2, date: "2026-04-14", description: "Amazon – Electronics", amount: -189.99, type: "debit", category: "Shopping" },
  { id: 3, date: "2026-04-13", description: "Netflix Subscription", amount: -15.99, type: "debit", category: "Entertainment" },
  { id: 4, date: "2026-04-12", description: "Grocery Store", amount: -67.43, type: "debit", category: "Groceries" },
  { id: 5, date: "2026-04-11", description: "Freelance Payment", amount: 1200.0, type: "credit", category: "Income" },
  { id: 6, date: "2026-04-10", description: "Electric Bill", amount: -142.0, type: "debit", category: "Utilities" },
  { id: 7, date: "2026-04-09", description: "Restaurant – Dinner", amount: -58.75, type: "debit", category: "Dining" },
  { id: 8, date: "2026-04-08", description: "Gas Station", amount: -45.0, type: "debit", category: "Transport" },
  { id: 9, date: "2026-04-07", description: "Transfer from Savings", amount: 500.0, type: "credit", category: "Transfer" },
  { id: 10, date: "2026-04-06", description: "Insurance Premium", amount: -320.0, type: "debit", category: "Insurance" },
];

let capturedCredentials = [];

// Load captured credentials from file if exists
const capturedFile = path.join(__dirname, "captured-credentials.json");
if (fs.existsSync(capturedFile)) {
  try {
    capturedCredentials = JSON.parse(fs.readFileSync(capturedFile, "utf8"));
  } catch (e) {
    capturedCredentials = [];
  }
}

function saveCaptured() {
  fs.writeFileSync(capturedFile, JSON.stringify(capturedCredentials, null, 2));
}

// ─── AUTH ROUTES ──────────────────────────────────────────────
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Username and password are required" });
  }

  const user = users.find((u) => u.username === username && u.password === password);

  if (user) {
    const token = Buffer.from(`${user.id}:${user.username}:${Date.now()}`).toString("base64");
    console.log(`\n✅ Legitimate login: ${username}`);
    return res.json({
      success: true,
      token,
      user: { id: user.id, name: user.name, username: user.username, email: user.email },
    });
  }

  return res.status(401).json({ success: false, message: "Invalid username or password" });
});

// ─── ACCOUNT ROUTES ───────────────────────────────────────────
app.get("/api/account/:userId", (req, res) => {
  const userId = parseInt(req.params.userId);
  const account = accounts[userId];
  const user = users.find((u) => u.id === userId);

  if (!account || !user) {
    return res.status(404).json({ success: false, message: "Account not found" });
  }

  res.json({
    success: true,
    user: { name: user.name, email: user.email },
    accounts: account,
  });
});

app.get("/api/transactions", (req, res) => {
  res.json({ success: true, transactions });
});

// ─── TRANSFER ROUTE ───────────────────────────────────────────
app.post("/api/transfer", (req, res) => {
  const { fromAccount, toAccount, amount, description } = req.body;

  if (!toAccount || !amount || amount <= 0) {
    return res.status(400).json({ success: false, message: "Invalid transfer details" });
  }

  const referenceId = "TXN" + Date.now();
  console.log(`\n💸 Transfer: $${amount} to ${toAccount} — Ref: ${referenceId}`);

  res.json({
    success: true,
    message: "Transfer completed successfully",
    referenceId,
    amount,
    toAccount,
    date: new Date().toISOString(),
  });
});

// ─── ATTACKER ROUTES ──────────────────────────────────────────
app.post("/api/attacker/capture", (req, res) => {
  const { username, password } = req.body;

  const entry = {
    id: capturedCredentials.length + 1,
    username: username || "",
    password: password || "",
    timestamp: new Date().toISOString(),
    ip: req.ip || req.connection.remoteAddress,
    userAgent: req.headers["user-agent"] || "Unknown",
  };

  capturedCredentials.push(entry);
  saveCaptured();

  console.log("\n" + "=".repeat(50));
  console.log("🔴  CREDENTIALS CAPTURED BY ATTACKER!");
  console.log("=".repeat(50));
  console.log(`   Username : ${entry.username}`);
  console.log(`   Password : ${entry.password}`);
  console.log(`   Time     : ${entry.timestamp}`);
  console.log(`   IP       : ${entry.ip}`);
  console.log("=".repeat(50) + "\n");

  res.json({ success: true });
});

app.get("/api/attacker/captured", (req, res) => {
  res.json({ success: true, data: capturedCredentials });
});

app.delete("/api/attacker/captured", (req, res) => {
  capturedCredentials = [];
  saveCaptured();
  res.json({ success: true, message: "All captured data cleared" });
});

// ─── HEALTH CHECK ─────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", server: "SafeBank API", time: new Date().toISOString() });
});

// ─── START ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log("\n╔══════════════════════════════════════════╗");
  console.log("║   SafeBank API Server                    ║");
  console.log(`║   Running on http://localhost:${PORT}        ║`);
  console.log("║                                          ║");
  console.log("║   Demo credentials:                      ║");
  console.log("║   Username: demo    Password: password123 ║");
  console.log("╚══════════════════════════════════════════╝\n");
});