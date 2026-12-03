"use client";
import React, { useContext, useState } from "react";
import Notecontext from "@/context/notes/Notecontext";
import { useAlert } from "@/context/alert/AlertContext";

const Noteitem = ({ note, updateNote }) => {
  const { deleteNote } = useContext(Notecontext);
  const { showAlert } = useAlert();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (deleting) return;
    setDeleting(true);

    try {
      const result = await deleteNote(note._id);
      if (result === false) {
        showAlert("Could not delete note", "danger");
        return;
      }
      showAlert("Note deleted successfully", "success");
    } catch (err) {
      console.error("Delete note error:", err);
      showAlert("Could not delete note", "danger");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="h-100">
      <section className="card h-100" style={{ width: "320px" }}>
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h4 className="card-title">{note.title}</h4>
            <p className="card-text">{note.description}</p>
            <span className="badge bg-secondary mb-3 d-inline-block">
              {note.tag}
            </span>
          </div>

          <div className="mt-2">
            <span
              onClick={handleDelete}
              style={{ cursor: deleting ? "not-allowed" : "pointer" }}
              className="text-danger mx-2"
              title="Delete note"
            >
              <i className="fa-solid fa-trash"></i>
            </span>

            <span
              onClick={() => updateNote?.(note)}
              style={{ cursor: "pointer" }}
              className="text-primary mx-2"
              title="Edit note"
            >
              <i className="fa-solid fa-pen-to-square"></i>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Noteitem;