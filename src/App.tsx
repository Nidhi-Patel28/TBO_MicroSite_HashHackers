import React, { useState } from 'react';
import Hero from './components/Hero';
import DestinationCategories from './components/DestinationCategories';
import ItineraryModal from './components/ItineraryModal';
import AnalyticsButton from './components/AnalyticsButton';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import { Destination } from './types';

export default function App() {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);

  // ── Show analytics dashboard ──────────────────────────────────────────────
  if (showAnalytics) {
    return <AnalyticsDashboard onBack={() => setShowAnalytics(false)} />;
  }

  // ── Main microsite ────────────────────────────────────────────────────────
  return (
    <div className="relative">
      <Hero />
      <DestinationCategories onSelectDestination={setSelectedDestination} />

      {selectedDestination && (
        <ItineraryModal
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
        />
      )}

      {/* Floating analytics button — right side of screen */}
      <AnalyticsButton onClick={() => setShowAnalytics(true)} />
    </div>
  );
}