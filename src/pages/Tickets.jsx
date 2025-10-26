import React, { useEffect, useState } from 'react';
import { createTicket, deleteTicket, loadTickets, updateTicket } from '../utils/storage';
import { useToast } from '../context/ToastContext';

const STATUS_OPTIONS = ['open', 'in_progress', 'closed'];

function validateTicket({ title, status, description }) {
  const errors = {};
  if (!title) errors.title = 'Title is required.';
  if (!status) errors.status = 'Status is required.';
  if (status && !STATUS_OPTIONS.includes(status)) errors.status = 'Status must be open, in_progress, or closed.';
  if (description && description.length > 1000) errors.description = 'Description is too long.';
  return errors;
}

export default function Tickets() {
  const { push } = useToast();
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({ title: '', status: 'open', description: '', priority: 'normal' });
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    try {
      setTickets(loadTickets());
    } catch (e) {
      push(e.message || 'Failed to load tickets. Please retry.', 'error');
    }
  }, [push]);

  const resetForm = () => {
    setForm({ title: '', status: 'open', description: '', priority: 'normal' });
    setEditingId(null);
    setErrors({});
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const v = validateTicket(form);
    setErrors(v);
    if (Object.keys(v).length) {
      push('Please fix validation errors.', 'error');
      return;
    }

    try {
      if (editingId) {
        const updated = updateTicket(editingId, form);
        setTickets(prev => prev.map(t => t.id === editingId ? updated : t));
        push('Ticket updated.', 'success');
      } else {
        const created = createTicket(form);
        setTickets(prev => [created, ...prev]);
        push('Ticket created.', 'success');
      }
      resetForm();
    } catch {
      push('Failed to save ticket. Please retry.', 'error');
    }
  };

  const onEdit = (ticket) => {
    setForm({ title: ticket.title, status: ticket.status, description: ticket.description, priority: ticket.priority || 'normal' });
    setEditingId(ticket.id);
  };

  const onDelete = (id) => {
    const ok = window.confirm('Delete this ticket?');
    if (!ok) return;
    try {
      const next = deleteTicket(id);
      setTickets(next);
      push('Ticket deleted.', 'success');
    } catch {
      push('Failed to delete ticket. Please retry.', 'error');
    }
  };

  const statusTagClass = (s) => `tag ${s}`;

  return (
    <div className="container" role="main">
      <h2>Ticket Management</h2>

      <form className="form card" onSubmit={onSubmit} noValidate aria-label="Create or edit ticket">
        <label className="label" htmlFor="title">Title *</label>
        <input id="title" className="input" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
        {errors.title && <div className="error">{errors.title}</div>}

        <label className="label" htmlFor="status">Status *</label>
        <select id="status" className="input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} required>
          {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
        </select>
        {errors.status && <div className="error">{errors.status}</div>}

        <label className="label" htmlFor="description">Description (optional)</label>
        <textarea id="description" className="input" rows="4" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        {errors.description && <div className="error">{errors.description}</div>}

        <label className="label" htmlFor="priority">Priority (optional)</label>
        <select id="priority" className="input" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
          <option value="low">Low</option>
          <option value="normal">Normal</option>
          <option value="high">High</option>
        </select>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn" type="submit">{editingId ? 'Update Ticket' : 'Create Ticket'}</button>
          {editingId && <button type="button" className="btn secondary" onClick={resetForm}>Cancel</button>}
        </div>
      </form>

      <div className="grid" style={{ marginTop: '16px' }}>
        {tickets.map(t => (
          <div key={t.id} className="card ticket-card" aria-label={`Ticket ${t.title}`}>
            <div className="ticket-header">
              <strong>{t.title}</strong>
              <span className={statusTagClass(t.status)}>{t.status.replace('_', ' ')}</span>
            </div>
            {t.description && <div className="helper" style={{ marginTop: '6px' }}>{t.description}</div>}
            <div className="helper" style={{ marginTop: '6px' }}>Priority: {t.priority || 'normal'}</div>
            <div className="ticket-actions" style={{ marginTop: '12px' }}>
              <button className="btn secondary" onClick={() => onEdit(t)}>Edit</button>
              <button className="btn danger" onClick={() => onDelete(t.id)}>Delete</button>
            </div>
          </div>
        ))}
        {tickets.length === 0 && (
          <div className="card">
            <h3>No tickets yet</h3>
            <p className="helper">Create your first ticket using the form above.</p>
          </div>
        )}
      </div>
    </div>
  );
}