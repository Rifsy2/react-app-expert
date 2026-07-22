import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { asyncUnsetAuthUser } from '../states/authUser/slice';
import { MessageSquare, Trophy, LogOut, LogIn } from 'lucide-react';

function Header() {
  const authUser = useSelector((state) => state.authUser);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(asyncUnsetAuthUser());
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header-wrapper">
      <div className="header-container">
        <Link to="/" className="logo">
          <MessageSquare size={28} color="#8b5cf6" />
          <span>DevTalk<span>.</span></span>
        </Link>

        <nav className="nav-links">
          <Link
            to="/"
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            id="nav-threads"
          >
            <MessageSquare size={18} />
            Threads
          </Link>
          <Link
            to="/leaderboards"
            className={`nav-link ${isActive('/leaderboards') ? 'active' : ''}`}
            id="nav-leaderboards"
          >
            <Trophy size={18} />
            Leaderboards
          </Link>
        </nav>

        <div className="profile-section">
          {authUser ? (
            <>
              {authUser.avatar && (
                <img
                  src={authUser.avatar}
                  alt={authUser.name}
                  className="user-avatar"
                />
              )}
              <span className="author-name">{authUser.name}</span>
              <button
                onClick={handleLogout}
                className="btn-logout"
                id="btn-logout"
                title="Keluar"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-login-nav" id="btn-login-nav">
              <LogIn size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
