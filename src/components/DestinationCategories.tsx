'use client';

import { Waves, Mountain, Landmark } from 'lucide-react';
import CategorySection from './CategorySection';
import { Destination } from '../types';
import { beachDestinations, mountainDestinations, heritageDestinations } from '../data/destinations';
import React from 'react';

interface DestinationCategoriesProps {
  onSelectDestination: (destination: Destination) => void;
}

export default function DestinationCategories({ onSelectDestination }: DestinationCategoriesProps) {
  return (
    <div className="bg-[#080e1a] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* ── Section intro ── */}
        <div className="mb-16 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#f59e0b]/70 mb-3">
            Browse by category
          </p>
          <h2
            className="text-4xl font-black text-white"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Destinations
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#f59e0b] to-[#fb923c] mx-auto mt-4" />
        </div>

        <CategorySection
          icon={<Waves className="w-7 h-7" />}
          number="1"
          title="Beach Destinations"
          description="Imagine strolling on a pristine beach and relishing incredible seafood without a worry in the world. Plan a holiday to a beach destination and enjoy adrenalin pumping sports activities with your loved ones."
          destinations={beachDestinations}
          onSelectDestination={onSelectDestination}
        />

        <CategorySection
          icon={<Mountain className="w-7 h-7" />}
          number="2"
          title="Hills & Mountains"
          description="Answer the call of the mountains with specially curated holiday ideas. Treat the nature lover in you to the serene bliss of lofty hills and explore hidden gems on an epic adventure."
          destinations={mountainDestinations}
          onSelectDestination={onSelectDestination}
        />

        <CategorySection
          icon={<Landmark className="w-7 h-7" />}
          number="3"
          title="Heritage Destinations"
          description="Explore heritage destinations and plan a holiday to visit historical monuments in UNESCO-identified heritage sites. Marvel at the stories and legacies of majestic dynasties while you walk through their historic lanes."
          destinations={heritageDestinations}
          onSelectDestination={onSelectDestination}
        />
      </div>
    </div>
  );
}
