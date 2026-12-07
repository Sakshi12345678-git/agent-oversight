import React, { useState, useEffect } from 'react';

export default function AuditLogsTable() {
  const [actions, setActions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchAuditLogs = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/v1/actions');
      const data = await response.json();
      setActions(data.actions || []);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch audit logs:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuditLogs();
    const interval = setInterval(fetchAuditLogs, 3000);
    return () => clearInterval(interval);
  }, []);

  const q = searchTerm.trim().toLowerCase();

  const filteredActions = actions.filter((action) => {
    if (!q) return true;
    return (
      String(action.id ?? '').toLowerCase().includes(q) ||
      action.session_id?.toLowerCase().includes(q) ||
      action.agent_name?.toLowerCase().includes(q) ||
      action.tool_name?.toLowerCase().includes(q) ||
      action.raw_arguments?.toLowerCase().includes(q) ||
      action.abstracted_intent?.toLowerCase().includes(q) ||
      action.risk_level?.toLowerCase().includes(q) ||
      action.status?.toLowerCase().includes(q) ||
      action.reviewed_by?.toLowerCase().includes(q) ||
      action.human_feedback?.toLowerCase().includes(q)
    );
  });

  return (
    <div style={{ color: '#f8fafc', padding: '0 4px' }}>
      {/* Header & Search Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '15px',
        }}
      >
        <div>
          <h2 style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: '700', color: '#f8fafc' }}>
            Immutable Audit Ledger
          </h2>
          <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>
            Complete historical record of all agent tool invocations, risk classifications, and human decisions.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="text"
            placeholder="Search session, tool, risk, status, operator..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '6px',
              padding: '8px 14px',
              color: '#f8fafc',
              fontSize: '13px',
              outline: 'none',
              width: '300px',
            }}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              style={{
                backgroundColor: '#334155',
                border: '1px solid #475569',
                borderRadius: '6px',
                padding: '8px 12px',
                color: '#f8fafc',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Table Container */}
      <div
        style={{
          backgroundColor: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        }}
      >
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>
            Loading audit records from SQLite ledger...
          </div>
        ) : filteredActions.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>
            No matching audit logs found{searchTerm ? ` for "${searchTerm}"` : ''}.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
              <thead>
                <tr
                  style={{
                    backgroundColor: '#0f172a',
                    borderBottom: '1px solid #334155',
                    color: '#94a3b8',
                    fontSize: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  <th style={{ padding: '12px 16px' }}>ID / Session</th>
                  <th style={{ padding: '12px 16px' }}>Agent & Tool</th>
                  <th style={{ padding: '12px 16px' }}>Intent & Command</th>
                  <th style={{ padding: '12px 16px' }}>Risk Level</th>
                  <th style={{ padding: '12px 16px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredActions.map((action, idx) => (
                  <tr
                    key={action.id || idx}
                    style={{
                      borderBottom: '1px solid #334155',
                      backgroundColor: idx % 2 === 0 ? '#1e293b' : '#172033',
                    }}
                  >
                    <td style={{ padding: '14px 16px', verticalAlign: 'top' }}>
                      <div style={{ fontWeight: '600', color: '#38bdf8' }}>#{action.id}</div>
                      <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>{action.session_id}</div>
                    </td>

                    <td style={{ padding: '14px 16px', verticalAlign: 'top' }}>
                      <div style={{ fontWeight: '600', color: '#e2e8f0' }}>{action.agent_name}</div>
                      <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>Tool: {action.tool_name}</div>
                    </td>

                    <td style={{ padding: '14px 16px', verticalAlign: 'top', maxWidth: '350px' }}>
                      <div style={{ color: '#e2e8f0', marginBottom: '4px' }}>{action.abstracted_intent}</div>
                      <code
                        style={{
                          backgroundColor: '#0f172a',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          fontSize: '11px',
                          color: '#f43f5e',
                          fontFamily: 'monospace',
                        }}
                      >
                        {action.raw_arguments}
                      </code>
                    </td>

                    <td style={{ padding: '14px 16px', verticalAlign: 'top' }}>
                      <span
                        style={{
                          padding: '3px 8px',
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: '700',
                          backgroundColor:
                            action.risk_level === 'CRITICAL'
                              ? 'rgba(239, 68, 68, 0.2)'
                              : action.risk_level === 'HIGH'
                              ? 'rgba(245, 158, 11, 0.2)'
                              : 'rgba(34, 197, 94, 0.2)',
                          color:
                            action.risk_level === 'CRITICAL'
                              ? '#f87171'
                              : action.risk_level === 'HIGH'
                              ? '#fbbf24'
                              : '#4ade80',
                        }}
                      >
                        {action.risk_level}
                      </span>
                    </td>

                    <td style={{ padding: '14px 16px', verticalAlign: 'top' }}>
                      <span
                        style={{
                          padding: '3px 8px',
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: '700',
                          backgroundColor:
                            action.status === 'APPROVED'
                              ? 'rgba(34, 197, 94, 0.2)'
                              : action.status === 'PENDING'
                              ? 'rgba(245, 158, 11, 0.2)'
                              : 'rgba(239, 68, 68, 0.2)',
                          color:
                            action.status === 'APPROVED'
                              ? '#4ade80'
                              : action.status === 'PENDING'
                              ? '#fbbf24'
                              : '#f87171',
                        }}
                      >
                        {action.status}
                      </span>
                      {action.reviewed_by && (
                        <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>
                          By: {action.reviewed_by}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}