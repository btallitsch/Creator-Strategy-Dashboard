// src/utils/helpers.js

/**
 * Format a date string (YYYY-MM-DD) to a readable short form.
 * @param {string|null} dateStr
 * @returns {string}
 */
export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/**
 * Calculate the number of days between two dates.
 * @param {string} start
 * @param {string|null} end  - defaults to today
 * @returns {number}
 */
export function daysBetween(start, end = null) {
  const a = new Date(start);
  const b = end ? new Date(end) : new Date();
  return Math.max(0, Math.round((b - a) / (1000 * 60 * 60 * 24)));
}

/**
 * Generate a short unique id.
 * @param {string} prefix
 * @returns {string}
 */
export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

/**
 * Derive summary stats from an experiments array.
 * @param {Array} experiments
 * @returns {{ total: number, running: number, completed: number, winRate: number }}
 */
export function computeStats(experiments) {
  const total = experiments.length;
  const running = experiments.filter(e => e.status === 'running').length;
  const completed = experiments.filter(e => e.status === 'completed').length;
  const failed = experiments.filter(e => e.status === 'failed').length;
  const decisive = completed + failed;
  const winRate = decisive > 0 ? Math.round((completed / decisive) * 100) : 0;
  return { total, running, completed, failed, winRate };
}

/**
 * Sort experiments by most recently created.
 * @param {Array} experiments
 * @returns {Array}
 */
export function sortByRecent(experiments) {
  return [...experiments].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
}

/**
 * Filter experiments by status and/or platform.
 * @param {Array} experiments
 * @param {{ status?: string, platform?: string, search?: string }} filters
 * @returns {Array}
 */
export function filterExperiments(experiments, { status, platform, search }) {
  return experiments.filter(e => {
    if (status && status !== 'all' && e.status !== status) return false;
    if (platform && platform !== 'all' && e.platform !== platform) return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !e.title.toLowerCase().includes(q) &&
        !e.hypothesis.toLowerCase().includes(q) &&
        !(e.result || '').toLowerCase().includes(q)
      ) return false;
    }
    return true;
  });
}

/**
 * Return a human-readable duration label.
 * @param {string} start
 * @param {string|null} end
 * @returns {string}
 */
export function durationLabel(start, end) {
  const days = daysBetween(start, end);
  if (days < 7) return `${days}d`;
  if (days < 30) return `${Math.round(days / 7)}w`;
  return `${Math.round(days / 30)}mo`;
}
