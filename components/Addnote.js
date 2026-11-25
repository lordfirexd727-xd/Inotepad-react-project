"use client";
import React, { useContext, useState } from 'react';
import Notecontext from '@/context/notes/Notecontext';

const Addnote = () => {
  const context = useContext(Notecontext);
  const { addNote } = context;

  const [note, setNote] = useState({ title: "", description: "", tag: "" });

  const handleAddNote = (e) => {
    e.preventDefault();
    // Yeh raha main fix - comment hata diya aur addNote call kar diya!
    addNote(note.title, note.description, note.tag); 
    
    // Form submit hone ke baad inputs ko clear karne ke liye
    setNote({ title: "", description: "", tag: "" });
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  return (
    <div className='container my-3'>
      <h2>Add a Note</h2>
      <form onSubmit={handleAddNote}>
        
        {/* Title Field */}
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input 
            type="text" 
            className="form-control" 
            id="title" 
            name="title" 
            value={note.title} // value bind karna zaroori hai clear karne ke baad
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
            value={note.description} // value bind kiya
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
            value={note.tag} // value bind kiya
            onChange={onChange} 
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={note.title.length < 3 || note.description.length < 6}>
          Add Note
        </button>
      </form>
    </div>
  );
};

export default Addnote;