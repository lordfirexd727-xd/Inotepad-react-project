"use client";
import React, { useContext, useState } from 'react';
import Notecontext from '@/context/notes/Notecontext';

const Home = () => {
  // Agar Context se koi function (jaise addNote) lana ho
 const context = useContext(Notecontext);
 const { notes, setNotes } = context;
  // const { addNote } = context;

  const [note, setNote] = useState({ title: "", description: "", tag: "" });

  const handleAddNote = (e) => {
    e.preventDefault();
    console.log("Adding note:", note);
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  return (
    <div className='container my-3'>
      <h1>Add a Note</h1>
      <form onSubmit={handleAddNote}>
        
        {/* Title Field */}
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input 
            type="text" 
            className="form-control" 
            id="title" 
            name="title" 
            onChange={onChange} 
            required
          />
        </div>

        {/* Description Field */}
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea 
            className="form-control" 
            id="description" 
            name="description" 
            rows="3" 
            onChange={onChange} 
            required
          ></textarea>
        </div>

        {/* Tag Field */}
        <div className="mb-3">
          <label htmlFor="tag" className="form-label">Tag</label>
          <input 
            type="text" 
            className="form-control" 
            id="tag" 
            name="tag" 
            onChange={onChange} 
          />
        </div>

        <button type="submit" className="btn btn-primary">Add Note</button>
      </form>

      <h1 className="mt-4">Your Notes</h1>
      {notes.map((note) => (
        <div key={note._id} className="card my-3">
          <div className="card-body">
            <h5 className="card-title">{note.title}</h5>
            <p className="card-text">{note.description}</p>
            <span className="badge bg-secondary">{note.tag}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;