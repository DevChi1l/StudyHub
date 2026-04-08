import { NavLink } from 'react-router-dom';

const Sidebar = ({ isOpen, onClose, user, onLogout }) => {
  const navItems = [
    { path: '/', icon: '📊', label: 'Dashboard' },
    { path: '/tasks', icon: '✅', label: 'Tasks' },
    { path: '/notes', icon: '📝', label: 'Notes' },
    { path: '/timer', icon: '⏱️', label: 'Study Timer' },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay ${isOpen ? 'sidebar-overlay--visible' : ''}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`} id="sidebar">
        <div className="sidebar__logo">
          <div className="sidebar__logo-icon">🎓</div>
          <div className="sidebar__logo-text">
            StudyHub
            <span>Productivity Dashboard</span>
          </div>
        </div>

        <nav className="sidebar__nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'active' : ''}`
              }
              onClick={onClose}
              end={item.path === '/'}
              id={`nav-${item.label.toLowerCase().replace(/\s/g, '-')}`}
            >
              <span className="sidebar__link-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User Profile & Logout */}
        {user && (
          <div className="sidebar__user-section" id="sidebar-user">
            <div className="sidebar__user-info">
              <div className="sidebar__user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="sidebar__user-details">
                <div className="sidebar__user-name">{user.name}</div>
                <div className="sidebar__user-email">{user.email}</div>
              </div>
            </div>
            <button
              className="btn btn--danger btn--sm sidebar__logout-btn"
              onClick={onLogout}
              id="logout-btn"
            >
              🚪 Logout
            </button>
          </div>
        )}

        <div className="sidebar__footer">
          © 2026 StudyHub — VIT Project
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
