import React, { useState } from 'react';
import { Shield, UserPlus, LogIn, Lock, User, Briefcase } from 'lucide-react';

export default function Login({ onLoginSuccess }) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [operatorId, setOperatorId] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('Operator');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    const endpoint = isRegisterMode ? '/api/v1/operators/register' : '/api/v1/operators/login';
    const payload = isRegisterMode
      ? { operator_id: operatorId, full_name: fullName, role, password }
      : { operator_id: operatorId, password };

    try {
      const res = await fetch(`http://127.0.0.1:8000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || 'Authentication failed');
      }

      if (isRegisterMode) {
        setMessage('Operator account created! You can now sign in.');
        setIsRegisterMode(false);
        setPassword('');
      } else {
        const loggedInId = data.operator?.operator_id || operatorId.trim();
        localStorage.setItem('username', loggedInId);
        if (data.operator) {
          localStorage.setItem('oversight_operator', JSON.stringify(data.operator));
        }
        onLoginSuccess(loggedInId);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: {
      minHeight: '100vh',
      width: '100%',
      backgroundColor: '#070c18',
      color: '#f1f5f9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      boxSizing: 'border-box',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    },
    card: {
      width: '100%',
      maxWidth: '420px',
      backgroundColor: '#0f172a',
      border: '1px solid #1e293b',
      borderRadius: '14px',
      padding: '32px',
      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      marginBottom: '6px',
    },
    title: {
      margin: 0,
      fontSize: '20px',
      fontWeight: 700,
      letterSpacing: '0.06em',
      color: '#ffffff',
    },
    subtitle: {
      textAlign: 'center',
      fontSize: '13px',
      color: '#94a3b8',
      marginTop: 0,
      marginBottom: '24px',
    },
    fieldGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      fontSize: '11px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      color: '#94a3b8',
      marginBottom: '6px',
    },
    inputWrap: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
    },
    icon: {
      position: 'absolute',
      left: '12px',
      width: '16px',
      height: '16px',
      color: '#64748b',
      pointerEvents: 'none',
    },
    input: {
      width: '100%',
      backgroundColor: '#070c18',
      color: '#f8fafc',
      border: '1px solid #334155',
      borderRadius: '8px',
      padding: '10px 12px 10px 38px',
      fontSize: '14px',
      boxSizing: 'border-box',
      outline: 'none',
    },
    button: {
      width: '100%',
      marginTop: '8px',
      backgroundColor: '#0284c7',
      color: '#ffffff',
      border: 'none',
      borderRadius: '8px',
      padding: '11px 16px',
      fontSize: '14px',
      fontWeight: 600,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
    },
    footer: {
      marginTop: '20px',
      paddingTop: '16px',
      borderTop: '1px solid #1e293b',
      textAlign: 'center',
    },
    linkBtn: {
      background: 'none',
      border: 'none',
      color: '#38bdf8',
      fontSize: '12px',
      cursor: 'pointer',
      textDecoration: 'underline',
    },
    errorBox: {
      backgroundColor: 'rgba(127, 29, 29, 0.35)',
      border: '1px solid #b91c1c',
      color: '#fca5a5',
      padding: '10px 12px',
      borderRadius: '8px',
      fontSize: '13px',
      marginBottom: '16px',
    },
    successBox: {
      backgroundColor: 'rgba(6, 78, 59, 0.4)',
      border: '1px solid #047857',
      color: '#6ee7b7',
      padding: '10px 12px',
      borderRadius: '8px',
      fontSize: '13px',
      marginBottom: '16px',
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <Shield size={26} color="#38bdf8" />
          <h1 style={styles.title}>AGENT-OVERSIGHT</h1>
        </div>
        <p style={styles.subtitle}>
          {isRegisterMode ? 'Register New Human Supervisor' : 'Human-in-the-Loop Command Center'}
        </p>

        {error && <div style={styles.errorBox}>{error}</div>}
        {message && <div style={styles.successBox}>{message}</div>}

        <form onSubmit={handleSubmit}>
          {isRegisterMode && (
            <>
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Full Name</label>
                <div style={styles.inputWrap}>
                  <User style={styles.icon} />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Sakshi Miraje"
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={styles.fieldGroup}>
                <label style={styles.label}>Oversight Role</label>
                <div style={styles.inputWrap}>
                  <Briefcase style={styles.icon} />
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    style={styles.input}
                  >
                    <option value="Operator">Operator (Approve / Reject Actions)</option>
                    <option value="Security Auditor">Security Auditor (Read & Audit Logs)</option>
                    <option value="Administrator">Administrator (Full Policy Control)</option>
                  </select>
                </div>
              </div>
            </>
          )}

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Operator ID</label>
            <div style={styles.inputWrap}>
              <User style={styles.icon} />
              <input
                type="text"
                required
                value={operatorId}
                onChange={(e) => setOperatorId(e.target.value)}
                placeholder="Enter Operator ID"
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Access Key</label>
            <div style={styles.inputWrap}>
              <Lock style={styles.icon} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={styles.input}
              />
            </div>
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {isRegisterMode ? <UserPlus size={16} /> : <LogIn size={16} />}
            {loading ? 'Processing...' : isRegisterMode ? 'Create Operator Account' : 'Access Command Center'}
          </button>
        </form>

        <div style={styles.footer}>
          <button
            type="button"
            onClick={() => {
              setIsRegisterMode(!isRegisterMode);
              setError('');
              setMessage('');
            }}
            style={styles.linkBtn}
          >
            {isRegisterMode
              ? 'Already have an Operator ID? Sign in here'
              : 'New Human Operator? Register an account'}
          </button>
        </div>
      </div>
    </div>
  );
}