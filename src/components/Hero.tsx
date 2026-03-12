'use client';

import { Search, MapPin, BarChart3, Zap, Globe } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { track, initScrollDepth, initTimeOnPage } from '../lib/events';

export default function Hero() {
  const [query, setQuery] = useState('');
  const [duration, setDuration] = useState('');
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Lifecycle events ──────────────────────────────────────────────────────
  useEffect(() => {
    track('page_view', { page: 'home' });
    const cleanScroll = initScrollDepth();
    const cleanTime = initTimeOnPage();
    return () => {
      cleanScroll?.();
      cleanTime?.();
    };
  }, []);

  // ── Debounced search tracking ─────────────────────────────────────────────
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    if (value.length >= 2) {
      searchTimer.current = setTimeout(() => {
        track('search_destination', { query: value, duration_filter: duration || 'any' });
      }, 600);
    }
  };

  const handleSearchClick = () => {
    if (query.trim()) {
      track('search_destination', {
        query,
        duration_filter: duration || 'any',
        trigger: 'button_click',
      });
    }
  };

  const handleDurationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setDuration(value);
    track('compare_option', { filter_type: 'duration', value });
  };

  return (
    <div className="relative overflow-hidden bg-[#080e1a] text-white">
      {/* ── Atmospheric background ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#f59e0b]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#3b82f6]/8 rounded-full blur-[100px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#f59e0b 1px, transparent 1px), linear-gradient(90deg, #f59e0b 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-24">
        {/* ── Eyebrow ── */}
        <div className="flex items-center justify-center mb-8">
          <span className="inline-flex items-center gap-2 border border-[#f59e0b]/30 bg-[#f59e0b]/5 text-[#f59e0b] text-xs font-mono uppercase tracking-[0.15em] px-4 py-2 rounded-full">
            <Zap className="w-3 h-3" />
            Behavioral Intelligence Platform
          </span>
        </div>

        {/* ── Headline ── */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-6">
            <BarChart3 className="w-10 h-10 text-[#f59e0b]" />
            <h1
              className="text-6xl lg:text-7xl font-black tracking-tight"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              TBO{' '}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #f59e0b 0%, #fb923c 50%, #f59e0b 100%)',
                }}
              >
                Analytica
              </span>
            </h1>
          </div>

          <p className="text-[#94a3b8] text-base max-w-2xl mx-auto leading-relaxed font-light tracking-wide">
            Every search, click, and itinerary view becomes a behavioral signal.
            Discover destinations — and generate intelligence.
          </p>
        </div>

        {/* ── Search Card ── */}
        <div className="max-w-3xl mx-auto">
          <div
            className="rounded-2xl p-[1px]"
            style={{
              background: 'linear-gradient(135deg, #f59e0b40, #1e293b, #3b82f640)',
            }}
          >
            <div className="bg-[#0d1525] rounded-2xl p-6 lg:p-8">
              <div className="grid md:grid-cols-3 gap-4 mb-5">
                {/* Destination Search */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-mono text-[#64748b] uppercase tracking-widest mb-2">
                    Where to?
                  </label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#475569] w-4 h-4" />
                    <input
                      type="text"
                      value={query}
                      onChange={handleSearchChange}
                      placeholder="Search destinations..."
                      className="w-full pl-11 pr-4 py-3.5 bg-[#151f33] border border-[#1e2d47] rounded-xl text-white placeholder-[#374151] text-sm focus:outline-none focus:border-[#f59e0b]/50 focus:ring-1 focus:ring-[#f59e0b]/30 transition-all"
                    />
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-xs font-mono text-[#64748b] uppercase tracking-widest mb-2">
                    Duration
                  </label>
                  <select
                    value={duration}
                    onChange={handleDurationChange}
                    className="w-full px-4 py-3.5 bg-[#151f33] border border-[#1e2d47] rounded-xl text-white text-sm focus:outline-none focus:border-[#f59e0b]/50 focus:ring-1 focus:ring-[#f59e0b]/30 transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Any Duration</option>
                    <option value="3-5">3–5 Days</option>
                    <option value="6-10">6–10 Days</option>
                    <option value="10+">10+ Days</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleSearchClick}
                className="w-full py-4 rounded-xl font-bold text-sm tracking-widest uppercase text-[#080e1a] transition-all duration-300 hover:shadow-[0_0_40px_#f59e0b40] active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #fb923c)',
                }}
              >
                Search Destinations
              </button>
            </div>
          </div>
        </div>

        {/* ── Signal indicators ── */}
        <div className="flex items-center justify-center gap-8 mt-10">
          {[
            { icon: Globe, label: '3 Categories' },
            { icon: MapPin, label: '9 Destinations' },
            { icon: BarChart3, label: '11 Event Types' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-[#475569]">
              <Icon className="w-4 h-4 text-[#f59e0b]/60" />
              <span className="text-xs font-mono tracking-wide">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
