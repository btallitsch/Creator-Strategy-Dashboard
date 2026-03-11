// src/firebase/firestore.js
// All Firestore operations for the dashboard.
// Data is stored under users/{uid}/experiments and users/{uid}/strategies
// so every creator's data is completely isolated.

import {
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  writeBatch,
  getDocs,
} from 'firebase/firestore';
import { db } from './config';

// ── Path helpers ─────────────────────────────────────────────

/** @param {string} uid */
const experimentsCol = (uid) => collection(db, 'users', uid, 'experiments');

/** @param {string} uid */
const strategiesCol  = (uid) => collection(db, 'users', uid, 'strategies');

/** @param {string} uid */
const growthCol      = (uid) => collection(db, 'users', uid, 'growth');

// ── Real-time listeners ──────────────────────────────────────

/**
 * Subscribe to a user's experiments, ordered by createdAt desc.
 * @param {string}   uid
 * @param {Function} onData  - called with Experiment[]
 * @param {Function} onError - called with Error
 * @returns {Function} unsubscribe
 */
export function subscribeExperiments(uid, onData, onError) {
  const q = query(experimentsCol(uid), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
    onError,
  );
}

/**
 * Subscribe to a user's strategies, ordered by startDate asc.
 * @param {string}   uid
 * @param {Function} onData
 * @param {Function} onError
 * @returns {Function} unsubscribe
 */
export function subscribeStrategies(uid, onData, onError) {
  const q = query(strategiesCol(uid), orderBy('startDate', 'asc'));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
    onError,
  );
}

/**
 * Subscribe to a user's growth data, ordered by index asc.
 * @param {string}   uid
 * @param {Function} onData
 * @param {Function} onError
 * @returns {Function} unsubscribe
 */
export function subscribeGrowthData(uid, onData, onError) {
  const q = query(growthCol(uid), orderBy('index', 'asc'));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
    onError,
  );
}

// ── Experiment CRUD ──────────────────────────────────────────

/**
 * Add a new experiment document.
 * @param {string} uid
 * @param {object} data
 * @returns {Promise<string>} new document id
 */
export async function addExperimentDoc(uid, data) {
  const ref = await addDoc(experimentsCol(uid), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/**
 * Update an existing experiment.
 * @param {string} uid
 * @param {string} id
 * @param {object} data  - partial update
 */
export async function updateExperimentDoc(uid, id, data) {
  const ref = doc(db, 'users', uid, 'experiments', id);
  await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
}

/**
 * Delete an experiment.
 * @param {string} uid
 * @param {string} id
 */
export async function deleteExperimentDoc(uid, id) {
  await deleteDoc(doc(db, 'users', uid, 'experiments', id));
}

// ── Strategy CRUD ────────────────────────────────────────────

/**
 * Add a new strategy and set it as the active one.
 * Uses a batch write to atomically deactivate all existing strategies.
 * @param {string} uid
 * @param {object} data
 * @returns {Promise<string>} new document id
 */
export async function addStrategyDoc(uid, data) {
  const batch = writeBatch(db);

  // Deactivate all existing strategies
  const existing = await getDocs(strategiesCol(uid));
  existing.forEach(d => batch.update(d.ref, { active: false }));

  // Create new active strategy
  const newRef = doc(experimentsCol(uid).parent, 'strategies', crypto.randomUUID());
  batch.set(newRef, {
    ...data,
    active: true,
    createdAt: serverTimestamp(),
  });

  await batch.commit();
  return newRef.id;
}

/**
 * Set a specific strategy as active (deactivate all others in a batch).
 * @param {string} uid
 * @param {string} id
 */
export async function setActiveStrategyDoc(uid, id) {
  const batch = writeBatch(db);
  const existing = await getDocs(strategiesCol(uid));
  existing.forEach(d => batch.update(d.ref, { active: d.id === id }));
  await batch.commit();
}

// ── New-user seed data ────────────────────────────────────────

/**
 * Seed a brand-new user's Firestore with the sample data from initialData.js.
 * Called once on first sign-up/sign-in when the user has no data yet.
 * @param {string} uid
 * @param {object[]} experiments
 * @param {object[]} strategies
 * @param {object[]} growthData
 */
export async function seedUserData(uid, experiments, strategies, growthData) {
  const batch = writeBatch(db);

  // Check if user already has data
  const existingSnap = await getDocs(strategiesCol(uid));
  if (!existingSnap.empty) return; // already seeded

  strategies.forEach(s => {
    const ref = doc(db, 'users', uid, 'strategies', s.id);
    batch.set(ref, s);
  });

  experiments.forEach(e => {
    const ref = doc(db, 'users', uid, 'experiments', e.id);
    batch.set(ref, e);
  });

  growthData.forEach((g, i) => {
    const ref = doc(db, 'users', uid, 'growth', `month-${i}`);
    batch.set(ref, { ...g, index: i });
  });

  await batch.commit();
}
