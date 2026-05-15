import React from 'react';
import { useMatch } from '../context/MatchContext.jsx';
import { formatOvers } from '../utils/helpers.js';

export default function Navbar() {
  const { state } = useMatch();
  const { teams, runs, wickets, overs, phase, liveUsers } = state;

  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>🏏</span>
          <span style={styles.logoText}>IPL Live</span>
          <span style={styles.logoAccent}>Connect</span>
        </div>
      </div>

      <div style={styles.center}>
        <div style={styles.miniScore}>
          <span style={{...styles.teamBadge, background: teams.batting.gradient}}>
            {teams.batting.logo} {teams.batting.short}
          </span>
          <span style={styles.score}>{runs}/{wickets}</span>
          <span style={styles.overs}>({formatOvers(overs)})</span>
          <span style={{...styles.phaseBadge, background: `${phase.color}22`, color: phase.color}}>
            {phase.icon} {phase.name}
          </span>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.liveIndicator}>
          <span style={styles.liveDot} />
          <span style={styles.liveCount}>{liveUsers.toLocaleString()}</span>
        </div>
        <button style={styles.notifBtn} title="Notifications">🔔</button>
        <div style={styles.userAvatar}>🏏</div>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    position: 'fixed', top: 0, left: 'var(--sidebar-width)', right: 0, height: 'var(--navbar-height)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 24px', zIndex: 100,
    background: 'rgba(10, 14, 39, 0.85)', backdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--border-subtle)',
  },
  left: { display: 'flex', alignItems: 'center', gap: '16px' },
  logo: { display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-display)', fontWeight: 800 },
  logoIcon: { fontSize: '1.4rem' },
  logoText: { fontSize: '1.1rem', color: 'var(--text-primary)' },
  logoAccent: { fontSize: '1.1rem', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  center: { display: 'flex', alignItems: 'center' },
  miniScore: { display: 'flex', alignItems: 'center', gap: '10px' },
  teamBadge: { padding: '4px 12px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700, color: '#000' },
  score: { fontSize: '1.3rem', fontWeight: 800, fontFamily: 'var(--font-display)' },
  overs: { color: 'var(--text-secondary)', fontSize: '0.85rem' },
  phaseBadge: { padding: '4px 10px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 600 },
  right: { display: 'flex', alignItems: 'center', gap: '16px' },
  liveIndicator: { display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 12px', background: 'rgba(255,82,82,0.15)', borderRadius: '999px' },
  liveDot: { width: '8px', height: '8px', borderRadius: '50%', background: '#FF5252', animation: 'blink 1s ease-in-out infinite' },
  liveCount: { fontSize: '0.8rem', color: '#FF5252', fontWeight: 600 },
  notifBtn: { fontSize: '1.2rem', padding: '8px', borderRadius: '8px', background: 'rgba(139,149,201,0.1)', transition: 'all 0.2s' },
  userAvatar: { width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' },
};
