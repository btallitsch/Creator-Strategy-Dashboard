// src/App.jsx
// Root component. Handles auth state gating and composes all views.

import { useAuth } from './hooks/useAuth.jsx';
import { useDashboard } from './hooks/useDashboard';
import Header from './components/Header';
import MetricsStrip from './components/MetricsStrip';
import ExperimentGrid from './components/ExperimentGrid';
import ExperimentModal from './components/ExperimentModal';
import ExperimentDetailPanel from './components/ExperimentDetailPanel';
import StrategyView from './components/StrategyView';
import AnalyticsView from './components/AnalyticsView';
import AuthScreen from './components/AuthScreen';
import { Zap, AlertCircle } from 'lucide-react';

function LoadingScreen({ message = 'Loading…' }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 16,
    }}>
      <div style={{
        width: 44, height: 44,
        borderRadius: 10,
        background: 'var(--amber)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        animation: 'pulse-dot 1.5s ease-in-out infinite',
      }}>
        <Zap size={20} color="#0b0d11" strokeWidth={2.5} />
      </div>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {message}
      </p>
    </div>
  );
}

function ErrorBanner({ message }) {
  return (
    <div style={{
      padding: '10px 16px',
      background: 'var(--red-dim)',
      borderBottom: '1px solid rgba(239,68,68,0.3)',
      display: 'flex', alignItems: 'center', gap: 8,
      fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--red)',
    }}>
      <AlertCircle size={13} />
      {message}
    </div>
  );
}

function Dashboard({ user }) {
  const {
    experiments, filteredExperiments, strategies, growthData,
    stats, activeStrategy, dbLoading, dbError,
    activeTab, setActiveTab,
    filters, setFilter, resetFilters,
    showExperimentModal, openNewExperiment, closeExperimentModal,
    editingExperiment, openEditExperiment,
    selectedExperiment, setSelectedExperiment,
    addExperiment, updateExperiment, deleteExperiment,
    addStrategy, setActiveStrategyById,
  } = useDashboard(user.uid);

  if (dbLoading) return <LoadingScreen message="Loading your data…" />;

  return (
    <div className="app-shell">
      <Header activeTab={activeTab} onTabChange={setActiveTab} user={user} />
      {dbError && <ErrorBanner message={dbError} />}
      <main className="main-content">
        <MetricsStrip stats={stats} activeStrategy={activeStrategy} />
        {activeTab === 'experiments' && (
          <ExperimentGrid
            experiments={filteredExperiments}
            filters={filters}
            onSetFilter={setFilter}
            onResetFilters={resetFilters}
            onNewExperiment={openNewExperiment}
            onSelectExperiment={setSelectedExperiment}
          />
        )}
        {activeTab === 'strategy' && (
          <StrategyView
            strategies={strategies}
            experiments={experiments}
            onAddStrategy={addStrategy}
            onSetActive={setActiveStrategyById}
          />
        )}
        {activeTab === 'analytics' && (
          <AnalyticsView growthData={growthData} experiments={experiments} />
        )}
      </main>
      {selectedExperiment && (
        <ExperimentDetailPanel
          experiment={selectedExperiment}
          strategies={strategies}
          onEdit={openEditExperiment}
          onDelete={deleteExperiment}
          onClose={() => setSelectedExperiment(null)}
        />
      )}
      {showExperimentModal && (
        <ExperimentModal
          experiment={editingExperiment}
          strategies={strategies}
          onSave={editingExperiment ? updateExperiment : addExperiment}
          onClose={closeExperimentModal}
        />
      )}
    </div>
  );
}

export default function App() {
  const { status, user } = useAuth();
  if (status === 'loading')         return <LoadingScreen message="Authenticating…" />;
  if (status === 'unauthenticated') return <AuthScreen />;
  return <Dashboard user={user} />;
}
