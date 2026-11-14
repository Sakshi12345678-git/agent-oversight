import React from 'react';
import { CheckCircle } from 'lucide-react';

export default function IntentNodeViewer({ intentNodes }) {
  return (
    <div style={{ backgroundColor: '#1e293b', borderRadius: '8px', padding: '16px', border: '1px solid #334155' }}>
      <h2 style={{ fontSize: '18px', color: '#38bdf8', marginTop: 0 }}>Abstracted Intent Trajectory (Gemini 3.6)</h2>
      {intentNodes.length === 0 ? (
        <p style={{ color: '#94a3b8' }}>Synthesizing steps into Intent Nodes...</p>
      ) : (
        intentNodes.map((node, i) => (
          <div key={i} style={{ backgroundColor: '#0f172a', padding: '12px', borderRadius: '6px', marginBottom: '8px', borderLeft: '4px solid #38bdf8' }}>
            <CheckCircle size={16} color="#38bdf8" style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            <span>{node}</span>
          </div>
        ))
      )}
    </div>
  );
}