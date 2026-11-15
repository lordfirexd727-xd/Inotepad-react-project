import React from "react";

const Noteitem = ({ note }) => {
  return (
    <div>
      <section className="card" style={{ maxWidth: "320px" }}>
        {" "}
        <div className="card-body">
          <h4 className="card-title">{note.title}</h4>
          <p className="card-text">{note.description}</p>
          <span className="badge bg-secondary">{note.tag}</span>
        </div>
      </section>
    </div>
  );
};

export default Noteitem;
