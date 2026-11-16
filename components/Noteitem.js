import React from "react";

const Noteitem = ({ note }) => {
  return (
    <div>
      <section className="card" style={{ maxWidth: "320px" }}>
        <div className="card-body">
          <h4 className="card-title">{note.title}</h4>
          <p className="card-text">{note.description}</p>
          <span className="badge bg-secondary">{note.tag}</span>
          
          {/* Sirf fa-solid aur fa-trash rakhein */}
          <i className="fa-solid fa-trash mx-2" style={{ cursor: "pointer" }}></i>
          <i className="fa-solid fa-pen-to-square mx-2" style={{ cursor: "pointer" }}></i>
        </div>
      </section>
    </div>
  );
};

export default Noteitem;