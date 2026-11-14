import React from 'react';
import { AlertTriangle, Play, XCircle } from 'lucide-react';

export default function RiskAlertBanner({ pausedAction, onResolve }) {
  if (!pausedAction) return null;

  return (
    <div style={{ backgroundColor: '#451a03', border: '1px solid #f59e0b', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', fontWeight: 'bold' }}>
        <AlertTriangle /> EXECUTION INTERCEPTED — Action Paused
      </div>
      <p style={{ margin: '8px 0', color: '#fef3c7' }}><strong>Step {pausedAction.step_id}:</strong> {pausedAction.action}</p>
      <p style={{ color: '#fcd34d', fontSize: '14px', margin: '0 0 12px 0' }}>Reason: {pausedAction.reason}</p>
      <div style={{ display: 'flex', gap: '12px' }}>
        <button onClick={() => onResolve('APPROVED')} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#16a34a', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
          <Play size={16} /> Override & Approve
        </button>
        <button onClick={() => onResolve('REJECTED')} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#dc2626', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
          <XCircle size={16} /> Reject & Halt
        </button>
      </div>
    </div>
  );
}