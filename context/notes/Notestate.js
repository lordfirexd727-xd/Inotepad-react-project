"use client"
import React, { useState, useEffect } from "react";
import Notecontext from "@/context/notes/Notecontext";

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

    // Page load hone par localStorage se notes uthao (Hydration safe)
    useEffect(() => {
        try {
            const savedNotes = localStorage.getItem("notes");
            if (savedNotes) {
                setNotes(JSON.parse(savedNotes));
            }
        } catch (error) {
            console.log("Error loading from localStorage", error);
        }
    }, []);

    // Add a note
    const addNote = (title, description, tag) => {
        const note = {
            "_id": "6ae896515c6d38055864ed" + Date.now(), // unique ID ke liye Date.now() behtar hai
            "user": "6ada1a5dc318781dfd1985ac",
            "title": title,
            "description": description,
            "tag": tag,
            "date": new Date().toISOString(),
            "__v": 0
        };
        
        const updatedNotes = notes.concat(note);
        setNotes(updatedNotes);
        
        // Turant localStorage me bhi save karo
        localStorage.setItem("notes", JSON.stringify(updatedNotes));
    }

    // Delete a note
    const deleteNote = (id) => {
        console.log("Deleting note with id:", id);
        const updatedNotes = notes.filter((note) => note._id !== id);
        setNotes(updatedNotes);
        localStorage.setItem("notes", JSON.stringify(updatedNotes));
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