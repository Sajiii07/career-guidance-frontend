
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { apiFetch } from "../services/api";

function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const checkSession = async () => {
    try {
      const response = await apiFetch("/api/users/me");
      setLoggedIn(response.ok);
    } catch {
      setLoggedIn(false);
    }
  };

  useEffect(() => {
    void checkSession();
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      const csrfResponse = await apiFetch("/api/csrf");

      if (!csrfResponse.ok) {
        throw new Error("Could not obtain CSRF token.");
      }

      const csrfData = await csrfResponse.json();
      const csrfToken = csrfData.token;

      if (!csrfToken) {
        throw new Error("Security token not found.");
      }

      const response = await apiFetch("/logout", {
        method: "POST",
        headers: {
          "X-XSRF-TOKEN": csrfToken,
        },
      });

      if (response.ok) {
        setLoggedIn(false);
        void navigate("/login");
      } else {
        alert(`Logout failed (${response.status}).`);
      }
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server."
      );
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">✦</span>
        <span>CareerAI</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/jobs">Jobs</NavLink>
        <NavLink to="/recommendations">Recommendations</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/profile">My Profile</NavLink>
      </div>

      <div className="nav-actions">
        {loggedIn ? (
          <button
            type="button"
            onClick={handleLogout}
            className="nav-button"
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="nav-button">
              Login
            </Link>
            <Link to="/register" className="primary-button">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
