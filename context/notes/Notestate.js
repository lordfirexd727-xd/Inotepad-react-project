"use client";
import React, { useState, useEffect } from "react";
import Notecontext from "@/context/notes/Notecontext";

const Notestate = (props) => {
  const host =
    process.env.NEXT_PUBLIC_API_URL ||
    "https://inotepad-react-project-1.onrender.com";

  const [notes, setNotes] = useState([]);

  // Fetch all notes from backend
  const getNotes = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await fetch(`${host}/api/notes/fetchallnotes`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
      });

      if (!response.ok) {
        console.error("Failed to fetch notes:", response.status);
        return;
      }

      const data = await response.json();
      const fetchedNotes = Array.isArray(data) ? data : data.notes || [];
      setNotes(fetchedNotes);
      localStorage.setItem("notes", JSON.stringify(fetchedNotes));
    } catch (error) {
      console.error("Error fetching notes from server:", error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      getNotes();
    } else {
      try {
        const savedNotes = localStorage.getItem("notes");
        if (savedNotes) setNotes(JSON.parse(savedNotes));
      } catch (error) {
        console.error("Error loading from localStorage:", error);
      }
    }
  }, []);

  // Add a note
  const addNote = async (title, description, tag) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${host}/api/notes/addnote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token || "",
        },
        body: JSON.stringify({
          title,
          description,
          tag: tag && tag.trim() ? tag.trim() : "General",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        console.error("Add note failed:", response.status, data);
        return;
      }

      const savedNote = data.note || data;
      const updatedNotes = notes.concat(savedNote);
      setNotes(updatedNotes);
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
    } catch (error) {
      console.error("Network error adding note to backend:", error);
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

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        console.error("Delete note failed:", response.status, data);
        return;
      }

      const updatedNotes = notes.filter((note) => note._id !== id);
      setNotes(updatedNotes);
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
    } catch (error) {
      console.error("Error deleting note on backend:", error);
    }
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

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        console.error("Edit note failed:", response.status, data);
        return;
      }

      const updatedNoteFromServer = data._id ? data : null;
      const updatedNotes = notes.map((note) => {
        if (note._id === id) {
          return updatedNoteFromServer || { ...note, title, description, tag };
        }
        return note;
      });

      setNotes(updatedNotes);
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
    } catch (error) {
      console.error("API error in editNote:", error);
    }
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
