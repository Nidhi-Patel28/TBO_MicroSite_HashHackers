

import React from 'react';
import { BarChart2, Sparkles } from 'lucide-react';

interface AnalyticsButtonProps {
  onClick: () => void;
}

export default function AnalyticsButton({ onClick }: AnalyticsButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 group flex flex-col items-center gap-2"
      title="View Analytics Dashboard"
    >
      {/* Glow ring */}
      <div
        className="relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_32px_#f59e0b50]"
        style={{
          background: 'linear-gradient(135deg, #f59e0b, #fb923c)',
          boxShadow: '0 4px 24px #f59e0b30',
        }}
      >
        <BarChart2 className="w-6 h-6 text-[#080e1a]" />

        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-2xl animate-ping opacity-20"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #fb923c)' }}
        />
      </div>

      {/* Label pill */}
      <span
        className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0"
        style={{
          background: '#0d1525',
          border: '1px solid #f59e0b30',
          color: '#f59e0b',
          whiteSpace: 'nowrap',
        }}
      >
        Analytics
      </span>
    </button>
  );
}
