// src/lib/events.ts

export type EventName =
  | 'page_view'
  | 'search_destination'
  | 'itinerary_view'
  | 'day_expand'
  | 'activity_click'
  | 'map_interaction'
  | 'scroll_depth'
  | 'time_on_page'
  | 'compare_option'
  | 'chat_query'
  | 'booking_click';

export interface TrackingEvent {
  event: EventName;
  properties?: Record<string, unknown>;
  timestamp?: string;
  sessionId?: string;
}

// ── Session ID ───────────────────────────────────────────────────────────────
const SESSION_ID: string = (() => {
  const existing = sessionStorage.getItem('tbo_session');
  if (existing) return existing;
  const id = `s_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  sessionStorage.setItem('tbo_session', id);
  return id;
})();

// ── API base URL — reads from Vite env var, falls back to localhost ───────────
// In your .env file: VITE_API_URL=http://localhost:3001
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

// ── Main track function ──────────────────────────────────────────────────────
export async function track(event: EventName, properties?: Record<string, unknown>) {
  const payload: TrackingEvent = {
    event,
    properties,
    timestamp: new Date().toISOString(),
    sessionId: SESSION_ID,
  };

  if (import.meta.env.DEV) {
    console.log('[TBO EVENT]', payload);
  }

  try {
    await fetch(`${API_URL}/api/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // never block the UI for analytics failures
  }
}

// ── Scroll Depth Tracker ─────────────────────────────────────────────────────
export function initScrollDepth(destinationName?: string) {
  const milestones = new Set<number>();
  const handler = () => {
    const scrollable = document.body.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const pct = Math.round((window.scrollY / scrollable) * 100);
    [25, 50, 75, 90].forEach((m) => {
      if (pct >= m && !milestones.has(m)) {
        milestones.add(m);
        track('scroll_depth', { depth_pct: m, destination: destinationName });
      }
    });
  };
  window.addEventListener('scroll', handler, { passive: true });
  return () => window.removeEventListener('scroll', handler);
}

// ── Time on Page Tracker ─────────────────────────────────────────────────────
export function initTimeOnPage(destinationName?: string) {
  const start = Date.now();
  const report = () =>
    track('time_on_page', {
      seconds: Math.round((Date.now() - start) / 1000),
      destination: destinationName,
    });
  window.addEventListener('beforeunload', report);
  return () => window.removeEventListener('beforeunload', report);
}