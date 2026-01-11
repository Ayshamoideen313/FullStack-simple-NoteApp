import React, { useEffect, useState } from "react";
import Notes from "../components/Notes";
import AddNotesModal from "../components/AddNotesModal";
import { getNotesApi } from "../services/notesApi";



function Home({ search }) {
    const [notes, setNotes] = useState([]);
    const [editingNote, setEditingNote] = useState(null);

    useEffect(() => {
      const fetchNotes = async () => {
        try {
          const data = await getNotesApi();
          setNotes(data);
        } catch (error) {
          console.error("Failed to fetch notes", error);
        }
      };
  
      fetchNotes();
    }, []);


    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.body.toLowerCase().includes(search.toLowerCase())
      );

  return (
    <div className="bg-green-200 min-h-screen p-4">

      


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Notes  notes={filteredNotes} setNotes={setNotes} onEdit={setEditingNote}/>
      </div>

      <div className="flex justify-center ">
    <AddNotesModal setNotes={setNotes} editingNote={editingNote} setEditingNote={setEditingNote}/>
   </div> 

    </div>
  );
}

export default Home;
