"use client";
import React, { useContext, useState } from 'react';
import Notecontext from '@/context/notes/Notecontext';
import Noteitem from './Noteitem';

const Notes = () => {
  // Hook ko hamesha component ke andar call karein
  const context = useContext(Notecontext);
  const { notes, setNotes , addNote, deleteNote, editNote} = context;

  return (
    <div className='row my-3'>
      <h1 className="mt-4">Your Notes</h1>

      {notes.map((note) => (
        <Noteitem key={note._id} note={note} />
      ))}
    </div>
  );
};

export default Notes;