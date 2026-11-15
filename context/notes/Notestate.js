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
  
]
const [notes, setNotes] = useState(notesinit);
    return (
    <Notecontext.Provider value={{ notes, setNotes }}>
        {props.children}
    </Notecontext.Provider>
    )
 }
 export default Notestate;
