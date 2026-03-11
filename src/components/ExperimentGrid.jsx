// src/components/ExperimentGrid.jsx
import { Plus, Search, RotateCcw, FlaskConical } from 'lucide-react';
import ExperimentCard from './ExperimentCard';
import { PLATFORMS, STATUSES } from '../data/initialData';

/**
 * Filter bar + responsive grid of experiment cards.
 */
export default function ExperimentGrid({
  experiments,
  filters,
  onSetFilter,
  onResetFilters,
  onNewExperiment,
  onSelectExperiment,
}) {
  const hasFilters =
    filters.status !== 'all' || filters.platform !== 'all' || filters.search !== '';

  return (
    <div>
      {/* Page header row */}
      <div style={{
        display: 'flex', alignItems: 'flex-end',
        justifyContent: 'space-between', gap: 16,
        marginBottom: 24, flexWrap: 'wrap',
      }}>
        <div>
          <p className="section-sub">Tracking</p>
          <h2 className="section-heading">Experiments</h2>
        </div>
        <button className="btn btn-primary" onClick={onNewExperiment}>
          <Plus size={14} strokeWidth={2.5} />
          New Experiment
        </button>
      </div>

      {/* Filter bar */}
      <div style={{
        display: 'flex', gap: 10, marginBottom: 20,
        flexWrap: 'wrap', alignItems: 'center',
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: '1 1 200px', minWidth: 160 }}>
          <Search
            size={13}
            style={{
              position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
          <input
            className="input"
            style={{ paddingLeft: 30 }}
            placeholder="Search experiments…"
            value={filters.search}
            onChange={e => onSetFilter('search', e.target.value)}
          />
        </div>

        {/* Status filter */}
        <select
          className="select"
          style={{ flex: '0 0 130px' }}
          value={filters.status}
          onChange={e => onSetFilter('status', e.target.value)}
        >
          <option value="all">All statuses</option>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        {/* Platform filter */}
        <select
          className="select"
          style={{ flex: '0 0 140px' }}
          value={filters.platform}
          onChange={e => onSetFilter('platform', e.target.value)}
        >
          <option value="all">All platforms</option>
          {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
        </select>

        {/* Reset */}
        {hasFilters && (
          <button className="btn btn-ghost" onClick={onResetFilters} title="Clear filters">
            <RotateCcw size={12} /> Reset
          </button>
        )}
      </div>

      {/* Count */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginBottom: 14,
      }}>
        {experiments.length} experiment{experiments.length !== 1 ? 's' : ''} shown
      </div>

      {/* Grid */}
      {experiments.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">
              <FlaskConical size={22} color="var(--text-muted)" />
            </div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--text-secondary)' }}>
              No experiments found
            </p>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', maxWidth: 280 }}>
              {hasFilters ? 'Try adjusting your filters.' : 'Add your first experiment to start tracking your creator growth strategy.'}
            </p>
            {!hasFilters && (
              <button className="btn btn-primary" style={{ marginTop: 4 }} onClick={onNewExperiment}>
                <Plus size={13} /> New Experiment
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="stagger" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 14,
        }}>
          {experiments.map(exp => (
            <ExperimentCard
              key={exp.id}
              experiment={exp}
              onClick={() => onSelectExperiment(exp)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
