import React, { useState, useEffect } from 'react';

export default function PolicySettings() {
  const [blacklist, setBlacklist] = useState('');
  const [batchSize, setBatchSize] = useState(3);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/policies')
      .then(res => res.json())
      .then(data => {
        setBlacklist(data.blacklist);
        setBatchSize(data.batch_size);
      })
      .catch(err => console.error("Failed to load policies", err));
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    fetch('http://localhost:8000/api/policies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ blacklist, batch_size: Number(batchSize) })
    })
      .then(res => res.json())
      .then(data => {
        setToast({ message: "Policy rules updated & saved to SQLite backend!", type: "success" });
        setTimeout(() => setToast(null), 3000);
      })
      .catch(err => {
        setToast({ message: "Failed to save policies to backend.", type: "error" });
        setTimeout(() => setToast(null), 3000);
      });
  };

  return (
    <div style={{ color: '#f8fafc', padding: '0 4px', maxWidth: '800px', position: 'relative' }}>
      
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

      <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>Security & Abstraction Policy Rules</h2>
      <p style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '24px' }}>
        Configure runtime high-risk command patterns and intent abstraction batch sizes stored in the backend database.
      </p>

      <form onSubmit={handleSave} style={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#cbd5e1' }}>
            High-Risk Command Blacklist (Comma Separated Regex Patterns)
          </label>
          <textarea 
            value={blacklist}
            onChange={(e) => setBlacklist(e.target.value)}
            rows={3}
            style={{ width: '100%', backgroundColor: '#0f172a', border: '1px solid #475569', borderRadius: '6px', padding: '10px', color: '#f8fafc', fontSize: '13px', fontFamily: 'monospace' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#cbd5e1' }}>
            Trace Abstraction Batch Size (Steps Per Intent Summary Node)
          </label>
          <input 
            type="number"
            value={batchSize}
            onChange={(e) => setBatchSize(e.target.value)}
            style={{ width: '100%', backgroundColor: '#0f172a', border: '1px solid #475569', borderRadius: '6px', padding: '10px', color: '#f8fafc', fontSize: '13px' }}
          />
        </div>

        <div>
          <button 
            type="submit"
            style={{ backgroundColor: '#0284c7', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', fontSize: '14px' }}
          >
            Save Policy Rules
          </button>
        </div>
      </form>
    </div>
  );
}