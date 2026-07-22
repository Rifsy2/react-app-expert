import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { asyncSetAuthUser } from '../states/authUser/slice';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const authUser = useSelector((state) => state.authUser);

  // If already logged in, redirect to home page
  if (authUser) {
    return <Navigate to="/" />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(asyncSetAuthUser({ email, password }))
      .then(() => {
        navigate('/');
      });
  };

  return (
    <div className="auth-container">
      <div className="glass-card auth-card fade-in">
        <h1 className="auth-title">DevTalk.</h1>
        <p className="auth-subtitle">Masuk untuk terhubung dengan developer lain</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              placeholder="nama@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="Minimal 6 karakter"
              minLength={6}
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '8px' }} id="btn-login">
            Masuk
          </button>
        </form>

        <div className="auth-footer">
          Belum punya akun?{' '}
          <Link to="/register" className="auth-link" id="link-register">
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
