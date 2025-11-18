// ========================================
// ENHANCED LOGIN COMPONENT
// File: src/pages/Login.jsx
// ========================================
// Copy this entire code into your Login.jsx file

import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { login as loginAPI } from '../api/authService';
import '../styles/Auth.css';

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await loginAPI(formData);

      login(
        {
          id: response.id,
          username: response.username,
          email: response.email,
          role: response.role,
        },
        response.token
      );

      if (response.role === 'TEACHER') {
        navigate('/teacher/dashboard');
      } else if (response.role === 'STUDENT') {
        navigate('/student/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '70px',
            height: '70px',
            margin: '0 auto 1rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            animation: 'fadeInUp 0.6s ease-out',
            boxShadow: '0 10px 25px rgba(102, 126, 234, 0.3)'
          }}>
            📚
          </div>
          <h1>Quiz Management System</h1>
          <h2>Welcome Back</h2>
          <p style={{ 
            color: 'var(--text-muted)', 
            fontSize: 'var(--font-size-sm)',
            marginTop: '-0.5rem'
          }}>
            Sign in to continue to your account
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="error-message" style={{ animation: 'slideInRight 0.3s ease-out' }}>
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Username Field */}
          <div className="form-group">
            <label htmlFor="username">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                👤 Username
              </span>
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              placeholder="Enter your username"
              autoComplete="username"
              disabled={loading}
            />
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🔒 Password
              </span>
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
                autoComplete="current-password"
                disabled={loading}
                style={{ paddingRight: '45px' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  padding: '8px',
                  color: 'var(--text-muted)',
                  transition: 'color 0.2s'
                }}
              >
                {showPassword ? '👁️' : '🔒'}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className={`btn-primary ${loading ? 'loading' : ''}`}
            disabled={loading}
            style={{
              marginTop: '1rem',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {loading ? (
              <span style={{ opacity: 0 }}>Login</span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                Login
                <span style={{ fontSize: '1.2rem' }}>→</span>
              </span>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="auth-divider">
          <span>New to the platform?</span>
        </div>

        {/* Register Link */}
        <p className="auth-link" style={{ marginTop: '1rem', paddingTop: 0, border: 'none' }}>
          Don't have an account? <Link to="/register">Create Account</Link>
        </p>

        {/* Demo Info */}
        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          background: 'var(--bg-secondary)',
          borderRadius: 'var(--border-radius-md)',
          fontSize: 'var(--font-size-xs)',
          color: 'var(--text-muted)',
          textAlign: 'center'
        }}>
          <strong>Demo Accounts:</strong><br />
          Teacher: teacher@test.com | Student: student@test.com
        </div>
      </div>
    </div>
  );
}

export default Login;

// Yahi tak huva hai part 5 baki hai, sbilal claude se