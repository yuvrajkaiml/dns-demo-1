import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <div className="logo-icon">SB</div>
        SafeBank
      </Link>

      <div className="navbar-links">
        <Link to="/" className={isActive("/") ? "active" : ""}>
          Home
        </Link>
        <Link to="/about" className={isActive("/about") ? "active" : ""}>
          About
        </Link>
        <Link to="/dns-education" className={isActive("/dns-education") ? "active" : ""}>
          DNS Security
        </Link>
        {isAuthenticated && (
          <>
            <Link to="/dashboard" className={isActive("/dashboard") ? "active" : ""}>
              Dashboard
            </Link>
            <Link to="/transfer" className={isActive("/transfer") ? "active" : ""}>
              Transfer
            </Link>
          </>
        )}
      </div>

      <div className="navbar-actions">
        {isAuthenticated ? (
          <div className="user-menu">
            <div className="user-avatar">{user?.name?.charAt(0) || "U"}</div>
            <span className="user-name">{user?.name}</span>
            <button className="btn btn-outline btn-sm" onClick={logout}>
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login">
            <button className="btn btn-primary btn-sm">Sign In</button>
          </Link>
        )}
      </div>
    </nav>
  );
}