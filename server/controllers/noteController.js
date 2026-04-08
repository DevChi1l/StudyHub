const Note = require('../models/Note');

// ── In-memory fallback store ──
let memoryNotes = [];
let nextId = 1;
let useDB = true;

const setUseDB = (val) => { useDB = val; };
const genId = () => String(nextId++);

// ── GET /api/notes ──
const getNotes = async (req, res) => {
  try {
    if (useDB) {
      // Only return notes belonging to the logged-in user
      const notes = await Note.find({ userId: req.user._id }).sort({ createdAt: -1 });
      return res.json(notes);
    }
    const userNotes = memoryNotes.filter((n) => n.userId === String(req.user._id));
    res.json(userNotes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── POST /api/notes ──
const createNote = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Note content is required' });
    }

    if (useDB) {
      const note = await Note.create({ content: content.trim(), userId: req.user._id });
      return res.status(201).json(note);
    }

    const note = {
      _id: genId(),
      content: content.trim(),
      userId: String(req.user._id),
      createdAt: new Date().toISOString(),
    };
    memoryNotes.unshift(note);
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── PUT /api/notes/:id ──
const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    if (useDB) {
      const note = await Note.findOneAndUpdate(
        { _id: id, userId: req.user._id },
        { ...(content !== undefined && { content }) },
        { new: true, runValidators: true }
      );
      if (!note) return res.status(404).json({ message: 'Note not found' });
      return res.json(note);
    }

    const idx = memoryNotes.findIndex((n) => n._id === id && n.userId === String(req.user._id));
    if (idx === -1) return res.status(404).json({ message: 'Note not found' });
    if (content !== undefined) memoryNotes[idx].content = content;
    res.json(memoryNotes[idx]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── DELETE /api/notes/:id ──
const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    if (useDB) {
      const note = await Note.findOneAndDelete({ _id: id, userId: req.user._id });
      if (!note) return res.status(404).json({ message: 'Note not found' });
      return res.json({ message: 'Note deleted' });
    }

    const idx = memoryNotes.findIndex((n) => n._id === id && n.userId === String(req.user._id));
    if (idx === -1) return res.status(404).json({ message: 'Note not found' });
    memoryNotes.splice(idx, 1);
    res.json({ message: 'Note deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getNotes, createNote, updateNote, deleteNote, setUseDB };
