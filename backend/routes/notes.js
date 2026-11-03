const express = require("express");
const router = require("express").Router();
const fetchuser = require("../Middleware/fetchuser");
const Notes = require("../models/Note");
const { body, validationResult } = require("express-validator");
const Note = require("../models/Note");

router.get("/fetchallnotes", fetchuser, async (req, res) => {
  try {
    const notes = await Notes.find({ user: req.user.id });
    res.json(notes);
  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

// route:2 add a new note using: Post "/api/auth/addnote"
router.post(
  "/addnote",
  fetchuser,
  [
    body("title")
      .trim()
      .isLength({ min: 3 })
      .withMessage("Name must be at least 3 characters"),

    body("description").isLength({ min: 6 }).withMessage("description "),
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

      const note = new Notes({
        title,
        description,
        tag,
        user: req.user.id,
      });

      const savenote = await note.save();
      res.json(savenote);
    } catch (error) {
      console.error("Login error:", error.message);

      return res.status(500).json({
        error: "Internal server error",
      });
    }
  },
);
// route:3 updating an exusting note using: Post "/api/auth/updatenote"

router.put("/updatenote/:id", fetchuser, async (req, res) => {
  try {
    const { title, description, tag } = req.body;

    const newnote = {};

    if (title) newnote.title = title;
    if (description) newnote.description = description;
    if (tag) newnote.tag = tag;

    // Find note and check ownership
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).send("Note not found");
    }

    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("Not allowed");
    }

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { $set: newnote },
      { new: true },
    );

    res.json(updatedNote);
  } catch (error) {
    console.error("Update note error:", error.message);

    res.status(500).json({
      error: "Internal server error",
    });
  }
});

// route:4 deleting an existing note using: DELETE "/api/auth/deletenote"

router.delete("/deletenote/:id", fetchuser, async (req, res) => {
  try {
    // Find note and check ownership
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).send("Note not found");
    }
    // ALlow deletion only if user owns this note

    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("Not allowed");
    }

    const updatedNote = await Note.findByIdAndDelete(
      req.params.id
    );

    res.json({ success: "Note has been deleted", note: updatedNote });
  } catch (error) {
    console.error("Update note error:", error.message);

    res.status(500).json({
      error: "Internal server error",
    });
  }
});

module.exports = router;
