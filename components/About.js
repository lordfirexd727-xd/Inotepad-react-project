"use client";
import React from "react";

const About = ({ mode = "light" }) => {
  const isDark = mode === "black";

  const items = [
    {
      id: "one",
      title: "What is iNotepad?",
      content:
        "iNotepad is a personal note-taking web app where you can create, view, edit, and delete notes with titles, descriptions, and tags. Each user's notes stay tied to their own account so your workspace stays organized and private.",
    },
    {
      id: "two",
      title: "Key Features & Feedback",
      content:
        "iNotepad includes user signup, login, and logout with token-based authentication, a clean modal to edit existing notes, and a global alert system that gives immediate visual feedback on every action and error.",
    },
    {
      id: "three",
      title: "Technology & Architecture",
      content:
        "Built with Next.js (App Router), Bootstrap, and React Context on the frontend alongside Node.js, Express, and MongoDB on the backend. It connects RESTful authentication and notes APIs with safe response handling and state management.",
    },
    {
      id: "creator",
      title: "About Kunal Kashyap",
      content:
        "Created by Kunal Kashyap, a student and full-stack web developer building practical web apps and browser tools with HTML, CSS, JavaScript, React, Next.js, Node.js, Express, and MongoDB. Along with coding, Kunal values structured daily routines, martial arts, and calm, consistent execution.",
    },
  ];

  return (
    <div
      className="container my-5"
      style={{
        backgroundColor: isDark ? "#212529" : "#ffffff",
        color: isDark ? "#ffffff" : "#212529",
        minHeight: "70vh",
        padding: "24px",
        borderRadius: "12px",
      }}
    >
      <h1 className="text-center mb-3">About iNotepad</h1>

      <p className="text-center mb-4">
        Keep your thoughts, ideas, and notes organized in one place.
      </p>

      <div className="accordion" id="iNotepadAccordion">
        {items.map((item, index) => (
          <div
            className="accordion-item"
            key={item.id}
            style={{
              backgroundColor: isDark ? "#212529" : "#ffffff",
              color: isDark ? "#ffffff" : "#212529",
            }}
          >
            <h2 className="accordion-header">
              <button
                className={`accordion-button ${
                  index !== 0 ? "collapsed" : ""
                }`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#inotepad-${item.id}`}
                aria-expanded={index === 0}
                aria-controls={`inotepad-${item.id}`}
                style={{
                  backgroundColor: isDark ? "#343a40" : "#f8f9fa",
                  color: isDark ? "#ffffff" : "#212529",
                }}
              >
                {item.title}
              </button>
            </h2>

            <div
              id={`inotepad-${item.id}`}
              className={`accordion-collapse collapse ${
                index === 0 ? "show" : ""
              }`}
              data-bs-parent="#iNotepadAccordion"
            >
              <div className="accordion-body">{item.content}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;