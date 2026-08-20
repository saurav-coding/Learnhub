function Contact() {
  return <h1>Contact Page</h1>;
}

export default Contact;





















import { useState } from "react";

function App() {

  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  return (
    <div>
      <h2>Notes App</h2>

      <input
        type="text"
        placeholder="Enter Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={() => setNotes([...notes, note])}>
        Add
      </button>

      {notes.map((item, index) => (
        <h3 key={index}>{item}</h3>
      ))}
    </div>
  );
}

export default App;