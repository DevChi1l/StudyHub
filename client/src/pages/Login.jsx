import { useState } from 'react';
import { loginUser, registerUser } from '../services/api';
import {
  GraduationCap,
  CheckSquare,
  StickyNote,
  Timer,
  BarChart3,
  LogIn,
  Rocket,
  User,
  Mail,
  Lock,
} from 'lucide-react';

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
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ _id, name: userName, email: userEmail }));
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
          <div className="login-hero__icon">
            <GraduationCap size={56} />
          </div>
          <h1 className="login-hero__title">StudyHub</h1>
          <p className="login-hero__subtitle">
            Your personal productivity dashboard for academic success
          </p>
          <div className="login-hero__features">
            <div className="login-hero__feature"><CheckSquare size={16} style={{ marginRight: 8 }} /> Manage Tasks</div>
            <div className="login-hero__feature"><StickyNote size={16} style={{ marginRight: 8 }} /> Take Notes</div>
            <div className="login-hero__feature"><Timer size={16} style={{ marginRight: 8 }} /> Track Study Time</div>
            <div className="login-hero__feature"><BarChart3 size={16} style={{ marginRight: 8 }} /> View Analytics</div>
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
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} id="auth-form">
            {isRegister && (
              <div className="form-group">
                <label className="form-label" htmlFor="name">
                  <User size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  Full Name
                </label>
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
              <label className="form-label" htmlFor="email">
                <Mail size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                Email
              </label>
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
              <label className="form-label" htmlFor="password">
                <Lock size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                Password
              </label>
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
                ? 'Please wait...'
                : isRegister
                  ? <><Rocket size={18} /> Create Account</>
                  : <><LogIn size={18} /> Log In</>}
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
