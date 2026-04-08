import { useState } from 'react';
import { loginUser, registerUser } from '../services/api';

const Login = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let response;
      if (isRegister) {
        if (!name.trim()) {
          setError('Name is required');
          setLoading(false);
          return;
        }
        response = await registerUser(name.trim(), email.trim(), password);
      } else {
        response = await loginUser(email.trim(), password);
      }

      const { token, _id, name: userName, email: userEmail } = response.data;

      // Store token and user info
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ _id, name: userName, email: userEmail }));

      // Notify App component
      onLogin({ _id, name: userName, email: userEmail });
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left side — branding */}
        <div className="login-hero">
          <div className="login-hero__icon">🎓</div>
          <h1 className="login-hero__title">StudyHub</h1>
          <p className="login-hero__subtitle">
            Your personal productivity dashboard for academic success
          </p>
          <div className="login-hero__features">
            <div className="login-hero__feature">✅ Manage Tasks</div>
            <div className="login-hero__feature">📝 Take Notes</div>
            <div className="login-hero__feature">⏱️ Track Study Time</div>
            <div className="login-hero__feature">📊 View Analytics</div>
          </div>
        </div>

        {/* Right side — form */}
        <div className="login-form-section">
          <h2 className="login-form__title">
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="login-form__subtitle">
            {isRegister
              ? 'Sign up to start tracking your productivity'
              : 'Log in to your StudyHub account'}
          </p>

          {error && (
            <div className="login-error" id="auth-error">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} id="auth-form">
            {isRegister && (
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name</label>
                <input
                  className="form-input"
                  type="text"
                  id="name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <input
                className="form-input"
                type="email"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input
                className="form-input"
                type="password"
                id="password"
                placeholder={isRegister ? 'Min 6 characters' : 'Enter your password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
              />
            </div>

            <button
              className="btn btn--primary login-btn"
              type="submit"
              disabled={loading}
              id="auth-submit-btn"
            >
              {loading
                ? '⏳ Please wait...'
                : isRegister
                  ? '🚀 Create Account'
                  : '🔓 Log In'}
            </button>
          </form>

          <div className="login-toggle">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}
            <button
              className="login-toggle__btn"
              onClick={() => {
                setIsRegister(!isRegister);
                setError('');
              }}
              id="toggle-auth-mode"
            >
              {isRegister ? 'Log In' : 'Sign Up'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
