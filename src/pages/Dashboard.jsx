import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadTickets } from '../utils/storage';
import { useToast } from '../context/ToastContext';

export default function Dashboard() {
  const { push } = useToast();
  const [stats, setStats] = useState({ total: 0, open: 0, in_progress: 0, closed: 0 });

  useEffect(() => {
    try {
      const tickets = loadTickets();
      const open = tickets.filter(t => t.status === 'open').length;
      const in_progress = tickets.filter(t => t.status === 'in_progress').length;
      const closed = tickets.filter(t => t.status === 'closed').length;
      setStats({ total: tickets.length, open, in_progress, closed });
    } catch (e) {
      push(e.message || 'Failed to load tickets. Please retry.', 'error');
    }
  }, [push]);

  return (
    <div className="container" role="main">
      <h2>Dashboard</h2>
      <div className="grid cols-3">
        <div className="card">
          <strong>Total tickets</strong>
          <div style={{ fontSize: '24px', marginTop: '8px' }}>{stats.total}</div>
        </div>
        <div className="card">
          <strong>Open tickets</strong>
          <div style={{ marginTop: '8px' }}>
            <span className="tag open">{stats.open} open</span>
          </div>
        </div>
        <div className="card">
          <strong>Resolved tickets</strong>
          <div style={{ marginTop: '8px' }}>
            <span className="tag closed">{stats.closed} closed</span>
          </div>
        </div>
      </div>
      <div className="card" style={{ marginTop: '16px' }}>
        <h3>Quick Actions</h3>
        <p className="helper">Manage your tickets and track progress.</p>
        <Link to="/tickets" className="btn" style={{ marginTop: '12px' }}>Go to Ticket Management</Link>
      </div>
    </div>
  );
}