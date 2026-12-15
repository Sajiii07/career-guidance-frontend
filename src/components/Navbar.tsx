
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { API_URL } from "../services/api";

function getCsrfToken(): string {
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith("XSRF-TOKEN="));

  return cookie
    ? decodeURIComponent(cookie.substring("XSRF-TOKEN=".length))
    : "";
}

function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const checkSession = async () => {
    try {
      const response = await fetch(`${API_URL}/api/users/me`, {
        credentials: "include",
      });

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
      const csrfResponse = await fetch(`${API_URL}/api/csrf`, {
        credentials: "include",
      });

      if (!csrfResponse.ok) {
        throw new Error("Could not obtain CSRF token.");
      }

      const csrfToken = getCsrfToken();

      if (!csrfToken) {
        throw new Error("CSRF token not found.");
      }

      const response = await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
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
