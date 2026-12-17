
import { useState } from "react";
import './Login.css';


function Login({ onLogin, onShowingRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await onLogin({
        email,
        password
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h1>Smart Expense Tracker</h1>
        <h2>Track and manage your expenses</h2>
        <h3>Login</h3>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p>
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onShowingRegister}
          >
            Create Account
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
