import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="container">
      {/* decorative circles across the site */}
      <div className="circle-deco one" aria-hidden="true"></div>
      <div className="circle-deco two" aria-hidden="true"></div>

      <section className="hero" aria-label="Hero">
        <div className="circle-overlap" aria-hidden="true"></div>
        <div className="hero-content">
          <div>
            <h1>TicketApp — Manage and Resolve with Ease</h1>
            <p>Fast, accessible ticket management with clean UI and local persistence.</p>
            <div className="actions">
              <Link to="/auth/login" className="btn">Login</Link>
              <Link to="/auth/signup" className="btn secondary">Get Started</Link>
            </div>
          </div>
          <div className="card">
            <h3>Why TicketApp?</h3>
            <p className="helper">Track your tickets from open to closed with friendly validation, protected routes, and clear feedback.</p>
          </div>
        </div>
        <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,80 C240,120 480,40 720,80 C960,120 1200,40 1440,80 L1440,120 L0,120 Z" fill="rgba(255,255,255,0.06)"></path>
        </svg>
      </section>
    </div>
  );
}