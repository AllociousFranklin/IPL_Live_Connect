import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const NAV_ITEMS = [
  { path: '/', icon: '🏠', label: 'Home' },
  { path: '/live', icon: '📺', label: 'Live Match' },
  { path: '/predictions', icon: '🎯', label: 'Predictions' },
  { path: '/discussions', icon: '💬', label: 'Discuss' },
  { path: '/watchparty', icon: '🎉', label: 'Watch Party' },
  { path: '/memes', icon: '😂', label: 'Memes' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside style={styles.sidebar}>
        {NAV_ITEMS.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {}),
              }}
              title={item.label}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              <span style={{...styles.navLabel, ...(isActive ? { color: '#fff' } : {})}}>{item.label}</span>
              {isActive && <div style={styles.activeBar} />}
            </button>
          );
        })}
      </aside>

      {/* Mobile Bottom Bar */}
      <nav style={styles.mobileBar}>
        {NAV_ITEMS.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{...styles.mobileItem, ...(isActive ? styles.mobileItemActive : {})}}
            >
              <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
              <span style={{ fontSize: '0.6rem', fontWeight: isActive ? 700 : 400, color: isActive ? 'var(--accent-secondary)' : 'var(--text-muted)' }}>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}

const styles = {
  sidebar: {
    position: 'fixed', top: 'var(--navbar-height)', left: 0, bottom: 0,
    width: 'var(--sidebar-width)', display: 'flex', flexDirection: 'column',
    alignItems: 'center', padding: '16px 0', gap: '4px',
    background: 'rgba(10, 14, 39, 0.9)', backdropFilter: 'blur(20px)',
    borderRight: '1px solid var(--border-subtle)', zIndex: 90,
  },
  navItem: {
    position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
    padding: '10px 8px', borderRadius: '12px', width: '56px',
    transition: 'all 0.2s', cursor: 'pointer',
  },
  navItemActive: {
    background: 'rgba(108, 92, 231, 0.2)',
  },
  navIcon: { fontSize: '1.4rem' },
  navLabel: { fontSize: '0.6rem', fontWeight: 500, color: 'var(--text-muted)' },
  activeBar: {
    position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
    width: '3px', height: '24px', borderRadius: '0 3px 3px 0',
    background: 'linear-gradient(180deg, var(--accent-primary), var(--accent-secondary))',
  },
  mobileBar: {
    display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0,
    height: '56px', background: 'rgba(10, 14, 39, 0.95)', backdropFilter: 'blur(20px)',
    borderTop: '1px solid var(--border-subtle)', zIndex: 100,
    justifyContent: 'space-around', alignItems: 'center',
  },
  mobileItem: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px',
    padding: '4px 8px', borderRadius: '8px', transition: 'all 0.2s',
  },
  mobileItemActive: { background: 'rgba(108,92,231,0.15)' },
};

// Inject media query for mobile
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @media (max-width: 768px) {
      aside[style] { display: none !important; }
      nav[style*="mobileBar"] { display: flex !important; }
    }
  `;
  document.head.appendChild(style);
}
