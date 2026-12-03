"use client";
import React, { useEffect } from "react";
import { useAlert } from "@/context/alert/AlertContext";

const About = () => {
  const { showAlert } = useAlert();

  useEffect(() => {
    showAlert("About page", "info");
  }, []);

  return (
    <div className="container my-4">
      this is about page
    </div>
  );
};

export default About;