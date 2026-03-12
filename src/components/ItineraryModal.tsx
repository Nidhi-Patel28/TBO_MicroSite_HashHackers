'use client';

import { X, Clock, DollarSign, MapPin, ChevronDown, ExternalLink } from 'lucide-react';
import { Destination } from '../types';
import React, { useEffect, useRef, useState } from 'react';
import { track, initTimeOnPage } from '../lib/events';

interface ItineraryModalProps {
  destination: Destination;
  onClose: () => void;
}

export default function ItineraryModal({ destination, onClose }: ItineraryModalProps) {
  const [expandedDays, setExpandedDays] = useState<Set<number>>(new Set([1]));
  const openedAt = useRef(Date.now());

  // ── Track modal open ──────────────────────────────────────────────────────
  useEffect(() => {
    track('itinerary_view', {
      destination: destination.name,
      category: destination.category,
      price: destination.price,
      duration: destination.duration,
    });

    // Track time in modal on close
    return () => {
      track('time_on_page', {
        destination: destination.name,
        seconds: Math.round((Date.now() - openedAt.current) / 1000),
        context: 'itinerary_modal',
      });
    };
  }, [destination.name, destination.category, destination.price, destination.duration]);

  // ── Close on Escape ───────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // ── Day expand/collapse ───────────────────────────────────────────────────
  const toggleDay = (dayNumber: number) => {
    setExpandedDays((prev) => {
      const next = new Set(prev);
      if (next.has(dayNumber)) {
        next.delete(dayNumber);
      } else {
        next.add(dayNumber);
        track('day_expand', {
          destination: destination.name,
          day: dayNumber,
          day_title: destination.itinerary.find((d) => d.day === dayNumber)?.title,
        });
      }
      return next;
    });
  };

  // ── Activity click ────────────────────────────────────────────────────────
  const handleActivityClick = (activity: string, dayNumber: number) => {
    track('activity_click', {
      destination: destination.name,
      day: dayNumber,
      activity,
    });
  };

  // ── Booking click ─────────────────────────────────────────────────────────
  const handleBooking = () => {
    track('booking_click', {
      destination: destination.name,
      category: destination.category,
      price: destination.price,
      duration: destination.duration,
      time_to_book_seconds: Math.round((Date.now() - openedAt.current) / 1000),
    });
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 z-50"
      style={{ background: 'rgba(8,14,26,0.85)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="bg-[#0d1525] rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col"
        style={{ border: '1px solid #1e2d47', boxShadow: '0 24px 80px rgba(0,0,0,0.7)' }}
      >
        {/* ── Hero image ── */}
        <div className="relative h-64 lg:h-80 overflow-hidden flex-shrink-0">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1525] via-[#0d1525]/40 to-transparent" />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-[#080e1a]/60 backdrop-blur-sm text-[#94a3b8] hover:text-white p-2.5 rounded-xl border border-[#1e2d47] transition-all hover:border-[#f59e0b]/30"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Destination info overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-[#f59e0b]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#f59e0b]/80">
                {destination.category}
              </span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-white mb-4"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              {destination.name}
            </h2>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-[#94a3b8] text-sm">
                <Clock className="w-4 h-4 text-[#f59e0b]/60" />
                <span className="font-mono">{destination.duration}</span>
              </div>
              <div className="flex items-center gap-1 text-white text-sm font-bold">
                <DollarSign className="w-4 h-4 text-[#f59e0b]" />
                <span>{destination.price}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Scrollable body ── */}
        <div className="overflow-y-auto flex-1 p-6 lg:p-8">
          <p className="text-[#64748b] text-base leading-relaxed mb-10">
            {destination.description}
          </p>

          {/* Itinerary header */}
          <div className="flex items-center gap-4 mb-6">
            <h3
              className="text-2xl font-black text-white"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              Day-by-Day Itinerary
            </h3>
            <div className="flex-1 h-px bg-[#1e2d47]" />
            <span className="text-xs font-mono text-[#475569]">
              {destination.itinerary.length} days
            </span>
          </div>

          {/* Day accordion */}
          <div className="space-y-3 mb-10">
            {destination.itinerary.map((day) => {
              const isExpanded = expandedDays.has(day.day);
              return (
                <div
                  key={day.day}
                  className="rounded-xl overflow-hidden transition-all duration-300"
                  style={{
                    border: isExpanded ? '1px solid #f59e0b30' : '1px solid #1e2d47',
                    background: isExpanded ? '#0f1a2e' : '#0a1120',
                  }}
                >
                  {/* Day header — clickable */}
                  <button
                    className="w-full flex items-center gap-4 p-5 text-left"
                    onClick={() => toggleDay(day.day)}
                  >
                    <span
                      className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black"
                      style={
                        isExpanded
                          ? { background: 'linear-gradient(135deg, #f59e0b, #fb923c)', color: '#080e1a' }
                          : { background: '#151f33', color: '#475569' }
                      }
                    >
                      {day.day}
                    </span>
                    <div className="flex-1">
                      <span className="text-xs font-mono text-[#475569] uppercase tracking-widest">
                        Day {day.day}
                      </span>
                      <p className="text-white font-semibold text-sm mt-0.5">{day.title}</p>
                    </div>
                    <span className="text-xs font-mono text-[#334155] mr-2">
                      {day.activities.length} activities
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#475569] transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {/* Activities */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 space-y-2">
                      {day.activities.map((activity, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3 rounded-lg cursor-pointer group transition-all"
                          style={{ background: '#0d1525' }}
                          onClick={() => handleActivityClick(activity, day.day)}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLDivElement).style.background = '#111b30';
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLDivElement).style.background = '#0d1525';
                          }}
                        >
                          <span
                            className="flex-shrink-0 w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-mono mt-0.5 transition-all"
                            style={{
                              borderColor: '#f59e0b40',
                              color: '#f59e0b',
                              background: '#f59e0b08',
                            }}
                          >
                            {idx + 1}
                          </span>
                          <span className="text-[#94a3b8] text-sm leading-relaxed group-hover:text-white transition-colors">
                            {activity}
                          </span>
                          <ExternalLink className="flex-shrink-0 w-3.5 h-3.5 text-[#1e2d47] group-hover:text-[#f59e0b]/40 transition-colors mt-0.5 ml-auto" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Book CTA */}
          <button
            onClick={handleBooking}
            className="w-full py-4 rounded-xl font-black text-sm tracking-[0.1em] uppercase text-[#080e1a] transition-all duration-300 hover:shadow-[0_0_40px_#f59e0b30] active:scale-[0.99]"
            style={{ background: 'linear-gradient(135deg, #f59e0b, #fb923c)' }}
          >
            Book This Trip
          </button>
        </div>
      </div>
    </div>
  );
}
