// src/components/StrategyView.jsx
import { useState } from 'react';
import { Plus, X, Lightbulb, CheckCircle2 } from 'lucide-react';
import { formatDate } from '../utils/helpers';

/**
 * Strategy tab: shows timeline of strategies with option to add new ones.
 */
export default function StrategyView({ strategies, experiments, onAddStrategy, onSetActive }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', startDate: new Date().toISOString().slice(0, 10) });
  const [errors, setErrors] = useState({});

  // Sort strategies by startDate ascending (timeline order)
  const sorted = [...strategies].sort((a, b) => new Date(a.startDate) - new Date(b.startDate));

  const setField = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.title.trim())       e.title = 'Required.';
    if (!form.description.trim()) e.description = 'Required.';
    if (!form.startDate)          e.startDate = 'Required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAdd = () => {
    if (!validate()) return;
    onAddStrategy({ ...form });
    setForm({ title: '', description: '', startDate: new Date().toISOString().slice(0, 10) });
    setShowForm(false);
  };

  return (
    <div>
      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <p className="section-sub">History &amp; Direction</p>
          <h2 className="section-heading">Strategy Timeline</h2>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(v => !v)}>
          {showForm ? <X size={14} /> : <Plus size={14} strokeWidth={2.5} />}
          {showForm ? 'Cancel' : 'New Strategy'}
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="card card--amber animate-fade-up" style={{ padding: 24, marginBottom: 28 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--amber)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>
            Define New Strategy →
          </p>
          <div className="form-grid">
            <div>
              <label className="label">Strategy Title *</label>
              <input className="input" placeholder="e.g. Omnichannel Owned-Audience Loop" value={form.title} onChange={e => setField('title', e.target.value)} />
              {errors.title && <p style={{ color: 'var(--red)', fontSize: 11, marginTop: 4 }}>{errors.title}</p>}
            </div>
            <div>
              <label className="label">Description *</label>
              <textarea className="textarea" placeholder="What is the strategic focus? What problem does it solve?" value={form.description} onChange={e => setField('description', e.target.value)} />
              {errors.description && <p style={{ color: 'var(--red)', fontSize: 11, marginTop: 4 }}>{errors.description}</p>}
            </div>
            <div style={{ maxWidth: 220 }}>
              <label className="label">Start Date *</label>
              <input type="date" className="input" value={form.startDate} onChange={e => setField('startDate', e.target.value)} />
              {errors.startDate && <p style={{ color: 'var(--red)', fontSize: 11, marginTop: 4 }}>{errors.startDate}</p>}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>Add Strategy</button>
            </div>
          </div>
        </div>
      )}

      {/* Layout: timeline left, insight panel right */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
        {/* Timeline */}
        <div className="card" style={{ padding: '28px 32px' }}>
          <div className="timeline">
            {sorted.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>No strategies yet.</p>
            ) : sorted.map((strat) => {
              const expCount = experiments.filter(e => e.strategyId === strat.id).length;
              return (
                <div key={strat.id} className="timeline-item">
                  <div className={`timeline-dot ${strat.active ? 'active' : ''}`} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <p className="timeline-date">{formatDate(strat.startDate)}</p>
                      <p className="timeline-strategy">{strat.title}</p>
                      <p className="timeline-note">{strat.description}</p>
                      <p style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        color: 'var(--text-muted)',
                        marginTop: 6,
                        letterSpacing: '0.05em',
                      }}>
                        {expCount} linked experiment{expCount !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, marginTop: 4 }}>
                      {strat.active ? (
                        <span className="badge badge--running">Active</span>
                      ) : (
                        <button
                          className="btn btn-ghost"
                          style={{ fontSize: 10, padding: '4px 10px' }}
                          onClick={() => onSetActive(strat.id)}
                        >
                          Set Active
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Insight sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Active strategy spotlight */}
          {strategies.find(s => s.active) && (() => {
            const active = strategies.find(s => s.active);
            const running = experiments.filter(e => e.strategyId === active.id && e.status === 'running').length;
            const completed = experiments.filter(e => e.strategyId === active.id && e.status === 'completed').length;
            return (
              <div className="card card--amber" style={{ padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <Lightbulb size={14} color="var(--amber)" />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--amber)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Current Strategy</span>
                </div>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 17, marginBottom: 8, lineHeight: 1.3 }}>{active.title}</p>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{active.description}</p>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Stat label="Running" value={running} />
                  <Stat label="Done" value={completed} />
                </div>
              </div>
            );
          })()}

          {/* Why strategy matters card */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <CheckCircle2 size={14} color="var(--green)" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Why This Matters</span>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Creators who anchor experiments to a deliberate strategy make compounding decisions — each result informs the next pivot. Track strategy changes here to understand <em>why</em> your experiments changed over time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ flex: 1, background: 'var(--bg-primary)', borderRadius: 6, padding: '8px 12px', textAlign: 'center' }}>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--text-primary)' }}>{value}</p>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 2 }}>{label}</p>
    </div>
  );
}
