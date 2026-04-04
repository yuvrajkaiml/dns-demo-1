import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🔒 Bank-grade Security</div>
          <h1>Secure Online Banking You Can Trust</h1>
          <p>
            Manage your finances with confidence. SafeBank provides world-class
            security, instant transfers, and 24/7 account access.
          </p>
          <div className="hero-buttons">
            <Link to="/login">
              <button className="btn-white">Get Started</button>
            </Link>
            <Link to="/about">
              <button className="btn-ghost">Learn More →</button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="features">
        <div className="section-header">
          <h2>Why Choose SafeBank?</h2>
          <p>
            We combine cutting-edge technology with trusted banking practices
            to give you the best experience.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon blue">🛡️</div>
            <h3>Advanced Security</h3>
            <p>
              256-bit SSL encryption, two-factor authentication, and real-time
              fraud monitoring protect every transaction.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon green">📱</div>
            <h3>Mobile Banking</h3>
            <p>
              Access your accounts anywhere, anytime. Check balances, transfer
              funds, and pay bills on the go.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon orange">⚡</div>
            <h3>Instant Transfers</h3>
            <p>
              Send money to anyone in seconds. No waiting, no hidden fees.
              Domestic and international transfers supported.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon red">🎧</div>
            <h3>24/7 Support</h3>
            <p>
              Our customer support team is available around the clock to help
              you with any questions or issues.
            </p>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats">
        <div className="stats-grid">
          <div className="stat-item">
            <h3>2.5M+</h3>
            <p>Active Customers</p>
          </div>
          <div className="stat-item">
            <h3>$18B</h3>
            <p>Assets Managed</p>
          </div>
          <div className="stat-item">
            <h3>99.99%</h3>
            <p>Uptime Guaranteed</p>
          </div>
          <div className="stat-item">
            <h3>150+</h3>
            <p>Countries Served</p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-card">
          <h2>Ready to Start Banking Securely?</h2>
          <p>
            Join millions of customers who trust SafeBank with their finances.
            Open an account in minutes.
          </p>
          <Link to="/login">
            <button className="btn-white" style={{ border: "none", padding: "14px 32px", borderRadius: "8px", fontSize: "1rem", fontWeight: 600, cursor: "pointer" }}>
              Open an Account →
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}