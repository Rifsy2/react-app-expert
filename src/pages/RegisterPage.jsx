import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { asyncRegisterUser } from '../states/users/slice';

function RegisterPage() {
  const [name, setName] = useState('');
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
    dispatch(asyncRegisterUser({ name, email, password }))
      .then(() => {
        toast.success('Registrasi berhasil! Silakan masuk.');
        navigate('/login');
      });
  };

  return (
    <div className="auth-container">
      <div className="glass-card auth-card fade-in">
        <h1 className="auth-title">Daftar Akun</h1>
        <p className="auth-subtitle">Mulai diskusi dan bagikan pengetahuan Anda</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Nama Lengkap</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              placeholder="Masukkan nama Anda"
              required
            />
          </div>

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

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '8px' }} id="btn-register">
            Daftar
          </button>
        </form>

        <div className="auth-footer">
          Sudah punya akun?{' '}
          <Link to="/login" className="auth-link" id="link-login">
            Masuk Di Sini
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
