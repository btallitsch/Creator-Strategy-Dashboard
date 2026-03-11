// src/components/Header.jsx
import { Zap, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.jsx';

/**
 * Top navigation bar.
 * @param {{ activeTab: string, onTabChange: (tab: string) => void, user: object }} props
 */
export default function Header({ activeTab, onTabChange, user }) {
  const { signOut } = useAuth();

  const tabs = [
    { id: 'experiments', label: 'Experiments' },
    { id: 'strategy',    label: 'Strategy'    },
    { id: 'analytics',   label: 'Analytics'   },
  ];

  const initials = user?.displayName
    ? user.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user?.email?.[0]?.toUpperCase() || '?';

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

        {/* User info + sign out */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          {/* Avatar */}
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="avatar"
              style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)' }}
            />
          ) : (
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--amber)',
            }}>
              {initials}
            </div>
          )}

          {/* Name / email */}
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: 'var(--text-secondary)',
            maxWidth: 120,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {user?.displayName || user?.email || ''}
          </span>

          {/* Sign out */}
          <button
            className="btn btn-ghost"
            style={{ padding: '5px 8px', gap: 5 }}
            onClick={signOut}
            title="Sign out"
          >
            <LogOut size={13} />
          </button>
        </div>
      </div>
    </header>
  );
}
