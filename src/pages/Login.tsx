
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submitLogin = async () => {
    setMessage("");
    setLoading(true);

    try {
      // Get CSRF token from backend
      const csrfResponse = await apiFetch("/api/csrf");

      if (!csrfResponse.ok) {
        throw new Error("Could not obtain CSRF token.");
      }

      const csrfData = await csrfResponse.json();
      const csrfToken = csrfData.token;

      if (!csrfToken) {
        throw new Error("Security token not found.");
      }

      // Send login request
      const response = await apiFetch("/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-XSRF-TOKEN": csrfToken,
        },
        body: JSON.stringify({ email, password }),
      });

      const text = await response.text();
      const data = text ? JSON.parse(text) : {};

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      setPassword("");
      setMessage("Login successful!");

      void navigate("/dashboard");

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogin: React.ComponentProps<"form">["onSubmit"] = (e) => {
    e.preventDefault();
    void submitLogin();
  };

  return (
    <section className="auth-section">
      <form className="career-form" onSubmit={handleLogin}>
        <h2>Welcome Back</h2>
        <p>Login to your CareerAI account.</p>

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          className="primary-button"
          type="submit"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && <output>{message}</output>}

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </section>
  );
}

export default Login;
