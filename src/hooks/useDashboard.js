// src/hooks/useDashboard.js
// Central state management hook for the Creator Strategy Dashboard.
// All business logic lives here; components are pure UI.
// Data is persisted in Firestore under users/{uid}/... and kept in sync
// via real-time onSnapshot listeners.

import { useState, useCallback, useMemo, useEffect } from 'react';
import { initialGrowthData } from '../data/initialData';
import { computeStats, filterExperiments, sortByRecent } from '../utils/helpers';
import {
  subscribeExperiments,
  subscribeStrategies,
  subscribeGrowthData,
  addExperimentDoc,
  updateExperimentDoc,
  deleteExperimentDoc,
  addStrategyDoc,
  setActiveStrategyDoc,
} from '../firebase/firestore';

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

/**
 * @param {string} uid - The authenticated user's Firebase UID.
 */
export function useDashboard(uid) {
  // ── Remote data (Firestore) ──────────────────────────────────
  const [experiments, setExperiments] = useState([]);
  const [strategies,  setStrategies]  = useState([]);
  const [growthData,  setGrowthData]  = useState(initialGrowthData);
  const [dbLoading,   setDbLoading]   = useState(true);
  const [dbError,     setDbError]     = useState(null);

  // ── UI state ────────────────────────────────────────────────
  const [activeTab, setActiveTab] = useState('experiments');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [showExperimentModal, setShowExperimentModal] = useState(false);
  const [showStrategyModal, setShowStrategyModal] = useState(false);
  const [editingExperiment, setEditingExperiment] = useState(null);
  const [selectedExperiment, setSelectedExperiment] = useState(null);

  // ── Subscribe to Firestore collections ───────────────────────
  useEffect(() => {
    if (!uid) return;

    setDbLoading(true);
    const onError = (err) => {
      console.error('[Firestore]', err);
      setDbError('Failed to load data. Please refresh.');
      setDbLoading(false);
    };

    let expLoaded = false;
    let stratLoaded = false;
    let growthLoaded = false;

    const checkDone = () => {
      if (expLoaded && stratLoaded && growthLoaded) setDbLoading(false);
    };

    const unsubExp = subscribeExperiments(uid, (data) => {
      setExperiments(data);
      expLoaded = true;
      checkDone();
    }, onError);

    const unsubStrat = subscribeStrategies(uid, (data) => {
      setStrategies(data);
      stratLoaded = true;
      checkDone();
    }, onError);

    const unsubGrowth = subscribeGrowthData(uid, (data) => {
      if (data.length > 0) setGrowthData(data);
      growthLoaded = true;
      checkDone();
    }, onError);

    return () => {
      unsubExp();
      unsubStrat();
      unsubGrowth();
    };
  }, [uid]);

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
  const addExperiment = useCallback(async (data) => {
    await addExperimentDoc(uid, data);
    setShowExperimentModal(false);
  }, [uid]);

  const updateExperiment = useCallback(async (id, data) => {
    await updateExperimentDoc(uid, id, data);
    setEditingExperiment(null);
    setSelectedExperiment(null);
  }, [uid]);

  const deleteExperiment = useCallback(async (id) => {
    await deleteExperimentDoc(uid, id);
    setSelectedExperiment(null);
  }, [uid]);

  // ── Strategy CRUD ────────────────────────────────────────────
  const addStrategy = useCallback(async (data) => {
    await addStrategyDoc(uid, data);
    setShowStrategyModal(false);
  }, [uid]);

  const setActiveStrategyById = useCallback(async (id) => {
    await setActiveStrategyDoc(uid, id);
  }, [uid]);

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
    dbLoading,
    dbError,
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
