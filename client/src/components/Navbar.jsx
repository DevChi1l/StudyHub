import { useLocation } from 'react-router-dom';

const Navbar = ({ darkMode, setDarkMode, sidebarOpen, setSidebarOpen, user }) => {
  const location = useLocation();

  // Derive page title from route
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard';
      case '/tasks': return 'Task Manager';
      case '/notes': return 'Notes';
      case '/timer': return 'Study Timer';
      default: return 'Dashboard';
    }
  };

  return (
    <nav className="navbar" id="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          className="hamburger"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          id="hamburger-toggle"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? '✕' : '☰'}
        </button>
        <h1 className="navbar__title">{getPageTitle()}</h1>
      </div>

      <div className="navbar__actions">
        {user && (
          <div className="navbar__user" id="navbar-user">
            <span className="navbar__user-avatar">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <span className="navbar__user-name">{user.name}</span>
          </div>
        )}
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          id="theme-toggle"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle theme"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
