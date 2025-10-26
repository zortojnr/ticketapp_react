import React from 'react';

export default function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} TicketApp</span>
        <span>Built for demo purposes — accessibility-focused</span>
      </div>
    </footer>
  );
}