export default function About() {
  return (
    <div className="about-page">
      <h1>About SafeBank</h1>
      <p className="about-subtitle">
        SafeBank is a leading digital banking platform committed to providing
        secure, accessible, and innovative financial services to millions of
        customers worldwide.
      </p>

      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          At SafeBank, our mission is to democratize banking by making
          financial services secure, transparent, and accessible to everyone.
          We believe that every person deserves a safe place to manage their
          money, regardless of where they live or how much they earn.
        </p>
      </div>

      <div className="about-section">
        <h2>Our History</h2>
        <p>
          Founded in 2020, SafeBank started as a small fintech startup with a
          big vision. In just six years, we've grown to serve over 2.5 million
          customers across 150+ countries, managing over $18 billion in assets.
        </p>
        <p>
          Our growth is driven by our unwavering commitment to security and
          customer satisfaction. We've never had a security breach, and we
          invest heavily in the latest cybersecurity technologies.
        </p>
      </div>

      <div className="about-section">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">🛡️</div>
            <h3>Security First</h3>
            <p>
              Every decision we make prioritizes the security of our
              customers' data and finances.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">🤝</div>
            <h3>Trust</h3>
            <p>
              We build trust through transparency, reliability, and
              consistent service excellence.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">💡</div>
            <h3>Innovation</h3>
            <p>
              We constantly evolve our technology to stay ahead of threats
              and provide the best user experience.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">🌍</div>
            <h3>Accessibility</h3>
            <p>
              Banking should be available to everyone, everywhere, at any
              time.
            </p>
          </div>
        </div>
      </div>

      <div className="about-section">
        <h2>Security Certifications</h2>
        <p>
          SafeBank is FDIC insured and complies with all international banking
          regulations including PCI DSS, SOC 2 Type II, and ISO 27001. We use
          256-bit SSL encryption for all communications and employ multi-factor
          authentication to protect every account.
        </p>
      </div>
    </div>
  );
}