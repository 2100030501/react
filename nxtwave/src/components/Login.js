import React, { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Simple check (frontend only)
    if (username.trim() && password.trim()) {
      onLogin(); // Call parent login handler
    } else {
      alert("Please enter both username and password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="app-title">CollabNotes Lite</h1>
        <h2 className="login-title">Welcome Back</h2>
        <p> Enter your credentials to access your notes.</p>

        <form onSubmit={handleSubmit}>
          <label style={{ textAlign: "left", display: "block", marginBottom: "6px", fontWeight: "600" }}>
            Username
          </label>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="input-field"
          />

          <label style={{ textAlign: "left", display: "block", marginBottom: "6px", fontWeight: "600", marginTop: "12px" }}>
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
          />

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
