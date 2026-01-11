const API_URL = "http://localhost:5111/api/notes";

const getAuthHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

// GET notes
export const getNotesApi = async () => {
  const res = await fetch(API_URL, {
    headers: getAuthHeader(),
  });
  return res.json();
};

// CREATE note
export const createNoteApi = async (note) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(note),
  });
  return res.json();
};

// UPDATE note
export const updateNoteApi = async (id, note) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(note),
  });
  return res.json();
};

// DELETE note
export const deleteNoteApi = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeader(),
  });
  return res.json();
};
