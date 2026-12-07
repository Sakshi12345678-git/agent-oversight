import React, { useState, useEffect } from 'react';
import { ShieldAlert, Layers, CheckCircle2, RotateCcw, Plus, Save } from 'lucide-react';

const DEFAULT_BLACKLIST = 'rm\\s+-[rf].*, sudo\\s+rm, mkfs';
const PRESET_PATTERNS = [
  { label: 'Destructive rm', pattern: 'rm\\s+-[rf].*' },
  { label: 'Sudo Privilege', pattern: 'sudo\\s+.*' },
  { label: '.env / Secrets', pattern: '\\.env|credentials|secret' },
  { label: 'Git Force Push', pattern: 'git\\s+push\\s+.*--force' },
  { label: 'Drop DB Table', pattern: 'DROP\\s+TABLE|TRUNCATE' },
];

export default function PolicySettings() {
  const [blacklist, setBlacklist] = useState(DEFAULT_BLACKLIST);
  const [batchSize, setBatchSize] = useState(3);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        const res = await fetch('http://127.0.0.1:8000/api/v1/policies');
        if (res.ok) {
          const data = await res.json();
          setBlacklist(data.blacklist && data.blacklist.trim() ? data.blacklist : DEFAULT_BLACKLIST);
          setBatchSize(data.batch_size || 3);
        }
      } catch (err) {
        console.error('Failed to load policy rules:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPolicies();
  }, []);

  const parsedPatterns = blacklist
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);

  const handleAddPreset = (pattern) => {
    if (parsedPatterns.includes(pattern)) return;
    const updated = parsedPatterns.length > 0 ? `${blacklist.trim()}, ${pattern}` : pattern;
    setBlacklist(updated);
    setStatusMsg(null);
  };

  const handleResetDefaults = () => {
    setBlacklist(DEFAULT_BLACKLIST);
    setBatchSize(3);
    setStatusMsg({ type: 'info', text: 'Defaults restored in editor. Click Save Policy Rules to persist.' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    try {
      const res = await fetch('http://127.0.0.1:8000/api/v1/policies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          blacklist: blacklist.trim(),
          batch_size: Number(batchSize) || 3,
        }),
      });

      if (!res.ok) throw new Error('Failed to save policies');
      setStatusMsg({ type: 'success', text: 'Policy rules saved and synced with SQLite interception engine.' });
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message || 'Error saving policy rules.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ color: '#f8fafc', padding: '0 4px' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '20px', fontWeight: 700, color: '#f8fafc' }}>
          Security & Abstraction Policy Rules
        </h2>
        <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>
          Configure runtime PreToolUse command interception patterns and Gemini trace abstraction granularity.
        </p>
      </div>

      {/* Feedback Banner */}
      {statusMsg && (
        <div
          style={{
            marginBottom: '20px',
            padding: '12px 16px',
            borderRadius: '8px',
            fontSize: '13px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor:
              statusMsg.type === 'success'
                ? 'rgba(6, 78, 59, 0.45)'
                : statusMsg.type === 'error'
                ? 'rgba(127, 29, 29, 0.45)'
                : 'rgba(12, 74, 110, 0.45)',
            border:
              statusMsg.type === 'success'
                ? '1px solid #059669'
                : statusMsg.type === 'error'
                ? '1px solid #dc2626'
                : '1px solid #0284c7',
            color:
              statusMsg.type === 'success'
                ? '#6ee7b7'
                : statusMsg.type === 'error'
                ? '#fca5a5'
                : '#7dd3fc',
          }}
        >
          <CheckCircle2 size={16} />
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Two-Column Responsive Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(340px, 1.5fr) minmax(280px, 1fr)',
          gap: '20px',
          alignItems: 'start',
        }}
      >
        {/* Left Card: Configuration Form */}
        <form
          onSubmit={handleSave}
          style={{
            backgroundColor: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '10px',
            padding: '24px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
          }}
        >
          {/* Blacklist Section */}
          <div style={{ marginBottom: '22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <ShieldAlert size={16} color="#f87171" />
              <label style={{ fontSize: '13px', fontWeight: 700, color: '#f1f5f9' }}>
                High-Risk Command Blacklist (Regex Patterns)
              </label>
            </div>
            <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#94a3b8' }}>
              Comma-separated regular expressions. Matching tool arguments trigger CRITICAL/HIGH pause gates.
            </p>

            <textarea
              rows={4}
              disabled={loading}
              value={blacklist}
              onChange={(e) => {
                setBlacklist(e.target.value);
                setStatusMsg(null);
              }}
              placeholder="e.g., rm\s+-[rf].*, sudo\s+rm, mkfs"
              style={{
                width: '100%',
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '8px',
                padding: '12px',
                color: '#f8fafc',
                fontSize: '13px',
                fontFamily: 'monospace',
                boxSizing: 'border-box',
                outline: 'none',
                resize: 'vertical',
              }}
            />

            {/* Quick Add Presets */}
            <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', color: '#64748b', marginRight: '4px' }}>Quick add:</span>
              {PRESET_PATTERNS.map((preset) => (
                <button
                  key={preset.pattern}
                  type="button"
                  onClick={() => handleAddPreset(preset.pattern)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    backgroundColor: '#0f172a',
                    border: '1px solid #334155',
                    color: '#38bdf8',
                    borderRadius: '999px',
                    padding: '4px 10px',
                    fontSize: '11px',
                    cursor: 'pointer',
                  }}
                >
                  <Plus size={12} />
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Batch Size Section */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Layers size={16} color="#38bdf8" />
              <label style={{ fontSize: '13px', fontWeight: 700, color: '#f1f5f9' }}>
                Trace Abstraction Batch Size (Steps Per Intent Summary Node)
              </label>
            </div>
            <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#94a3b8' }}>
              Controls how many sequential tool calls are grouped into a single semantic summary node (recommended: 2–5).
            </p>
            <input
              type="number"
              min={1}
              max={20}
              disabled={loading}
              value={batchSize}
              onChange={(e) => {
                setBatchSize(e.target.value);
                setStatusMsg(null);
              }}
              style={{
                width: '140px',
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '8px',
                padding: '10px 12px',
                color: '#f8fafc',
                fontSize: '14px',
                fontWeight: 600,
                outline: 'none',
              }}
            />
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="submit"
              disabled={saving || loading}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#0284c7',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                padding: '10px 18px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Save size={15} />
              {saving ? 'Saving...' : 'Save Policy Rules'}
            </button>

            <button
              type="button"
              onClick={handleResetDefaults}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: 'transparent',
                color: '#94a3b8',
                border: '1px solid #334155',
                borderRadius: '8px',
                padding: '10px 14px',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={14} />
              Reset Defaults
            </button>
          </div>
        </form>

        {/* Right Card: Live Active Policy Preview */}
        <div
          style={{
            backgroundColor: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '10px',
            padding: '22px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#f1f5f9' }}>Active Policy Snapshot</span>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                padding: '3px 8px',
                borderRadius: '999px',
                backgroundColor: 'rgba(34, 197, 94, 0.15)',
                color: '#4ade80',
              }}
            >
              ENFORCING
            </span>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px' }}>
              Parsed Regex Rules ({parsedPatterns.length})
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {parsedPatterns.length === 0 ? (
                <span style={{ fontSize: '12px', color: '#64748b' }}>No blacklist rules defined.</span>
              ) : (
                parsedPatterns.map((pat, i) => (
                  <code
                    key={`${pat}-${i}`}
                    style={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      color: '#fca5a5',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontFamily: 'monospace',
                    }}
                  >
                    {pat}
                  </code>
                ))
              )}
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#0f172a',
              border: '1px solid #334155',
              borderRadius: '8px',
              padding: '12px',
              fontSize: '12px',
              color: '#cbd5e1',
              lineHeight: 1.5,
            }}
          >
            <div style={{ fontWeight: 600, color: '#38bdf8', marginBottom: '4px' }}>
              Batch Granularity: {batchSize} step{Number(batchSize) === 1 ? '' : 's'} / node
            </div>
            Actions matching any rule above are automatically held in <strong>PENDING</strong> state until an
            authenticated operator approves or blocks execution.
          </div>
        </div>
      </div>
    </div>
  );
}