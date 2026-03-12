'use client';

import { Clock, DollarSign, ArrowRight, Eye } from 'lucide-react';
import { Destination } from '../types';
import React, { useRef, useEffect } from 'react';
import { track } from '../lib/events';

interface DestinationCardProps {
  destination: Destination;
  onExplore: () => void;
  index?: number;
}

export default function DestinationCard({ destination, onExplore, index = 0 }: DestinationCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const viewTracked = useRef(false);

  // ── Track card visibility (impression) ───────────────────────────────────
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !viewTracked.current) {
          viewTracked.current = true;
          track('page_view', {
            element: 'destination_card',
            destination: destination.name,
            category: destination.category,
          });
        }
      },
      { threshold: 0.5 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [destination.name, destination.category]);

  const handleExplore = () => {
    track('itinerary_view', {
      destination: destination.name,
      category: destination.category,
      price: destination.price,
      duration: destination.duration,
    });
    onExplore();
  };

  return (
    <div
      ref={cardRef}
      className="group relative bg-[#0d1525] rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-1"
      style={{
        border: '1px solid #1e2d47',
        boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
        animationDelay: `${index * 80}ms`,
      }}
    >
      {/* ── Image ── */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1525] via-[#0d1525]/20 to-transparent" />

        {/* Category badge */}
        <span className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-[0.15em] bg-[#f59e0b]/10 border border-[#f59e0b]/30 text-[#f59e0b] px-3 py-1 rounded-full">
          {destination.category}
        </span>

        <h3 className="absolute bottom-4 left-4 text-white text-2xl font-black tracking-tight"
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
          {destination.name}
        </h3>
      </div>

      {/* ── Body ── */}
      <div className="p-6">
        <p className="text-[#64748b] text-sm mb-5 line-clamp-2 leading-relaxed">
          {destination.description}
        </p>

        {/* Meta row */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-1.5 text-[#475569] text-xs font-mono">
            <Clock className="w-3.5 h-3.5 text-[#f59e0b]/60" />
            <span>{destination.duration}</span>
          </div>
          <div className="flex items-center gap-1 text-white text-sm font-bold">
            <DollarSign className="w-4 h-4 text-[#f59e0b]" />
            <span>{destination.price}</span>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleExplore}
          className="w-full relative py-3 rounded-xl text-sm font-bold tracking-wide overflow-hidden group/btn transition-all duration-300"
          style={{
            background: 'linear-gradient(135deg, #f59e0b15, #fb923c10)',
            border: '1px solid #f59e0b30',
            color: '#f59e0b',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background =
              'linear-gradient(135deg, #f59e0b, #fb923c)';
            (e.currentTarget as HTMLButtonElement).style.color = '#080e1a';
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'transparent';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background =
              'linear-gradient(135deg, #f59e0b15, #fb923c10)';
            (e.currentTarget as HTMLButtonElement).style.color = '#f59e0b';
            (e.currentTarget as HTMLButtonElement).style.borderColor = '#f59e0b30';
          }}
        >
          <span className="flex items-center justify-center gap-2">
            <Eye className="w-4 h-4" />
            View Itinerary
            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
          </span>
        </button>
      </div>
    </div>
  );
}
