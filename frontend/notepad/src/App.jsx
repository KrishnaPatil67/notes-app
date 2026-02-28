import { useEffect, useState } from "react";
import API from "./services/api";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import ExportButton from "./components/ExportButton";

function App() {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes");
      setNotes(res.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes App</h1>
      <NoteForm fetchNotes={fetchNotes} />
      <ExportButton />
      <NoteList notes={notes} fetchNotes={fetchNotes} />
    </div>
  );
}

export default App;