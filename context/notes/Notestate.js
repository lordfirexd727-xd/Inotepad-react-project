"use client"
import React, { useState } from "react";
import Notecontext from "@/context/notes/Notecontext"
const Notestate = (props) => {
    return (
    <Notecontext.Provider value={{}}>
        {props.children}
    </Notecontext.Provider>
    )
 }
 export default Notestate;
