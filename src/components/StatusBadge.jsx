// src/components/StatusBadge.jsx

const DOT_COLORS = {
  running:   'var(--amber)',
  completed: 'var(--green)',
  paused:    'var(--text-muted)',
  failed:    'var(--red)',
};

/**
 * Renders a coloured status pill.
 * @param {{ status: string, size?: 'sm'|'md' }} props
 */
export default function StatusBadge({ status, size = 'md' }) {
  return (
    <span className={`badge badge--${status}`} style={size === 'sm' ? { fontSize: 9, padding: '2px 7px' } : {}}>
      <span style={{
        width: 5, height: 5,
        borderRadius: '50%',
        background: DOT_COLORS[status] || 'var(--text-muted)',
        display: 'inline-block',
        animation: status === 'running' ? 'pulse-dot 2s ease-in-out infinite' : 'none',
      }} />
      {status}
    </span>
  );
}
