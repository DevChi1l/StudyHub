import { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from '../services/api';
import TaskItem from './TaskItem';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [filter, setFilter] = useState('all'); // all | active | completed
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const { data } = await getTasks();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  // Create a new task
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const { data } = await createTask(newTitle.trim());
      setTasks([data, ...tasks]);
      setNewTitle('');
    } catch (err) {
      setError('Failed to create task');
    }
  };

  // Toggle completion
  const handleToggle = async (id, completed) => {
    try {
      const { data } = await updateTask(id, { completed });
      setTasks(tasks.map((t) => (t._id === id ? data : t)));
    } catch (err) {
      setError('Failed to update task');
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  // Start editing
  const handleEdit = (task) => {
    setEditingTask(task._id);
    setEditTitle(task.title);
  };

  // Save edit
  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    try {
      const { data } = await updateTask(editingTask, { title: editTitle.trim() });
      setTasks(tasks.map((t) => (t._id === editingTask ? data : t)));
      setEditingTask(null);
      setEditTitle('');
    } catch (err) {
      setError('Failed to update task');
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  // Auto-clear errors
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <div id="task-list-page">
      <div className="page-header">
        <h1 className="page-header__title">📋 Task Manager</h1>
        <p className="page-header__subtitle">
          Stay organized — {tasks.filter((t) => !t.completed).length} tasks pending
        </p>
      </div>

      {/* Add Task Form */}
      <form className="add-form" onSubmit={handleCreate} id="add-task-form">
        <input
          className="form-input"
          type="text"
          placeholder="What needs to be done?"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          id="task-input"
          maxLength={200}
        />
        <button className="btn btn--primary" type="submit" id="add-task-btn" disabled={!newTitle.trim()}>
          ➕ Add Task
        </button>
      </form>

      {/* Filter Tabs */}
      <div className="filter-tabs" id="task-filters">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
            id={`filter-${f}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f === 'all' && ` (${tasks.length})`}
            {f === 'active' && ` (${tasks.filter((t) => !t.completed).length})`}
            {f === 'completed' && ` (${tasks.filter((t) => t.completed).length})`}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="task-list">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton skeleton--card" style={{ height: '56px', marginBottom: '8px' }} />
          ))}
        </div>
      )}

      {/* Task List */}
      {!loading && (
        <div className="task-list" id="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                {filter === 'completed' ? '🎯' : '📭'}
              </div>
              <div className="empty-state__text">
                {filter === 'completed' ? 'No completed tasks yet' : 'No tasks yet'}
              </div>
              <div className="empty-state__sub">
                {filter === 'all' ? 'Add your first task above!' : 'Keep working! 💪'}
              </div>
            </div>
          ) : (
            filteredTasks.map((task) =>
              editingTask === task._id ? (
                <form
                  key={task._id}
                  className="task-item"
                  onSubmit={handleSaveEdit}
                  style={{ gap: '8px' }}
                >
                  <input
                    className="task-item__edit-input"
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    autoFocus
                  />
                  <button className="btn btn--primary btn--sm" type="submit">Save</button>
                  <button
                    className="btn btn--secondary btn--sm"
                    type="button"
                    onClick={() => setEditingTask(null)}
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <TaskItem
                  key={task._id}
                  task={task}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              )
            )
          )}
        </div>
      )}

      {/* Error Toast */}
      {error && <div className="toast toast--error" id="task-error-toast">⚠️ {error}</div>}
    </div>
  );
};

export default TaskList;
