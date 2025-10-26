import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { addUser, setSession } from '../utils/auth';
import { useToast } from '../context/ToastContext';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const nav = useNavigate();
  const { push } = useToast();

  const onSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!email) nextErrors.email = 'Email is required.';
    if (!password) nextErrors.password = 'Password is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const res = addUser(email, password);
    if (!res.ok) {
      push(res.error || 'Signup failed. Please retry.', 'error');
      return;
    }
    setSession(email);
    push('Account created. Welcome!', 'success');
    nav('/dashboard');
  };

  return (
    <div className="container" role="main">
      <h2>Signup</h2>
      <form className="form card" onSubmit={onSubmit} noValidate>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" className="input" value={email} onChange={e => setEmail(e.target.value)} type="email" required />
        {errors.email && <div className="error">{errors.email}</div>}

        <label className="label" htmlFor="password">Password</label>
        <input id="password" className="input" value={password} onChange={e => setPassword(e.target.value)} type="password" required />
        {errors.password && <div className="error">{errors.password}</div>}

        <button className="btn" type="submit">Create account</button>
        <div className="helper">Already have an account? <Link to="/auth/login">Login</Link></div>
      </form>
    </div>
  );
}