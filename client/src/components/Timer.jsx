import { useState, useEffect, useRef } from 'react';

const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('studySessions');
    return saved ? JSON.parse(saved) : [];
  });
  const intervalRef = useRef(null);

  // Timer logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  // Save sessions to localStorage
  useEffect(() => {
    localStorage.setItem('studySessions', JSON.stringify(sessions));
  }, [sessions]);

  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => setIsRunning(true);

  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    // Save session if there was time
    if (seconds > 0) {
      const newSession = {
        id: Date.now(),
        duration: seconds,
        date: new Date().toISOString(),
      };
      setSessions([newSession, ...sessions.slice(0, 19)]); // Keep last 20
    }
    setIsRunning(false);
    setSeconds(0);
  };

  const handleClearSessions = () => {
    setSessions([]);
    localStorage.removeItem('studySessions');
  };

  // Calculate total study time
  const totalStudyTime = sessions.reduce((sum, s) => sum + s.duration, 0);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div id="timer-page">
      <div className="page-header" style={{ textAlign: 'center' }}>
        <h1 className="page-header__title">⏱️ Study Timer</h1>
        <p className="page-header__subtitle">
          Track your study sessions — Total: {formatTime(totalStudyTime)}
        </p>
      </div>

      <div className="timer-container">
        {/* Timer Display */}
        <div className={`timer-display ${isRunning ? 'timer--running' : ''}`} id="timer-display">
          <div className="timer-ring" />
          <div
            className="timer-ring timer-ring--progress"
            style={{
              transform: `rotate(${(seconds % 60) * 6}deg)`,
              borderTopColor: isRunning ? 'var(--primary)' : 'var(--text-muted)',
              borderRightColor: seconds % 60 > 15 ? (isRunning ? 'var(--primary)' : 'var(--text-muted)') : 'transparent',
            }}
          />
          <div className="timer-ring timer-ring--pulse" />
          <div style={{ textAlign: 'center' }}>
            <div className="timer-time" id="timer-time">{formatTime(seconds)}</div>
            <div className="timer-label">
              {isRunning ? '🔴 Studying...' : seconds > 0 ? '⏸️ Paused' : '⏳ Ready'}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="timer-controls" id="timer-controls">
          {!isRunning ? (
            <button className="btn btn--primary" onClick={handleStart} id="timer-start-btn">
              ▶️ {seconds > 0 ? 'Resume' : 'Start'}
            </button>
          ) : (
            <button className="btn btn--secondary" onClick={handlePause} id="timer-pause-btn">
              ⏸️ Pause
            </button>
          )}
          <button
            className="btn btn--danger"
            onClick={handleReset}
            disabled={seconds === 0 && !isRunning}
            id="timer-reset-btn"
          >
            🔄 Reset & Save
          </button>
        </div>

        {/* Session History */}
        {sessions.length > 0 && (
          <div className="timer-sessions card" id="session-history">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
              <div className="timer-sessions__title">📚 Session History</div>
              <button
                className="btn btn--ghost btn--sm"
                onClick={handleClearSessions}
                id="clear-sessions-btn"
              >
                🗑️ Clear All
              </button>
            </div>
            {sessions.map((session) => (
              <div className="session-item" key={session.id}>
                <span>{formatDate(session.date)}</span>
                <span className="session-item__duration">{formatTime(session.duration)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Timer;
