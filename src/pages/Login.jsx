import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { setSession, validateUser } from '../utils/auth';
import { useToast } from '../context/ToastContext';

export default function Login() {
  const [email, setEmail] = useState('test@ticketapp.local');
  const [password, setPassword] = useState('Password123!');
  const [errors, setErrors] = useState({});
  const nav = useNavigate();
  const { state } = useLocation();
  const { push } = useToast();

  useEffect(() => {
    if (state?.message) push(state.message, 'error');
  }, [state, push]);

  const onSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!email) nextErrors.email = 'Email is required.';
    if (!password) nextErrors.password = 'Password is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    try {
      const ok = validateUser(email, password);
      if (!ok) {
        push('Invalid credentials.', 'error');
        return;
      }
      setSession(email);
      push('Welcome back!', 'success');
      nav('/dashboard');
    } catch {
      push('Authentication failed. Please retry.', 'error');
    }
  };

  return (
    <div className="container" role="main">
      <h2>Login</h2>
      <form className="form card" onSubmit={onSubmit} noValidate>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" className="input" value={email} onChange={e => setEmail(e.target.value)} type="email" required />
        {errors.email && <div className="error">{errors.email}</div>}

        <label className="label" htmlFor="password">Password</label>
        <input id="password" className="input" value={password} onChange={e => setPassword(e.target.value)} type="password" required />
        {errors.password && <div className="error">{errors.password}</div>}

        <button className="btn" type="submit">Login</button>
        <div className="helper">No account? <Link to="/auth/signup">Sign up</Link></div>
      </form>
    </div>
  );
}