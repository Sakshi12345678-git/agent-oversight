import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LiveMonitor from './components/LiveMonitor';
import AuditLogsTable from './components/AuditLogsTable';
import PolicySettings from './components/PolicySettings';
import NasaTlxSuite from './components/NasaTlxSuite';
import LoginPage from './components/LoginPage';
import ResearchAnalytics from './components/ResearchAnalytics';

export default function App() {
  // Read username from Local Storage
  const [user, setUser] = useState(localStorage.getItem('username'));

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
  };

  // 1. If NO user is logged in, show the Login Page
  if (!user) {
    return <LoginPage onLoginSuccess={(username) => setUser(username)} />;
  }

  // 2. If user IS logged in, render the Command Center
 return (
  <Router>
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', width: '100%', color: '#f8fafc' }}>
      <Navbar username={user} onLogout={handleLogout} />
      <div style={{ padding: '0 28px 28px 28px', width: '100%', boxSizing: 'border-box' }}>
        <Routes>
          <Route path="/" element={<LiveMonitor />} />
          <Route path="/audit" element={<AuditLogsTable />} />
          <Route path="/settings" element={<PolicySettings />} />
          <Route path="/tlx" element={<NasaTlxSuite />} />
          <Route path="/analytics" element={<ResearchAnalytics />} />
          <Route path="*" element={<Navigate to="/" />} />
          
        </Routes>
      </div>
    </div>
  </Router>
);
}