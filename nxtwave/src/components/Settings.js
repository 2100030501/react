import React, { useState } from "react";
import { FaSun, FaMoon } from "react-icons/fa"; // Sun & Moon icons
import "./styles.css";

function Settings({ onLogout, onClearNotes }) {
  const [theme, setTheme] = useState("light");

  return (
    <div className="page-container">
      <h2 className="page-title">Settings</h2>
      <p className="page-subtitle">Manage your application settings.</p>

      {/* ✅ Appearance Section */}
      <div className="settings-card">
        <h3 className="card-title">Appearance</h3>
        <p>Customize the look and feel of the application.</p>

        <div className="theme-row">
          <span className="theme-label">
            <strong>Theme</strong>
          </span>
          <div className="theme-buttons">
            <button
              className={theme === "light" ? "active-btn" : ""}
              onClick={() => setTheme("light")}
            >
              <FaSun
                style={{
                  color: theme === "light" ? "white" : "#555",
                  marginRight: "6px",
                }}
              />
              Light
            </button>
            <button
              className={theme === "dark" ? "active-btn" : ""}
              onClick={() => setTheme("dark")}
            >
              <FaMoon
                style={{
                  color: theme === "dark" ? "white" : "#555",
                  marginRight: "6px",
                }}
              />
              Dark
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Danger Zone Section */}
      <div
        className="danger-card"
        style={{
          border: "1px solid #f44336",
          borderRadius: "8px",
          padding: "16px",
          marginTop: "20px",
          background: "#fff", // White background (no red fill)
        }}
      >
        <h3 style={{ color: "#d32f2f", marginBottom: "6px" }}>Danger Zone</h3>
        <p style={{ color: "#666", marginBottom: "16px" }}>
          These actions are permanent and cannot be undone.
        </p>

        {/* Logout Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <div>
            <strong>Log out</strong>
            <p style={{ color: "#666", fontSize: "14px" }}>
              You will be returned to the login screen.
            </p>
          </div>
          <button
            style={{
              background: "transparent", // no fill
              color: "black", // ✅ black text
              border: "1px solid #ccc",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
            onClick={onLogout}
          >
            Log out
          </button>
        </div>

      

        {/* Clear Data Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "12px",
          }}
        >
          <div>
            <strong>Clear All Notes</strong>
            <p style={{ color: "#666", fontSize: "14px" }}>
              Permanently delete all your notes.
            </p>
          </div>
          <button
            style={{
              background: "#f44336",
              color: "white",
              border: "1px solid #f44336",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
            onClick={onClearNotes}
          >
            🗑️ Clear Data
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
