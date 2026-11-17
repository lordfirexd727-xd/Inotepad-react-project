"use client"
import React, { useState } from "react";
import Notecontext from "@/context/notes/Notecontext"

const Notestate = (props) => {
    const notesinit = [
      {
        "_id": "6ae896515c6d38055864ed49",
        "user": "6ada1a5dc318781dfd1985ac",
        "title": "Hello my new note",
        "description": "this my",
        "tag": "personal",
        "date": "2026-11-02T13:55:29.717Z",
        "__v": 0
      }
    ];

    const [notes, setNotes] = useState(notesinit);

    // Add a note
    const addNote = (title, description, tag) => {
        // TODO: API Call yahan aayegi baad me
        const note = {
            "_id": "6ae896515c6d38055864ed" + Math.random(), // Unique ID ke liye temporary random
            "user": "6ada1a5dc318781dfd1985ac",
            "title": title,          // Parameters se liya gaya title
            "description": description, // Parameters se li gayi description
            "tag": tag,              // Parameters se liya gaya tag
            "date": new Date().toISOString(),
            "__v": 0
        };
        
        // Spread operator use karke naye note ko purane notes ke sath combine karein
        setNotes(notes.concat(note));
    }

    // Delete a note
    const deleteNote = (id) => {
        // Jaldi hi isko bhi implement karenge
        const newNotes = notes.filter((note) => note._id !== id);
        setNotes(newNotes);
    }

    // Edit a note
    const editNote = () => {
        // Edit logic
    }

    return (
        <Notecontext.Provider value={{ notes, setNotes, addNote, deleteNote, editNote }}>
            {props.children}
        </Notecontext.Provider>
    );
}

export default Notestate;