

import React, { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, Cell, PieChart, Pie, Legend,
} from 'recharts';
import {
  ArrowLeft, RefreshCw, TrendingUp, Users, Clock,
  MapPin, Layers, MousePointer, Eye, BarChart2, Activity,
} from 'lucide-react';

// ── Types ────────────────────────────────────────────────────────────────────
interface AnalyticsData {
  mostViewed:         { destination: string; views: number }[];
  categoryPopularity: { category: string; interactions: number }[];
  avgTimeOnPage:      number;
  eventsPerSession:   { session_id: string; events: number }[];
  conversionFunnel:   { event: string; count: number }[];
  scrollDepth:        { scroll_depth: number; users: number }[];
  activeByHour:       { hour: number; events: number }[];
  mostClickedCards:   { destination: string; clicks: number }[];
  uniqueVisitors:     number;
}

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

// ── Palette ──────────────────────────────────────────────────────────────────
const AMBER   = '#f59e0b';
const AMBER2  = '#fb923c';
const TEAL    = '#2dd4bf';
const BLUE    = '#60a5fa';
const PIE_COLORS = [AMBER, TEAL, BLUE, '#a78bfa', '#f472b6', '#34d399'];

const FUNNEL_ORDER = [
  'page_view', 'search_destination', 'itinerary_view',
  'day_expand', 'activity_click', 'booking_click',
];

// ── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  icon: Icon, label, value, sub, color = AMBER,
}: { icon: React.ElementType; label: string; value: string | number; sub?: string; color?: string }) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3"
      style={{ background: '#0d1525', border: '1px solid #1e2d47' }}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-widest text-[#475569]">{label}</span>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}15` }}>
          <Icon className="w-4 h-4" style={{ color }} />
        </div>
      </div>
      <div>
        <p className="text-3xl font-black text-white" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
          {value}
        </p>
        {sub && <p className="text-xs text-[#475569] mt-1 font-mono">{sub}</p>}
      </div>
    </div>
  );
}

