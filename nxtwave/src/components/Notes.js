import React from "react";
import "./styles.css";

function Notes({ notes }) {
  // Helper function to calculate "X minutes ago"
  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const diffMs = now - new Date(timestamp);
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "Updated just now";
    if (diffMins === 1) return "Updated 1 minute ago";
    return `Updated ${diffMins} minutes ago`;
  };

  return (
    <div className="notes-container">
      <h2 className="notes-title">Your Notes</h2>
      <p className="notes-subtitle">Search, create, and manage your notes.</p>

      <div className="notes-grid">
        {notes.map((note) => (
          <div key={note.id} className="note-card">
            <h3 className="note-title">{note.title}</h3>
            <span className={`note-category ${note.category.toLowerCase()}`}>
              {note.category}
            </span>
            <p className="note-content">{note.content}</p>
            <p className="note-updated">{getTimeAgo(note.createdAt)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notes;
