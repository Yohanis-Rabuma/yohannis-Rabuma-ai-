
import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (username.trim() === "" || password.trim() === "") {
      alert("Please enter username and password!");
      return;
    }

    onLogin();
  }

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="brand">
          <span className="brand-icon">🎓</span>
          <h2>Student Management System</h2>
        </div>

        <div className="login-left-content">
          <img
            src="/my-photo.png"
            alt="My Profile"
            className="login-profile-photo"
          />

          <div className="welcome-text">
            <h1>Manage Your Academic Journey</h1>
            <p>
              Welcome to your student management platform.
              Access your dashboard and manage your academic activities.
            </p>
          </div>
        </div>
      </div>

      <div className="login-card">
        <h1>Welcome Back!</h1>
        <p className="login-subtitle">
          Please login to continue
        </p>

        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login to Dashboard</button>
        </form>

        <p className="login-footer">
          Student Management System © 2026
        </p>
      </div>
    </div>
  );
}

export default Login;
