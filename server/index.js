

import express from 'express';
import cors from 'cors';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });



app.use(cors({
    origin: true,
    credentials: true
  }))
app.use(express.json());


const ALLOWED_EVENTS = new Set([
  'page_view', 'search_destination', 'itinerary_view', 'day_expand',
  'activity_click', 'map_interaction', 'scroll_depth', 'time_on_page',
  'compare_option', 'chat_query', 'booking_click',
]);

// ── POST /api/events ─────────────────────────────────────────────────────────
app.post('/api/events', async (req, res) => {
  try {
    const { event, properties, timestamp, sessionId } = req.body;
    if (!event || !ALLOWED_EVENTS.has(event))
      return res.status(400).json({ error: 'Invalid event' });

    await pool.query(
      `INSERT INTO events (event, properties, session_id, timestamp)
       VALUES ($1, $2, $3, $4)`,
      [event, JSON.stringify(properties ?? {}), sessionId ?? null,
       timestamp ? new Date(timestamp) : new Date()]
    );
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error('[/api/events]', err);
    res.status(500).json({ error: 'Internal error' });
  }
});

// ── GET /api/analytics/all ───────────────────────────────────────────────────
// ── GET /api/analytics/all ─────────────────────────────────────────────
app.get('/api/analytics/all', async (req, res) => {
    try {
  
      const safeQuery = async (query) => {
        try {
          const result = await pool.query(query);
          return result.rows;
        } catch (err) {
          console.error("Query failed:", err.message);
          return [];
        }
      };
  
      const mostViewed = await safeQuery(`
        SELECT properties->>'destination' AS destination, COUNT(*)::int AS views
        FROM events
        WHERE properties->>'destination' IS NOT NULL
        GROUP BY destination
        ORDER BY views DESC
        LIMIT 10
      `);
  
      const categoryPopularity = await safeQuery(`
        SELECT properties->>'category' AS category, COUNT(*)::int AS interactions
        FROM events
        WHERE properties->>'category' IS NOT NULL
        GROUP BY category
        ORDER BY interactions DESC
      `);
  
      const avgTime = await safeQuery(`
        SELECT ROUND(AVG((properties->>'seconds')::int)) AS avg_seconds
        FROM events
        WHERE event = 'time_on_page'
          AND properties->>'seconds' IS NOT NULL
      `);
  
      const eventsPerSession = await safeQuery(`
        SELECT session_id, COUNT(*)::int AS events
        FROM events
        WHERE session_id IS NOT NULL
        GROUP BY session_id
        ORDER BY events DESC
        LIMIT 10
      `);
  
      const conversionFunnel = await safeQuery(`
        SELECT event, COUNT(*)::int AS count
        FROM events
        GROUP BY event
        ORDER BY count DESC
      `);
  
      const scrollDepth = await safeQuery(`
        SELECT 
          (properties->>'depth_pct')::int AS scroll_depth,
          COUNT(*)::int AS users
        FROM events
        WHERE event = 'scroll_depth'
          AND properties->>'depth_pct' ~ '^[0-9]+$'
        GROUP BY scroll_depth
        ORDER BY scroll_depth
      `);
  
      const activeByHour = await safeQuery(`
        SELECT 
          EXTRACT(HOUR FROM timestamp)::int AS hour,
          COUNT(*)::int AS events
        FROM events
        GROUP BY hour
        ORDER BY hour
      `);
  
      const mostClickedCards = await safeQuery(`
        SELECT 
          properties->>'destination' AS destination,
          COUNT(*)::int AS clicks
        FROM events
        WHERE properties->>'element' = 'destination_card'
        GROUP BY destination
        ORDER BY clicks DESC
        LIMIT 10
      `);
  
      const uniqueVisitors = await safeQuery(`
        SELECT COUNT(DISTINCT session_id)::int AS visitors
        FROM events
      `);
  
      res.json({
        mostViewed,
        categoryPopularity,
        avgTimeOnPage: avgTime[0]?.avg_seconds ?? 0,
        eventsPerSession,
        conversionFunnel,
        scrollDepth,
        activeByHour,
        mostClickedCards,
        uniqueVisitors: uniqueVisitors[0]?.visitors ?? 0
      });
  
    } catch (err) {
      console.error("/api/analytics/all error:", err);
      res.status(500).json({ error: "Analytics query failed" });
    }
  });
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`TBO API running on http://localhost:${PORT}`));