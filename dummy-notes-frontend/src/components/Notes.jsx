
import React from "react";
import { deleteNoteApi } from "../services/notesApi";
import toast from "react-hot-toast";





function Notes({ notes, setNotes,onEdit }) {
  if (!notes || notes.length === 0) {
    return (
      <p className="text-gray-700 col-span-full text-center mt-10">
        No notes yet
      </p>
    );
  }
  const handleEdit = (note) => {
    onEdit(note); // send full note
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this note?");
    if (!confirmDelete) return;

    const data = await deleteNoteApi(id);

    if (data.message) {
      // remove deleted note from UI
      setNotes((prev) => prev.filter((note) => note._id !== id));
      toast.success("Note deleted");
    } else {
      toast.error("Failed to delete note");
    }
  };


  return (
    <>
      {notes.map((note) => (
        <div
          key={note._id}
          className="bg-emerald-700 rounded shadow-lg border border-b-emerald-500 p-3 m-3 flex flex-col gap-2"
        >
          <h2 className="text-white font-semibold">
            {note.title}
          </h2>

          <p className="text-emerald-400">
            {note.body}
          </p>

          <div className="flex gap-2 justify-end">
            <button onClick={()=>handleEdit(note)}  className="bg-teal-900 text-white rounded px-3 py-1 hover:bg-teal-800 hover:shadow transition">
              Edit
            </button>

            <button onClick={()=>handleDelete(note._id)} className="text-white hover:underline">
              Delete
            </button>
          </div>
        </div>
      ))}
    </>
  );
}

export default Notes;
