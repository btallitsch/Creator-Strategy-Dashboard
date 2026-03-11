// src/components/AnalyticsView.jsx
import {
  ResponsiveContainer,
  LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart, Bar,
} from 'recharts';
import { TrendingUp, Users, Eye, Zap } from 'lucide-react';

const TOOLTIP_STYLE = {
  backgroundColor: 'var(--bg-elevated)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  fontFamily: 'IBM Plex Mono, monospace',
  fontSize: 11,
  color: 'var(--text-primary)',
};

/**
 * Analytics tab — growth charts and experiment outcome summary.
 */
export default function AnalyticsView({ growthData, experiments }) {
  // Build experiment outcome bar data
  const platforms = [...new Set(experiments.map(e => e.platform))];
  const outcomeData = platforms.map(p => {
    const exps = experiments.filter(e => e.platform === p);
    return {
      platform: p,
      completed: exps.filter(e => e.status === 'completed').length,
      running:   exps.filter(e => e.status === 'running').length,
      failed:    exps.filter(e => e.status === 'failed').length,
      paused:    exps.filter(e => e.status === 'paused').length,
    };
  });

  const latestGrowth = growthData[growthData.length - 1] || {};
  const firstGrowth  = growthData[0] || {};

  const followerGrowthPct = firstGrowth.followers
    ? Math.round(((latestGrowth.followers - firstGrowth.followers) / firstGrowth.followers) * 100)
    : 0;

  return (
    <div>
      {/* Page header */}
      <div style={{ marginBottom: 32 }}>
        <p className="section-sub">Data &amp; Insights</p>
        <h2 className="section-heading">Analytics</h2>
      </div>

      {/* Quick stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: 12,
        marginBottom: 28,
      }} className="stagger">
        {[
          { icon: Users,     label: 'Total Followers',  value: latestGrowth.followers?.toLocaleString() || '—' },
          { icon: Eye,       label: 'Monthly Views',    value: latestGrowth.views?.toLocaleString()     || '—' },
          { icon: TrendingUp,label: 'Engagement Rate',  value: latestGrowth.engagement ? `${latestGrowth.engagement}%` : '—' },
          { icon: Zap,       label: 'Follower Growth',  value: `+${followerGrowthPct}%` },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="card metric-card animate-fade-up">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                {label}
              </span>
              <Icon size={13} color="var(--amber)" />
            </div>
            <div className="metric-value" style={{ marginTop: 8 }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Charts grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Follower growth area chart */}
        <div className="card" style={{ padding: 24 }}>
          <ChartLabel>Follower Growth</ChartLabel>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={growthData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="followerGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="followers" stroke="#f59e0b" strokeWidth={2} fill="url(#followerGrad)" dot={{ fill: '#f59e0b', r: 3 }} activeDot={{ r: 5 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Engagement rate line chart */}
        <div className="card" style={{ padding: 24 }}>
          <ChartLabel>Engagement Rate (%)</ChartLabel>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={growthData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Line type="monotone" dataKey="engagement" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e', r: 3 }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly views bar + experiment outcomes */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Views bar chart */}
        <div className="card" style={{ padding: 24 }}>
          <ChartLabel>Monthly Views</ChartLabel>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={growthData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }} barSize={16}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Bar dataKey="views" fill="#60a5fa" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Experiment outcomes by platform */}
        <div className="card" style={{ padding: 24 }}>
          <ChartLabel>Experiments by Platform</ChartLabel>
          {outcomeData.length === 0 ? (
            <div className="empty-state" style={{ padding: '40px 0' }}>
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>No experiment data yet.</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={outcomeData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }} barSize={12}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="platform" tick={{ fill: 'var(--text-muted)', fontSize: 9, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Legend wrapperStyle={{ fontFamily: 'IBM Plex Mono', fontSize: 10, color: 'var(--text-secondary)' }} />
                <Bar dataKey="completed" name="completed" stackId="a" fill="#22c55e" radius={[0, 0, 0, 0]} />
                <Bar dataKey="running"   name="running"   stackId="a" fill="#f59e0b" />
                <Bar dataKey="paused"    name="paused"    stackId="a" fill="#4d566b" />
                <Bar dataKey="failed"    name="failed"    stackId="a" fill="#ef4444" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

function ChartLabel({ children }) {
  return (
    <p style={{
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      marginBottom: 16,
    }}>
      {children}
    </p>
  );
}
