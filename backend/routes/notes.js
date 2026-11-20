const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const fetchuser = require("../Middleware/fetchuser");
const Note = require("../models/Note");
const { body, validationResult } = require("express-validator");

// Route 1: Fetch all notes using GET "/api/notes/fetchallnotes" (Login required)
router.get("/fetchallnotes", fetchuser, async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id });
    res.json(notes);
  } catch (error) {
    console.error("Fetch notes error:", error.message);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

// Route 2: Add a new note using POST "/api/notes/addnote" (Login required)
router.post(
  "/addnote",
  fetchuser,
  [
    body("title")
      .trim()
      .isLength({ min: 3 })
      .withMessage("Title must be at least 3 characters"),
    body("description")
      .trim()
      .isLength({ min: 6 })
      .withMessage("Description must be at least 6 characters"),
  ],
  async (req, res) => {
    try {
      const { title, description, tag } = req.body;
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          errors: errors.array(),
        });
      }

      const note = new Note({
        title,
        description,
        tag: tag && tag.trim() ? tag.trim() : "General",
        user: req.user.id,
      });

      const savedNote = await note.save();
      res.json(savedNote);
    } catch (error) {
      console.error("Add note error:", error.message);
      return res.status(500).json({
        error: "Internal server error",
      });
    }
  }
);

// Route 3: Update an existing note using PUT "/api/notes/updatenote/:id" (Login required)
router.put("/updatenote/:id", fetchuser, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid note ID" });
    }

    const { title, description, tag } = req.body;
    const newNote = {};

    if (title) newNote.title = title;
    if (description) newNote.description = description;
    if (tag) newNote.tag = tag;

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    if (note.user.toString() !== req.user.id) {
      return res.status(401).json({ error: "Not allowed" });
    }

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { $set: newNote },
      { new: true }
    );

    res.json(updatedNote);
  } catch (error) {
    console.error("Update note error:", error.message);
    res.status(500).json({
      error: "Internal server error",
    });
  }
});

// Route 4: Delete an existing note using DELETE "/api/notes/deletenote/:id" (Login required)
router.delete("/deletenote/:id", fetchuser, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid note ID" });
    }

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    if (note.user.toString() !== req.user.id) {
      return res.status(401).json({ error: "Not allowed" });
    }

    const deletedNote = await Note.findByIdAndDelete(req.params.id);

    res.json({ success: "Note has been deleted", note: deletedNote });
  } catch (error) {
    console.error("Delete note error:", error.message);
    res.status(500).json({
      error: "Internal server error",
    });
  }
});

module.exports = router;