// ── Section wrapper ──────────────────────────────────────────────────────────
function Section({ number, title, insight, children }: {
  number: string; title: string; insight: string; children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-2xl p-6"
      style={{ background: '#0d1525', border: '1px solid #1e2d47' }}
    >
      <div className="flex items-start gap-4 mb-6">
        <span
          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-[#080e1a]"
          style={{ background: `linear-gradient(135deg, ${AMBER}, ${AMBER2})` }}
        >
          {number}
        </span>
        <div className="flex-1">
          <h3
            className="text-lg font-black text-white"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            {title}
          </h3>
          <p className="text-xs text-[#f59e0b]/70 font-mono mt-0.5">👉 {insight}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

// ── Custom tooltip ────────────────────────────────────────────────────────────
const DarkTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl px-4 py-3 text-xs font-mono shadow-xl"
      style={{ background: '#0a1120', border: '1px solid #1e2d47', color: '#94a3b8' }}>
      <p className="text-white font-bold mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

// ── Empty state ───────────────────────────────────────────────────────────────
const Empty = () => (
  <div className="flex items-center justify-center h-32 text-[#334155] text-xs font-mono">
    No data yet — interact with the microsite to generate events
  </div>
);

// ── Main Dashboard ────────────────────────────────────────────────────────────
export default function AnalyticsDashboard({ onBack }: { onBack: () => void }) {
  const [data, setData]       = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
  
    try {
      const res = await fetch(`${API_URL}/api/analytics/all`);
      const json = await res.json();
  
      const clean = {
        ...json,
        mostViewed: json.mostViewed?.map((d:any)=>({
          destination:d.destination,
          views:Number(d.views)
        })) ?? [],
  
        categoryPopularity: json.categoryPopularity?.map((d:any)=>({
          category:d.category,
          interactions:Number(d.interactions)
        })) ?? [],
  
        eventsPerSession: json.eventsPerSession?.map((d:any)=>({
          session_id:d.session_id,
          events:Number(d.events)
        })) ?? [],
  
        conversionFunnel: json.conversionFunnel?.map((d:any)=>({
          event:d.event,
          count:Number(d.count)
        })) ?? [],
  
        scrollDepth: json.scrollDepth?.map((d:any)=>({
          scroll_depth:Number(d.scroll_depth),
          users:Number(d.users)
        })) ?? [],
  
        activeByHour: json.activeByHour?.map((d:any)=>({
          hour:Number(d.hour),
          events:Number(d.events)
        })) ?? [],
  
        mostClickedCards: json.mostClickedCards?.map((d:any)=>({
          destination:d.destination,
          clicks:Number(d.clicks)
        })) ?? []
      };
  
      setData(clean);
      setLastUpdated(new Date());
  
    } catch (e:any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { fetchData(); }, []);

  // ── Derived: funnel in correct order ───────────────────────────────────────
  const funnelData = data
  ? FUNNEL_ORDER.map(ev => ({
      event: ev.replace(/_/g,' '),
      count: Number(
        data.conversionFunnel?.find(r => r.event === ev)?.count ?? 0
      )
    }))
  : [];

  return (
    <div className="min-h-screen bg-[#080e1a] text-white">
      {/* ── Top bar ── */}
      <div
        className="sticky top-0 z-40 flex items-center justify-between px-6 py-4"
        style={{ background: '#080e1aee', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1e2d47' }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-[#475569] hover:text-white transition-colors font-mono"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <div className="w-px h-5 bg-[#1e2d47]" />
          <div className="flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-[#f59e0b]" />
            <span
              className="text-xl font-black"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              TBO Analytics
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-xs font-mono text-[#334155] hidden sm:block">
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono border border-[#1e2d47] text-[#475569] hover:text-white hover:border-[#f59e0b]/30 transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Error */}
        {error && (
          <div className="mb-8 p-4 rounded-xl text-sm font-mono text-red-400"
            style={{ background: '#ff000010', border: '1px solid #ff000030' }}>
            ⚠ Could not reach API: {error}. Make sure your Express server is running on port 3001.
          </div>
        )}

        {loading && !data ? (
          <div className="flex items-center justify-center h-64 text-[#475569] font-mono text-sm">
            <RefreshCw className="w-5 h-5 animate-spin mr-3 text-[#f59e0b]" /> Loading analytics…
          </div>
        ) : data ? (
          <>
            {/* ── KPI Row ── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard icon={Users}       label="Unique Visitors"    value={data.uniqueVisitors}          sub="distinct sessions"       color={AMBER} />
              <StatCard icon={Eye}         label="Total Events"       value={data.conversionFunnel.reduce((s, r) => s + Number(r.count), 0)} sub="all event types" color={TEAL} />
              <StatCard icon={Clock}       label="Avg Time on Page"   value={`${data.avgTimeOnPage}s`}     sub="across all sessions"     color={BLUE} />
              <StatCard icon={TrendingUp}  label="Booking Clicks"     value={data.conversionFunnel.find(r => r.event === 'booking_click')?.count ?? 0} sub="high purchase intent" color="#f472b6" />
            </div>

            {/* ── 3-col grid ── */}
            <div className="grid lg:grid-cols-2 gap-6 mb-6">

              {/* 1. Most Viewed Destinations */}
              <Section number="1" title="Most Viewed Destinations" insight="Top travel interest">
                {data.mostViewed.length === 0 ? <Empty /> : (
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={data.mostViewed} layout="vertical" margin={{ left: 8 }}>
                      <XAxis type="number" tick={{ fill: '#475569', fontSize: 11, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                      <YAxis dataKey="destination" type="category" width={110} tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                      <Tooltip content={<DarkTooltip />} />
                      <Bar dataKey="views" radius={[0, 6, 6, 0]} fill={AMBER} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </Section>

              {/* 2. Category Popularity */}
              <Section number="2" title="Category Popularity" insight="User preference patterns">
                {data.categoryPopularity.length === 0 ? <Empty /> : (
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={data.categoryPopularity}
                        dataKey="interactions"
                        nameKey="category"
                        cx="50%" cy="50%"
                        outerRadius={80}
                        label={({ category, percent }) =>
                          `${category?.split(' ')[0]} ${(percent * 100).toFixed(0)}%`
                        }
                        labelLine={false}
                      >
                        {data.categoryPopularity.map((_, i) => (
                          <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip content={<DarkTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </Section>
            </div>

            {/* 5. Conversion Funnel — full width */}
            <div className="mb-6">
              <Section number="5" title="Conversion Funnel" insight="Conversion rate from view → booking">
                {funnelData.every(d => d.count === 0) ? <Empty /> : (
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={funnelData} margin={{ top: 4 }}>
                      <XAxis dataKey="event" tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#475569', fontSize: 11, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                      <Tooltip content={<DarkTooltip />} />
                      <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                        {funnelData.map((_, i) => (
                          <Cell key={i} fill={`hsl(${38 + i * 12}, 95%, ${65 - i * 5}%)`} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </Section>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-6">

              {/* 6. Scroll Depth */}
              <Section number="6" title="Scroll Depth Engagement" insight="Content engagement quality">
                {data.scrollDepth.length === 0 ? <Empty /> : (
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={data.scrollDepth}>
                      <defs>
                        <linearGradient id="sdGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor={TEAL} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={TEAL} stopOpacity={0}   />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="scroll_depth" tickFormatter={v => `${v}%`} tick={{ fill: '#475569', fontSize: 11, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#475569', fontSize: 11, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                      <Tooltip content={<DarkTooltip />} />
                      <Area type="monotone" dataKey="users" stroke={TEAL} strokeWidth={2} fill="url(#sdGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </Section>

              {/* 7. Active By Hour */}
              <Section number="7" title="Most Active Time of Day" insight="When users are most active">
                {data.activeByHour.length === 0 ? <Empty /> : (
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={data.activeByHour}>
                      <defs>
                        <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor={BLUE} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={BLUE} stopOpacity={0}   />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="hour" tickFormatter={v => `${v}:00`} tick={{ fill: '#475569', fontSize: 11, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#475569', fontSize: 11, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                      <Tooltip content={<DarkTooltip />} />
                      <Area type="monotone" dataKey="events" stroke={BLUE} strokeWidth={2} fill="url(#hrGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </Section>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-6">

              {/* 8. Most Clicked Cards */}
              <Section number="8" title="Most Clicked Destination Cards" insight="Most attractive destinations">
                {data.mostClickedCards.length === 0 ? <Empty /> : (
                  <div className="space-y-2">
                    {data.mostClickedCards.map((row, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className="text-xs font-mono text-[#475569] w-5 text-right">{i + 1}</span>
                        <div className="flex-1 h-8 rounded-lg overflow-hidden relative" style={{ background: '#0a1120' }}>
                          <div
                            className="h-full rounded-lg transition-all"
                            style={{
                              width: `${(Number(row.clicks) / Number(data.mostClickedCards[0]?.clicks || 1)) * 100}%`,
                              background: `linear-gradient(90deg, ${AMBER}40, ${AMBER2}40)`,
                              borderRight: `2px solid ${AMBER}`,
                            }}
                          />
                          <span className="absolute inset-0 flex items-center px-3 text-xs font-mono text-white">
                            {row.destination}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#f59e0b] w-8 text-right">{row.clicks}</span>
                      </div>
                    ))}
                  </div>
                )}
              </Section>

              {/* 4. Events per Session */}
              <Section number="4" title="Events per Session" insight="Highly engaged users">
                {data.eventsPerSession.length === 0 ? <Empty /> : (
                  <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                    {data.eventsPerSession.map((row, i) => (
                      <div key={i} className="flex items-center gap-3 group">
                        <Activity className="w-3.5 h-3.5 text-[#334155] group-hover:text-[#f59e0b] transition-colors flex-shrink-0" />
                        <span className="text-xs font-mono text-[#475569] flex-1 truncate">
                          {row.session_id}
                        </span>
                        <span
                          className="text-xs font-mono font-bold px-2 py-0.5 rounded-full"
                          style={{ background: '#f59e0b15', color: '#f59e0b', border: '1px solid #f59e0b30' }}
                        >
                          {row.events} events
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </Section>
            </div>

            {/* 9. Unique Sessions — standalone banner */}
            <div
              className="rounded-2xl p-8 flex items-center justify-between"
              style={{
                background: 'linear-gradient(135deg, #0d1525, #111b30)',
                border: '1px solid #f59e0b20',
              }}
            >
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#f59e0b]/60 mb-2">
                  9 — Unique Visitors
                </p>
                <p
                  className="text-6xl font-black text-white"
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                >
                  {data.uniqueVisitors}
                </p>
                <p className="text-sm text-[#475569] font-mono mt-2">distinct sessions recorded</p>
              </div>
              <Users className="w-24 h-24 text-[#f59e0b]/5" />
            </div>

            {/* 3. Avg Time — already in KPI row, but show detail here */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                { label: 'Search Events',    val: data.conversionFunnel.find(r => r.event === 'search_destination')?.count ?? 0,  color: AMBER },
                { label: 'Itinerary Views',  val: data.conversionFunnel.find(r => r.event === 'itinerary_view')?.count ?? 0,      color: TEAL  },
                { label: 'Day Expansions',   val: data.conversionFunnel.find(r => r.event === 'day_expand')?.count ?? 0,          color: BLUE  },
              ].map(({ label, val, color }) => (
                <div
                  key={label}
                  className="rounded-xl p-4 text-center"
                  style={{ background: '#0d1525', border: '1px solid #1e2d47' }}
                >
                  <p className="text-3xl font-black text-white mb-1" style={{ fontFamily: '"Playfair Display", Georgia, serif', color }}>
                    {val}
                  </p>
                  <p className="text-xs font-mono text-[#475569]">{label}</p>
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
