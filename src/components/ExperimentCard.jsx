// src/components/ExperimentCard.jsx
import StatusBadge from './StatusBadge';
import { formatDate, durationLabel } from '../utils/helpers';
import { Calendar, Clock } from 'lucide-react';

/**
 * Card representing a single experiment.
 * @param {{ experiment: object, onClick: () => void }} props
 */
export default function ExperimentCard({ experiment, onClick }) {
  const {
    title, hypothesis, platform, category,
    status, startDate, endDate, result,
  } = experiment;

  const duration = durationLabel(startDate, endDate);

  return (
    <article className="card experiment-card animate-fade-up" onClick={onClick}>
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <StatusBadge status={status} size="sm" />
        <span className="badge badge--platform">{platform}</span>
      </div>

      {/* Title */}
      <h3 className="experiment-title">{title}</h3>

      {/* Hypothesis */}
      <p className="experiment-hypothesis">{hypothesis}</p>

      {/* Result (if exists) */}
      {result && (
        <div className="experiment-result">
          <span style={{ color: 'var(--amber)', fontWeight: 600, fontSize: 10, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Result ↗
          </span><br />
          {result}
        </div>
      )}

      {/* Footer meta */}
      <div className="experiment-meta">
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Calendar size={10} />
          {formatDate(startDate)}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Clock size={10} />
          {duration}
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
          background: 'var(--bg-elevated)',
          padding: '2px 6px',
          borderRadius: 3,
          color: 'var(--text-muted)',
        }}>
          {category}
        </span>
      </div>
    </article>
  );
}
