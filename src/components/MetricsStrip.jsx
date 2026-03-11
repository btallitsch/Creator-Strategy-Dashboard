// src/components/MetricsStrip.jsx
import { FlaskConical, CheckCircle, Flame, TrendingUp } from 'lucide-react';

/**
 * Top-of-page KPI metric cards.
 * @param {{ stats: object, activeStrategy: object|null }} props
 */
export default function MetricsStrip({ stats, activeStrategy }) {
  const metrics = [
    {
      label: 'Total Experiments',
      value: stats.total,
      icon: FlaskConical,
      delta: stats.running > 0 ? `${stats.running} running` : 'none active',
      deltaType: stats.running > 0 ? 'up' : 'neutral',
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: CheckCircle,
      delta: `${stats.failed} failed`,
      deltaType: stats.failed > 0 ? 'down' : 'neutral',
    },
    {
      label: 'Win Rate',
      value: `${stats.winRate}%`,
      icon: TrendingUp,
      delta: stats.winRate >= 60 ? 'above target' : stats.winRate >= 40 ? 'on track' : 'needs review',
      deltaType: stats.winRate >= 60 ? 'up' : stats.winRate >= 40 ? 'neutral' : 'down',
    },
    {
      label: 'Active Strategy',
      value: activeStrategy ? activeStrategy.title : 'None',
      isText: true,
      icon: Flame,
      delta: activeStrategy ? 'current focus' : 'set one now',
      deltaType: activeStrategy ? 'up' : 'neutral',
    },
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: 12,
      marginBottom: 32,
    }}>
      {metrics.map((m, i) => {
        const Icon = m.icon;
        return (
          <div
            key={m.label}
            className="card metric-card animate-fade-up"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 4,
            }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}>
                {m.label}
              </span>
              <div style={{
                width: 28, height: 28,
                borderRadius: 6,
                background: 'var(--amber-glow)',
                border: '1px solid rgba(245,158,11,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={13} color="var(--amber)" />
              </div>
            </div>

            <div
              className="metric-value"
              style={m.isText ? {
                fontSize: 18,
                fontFamily: 'var(--font-display)',
                marginTop: 10,
                marginBottom: 8,
                lineHeight: 1.25,
                color: 'var(--text-primary)',
              } : {}}
            >
              {m.value}
            </div>

            <div className={`metric-delta ${m.deltaType}`}>
              {m.deltaType === 'up' && '↑ '}
              {m.deltaType === 'down' && '↓ '}
              {m.delta}
            </div>
          </div>
        );
      })}
    </div>
  );
}
