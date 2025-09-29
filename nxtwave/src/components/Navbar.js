import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "#6a0dad", padding: "15px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "white" }}>
      <h2 style={{ margin: 0 }}>CollabNotes Lite</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
        <Link to="/notes" style={{ color: "white", textDecoration: "none" }}>Notes</Link>
        <Link to="/dashboard" style={{ color: "white", textDecoration: "none" }}>Dashboard</Link>
      </div>
    </nav>
  );
}

export default Navbar;
