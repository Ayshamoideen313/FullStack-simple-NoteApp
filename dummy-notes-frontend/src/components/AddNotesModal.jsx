import React, { useEffect, useState } from "react";
import { updateNoteApi, createNoteApi } from "../services/notesApi";
import toast from "react-hot-toast";



function AddNotesModal({ setNotes, editingNote, setEditingNote }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (editingNote) {
      setOpen(true);
      setTitle(editingNote.title);
      setBody(editingNote.body);
    }
  }, [editingNote]);

  const handleSave = async () => {
    if (!title.trim() || !body.trim()) {
      toast.error("All fields required");
      return;
    }
  
    try {
      let data;
  
      if (editingNote) {
        data = await updateNoteApi(editingNote._id, { title, body });
  
        setNotes((prev) =>
          prev.map((n) => (n._id === data._id ? data : n))
        );
  
        toast.success("Note updated");
        setEditingNote(null);
      } else {
        data = await createNoteApi({ title, body });
        setNotes((prev) => [data, ...prev]);
        toast.success("Note added");
      }
  
      setOpen(false);
      setTitle("");
      setBody("");
    } catch (err) {
      toast.error("Something went wrong");
    }
  };
  

  return (
    <>
      {/* + Button */}
      <button
        onClick={() => setOpen(true)}
        className="mx-auto my-10 flex items-center justify-center
                   w-14 h-14 rounded-full
                   bg-emerald-900 text-white text-3xl
                   border border-white
                   hover:bg-emerald-800 hover:shadow-lg
                   transition"
      >
        +
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

          <div className="w-full max-w-md rounded-xl bg-emerald-700 p-5 shadow-xl">

            <h3 className="text-xl font-semibold text-white mb-4 text-center">
              Add New Note
            </h3>

            <div className="flex flex-col gap-3">
              <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
                type="text"
                placeholder="Note title"
                className="w-full rounded-md px-3 py-2
                           bg-emerald-800 text-white
                           placeholder-emerald-300
                           outline-none focus:ring-2 focus:ring-emerald-400"
              />

              <textarea
                rows="4"
                placeholder="Write your note..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full rounded-md px-3 py-2
                           bg-emerald-800 text-white
                           placeholder-emerald-300
                           outline-none resize-none
                           focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            <div className="mt-5 flex justify-end gap-3">
            <button
  onClick={() => {
    setOpen(false);
    setEditingNote(null);
    setTitle("");
    setBody("");
  }}
  className="rounded-md px-4 py-2
             bg-emerald-900 text-white
             hover:bg-emerald-800 transition"
>
  Cancel
</button>


              <button onClick={handleSave}
                className="rounded-md px-4 py-2
                           bg-teal-900 text-white
                           hover:bg-teal-800 shadow transition"
              >
                {editingNote ? "Update Note" : "Add Note"}
              </button>

  

            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default AddNotesModal;
