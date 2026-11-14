import React, { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-emerald-600' : 'bg-red-600';
  const icon = type === 'success' ? '✅' : '🛑';

  return (
    <div className={`fixed bottom-5 right-5 z-50 flex items-center space-x-3 px-5 py-3 rounded-lg text-white shadow-2xl transition-all transform slide-in-from-bottom ${bgColor}`}>
      <span className="text-lg">{icon}</span>
      <span className="font-medium text-sm">{message}</span>
      <button onClick={onClose} className="ml-4 opacity-70 hover:opacity-100 font-bold text-xs">
        ✕
      </button>
    </div>
  );
}