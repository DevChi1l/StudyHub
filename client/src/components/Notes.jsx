import { useState, useEffect } from 'react';
import { getNotes, createNote, updateNote, deleteNote } from '../services/api';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [newContent, setNewContent] = useState('');
  const [editingNote, setEditingNote] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const { data } = await getNotes();
      setNotes(data);
    } catch (err) {
      setError('Failed to load notes. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    try {
      const { data } = await createNote(newContent.trim());
      setNotes([data, ...notes]);
      setNewContent('');
      setShowForm(false);
    } catch (err) {
      setError('Failed to create note');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setNotes(notes.filter((n) => n._id !== id));
    } catch (err) {
      setError('Failed to delete note');
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note._id);
    setEditContent(note.content);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editContent.trim()) return;

    try {
      const { data } = await updateNote(editingNote, { content: editContent.trim() });
      setNotes(notes.map((n) => (n._id === editingNote ? data : n)));
      setEditingNote(null);
      setEditContent('');
    } catch (err) {
      setError('Failed to update note');
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <div id="notes-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-header__title">📝 Notes</h1>
          <p className="page-header__subtitle">
            {notes.length} {notes.length === 1 ? 'note' : 'notes'} saved
          </p>
        </div>
        <button
          className="btn btn--primary"
          onClick={() => setShowForm(!showForm)}
          id="new-note-btn"
        >
          {showForm ? '✕ Cancel' : '➕ New Note'}
        </button>
      </div>

      {/* New Note Form */}
      {showForm && (
        <form
          className="card"
          onSubmit={handleCreate}
          style={{ marginBottom: 'var(--space-xl)', animation: 'fadeScale 0.3s ease' }}
          id="add-note-form"
        >
          <textarea
            className="form-input form-textarea"
            placeholder="Write your note here..."
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            autoFocus
            id="note-input"
            rows={4}
            maxLength={2000}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-md)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {newContent.length}/2000
            </span>
            <button className="btn btn--primary" type="submit" disabled={!newContent.trim()} id="save-note-btn">
              💾 Save Note
            </button>
          </div>
        </form>
      )}

      {/* Loading */}
      {loading && (
        <div className="notes-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton skeleton--card" style={{ height: '180px' }} />
          ))}
        </div>
      )}

      {/* Notes Grid */}
      {!loading && (
        <div className="notes-grid" id="notes-grid">
          {notes.length === 0 ? (
            <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
              <div className="empty-state__icon">📒</div>
              <div className="empty-state__text">No notes yet</div>
              <div className="empty-state__sub">Click "New Note" to get started!</div>
            </div>
          ) : (
            notes.map((note) => (
              <div className="note-card" key={note._id} id={`note-${note._id}`}>
                {editingNote === note._id ? (
                  <form onSubmit={handleSaveEdit}>
                    <textarea
                      className="note-card__edit-textarea"
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      autoFocus
                      maxLength={2000}
                    />
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="btn btn--primary btn--sm" type="submit">Save</button>
                      <button
                        className="btn btn--secondary btn--sm"
                        type="button"
                        onClick={() => setEditingNote(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="note-card__content">{note.content}</div>
                    <div className="note-card__footer">
                      <span className="note-card__date">{formatDate(note.createdAt)}</span>
                      <div className="note-card__actions">
                        <button
                          className="btn btn--ghost btn--icon"
                          onClick={() => handleEdit(note)}
                          title="Edit note"
                        >
                          ✏️
                        </button>
                        <button
                          className="btn btn--ghost btn--icon"
                          onClick={() => handleDelete(note._id)}
                          title="Delete note"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {error && <div className="toast toast--error">⚠️ {error}</div>}
    </div>
  );
};

export default Notes;
