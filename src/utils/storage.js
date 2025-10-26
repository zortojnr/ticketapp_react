const TICKETS_KEY = 'ticketapp_tickets';

export function loadTickets() {
  try {
    const raw = localStorage.getItem(TICKETS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    throw new Error('Failed to load tickets. Please retry.');
  }
}

export function saveTickets(tickets) {
  localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
}

export function createTicket(data) {
  const tickets = loadTickets();
  const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  const now = new Date().toISOString();
  const ticket = { 
    id, 
    title: data.title, 
    status: data.status, 
    description: data.description || '', 
    priority: data.priority || 'normal', 
    createdAt: now, 
    updatedAt: now 
  };
  tickets.push(ticket);
  saveTickets(tickets);
  return ticket;
}

export function updateTicket(id, changes) {
  const tickets = loadTickets();
  const idx = tickets.findIndex(t => t.id === id);
  if (idx === -1) return null;
  tickets[idx] = { ...tickets[idx], ...changes, updatedAt: new Date().toISOString() };
  saveTickets(tickets);
  return tickets[idx];
}

export function deleteTicket(id) {
  const tickets = loadTickets();
  const next = tickets.filter(t => t.id !== id);
  saveTickets(next);
  return next;
}