const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import route modules
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const noteRoutes = require('./routes/noteRoutes');
const quoteRoutes = require('./routes/quoteRoutes');

// Import controllers to toggle DB mode
const taskController = require('./controllers/taskController');
const noteController = require('./controllers/noteController');

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──
app.use(cors());
app.use(express.json());

// ── Routes ──
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/quotes', quoteRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Start Server ──
const startServer = async () => {
  // Attempt MongoDB connection
  const dbConnected = await connectDB();

  // If DB not available, switch controllers to in-memory mode
  if (!dbConnected) {
    taskController.setUseDB(false);
    noteController.setUseDB(false);
  }

  app.listen(PORT, () => {
    console.log(`\n🚀 Server running on http://localhost:${PORT}`);
    console.log(`📦 Storage: ${dbConnected ? 'MongoDB' : 'In-Memory'}\n`);
  });
};

startServer();
