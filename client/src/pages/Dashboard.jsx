import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTasks, getQuote } from '../services/api';

const Dashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [quote, setQuote] = useState({ quote: '', author: '' });
  const [loading, setLoading] = useState(true);
  const [quoteLoading, setQuoteLoading] = useState(true);

  // Get study time from localStorage
  const getSessions = () => {
    try {
      const saved = localStorage.getItem('studySessions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  const sessions = getSessions();
  const totalStudySeconds = sessions.reduce((sum, s) => sum + s.duration, 0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [tasksRes] = await Promise.all([getTasks()]);
      setTasks(tasksRes.data);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setLoading(false);
    }

    // Fetch quote separately (don't block dashboard)
    fetchQuote();
  };

  const fetchQuote = async () => {
    try {
      setQuoteLoading(true);
      const { data } = await getQuote();
      setQuote(data);
    } catch {
      setQuote({
        quote: 'The secret of getting ahead is getting started.',
        author: 'Mark Twain',
      });
    } finally {
      setQuoteLoading(false);
    }
  };

  const formatStudyTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins}m`;
  };

  // Compute stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div id="dashboard-page">
      <div className="page-header">
        <h1 className="page-header__title">👋 Welcome back, {user?.name || 'Student'}!</h1>
        <p className="page-header__subtitle">Here's your productivity overview for today</p>
      </div>

      {/* Motivational Quote */}
      <div className="quote-card" id="quote-card">
        {quoteLoading ? (
          <div style={{ opacity: 0.6 }}>Loading inspiration...</div>
        ) : (
          <>
            <div className="quote-card__text">"{quote.quote}"</div>
            <div className="quote-card__author">— {quote.author}</div>
          </>
        )}
        <button
          className="quote-card__refresh"
          onClick={fetchQuote}
          title="Get new quote"
          id="refresh-quote-btn"
        >
          🔄
        </button>
      </div>

      {/* Stat Cards */}
      {loading ? (
        <div className="stats-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton skeleton--card" style={{ height: '140px' }} />
          ))}
        </div>
      ) : (
        <div className="stats-grid" id="stats-grid">
          <div className="stat-card stat-card--total">
            <div className="stat-card__icon">📋</div>
            <div className="stat-card__value">{totalTasks}</div>
            <div className="stat-card__label">Total Tasks</div>
          </div>
          <div className="stat-card stat-card--completed">
            <div className="stat-card__icon">✅</div>
            <div className="stat-card__value">{completedTasks}</div>
            <div className="stat-card__label">Completed</div>
          </div>
          <div className="stat-card stat-card--pending">
            <div className="stat-card__icon">⏳</div>
            <div className="stat-card__value">{pendingTasks}</div>
            <div className="stat-card__label">Pending</div>
          </div>
          <div className="stat-card stat-card--study">
            <div className="stat-card__icon">📖</div>
            <div className="stat-card__value">{formatStudyTime(totalStudySeconds)}</div>
            <div className="stat-card__label">Study Time</div>
          </div>
        </div>
      )}

      {/* Dashboard Grid — Charts & Quick Actions */}
      <div className="dashboard-grid">
        {/* Analytics Chart */}
        <div className="card" id="analytics-chart">
          <div className="chart-title">📊 Task Analytics</div>
          <div className="bar-chart">
            <div className="bar-chart__bar">
              <div className="bar-chart__value">{totalTasks}</div>
              <div
                className="bar-chart__fill bar-chart__fill--primary"
                style={{ height: `${totalTasks > 0 ? Math.max((totalTasks / Math.max(totalTasks, 10)) * 100, 10) : 5}%` }}
              />
              <div className="bar-chart__label">Total</div>
            </div>
            <div className="bar-chart__bar">
              <div className="bar-chart__value">{completedTasks}</div>
              <div
                className="bar-chart__fill bar-chart__fill--success"
                style={{ height: `${totalTasks > 0 ? Math.max((completedTasks / Math.max(totalTasks, 10)) * 100, 5) : 5}%` }}
              />
              <div className="bar-chart__label">Done</div>
            </div>
            <div className="bar-chart__bar">
              <div className="bar-chart__value">{pendingTasks}</div>
              <div
                className="bar-chart__fill bar-chart__fill--warning"
                style={{ height: `${totalTasks > 0 ? Math.max((pendingTasks / Math.max(totalTasks, 10)) * 100, 5) : 5}%` }}
              />
              <div className="bar-chart__label">Pending</div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-md)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Completion Rate: <strong style={{ color: 'var(--success)' }}>{completionRate}%</strong>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card" id="quick-actions">
          <div className="chart-title">⚡ Quick Actions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <Link to="/tasks" className="btn btn--primary" style={{ justifyContent: 'flex-start' }}>
              ✅ Manage Tasks
            </Link>
            <Link to="/notes" className="btn btn--secondary" style={{ justifyContent: 'flex-start' }}>
              📝 Write a Note
            </Link>
            <Link to="/timer" className="btn btn--secondary" style={{ justifyContent: 'flex-start' }}>
              ⏱️ Start Study Timer
            </Link>
          </div>

          {/* Recent Tasks Preview */}
          {tasks.length > 0 && (
            <div style={{ marginTop: 'var(--space-lg)' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 'var(--space-sm)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Recent Tasks
              </div>
              {tasks.slice(0, 3).map((task) => (
                <div
                  key={task._id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 0',
                    borderBottom: '1px solid var(--border-color)',
                    fontSize: '0.9rem',
                  }}
                >
                  <span>{task.completed ? '✅' : '⬜'}</span>
                  <span style={{
                    textDecoration: task.completed ? 'line-through' : 'none',
                    color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {task.title}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
