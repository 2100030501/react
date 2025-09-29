import React, { useState } from "react";

function CreateNote({ addNote }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Personal");
  const [content, setContent] = useState("");

  const handleSave = () => {
    if (title && content) {
      addNote({ title, category, content });
      setTitle("");
      setContent("");
    }
  };

  return (
    <div className="create-note">
      <h2 className="page-title">Create a New Note</h2>
      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="input-field"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="input-field"
      >
        <option>Personal</option>
        <option>Work</option>
        <option>Idea</option>
        <option>Other</option>
      </select>
      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="textarea-field"
        rows="5"
      />
      <div className="btn-group">
        <button onClick={handleSave} className="save-btn">Save</button>
        <button onClick={() => { setTitle(""); setContent(""); }} className="cancel-btn">Cancel</button>
      </div>
    </div>
  );
}

export default CreateNote;
