// src/App.jsx
// Root component. Composes all views and passes state from useDashboard hook.

import { useDashboard } from './hooks/useDashboard';
import Header from './components/Header';
import MetricsStrip from './components/MetricsStrip';
import ExperimentGrid from './components/ExperimentGrid';
import ExperimentModal from './components/ExperimentModal';
import ExperimentDetailPanel from './components/ExperimentDetailPanel';
import StrategyView from './components/StrategyView';
import AnalyticsView from './components/AnalyticsView';

export default function App() {
  const {
    // Data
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
    experiments,
  } = useDashboard();

  return (
    <div className="app-shell">
      {/* ── Sticky header with tab navigation ── */}
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      {/* ── Main scrollable content ── */}
      <main className="main-content">
        {/* Always-visible KPI strip */}
        <MetricsStrip stats={stats} activeStrategy={activeStrategy} />

        {/* Tab views */}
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
          <AnalyticsView
            growthData={growthData}
            experiments={experiments}
          />
        )}
      </main>

      {/* ── Portals / Overlays ── */}

      {/* Experiment detail panel (slide-in) */}
      {selectedExperiment && (
        <ExperimentDetailPanel
          experiment={selectedExperiment}
          strategies={strategies}
          onEdit={openEditExperiment}
          onDelete={deleteExperiment}
          onClose={() => setSelectedExperiment(null)}
        />
      )}

      {/* Add / Edit experiment modal */}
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
