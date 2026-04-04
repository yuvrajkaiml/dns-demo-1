import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>🏦 SafeBank</h3>
          <p>
            Your trusted partner in secure online banking. We use the latest
            encryption and security protocols to keep your money safe.
          </p>
        </div>
        <div className="footer-col">
          <h4>Banking</h4>
          <Link to="/dashboard">Accounts</Link>
          <Link to="/transfer">Transfers</Link>
          <a href="#">Bill Pay</a>
          <a href="#">Investments</a>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <a href="#">Careers</a>
          <a href="#">Press</a>
          <a href="#">Contact</a>
        </div>
        <div className="footer-col">
          <h4>Security</h4>
          <Link to="/dns-education">DNS Security</Link>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Report Fraud</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 SafeBank. All rights reserved. | FDIC Insured</span>
        <span className="footer-secure">🔒 256-bit SSL Encrypted</span>
      </div>
    </footer>
  );
}