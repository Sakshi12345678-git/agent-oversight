import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ username, onLogout }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const linkStyle = (path) => ({
    color: isActive(path) ? '#06b6d4' : '#94a3b8',
    textDecoration: 'none',
    fontWeight: isActive(path) ? 'bold' : 'normal',
    padding: '8px 12px',
    borderRadius: '6px',
    backgroundColor: isActive(path) ? 'rgba(6, 182, 212, 0.1)' : 'transparent',
    fontSize: '14px',
  });

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 28px', backgroundColor: '#1e293b', borderBottom: '1px solid #334155', marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <span style={{ color: '#f8fafc', fontWeight: 'bold', fontSize: '16px' }}>AGENT-OVERSIGHT</span>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/" style={linkStyle('/')}>Live Monitor</Link>
          <Link to="/audit" style={linkStyle('/audit')}>Audit Logs</Link>
          <Link to="/tlx" style={linkStyle('/tlx')}>NASA-TLX Study</Link>
          <Link to="/settings" style={linkStyle('/settings')}>Policy Rules</Link>
          <Link to="/analytics" style={linkStyle('/analytics')}>Research Metrics</Link>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{ color: '#94a3b8', fontSize: '13px' }}>Operator: <strong style={{ color: '#f8fafc' }}>{username}</strong></span>
        <button onClick={onLogout} style={{ backgroundColor: 'rgba(239, 68, 68, 0.2)', color: '#f87171', border: '1px solid #ef4444', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>
          Logout
        </button>
      </div>
    </nav>
  );
}