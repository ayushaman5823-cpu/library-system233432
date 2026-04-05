import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, User, Lock, ArrowRight } from 'lucide-react';
import { login } from '../services/api';
import './LoginPage.css';

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await login(email, password);
      // Save basic auth state (in production use real JWT)
      localStorage.setItem('libraryUser', JSON.stringify(response.user));
      navigate('/dashboard');
    } catch (err) {
       setError(err.message || 'Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-visual-panel">
        <div className="visual-content">
          <h1>The Living Archive</h1>
          <p>Secure access to the university's central catalog and membership registry.</p>
          <div className="glass-card demo-card">
             <BookOpen size={24} color="#8a2be2" />
             <h3>Admin Access</h3>
             <p>Use <strong>admin@library.com</strong> <br/> Password: <strong>admin123</strong></p>
          </div>
        </div>
      </div>
      <div className="login-form-panel">
        <div className="form-wrapper">
          <Link to="/" className="back-link">← Back to Home</Link>
          <h2>Welcome Back</h2>
          <p className="subtitle">Please enter your credentials to access the Dashboard.</p>
          
          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <label>Email Address</label>
              <div className="input-icon-wrapper">
                <User size={18} className="input-icon" />
                <input 
                  type="email" 
                  required 
                  placeholder="admin@library.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            
            <div className="input-group">
              <label>Password</label>
              <div className="input-icon-wrapper">
                <Lock size={18} className="input-icon" />
                <input 
                  type="password" 
                  required 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="form-options">
               <label className="checkbox-container">
                  <input type="checkbox" /> Remember me
               </label>
               <a href="#" className="forgot-link">Forgot password?</a>
            </div>

            <button type="submit" className="primary-btn login-btn" disabled={isLoading}>
              {isLoading ? 'Authenticating...' : (
                <>Sign In to Dashboard <ArrowRight size={18} /></>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
