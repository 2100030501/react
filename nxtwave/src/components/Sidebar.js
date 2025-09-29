import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faRightFromBracket } from "@fortawesome/free-solid-svg-icons"; // ✅ Import both icons

function Sidebar({ setPage, onLogout }) {
  return (
    <div className="sidebar" style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div className="sidebar-top">
        <h2 className="sidebar-title">CollabNotes Lite</h2>

        <button className="sidebar-btn" onClick={() => setPage("create")}>
          ➕ New Note
        </button>

        <div className="sidebar-links">
          <button onClick={() => setPage("notes")}>📄 All Notes</button>
          <button onClick={() => setPage("categories")}>📂 Categories</button>
          <button onClick={() => setPage("settings")}>⚙️ Settings</button>
        </div>
      </div>

      {/* ✅ Bottom area with Sun (left) + Logout (right) */}
      <div
        className="sidebar-bottom"
        style={{
          marginTop: "auto", // push to bottom
          display: "flex",
          justifyContent: "space-between", // left + right
          alignItems: "center",
          padding: "7px",
        }}
      >
        {/* Sun icon on left */}
        <FontAwesomeIcon icon={faSun} size="lg" style={{ cursor: "pointer" }} />

        {/* Logout on right */}
        <button
          onClick={onLogout}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          <FontAwesomeIcon icon={faRightFromBracket} /> Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
