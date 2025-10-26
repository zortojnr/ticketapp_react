import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, clearSession } from '../utils/auth';
import { useToast } from '../context/ToastContext';

export default function Header() {
  const [open, setOpen] = useState(false);
  const auth = isAuthenticated();
  const nav = useNavigate();
  const { push } = useToast();

  const logout = () => {
    clearSession();
    push('Logged out successfully.', 'success');
    nav('/');
  };

  return (
    <header className="header" aria-label="Main header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span className="logo-dot" aria-hidden="true"></span>
          TicketApp
        </Link>

        <nav className="nav" aria-label="Primary navigation">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/tickets">Tickets</Link>
          {!auth && <Link to="/auth/login">Login</Link>}
          {!auth && <Link to="/auth/signup">Signup</Link>}
          {auth && <button className="btn secondary" onClick={logout}>Logout</button>}
        </nav>

        <button className="mobile-toggle btn secondary" aria-expanded={open} onClick={() => setOpen(v => !v)} aria-label="Toggle navigation">Menu</button>
      </div>

      <div className="container mobile-drawer" style={{ display: open ? 'block' : 'none' }}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
        <Link to="/tickets" onClick={() => setOpen(false)}>Tickets</Link>
        {!auth && <Link to="/auth/login" onClick={() => setOpen(false)}>Login</Link>}
        {!auth && <Link to="/auth/signup" onClick={() => setOpen(false)}>Signup</Link>}
        {auth && <button className="btn secondary" onClick={() => { setOpen(false); logout(); }}>Logout</button>}
      </div>
    </header>
  );
}