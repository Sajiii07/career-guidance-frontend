import { useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const submitRegistration = async () => {
    setMessage("");
    setLoading(true);

    try {
      await fetch(`${API_URL}/api/csrf`, {
        credentials: "include",
      });

      const csrfCookie = document.cookie
        .split("; ")
        .find((cookie) => cookie.startsWith("XSRF-TOKEN="));

      const csrfToken = csrfCookie
        ? decodeURIComponent(csrfCookie.split("=")[1])
        : "";

      if (!csrfToken) {
        throw new Error("Unable to get security token. Please refresh.");
      }

      const response = await fetch(
        `${API_URL}/api/users/register`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": csrfToken,
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const responseText = await response.text();

      let data: { message?: string } = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error("Server returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setMessage("Registration successful!");
      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegister: React.ComponentProps<"form">["onSubmit"] = (e) => {
    e.preventDefault();
    void submitRegistration();
  };

  return (
    <section className="auth-section">
      <form className="career-form" onSubmit={handleRegister}>
        <h2>Create Account</h2>
        <p>Start your career journey with CareerAI.</p>

        <label htmlFor="register-name">Full Name</label>
        <input
          id="register-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label htmlFor="register-email">Email Address</label>
        <input
          id="register-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="register-password">Password</label>
        <input
          id="register-password"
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
          {loading ? "Registering..." : "Register"}
        </button>

        {message && <output>{message}</output>}

        <p>
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </section>
  );
}

export default Register;