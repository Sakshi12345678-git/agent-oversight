import React, { useState, useEffect } from 'react';

export default function LiveMonitor() {
  const [actions, setActions] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // 1. Poll live actions from FastAPI backend every 3 seconds
  const fetchActions = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/v1/actions');
      const data = await res.json();
      setActions(data.actions || []);
    } catch (err) {
      console.error('Failed to fetch live actions:', err);
    }
  };

  useEffect(() => {
    fetchActions();
    const interval = setInterval(fetchActions, 3000);
    return () => clearInterval(interval);
  }, []);

  // Grab the oldest PENDING action to pause & display in the interception banner
  const pendingAction = actions.find((a) => a.status === 'PENDING');

  // 2. Send real decision to your backend PATCH endpoint
  const handleDecision = async (id, decisionType) => {
    try {
      const res = await fetch('http://localhost:8000/api/v1/action/' + id + '/decision', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: decisionType,
          human_feedback: 'Reviewed via Command Center LiveMonitor'
        })
      });

      if (!res.ok) throw new Error('Backend rejected update');

      showToast(
        `Decision registered & logged: ${decisionType}`,
        decisionType === 'APPROVED' ? 'success' : 'error'
      );
      fetchActions();
    } catch (err) {
      console.error('Failed to save decision:', err);
      showToast('Failed to connect to backend audit log.', 'error');
    }
  };

  return (
    <div style={{ color: '#f8fafc', padding: '0 4px', position: 'relative' }}>
      
      {/* Toast Notification Banner */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px', zIndex: 50,
          display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 20px',
          borderRadius: '8px', color: 'white', backgroundColor: toast.type === 'success' ? '#059669' : '#dc2626',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)', fontSize: '14px', fontWeight: '500'
        }}>
          <span>{toast.type === 'success' ? '✅' : '🛑'}</span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Live Interception Alert Banner */}
      {pendingAction ? (
        <div style={{
          backgroundColor: '#451a03', border: '1px solid #b45309', borderRadius: '8px',
          padding: '16px 20px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <div style={{ color: '#fef3c7', fontWeight: 'bold', fontSize: '15px' }}>
              ⚠️ EXECUTION INTERCEPTED — Action Paused ({pendingAction.agent_name} / {pendingAction.tool_name})
            </div>
            <div style={{ color: '#fde68a', fontSize: '13px', marginTop: '4px' }}>
              Command: <code style={{ backgroundColor: '#78350f', padding: '2px 6px', borderRadius: '4px', wordBreak: 'break-all', whiteSpace: 'pre-wrap' }}>{pendingAction.raw_arguments}</code>
            </div>
            <div style={{ color: '#fca5a5', fontSize: '12px', marginTop: '2px' }}>
              Risk: {pendingAction.risk_level} — {pendingAction.risk_reason || 'High-risk pattern detected'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexShrink: '0' }}>
            <button 
              onClick={() => handleDecision(pendingAction.id, 'APPROVED')}
              style={{ backgroundColor: '#059669', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}
            >
              Override & Approve
            </button>
            <button 
              onClick={() => handleDecision(pendingAction.id, 'BLOCKED')}
              style={{ backgroundColor: '#dc2626', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}
            >
              Reject & Halt
            </button>
          </div>
        </div>
      ) : (
        <div style={{ backgroundColor: '#064e3b', border: '1px solid #059669', borderRadius: '8px', padding: '16px', marginBottom: '24px', color: '#a7f3d0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>✅ No pending high-risk actions. Live supervision active and polling SQLite audit logs...</span>
          <button 
            onClick={fetchActions} 
            style={{ backgroundColor: '#047857', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
          >
            Refresh Now
          </button>
        </div>
      )}

      {/* Dual Pane Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        
        {/* Left Pane: Live Abstracted Intent */}
        <div style={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '20px', minHeight: '320px' }}>
          <div style={{ fontWeight: 'bold', fontSize: '15px', color: '#38bdf8', marginBottom: '4px' }}>
            Abstracted Intent Trajectory (Gemini)
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '16px' }}>
            Synthesizing raw agent steps into high-level intent nodes...
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {actions.length === 0 ? (
              <div style={{ color: '#64748b', fontSize: '13px' }}>Waiting for agent intent telemetry...</div>
            ) : (
              actions.map((action) => (
                <div key={action.id} style={{ backgroundColor: '#0f172a', border: '1px solid #334155', padding: '12px', borderRadius: '6px', fontSize: '13px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <span style={{ color: '#38bdf8' }}>🔹</span>
                  <div>
                    <div style={{ color: '#e2e8f0', wordBreak: 'break-all', whiteSpace: 'pre-wrap' }}>{action.abstracted_intent}</div>
                    <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                      Session: {action.session_id} • {action.agent_name}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Pane: Live Raw Execution Stream */}
        <div style={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '20px', minHeight: '320px' }}>
          <div style={{ fontWeight: 'bold', fontSize: '15px', color: '#f8fafc', marginBottom: '4px' }}>
            Raw Execution Stream
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '16px' }}>
            Live terminal stdout / subprocess pipe monitoring
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {actions.length === 0 ? (
              <div style={{ color: '#64748b', fontSize: '13px', fontFamily: 'monospace' }}>[IDLE] Pipe listening on port 8000...</div>
            ) : (
              actions.map((action, index) => {
                const isApproved = action.status === 'APPROVED';
                const isPending = action.status === 'PENDING';
                return (
                  <div key={action.id} style={{ backgroundColor: '#0f172a', border: '1px solid #334155', padding: '10px 12px', borderRadius: '6px', fontSize: '13px', fontFamily: 'monospace', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                    <span style={{ color: '#cbd5e1', minWidth: 0, flex: 1, wordBreak: 'break-all', whiteSpace: 'pre-wrap' }}>
                      [{action.status}] Step {actions.length - index}: {action.raw_arguments}
                    </span>
                    <span style={{
                      fontSize: '11px',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      flexShrink: 0,
                      backgroundColor: isApproved ? 'rgba(5, 150, 105, 0.2)' : isPending ? 'rgba(245, 158, 11, 0.2)' : 'rgba(220, 38, 38, 0.2)',
                      color: isApproved ? '#34d399' : isPending ? '#fbbf24' : '#f87171'
                    }}>
                      {action.status}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
}