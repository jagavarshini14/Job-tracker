import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <Link className="brand" to={user ? '/dashboard' : '/login'}>
        <span className="brand-mark">JT</span>
        <span>
          Job Tracker
          <small>Applications, interviews & offers</small>
        </span>
      </Link>

      {user ? (
        <div className="nav-actions">
          <span className="user-chip">Hi, {user.name}</span>
          <button className="button button-ghost" type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      ) : (
        <nav className="nav-actions" aria-label="Account">
          <Link className="nav-link" to="/login">Login</Link>
          <Link className="button button-small" to="/register">Create account</Link>
        </nav>
      )}
    </header>
  );
}
