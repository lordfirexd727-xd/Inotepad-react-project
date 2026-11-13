"use client";

import React, { useContext } from "react";
import Navbar from "@/components/Navbar";
import Notecontext from "@/context/notes/Notecontext";

export default function AboutPage() {
  const ctx = useContext(Notecontext);

  return (
    <>
      <Navbar />
      <div className="container my-3">
        <p>This is my about page </p>
      </div>
    </>
  );
}