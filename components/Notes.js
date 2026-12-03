"use client";
import React, { useContext, useRef, useState } from "react";
import Notecontext from "@/context/notes/Notecontext";
import { useAlert } from "@/context/alert/AlertContext";
import Noteitem from "./Noteitem";

const Notes = () => {
  const context = useContext(Notecontext);
  const { notes, editNote, deleteNote } = context;
  const { showAlert } = useAlert();

  const refOpen = useRef(null);
  const refClose = useRef(null);

  const [note, setNote] = useState({
    id: "",
    etitle: "",
    edescription: "",
    etag: "",
  });
  const [updating, setUpdating] = useState(false);

  const updateNote = (currentNote) => {
    refOpen.current?.click();
    setNote({
      id: currentNote._id,
      etitle: currentNote.title,
      edescription: currentNote.description,
      etag: currentNote.tag || "General",
    });
  };

  const onChange = (e) => {
    setNote((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdateClick = async (e) => {
    e.preventDefault();
    if (updating) return;

    setUpdating(true);
    try {
      await editNote(
        note.id,
        note.etitle.trim(),
        note.edescription.trim(),
        note.etag.trim() || "General"
      );
      refClose.current?.click();
      showAlert("Note updated successfully", "success");
    } catch (err) {
      console.error("Update note error:", err);
      showAlert("Could not update note", "danger");
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await deleteNote(id);
      showAlert("Note deleted successfully", "success");
    } catch (err) {
      console.error("Delete note error:", err);
      showAlert("Could not delete note", "danger");
    }
  };

  return (
    <>
      {/* Hidden trigger button for Bootstrap modal */}
      <button
        ref={refOpen}
        type="button"
        className="btn btn-primary d-none"
        data-bs-toggle="modal"
        data-bs-target="#editNoteModal"
      >
        Launch edit modal
      </button>

      {/* Edit Note Modal */}
      <div
        className="modal fade"
        id="editNoteModal"
        tabIndex="-1"
        aria-labelledby="editNoteModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="editNoteModalLabel">
                Edit Note
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>

            <div className="modal-body">
              <form onSubmit={handleUpdateClick}>
                <div className="mb-3">
                  <label htmlFor="etitle" className="form-label">
                    Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="etitle"
                    name="etitle"
                    value={note.etitle}
                    onChange={onChange}
                    minLength={3}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="edescription" className="form-label">
                    Description
                  </label>
                  <textarea
                    className="form-control"
                    id="edescription"
                    name="edescription"
                    rows={3}
                    value={note.edescription}
                    onChange={onChange}
                    minLength={6}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="etag" className="form-label">
                    Tag
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="etag"
                    name="etag"
                    value={note.etag}
                    onChange={onChange}
                  />
                </div>
              </form>
            </div>

            <div className="modal-footer">
              <button
                ref={refClose}
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                disabled={
                  updating ||
                  note.etitle.trim().length < 3 ||
                  note.edescription.trim().length < 6
                }
                type="button"
                className="btn btn-primary"
                onClick={handleUpdateClick}
              >
                {updating ? "Updating..." : "Update Note"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="my-4">
        <h1 className="mt-4 mb-3">Your Notes</h1>

        {notes.length === 0 ? (
          <p className="text-muted">No notes to display.</p>
        ) : (
          <div className="row g-3">
            {notes.map((item) => (
              <div key={item._id} className="col-12 col-sm-6 col-md-4">
                <Noteitem
                  updateNote={updateNote}
                  onDelete={handleDeleteNote}
                  note={item}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Notes;