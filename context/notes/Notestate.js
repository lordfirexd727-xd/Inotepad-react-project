"use client";
import React, { useState, useEffect } from "react";
import Notecontext from "@/context/notes/Notecontext";

const Notestate = (props) => {
  const host = "http://localhost:5000";

  const notesinit = [
    {
      _id: "6ae896515c6d38055864ed49",
      user: "6ada1a5dc318781dfd1985ac",
      title: "Hello my new note",
      description: "this my",
      tag: "personal",
      date: "2026-11-02T13:55:29.717Z",
      __v: 0,
    },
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
      console.error("Error loading from localStorage:", error);
    }
  }, []);

  // Fetch all notes from backend
  const getNotes = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${host}/api/notes/fetchallnotes`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token || "",
        },
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      const fetchedNotes = Array.isArray(data) ? data : data.notes || [];
      setNotes(fetchedNotes);
      localStorage.setItem("notes", JSON.stringify(fetchedNotes));
    } catch (error) {
      console.error("Error fetching notes from server:", error);
    }
  };

  // Add a note
  const addNote = async (title, description, tag) => {
    const localNote = {
      _id: "6ae896515c6d38055864ed" + Date.now(),
      user: "6ada1a5dc318781dfd1985ac",
      title,
      description,
      tag: tag || "personal",
      date: new Date().toISOString(),
      __v: 0,
    };

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${host}/api/notes/addnote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token || "",
        },
        body: JSON.stringify({ title, description, tag }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const savedData = await response.json();
      const savedNote = savedData.note || savedData;

      const updatedNotes = notes.concat(savedNote);
      setNotes(updatedNotes);
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
    } catch (error) {
      console.error("Error adding note to backend:", error);
      // Fallback: server error/offline hone par local state + localStorage me save
      const updatedNotes = notes.concat(localNote);
      setNotes(updatedNotes);
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
    }
  };

  // Delete a note
  const deleteNote = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token || "",
        },
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
    } catch (error) {
      console.error("Error deleting note on backend:", error);
    }

    const updatedNotes = notes.filter((note) => note._id !== id);
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  };

  // Edit a note
  const editNote = async (id, title, description, tag) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token || "",
        },
        body: JSON.stringify({ title, description, tag }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
    } catch (error) {
      console.error("API error in editNote:", error);
    }

    const updatedNotes = notes.map((note) => {
      if (note._id === id) {
        return {
          ...note,
          title,
          description,
          tag,
        };
      }
      return note;
    });

    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  };

  return (
    <Notecontext.Provider
      value={{ notes, setNotes, getNotes, addNote, deleteNote, editNote }}
    >
      {props.children}
    </Notecontext.Provider>
  );
};

export default Notestate;