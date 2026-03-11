// src/components/Header.jsx
import { Zap } from 'lucide-react';

/**
 * Top navigation bar.
 * @param {{ activeTab: string, onTabChange: (tab: string) => void }} props
 */
export default function Header({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'experiments', label: 'Experiments' },
    { id: 'strategy',    label: 'Strategy'    },
    { id: 'analytics',   label: 'Analytics'   },
  ];

  return (
    <header style={{
      borderBottom: '1px solid var(--border)',
      background: 'rgba(11,13,17,0.9)',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      <div style={{
        maxWidth: 1400,
        margin: '0 auto',
        padding: '0 40px',
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
      }}>
        {/* Logo / Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <div style={{
            width: 32, height: 32,
            borderRadius: 8,
            background: 'var(--amber)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={16} color="#0b0d11" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 16,
              color: 'var(--text-primary)',
              lineHeight: 1.1,
            }}>Creator Strategy</div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
            }}>Dashboard</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="tab-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Right slot — future: user avatar / settings */}
        <div style={{ width: 120, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: 'var(--text-muted)',
            letterSpacing: '0.06em',
          }}>
            v1.0.0
          </div>
        </div>
      </div>
    </header>
  );
}
