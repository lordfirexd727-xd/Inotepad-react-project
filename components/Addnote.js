"use client";
import React, { useContext, useState } from "react";
import Notecontext from "@/context/notes/Notecontext";
import { useAlert } from "@/context/alert/AlertContext";

const Addnote = () => {
  const context = useContext(Notecontext);
  const { addNote } = context;
  const { showAlert } = useAlert();

  const [note, setNote] = useState({ title: "", description: "", tag: "" });
  const [adding, setAdding] = useState(false);

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (adding) return;

    setAdding(true);
    try {
      const result = await addNote(
        note.title.trim(),
        note.description.trim(),
        note.tag.trim()
      );

      if (result === false) {
        showAlert("Could not add note", "danger");
        return;
      }

      setNote({ title: "", description: "", tag: "" });
      showAlert("Note added successfully", "success");
    } catch (err) {
      console.error("Add note error:", err);
      showAlert("Could not add note", "danger");
    } finally {
      setAdding(false);
    }
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  return (
    <div className="container my-3">
      <h2>Add a Note</h2>
      <form onSubmit={handleAddNote}>
        {/* Title Field */}
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            type="text"
            className="form-control"
            id="title"
            name="title"
            value={note.title}
            onChange={onChange}
            required
          />
        </div>

        {/* Description Field */}
        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            className="form-control"
            id="description"
            name="description"
            rows="3"
            value={note.description}
            onChange={onChange}
            required
          ></textarea>
        </div>

        {/* Tag Field */}
        <div className="mb-3">
          <label htmlFor="tag" className="form-label">
            Tag
          </label>
          <input
            type="text"
            className="form-control"
            id="tag"
            name="tag"
            value={note.tag}
            onChange={onChange}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={
            adding || note.title.length < 3 || note.description.length < 6
          }
        >
          {adding ? "Adding..." : "Add Note"}
        </button>
      </form>
    </div>
  );
};

export default Addnote;