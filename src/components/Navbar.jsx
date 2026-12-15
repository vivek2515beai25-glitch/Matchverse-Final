import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { LanguageSelect } from '../context/LanguageContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const cls = ({ isActive }) => (isActive ? 'active' : undefined);
  const close = () => setOpen(false);
  return (
    <header className="nav">
      <div className="container nav-in">
        <Logo />
        <button className="nav-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Toggle menu">☰</button>
        <nav className={`nav-links ${open ? 'open' : ''}`} onClick={close}>
          {user ? (
            <>
              <NavLink to="/home" className={cls}>Discover</NavLink>
              <NavLink to="/dashboard" className={cls}>Dashboard</NavLink>
              <NavLink to="/matches" className={cls}>Matches</NavLink>
              <NavLink to="/messages" className={cls}>Messages</NavLink>
              <NavLink to="/profile" className={cls}>My profile</NavLink>
              <NavLink to="/preferences" className={cls}>Preferences</NavLink>
              <NavLink to="/notifications" className={cls} aria-label="Notifications">♡ Updates</NavLink>
              <NavLink to="/support" className={cls}>Help Centre</NavLink>
              <NavLink to="/plans" className={cls}>Plans</NavLink>
              <NavLink to="/about" className={cls}>About</NavLink>
              <LanguageSelect />
              <button className="btn btn-ghost" onClick={() => { logout(); navigate('/'); }}>Log out</button>
            </>
          ) : (
            <>
              <a href="/#preview">Discover</a>
              <NavLink to="/support" className={cls}>Help Centre</NavLink>
              <NavLink to="/plans" className={cls}>Plans</NavLink>
              <NavLink to="/about" className={cls}>About</NavLink>
              <LanguageSelect />
              <NavLink to="/login" className={cls}>Log in</NavLink>
              <NavLink to="/signup" className="btn btn-red">Join free</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
