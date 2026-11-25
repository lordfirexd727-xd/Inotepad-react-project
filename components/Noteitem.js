"use client";
import React, { useContext } from "react";
import Notecontext from "@/context/notes/Notecontext";

const Noteitem = ({ note, updateNote }) => {
  const { deleteNote } = useContext(Notecontext);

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
              onClick={() => deleteNote(note._id)}
              style={{ cursor: "pointer" }}
              className="text-danger mx-2"
            >
              <i className="fa-solid fa-trash"></i>
            </span>

            <span
              onClick={() => updateNote?.(note)}
              style={{ cursor: "pointer" }}
              className="text-primary mx-2"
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