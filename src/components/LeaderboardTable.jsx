import React from 'react';
import { LEADERBOARD } from '../data/mockData.js';

export default function LeaderboardTable() {
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.title}>🏆 Season Leaderboard</span>
        <div style={styles.tabs}>
          <button style={{...styles.tab, ...styles.tabActive}}>Season</button>
          <button style={styles.tab}>Match</button>
          <button style={styles.tab}>Friends</button>
        </div>
      </div>
      <div style={styles.list}>
        {LEADERBOARD.map((user, i) => (
          <div key={user.rank} style={{...styles.row, animation: `slideUp 0.3s ease ${i * 0.05}s both`}}>
            <div style={styles.rankCol}>
              {user.rank <= 3 ? (
                <span style={{...styles.medal, color: ['#FFD740', '#C0C0C0', '#CD7F32'][user.rank - 1]}}>
                  {['🥇', '🥈', '🥉'][user.rank - 1]}
                </span>
              ) : (
                <span style={styles.rankNum}>#{user.rank}</span>
              )}
            </div>
            <span style={styles.avatar}>{user.avatar}</span>
            <div style={styles.userInfo}>
              <span style={styles.userName}>{user.name}</span>
              <span style={styles.level}>{user.badge} {user.level}</span>
            </div>
            <div style={styles.statsCol}>
              <span style={styles.points}>{user.points.toLocaleString()}</span>
              <span style={styles.accuracy}>{user.accuracy}% acc</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' },
  title: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' },
  tabs: { display: 'flex', gap: '4px', background: 'rgba(139,149,201,0.08)', borderRadius: '10px', padding: '3px' },
  tab: { padding: '6px 14px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s' },
  tabActive: { background: 'rgba(108,92,231,0.2)', color: 'var(--accent-primary)' },
  list: { display: 'flex', flexDirection: 'column', gap: '4px' },
  row: { display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '10px', transition: 'all 0.2s', cursor: 'pointer' },
  rankCol: { width: '32px', textAlign: 'center' },
  medal: { fontSize: '1.2rem' },
  rankNum: { color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.85rem' },
  avatar: { fontSize: '1.3rem' },
  userInfo: { flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' },
  userName: { fontWeight: 600, fontSize: '0.85rem' },
  level: { fontSize: '0.7rem', color: 'var(--text-muted)' },
  statsCol: { textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '2px' },
  points: { fontWeight: 800, color: 'var(--accent-warning)', fontFamily: 'var(--font-display)' },
  accuracy: { fontSize: '0.7rem', color: 'var(--text-muted)' },
};
