import { use, useState } from "react";
import { useEffect } from "react";
import Note from "./components/Note";
import Notelist from "./components/Notelist";


const App = () => {
  const [data, setData] = useState(()=>{ {
    const savedNotes = localStorage.getItem('notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  }});


  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(data));
  }, [data]);

  const deleteNote = (id) => {
    const alert = window.confirm('Are you sure you want to delete this note?');
    if (alert) {
      setData(data.filter((note) => note.id !== id));
      
    }
  };

  return (
    <div>
      < Note appname='“On Your Mind 🧠💭”' data={data} setData={setData} />
      < Notelist formData={data} deleteNote={deleteNote} />
    </div>
  );
}

export default App;
