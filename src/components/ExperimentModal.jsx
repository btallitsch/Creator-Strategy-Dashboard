// src/components/ExperimentModal.jsx
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { PLATFORMS, CATEGORIES, STATUSES } from '../data/initialData';

const EMPTY_FORM = {
  title: '',
  hypothesis: '',
  platform: 'YouTube',
  category: 'Content Format',
  status: 'running',
  startDate: new Date().toISOString().slice(0, 10),
  endDate: '',
  result: '',
  strategyId: '',
};

/**
 * Modal for creating or editing an experiment.
 * @param {{ experiment?: object, strategies: object[], onSave: (data)=>void, onClose: ()=>void }} props
 */
export default function ExperimentModal({ experiment, strategies, onSave, onClose }) {
  const isEdit = Boolean(experiment);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (experiment) {
      setForm({
        title:      experiment.title      || '',
        hypothesis: experiment.hypothesis || '',
        platform:   experiment.platform   || 'YouTube',
        category:   experiment.category   || 'Content Format',
        status:     experiment.status     || 'running',
        startDate:  experiment.startDate  || '',
        endDate:    experiment.endDate    || '',
        result:     experiment.result     || '',
        strategyId: experiment.strategyId || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [experiment]);

  const setField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim())      e.title      = 'Title is required.';
    if (!form.hypothesis.trim()) e.hypothesis = 'Hypothesis is required.';
    if (!form.startDate)         e.startDate  = 'Start date is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const payload = {
      ...form,
      endDate:    form.endDate    || null,
      result:     form.result     || null,
      strategyId: form.strategyId || null,
    };
    if (isEdit) {
      onSave(experiment.id, payload);
    } else {
      onSave(payload);
    }
  };

  const stopPropagation = e => e.stopPropagation();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={stopPropagation}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20 }}>
              {isEdit ? 'Edit Experiment' : 'New Experiment'}
            </h3>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 2 }}>
              {isEdit ? 'Update the details below' : 'Define your hypothesis and track results'}
            </p>
          </div>
          <button className="btn btn-ghost" style={{ padding: '6px 8px' }} onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          <div className="form-grid">
            {/* Title */}
            <div>
              <label className="label">Experiment Title *</label>
              <input
                className="input"
                placeholder="e.g. 30-day daily posting challenge"
                value={form.title}
                onChange={e => setField('title', e.target.value)}
              />
              {errors.title && <p style={{ color: 'var(--red)', fontSize: 11, marginTop: 4 }}>{errors.title}</p>}
            </div>

            {/* Hypothesis */}
            <div>
              <label className="label">Hypothesis *</label>
              <textarea
                className="textarea"
                placeholder="If I do X, then Y will happen because Z…"
                value={form.hypothesis}
                onChange={e => setField('hypothesis', e.target.value)}
              />
              {errors.hypothesis && <p style={{ color: 'var(--red)', fontSize: 11, marginTop: 4 }}>{errors.hypothesis}</p>}
            </div>

            {/* Platform + Category */}
            <div className="form-grid-2">
              <div>
                <label className="label">Platform</label>
                <select className="select" value={form.platform} onChange={e => setField('platform', e.target.value)}>
                  {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Category</label>
                <select className="select" value={form.category} onChange={e => setField('category', e.target.value)}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {/* Status + Strategy */}
            <div className="form-grid-2">
              <div>
                <label className="label">Status</label>
                <select className="select" value={form.status} onChange={e => setField('status', e.target.value)}>
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Linked Strategy</label>
                <select className="select" value={form.strategyId} onChange={e => setField('strategyId', e.target.value)}>
                  <option value="">— None —</option>
                  {strategies.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                </select>
              </div>
            </div>

            {/* Dates */}
            <div className="form-grid-2">
              <div>
                <label className="label">Start Date *</label>
                <input
                  type="date"
                  className="input"
                  value={form.startDate}
                  onChange={e => setField('startDate', e.target.value)}
                />
                {errors.startDate && <p style={{ color: 'var(--red)', fontSize: 11, marginTop: 4 }}>{errors.startDate}</p>}
              </div>
              <div>
                <label className="label">End Date</label>
                <input
                  type="date"
                  className="input"
                  value={form.endDate}
                  onChange={e => setField('endDate', e.target.value)}
                />
              </div>
            </div>

            {/* Result */}
            <div>
              <label className="label">Result / Outcome</label>
              <textarea
                className="textarea"
                placeholder="What happened? Include metrics if available…"
                value={form.result}
                onChange={e => setField('result', e.target.value)}
                style={{ minHeight: 70 }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            {isEdit ? 'Save Changes' : 'Add Experiment'}
          </button>
        </div>
      </div>
    </div>
  );
}
