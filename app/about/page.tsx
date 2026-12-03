"use client";

import React, { useEffect, useContext } from "react";
import Navbar from "@/components/Navbar";
import Alerts from "@/components/Alert";
import Notecontext from "@/context/notes/Notecontext";
import { useAlert } from "@/context/alert/AlertContext";

export default function AboutPage() {
  const ctx = useContext(Notecontext);
  const { showAlert } = useAlert();

  useEffect(() => {
    showAlert("About page", "info");
  }, []);

  return (
    <>
      <Navbar />
      <Alerts />
      <div className="container my-3">
        <p>This is my about page</p>
      </div>
    </>
  );
}