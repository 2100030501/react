import React, { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Sidebar from "./components/Sidebar";
import Notes from "./components/Notes";
import CreateNote from "./components/CreateNote";
import Categories from "./components/Categories";
import Settings from "./components/Settings";
import "./components/styles.css";

// ✅ Import NotesData from components
import NotesData from "./components/NotesData";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState("notes");
  const [notes, setNotes] = useState(NotesData); // ✅ Initialize with NotesData

  const addNote = (note) => {
    setNotes([...notes, { ...note, id: notes.length + 1 }]);
    setPage("notes");
  };

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="app-container">
      <Sidebar setPage={setPage} />
      <div className="main-content">
        {page === "dashboard" && <Dashboard setPage={setPage} />}
        {page === "notes" && <Notes notes={notes} />}
        {page === "create" && <CreateNote addNote={addNote} />}
        {page === "categories" && <Categories notes={notes} />}
        {page === "settings" && <Settings onLogout={() => setIsLoggedIn(false)} />}
      </div>
    </div>
  );
}

export default App;
