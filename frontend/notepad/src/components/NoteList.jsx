import API from "../services/api";

const NoteList = ({ notes, fetchNotes }) => {
  const handleDelete = async (id) => {
    try {
      await API.delete(`/notes/${id}`);
      fetchNotes();
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  return (
    <div>
      <h2>All Notes</h2>
      {notes.length === 0 && <p>No notes found</p>}

      {notes.map((note) => (
        <div key={note._id}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button onClick={() => handleDelete(note._id)}>Delete</button>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default NoteList;