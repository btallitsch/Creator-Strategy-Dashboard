// src/components/ExperimentDetailPanel.jsx
import { X, Pencil, Trash2, Calendar, Clock, Tag } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatDate, durationLabel } from '../utils/helpers';

/**
 * Side panel shown when a user clicks an experiment card.
 */
export default function ExperimentDetailPanel({ experiment, strategies, onEdit, onDelete, onClose }) {
  if (!experiment) return null;

  const linkedStrategy = strategies.find(s => s.id === experiment.strategyId);
  const duration = durationLabel(experiment.startDate, experiment.endDate);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      {/* Dimmed backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(3px)',
        }}
      />

      {/* Panel */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 480,
          background: 'var(--bg-elevated)',
          borderLeft: '1px solid var(--border)',
          overflowY: 'auto',
          animation: 'fadeUp 0.25s ease',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '24px 28px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
        }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ marginBottom: 10, display: 'flex', gap: 6 }}>
              <StatusBadge status={experiment.status} />
              <span className="badge badge--platform">{experiment.platform}</span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 22,
              lineHeight: 1.25,
              color: 'var(--text-primary)',
            }}>
              {experiment.title}
            </h2>
          </div>
          <button className="btn btn-ghost" style={{ padding: '6px 8px', flexShrink: 0 }} onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '24px 28px', flex: 1 }}>
          {/* Meta strip */}
          <div style={{
            display: 'flex', gap: 20, flexWrap: 'wrap',
            fontFamily: 'var(--font-mono)', fontSize: 11,
            color: 'var(--text-secondary)',
            marginBottom: 24,
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={11} /> {formatDate(experiment.startDate)}
              {experiment.endDate ? ` → ${formatDate(experiment.endDate)}` : ' → ongoing'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Clock size={11} /> {duration}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Tag size={11} /> {experiment.category}
            </span>
          </div>

          {/* Hypothesis */}
          <Section label="Hypothesis">
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {experiment.hypothesis}
            </p>
          </Section>

          {/* Result */}
          {experiment.result ? (
            <Section label="Result / Outcome">
              <div style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border)',
                borderLeft: '3px solid var(--amber)',
                borderRadius: 6,
                padding: '12px 14px',
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
              }}>
                {experiment.result}
              </div>
            </Section>
          ) : (
            <Section label="Result / Outcome">
              <p style={{ fontSize: 12, color: 'var(--text-muted)', fontStyle: 'italic' }}>
                No results recorded yet. Update once the experiment concludes.
              </p>
            </Section>
          )}

          {/* Linked strategy */}
          {linkedStrategy && (
            <Section label="Linked Strategy">
              <div style={{
                padding: '10px 14px',
                background: 'var(--amber-glow)',
                border: '1px solid rgba(245,158,11,0.2)',
                borderRadius: 6,
              }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--amber)' }}>
                  {linkedStrategy.title}
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4, lineHeight: 1.5 }}>
                  {linkedStrategy.description}
                </p>
              </div>
            </Section>
          )}
        </div>

        {/* Footer actions */}
        <div style={{
          padding: '16px 28px 28px',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          gap: 10,
        }}>
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => onEdit(experiment)}>
            <Pencil size={13} /> Edit
          </button>
          <button className="btn btn-danger" onClick={() => {
            if (window.confirm('Delete this experiment? This cannot be undone.')) onDelete(experiment.id);
          }}>
            <Trash2 size={13} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ label, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <p style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginBottom: 8,
      }}>
        {label}
      </p>
      {children}
    </div>
  );
}
