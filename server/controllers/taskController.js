const Task = require('../models/Task');

// ── In-memory fallback store ──
let memoryTasks = [];
let nextId = 1;
let useDB = true;

const setUseDB = (val) => { useDB = val; };

// Helper: generate a simple ID for in-memory mode
const genId = () => String(nextId++);

// ── GET /api/tasks ──
const getTasks = async (req, res) => {
  try {
    if (useDB) {
      // Only return tasks belonging to the logged-in user
      const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 });
      return res.json(tasks);
    }
    // In-memory: filter by userId
    const userTasks = memoryTasks.filter((t) => t.userId === String(req.user._id));
    res.json(userTasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── POST /api/tasks ──
const createTask = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Task title is required' });
    }

    if (useDB) {
      const task = await Task.create({ title: title.trim(), userId: req.user._id });
      return res.status(201).json(task);
    }

    const task = {
      _id: genId(),
      title: title.trim(),
      completed: false,
      userId: String(req.user._id),
      createdAt: new Date().toISOString(),
    };
    memoryTasks.unshift(task);
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── PUT /api/tasks/:id ──
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    if (useDB) {
      // Only update if this task belongs to the user
      const task = await Task.findOneAndUpdate(
        { _id: id, userId: req.user._id },
        { ...(title !== undefined && { title }), ...(completed !== undefined && { completed }) },
        { new: true, runValidators: true }
      );
      if (!task) return res.status(404).json({ message: 'Task not found' });
      return res.json(task);
    }

    const idx = memoryTasks.findIndex((t) => t._id === id && t.userId === String(req.user._id));
    if (idx === -1) return res.status(404).json({ message: 'Task not found' });
    if (title !== undefined) memoryTasks[idx].title = title;
    if (completed !== undefined) memoryTasks[idx].completed = completed;
    res.json(memoryTasks[idx]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── DELETE /api/tasks/:id ──
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (useDB) {
      // Only delete if this task belongs to the user
      const task = await Task.findOneAndDelete({ _id: id, userId: req.user._id });
      if (!task) return res.status(404).json({ message: 'Task not found' });
      return res.json({ message: 'Task deleted' });
    }

    const idx = memoryTasks.findIndex((t) => t._id === id && t.userId === String(req.user._id));
    if (idx === -1) return res.status(404).json({ message: 'Task not found' });
    memoryTasks.splice(idx, 1);
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask, setUseDB };
