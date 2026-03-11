// src/hooks/useDashboard.js
// Central state management hook for the Creator Strategy Dashboard.
// All business logic lives here; components are pure UI.

import { useState, useCallback, useMemo } from 'react';
import { initialExperiments, initialStrategies, initialGrowthData } from '../data/initialData';
import { generateId, computeStats, filterExperiments, sortByRecent } from '../utils/helpers';

/**
 * @typedef {Object} Experiment
 * @property {string}      id
 * @property {string}      title
 * @property {string}      hypothesis
 * @property {string}      platform
 * @property {string}      category
 * @property {'running'|'completed'|'paused'|'failed'} status
 * @property {string}      startDate
 * @property {string|null} endDate
 * @property {string|null} result
 * @property {string}      strategyId
 * @property {string}      createdAt
 */

/**
 * @typedef {Object} Strategy
 * @property {string}  id
 * @property {string}  title
 * @property {string}  description
 * @property {string}  startDate
 * @property {boolean} active
 * @property {string}  createdAt
 */

/**
 * @typedef {Object} Filters
 * @property {string} status
 * @property {string} platform
 * @property {string} search
 */

const DEFAULT_FILTERS = { status: 'all', platform: 'all', search: '' };

export function useDashboard() {
  // ── Core state ──────────────────────────────────────────────
  const [experiments, setExperiments] = useState(initialExperiments);
  const [strategies, setStrategies] = useState(initialStrategies);
  const [growthData] = useState(initialGrowthData);

  // ── UI state ────────────────────────────────────────────────
  const [activeTab, setActiveTab] = useState('experiments');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [showExperimentModal, setShowExperimentModal] = useState(false);
  const [showStrategyModal, setShowStrategyModal] = useState(false);
  const [editingExperiment, setEditingExperiment] = useState(null);
  const [selectedExperiment, setSelectedExperiment] = useState(null);

  // ── Derived data ────────────────────────────────────────────
  const stats = useMemo(() => computeStats(experiments), [experiments]);

  const activeStrategy = useMemo(
    () => strategies.find(s => s.active) || null,
    [strategies],
  );

  const filteredExperiments = useMemo(
    () => filterExperiments(sortByRecent(experiments), filters),
    [experiments, filters],
  );

  // ── Experiment CRUD ─────────────────────────────────────────
  const addExperiment = useCallback((data) => {
    const newExp = {
      ...data,
      id: generateId('exp'),
      createdAt: new Date().toISOString(),
    };
    setExperiments(prev => [newExp, ...prev]);
    setShowExperimentModal(false);
  }, []);

  const updateExperiment = useCallback((id, data) => {
    setExperiments(prev =>
      prev.map(e => (e.id === id ? { ...e, ...data } : e)),
    );
    setEditingExperiment(null);
    setSelectedExperiment(null);
  }, []);

  const deleteExperiment = useCallback((id) => {
    setExperiments(prev => prev.filter(e => e.id !== id));
    setSelectedExperiment(null);
  }, []);

  // ── Strategy CRUD ────────────────────────────────────────────
  const addStrategy = useCallback((data) => {
    // New strategy becomes the active one; deactivate others
    setStrategies(prev => [
      ...prev.map(s => ({ ...s, active: false })),
      { ...data, id: generateId('strat'), active: true, createdAt: new Date().toISOString() },
    ]);
    setShowStrategyModal(false);
  }, []);

  const setActiveStrategyById = useCallback((id) => {
    setStrategies(prev => prev.map(s => ({ ...s, active: s.id === id })));
  }, []);

  // ── Filter helpers ───────────────────────────────────────────
  const setFilter = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  // ── Modal helpers ────────────────────────────────────────────
  const openNewExperiment = useCallback(() => {
    setEditingExperiment(null);
    setShowExperimentModal(true);
  }, []);

  const openEditExperiment = useCallback((exp) => {
    setEditingExperiment(exp);
    setShowExperimentModal(true);
    setSelectedExperiment(null);
  }, []);

  const closeExperimentModal = useCallback(() => {
    setShowExperimentModal(false);
    setEditingExperiment(null);
  }, []);

  return {
    // Data
    experiments,
    filteredExperiments,
    strategies,
    growthData,
    stats,
    activeStrategy,
    // UI state
    activeTab, setActiveTab,
    filters, setFilter, resetFilters,
    showExperimentModal, openNewExperiment, closeExperimentModal,
    showStrategyModal, setShowStrategyModal,
    editingExperiment, openEditExperiment,
    selectedExperiment, setSelectedExperiment,
    // Actions
    addExperiment,
    updateExperiment,
    deleteExperiment,
    addStrategy,
    setActiveStrategyById,
  };
}
