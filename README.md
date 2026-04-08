# 🎓 StudyHub — Smart Student Productivity Dashboard

A full-stack web application that helps students manage their academic productivity efficiently. Built with **React**, **Node.js**, **Express.js**, and **MongoDB** (with in-memory fallback).

---

## 🚀 Features

- **📋 Task Management** — Create, edit, complete, and delete tasks with real-time updates
- **📝 Notes** — Write, edit, and organize notes in a beautiful card grid layout
- **⏱️ Study Timer** — Track study sessions with start/pause/reset and session history
- **📊 Dashboard** — View productivity stats, analytics charts, and motivational quotes
- **🌙 Dark Mode** — Toggle between light and dark themes (persisted in localStorage)
- **📱 Responsive** — Works seamlessly on desktop, tablet, and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19 (Vite), React Router, Axios |
| **Backend** | Node.js, Express.js 5 |
| **Database** | MongoDB with Mongoose (optional, in-memory fallback) |
| **Styling** | Vanilla CSS with custom properties |
| **API** | ZenQuotes API for motivational quotes |

---

## 📂 Project Structure

```
project-root/
├── client/                     (React Frontend)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx      — Top navigation bar with dark mode toggle
│   │   │   ├── Sidebar.jsx     — Side navigation menu
│   │   │   ├── TaskList.jsx    — Task management with CRUD operations
│   │   │   ├── TaskItem.jsx    — Individual task component
│   │   │   ├── Notes.jsx       — Notes management grid
│   │   │   └── Timer.jsx       — Study timer with session tracking
│   │   ├── pages/
│   │   │   └── Dashboard.jsx   — Main dashboard with stats & analytics
│   │   ├── services/
│   │   │   └── api.js          — Centralized API service (Axios)
│   │   ├── App.jsx             — Root component with routing
│   │   ├── main.jsx            — Entry point
│   │   └── index.css           — Complete design system
│   ├── index.html
│   └── package.json
│
├── server/                     (Node.js Backend)
│   ├── config/
│   │   └── db.js               — MongoDB connection helper
│   ├── models/
│   │   ├── Task.js             — Task schema (Mongoose)
│   │   └── Note.js             — Note schema (Mongoose)
│   ├── controllers/
│   │   ├── taskController.js   — Task CRUD logic
│   │   ├── noteController.js   — Note CRUD logic
│   │   └── quoteController.js  — Motivational quotes proxy
│   ├── routes/
│   │   ├── taskRoutes.js       — Task API routes
│   │   ├── noteRoutes.js       — Note API routes
│   │   └── quoteRoutes.js      — Quote API route
│   ├── server.js               — Express server entry point
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup & Installation

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **MongoDB** (optional — app works without it using in-memory storage)

### 1. Clone & Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Start MongoDB (Optional)

If you have MongoDB installed:
```bash
mongod
```
Database name: `student_dashboard` (auto-created on first use)

### 3. Start the Application

**Terminal 1 — Backend:**
```bash
cd server
npm start
```
Server runs on `http://localhost:5000`

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```
Client runs on `http://localhost:5173`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Fetch all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/notes` | Fetch all notes |
| POST | `/api/notes` | Create a new note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/quotes` | Fetch a random motivational quote |
| GET | `/api/health` | Health check |

---

## 🔧 Technical Concepts Demonstrated

- **ES6+** — Arrow functions, destructuring, template literals, async/await
- **React Hooks** — useState, useEffect, useRef
- **React Router** — Client-side routing with NavLink and Routes
- **Axios** — HTTP client for API calls (AJAX)
- **Express Middleware** — CORS, express.json()
- **MongoDB/Mongoose** — Schema validation, CRUD operations
- **LocalStorage** — Theme preference, timer sessions
- **Responsive Design** — CSS Grid, Flexbox, media queries
- **CSS Custom Properties** — Theming and dark mode
- **Component Architecture** — Reusable, modular components

---

## 🎨 Design Features

- Glassmorphism card design
- Gradient accents and smooth transitions
- Dark/light theme with CSS custom properties
- Responsive sidebar that collapses on mobile
- Micro-animations and hover effects
- Loading skeletons and error toasts

---

## 📄 License

This project is built for academic purposes as part of the VIT Web Technologies course.

---

*Built with ❤️ using React + Node.js*
