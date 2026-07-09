import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Coins, LogOut, UserRound } from 'lucide-react';
import { useAuth } from '../state/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const repo = import.meta.env.VITE_CLIENT_GITHUB || 'https://github.com/';

  return (
    <header className="topbar">
      <Link to="/" className="brand">EarnPilot</Link>
      <nav className="navlinks">
        {user ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <span className="coin-pill"><Coins size={16} /> {user.coin} coins</span>
            <span className="avatar"><img src={user.photo} alt={user.name} /> {user.name}</span>
            <button className="icon-btn" onClick={() => { logout(); navigate('/'); }} title="Logout"><LogOut size={18} /></button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
            <span className="avatar"><UserRound size={17} /> Guest</span>
          </>
        )}
        <a className="dev-link" href={repo} target="_blank" rel="noreferrer">Join as Developer</a>
      </nav>
    </header>
  );
}
