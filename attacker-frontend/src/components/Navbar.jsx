import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <div className="logo-icon">SB</div>
        SafeBank
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <a href="#">About</a>
        <a href="#">DNS Security</a>
      </div>

      <div>
        {location.pathname === "/captured" ? (
          <Link to="/" className="btn btn-primary btn-sm">
            View Fake Login
          </Link>
        ) : (
          <Link to="/captured" className="btn btn-danger btn-sm">
            🔴 View Captured Data
          </Link>
        )}
      </div>
    </nav>
  );
}