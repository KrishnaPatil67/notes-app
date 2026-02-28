import express from "express";
import Note from "../models/note.model.js";
import fs from "fs";

const router = express.Router();

// CREATE NOTE
router.post("/notes", async (req, res) => {
  try {
    const note = await Note.create(req.body);

    fs.appendFile(
      "activity.log",
      `[${new Date().toISOString()}] NOTE_CREATED - Title: ${note.title}\n`,
      () => {}
    );

    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET NOTES
router.get("/notes", async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE NOTE
router.delete("/notes/:id", async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);

    fs.appendFile(
      "activity.log",
      `[${new Date().toISOString()}] NOTE_DELETED - Title: ${note.title}\n`,
      () => {}
    );

    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// EXPORT NOTES
router.get("/export", async (req, res) => {
  try {
    const notes = await Note.find();

    let content = "";

    notes.forEach((note) => {
      content += `Title: ${note.title}\n`;
      content += `Content: ${note.content}\n`;
      content += `Created At: ${note.createdAt}\n`;
      content += `--------------------------------\n`;
    });

    fs.writeFileSync("notes.txt", content);

    res.download("notes.txt");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;