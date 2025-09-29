import React from "react";

function Dashboard({ setPage }) {
  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Dashboard</h2>
      <button className="new-note-btn" onClick={() => setPage("create")}>
        ➕ New Note
      </button>
      <div className="dashboard-links">
        <button onClick={() => setPage("notes")}>📄 All Notes</button>
        <button onClick={() => setPage("categories")}>📂 Categories</button>
        <button onClick={() => setPage("settings")}>⚙️ Settings</button>
      </div>
    </div>
  );
}

export default Dashboard;
