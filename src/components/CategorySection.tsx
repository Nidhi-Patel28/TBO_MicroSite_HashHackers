'use client';

import { ReactNode, useRef, useEffect } from 'react';
import DestinationCard from './DestinationCard';
import { Destination } from '../types';
import React from 'react';
import { track } from '../lib/events';

interface CategorySectionProps {
  icon: ReactNode;
  number: string;
  title: string;
  description: string;
  destinations: Destination[];
  onSelectDestination: (destination: Destination) => void;
}

export default function CategorySection({
  icon,
  number,
  title,
  description,
  destinations,
  onSelectDestination,
}: CategorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewTracked = useRef(false);

  // ── Track section impression ───────────────
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !viewTracked.current) {
          viewTracked.current = true;
          track('page_view', {
            element: 'category_section',
            category: title,
            destination_count: destinations.length,
          });
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [title, destinations.length]);

  return (
    <section ref={sectionRef} className="mb-24">
      {/* ── Section header ── */}
      <div className="flex items-start mb-10 gap-6">
        {/* Number */}
        <div
          className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center font-black text-2xl text-[#080e1a]"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #fb923c)' }}
        >
          {number}
        </div>

        <div className="flex-1 pt-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[#f59e0b]">{icon}</span>
            <h2
              className="text-3xl font-black text-white tracking-tight"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              {title}
            </h2>
          </div>
          <p className="text-[#64748b] text-sm leading-relaxed max-w-2xl">{description}</p>
        </div>

        {/* Count badge */}
        <div className="flex-shrink-0 hidden md:flex items-center gap-1.5 border border-[#1e2d47] bg-[#0d1525] px-4 py-2 rounded-full text-xs font-mono text-[#475569]">
          <span className="text-[#f59e0b] font-bold">{destinations.length}</span>
          <span>destinations</span>
        </div>
      </div>

      {/* ── Destination grid ── */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinations.map((destination, idx) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            index={idx}
            onExplore={() => onSelectDestination(destination)}
          />
        ))}
      </div>
    </section>
  );
}
