import React from 'react';
import { USER_PROFILE } from '../data/mockData.js';

export default function BadgeDisplay() {
  const user = USER_PROFILE;
  const levels = ['Rookie', 'Fan', 'Enthusiast', 'Expert', 'Legend', 'Hall of Fame'];
  const currentIdx = levels.indexOf(user.level);
  const progress = ((currentIdx + 1) / levels.length) * 100;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.avatarSection}>
          <div style={styles.avatar}>{user.avatar}</div>
          <div>
            <div style={styles.name}>{user.name}</div>
            <div style={styles.level}>🏅 {user.level}</div>
          </div>
        </div>
        <div style={styles.pointsBox}>
          <div style={styles.pointsNum}>{user.points.toLocaleString()}</div>
          <div style={styles.pointsLabel}>points</div>
        </div>
      </div>
      <div style={styles.progressSection}>
        <div style={styles.progressLabel}>
          <span>{user.level}</span>
          <span style={{ color: 'var(--text-muted)' }}>{levels[Math.min(currentIdx + 1, levels.length - 1)]}</span>
        </div>
        <div style={styles.progressBar}>
          <div style={{...styles.progressFill, width: `${progress}%`}} />
        </div>
      </div>
      <div style={styles.stats}>
        <div style={styles.stat}>
          <div style={styles.statNum}>{user.predictions}</div>
          <div style={styles.statLabel}>Predictions</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statNum}>{user.accuracy}%</div>
          <div style={styles.statLabel}>Accuracy</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statNum}>#{user.rank}</div>
          <div style={styles.statLabel}>Rank</div>
        </div>
      </div>
      <div style={styles.badges}>
        <div style={styles.badgesTitle}>Earned Badges</div>
        <div style={styles.badgesList}>
          {user.badges.map((badge, i) => (
            <span key={i} style={styles.badge}>{badge}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  avatarSection: { display: 'flex', alignItems: 'center', gap: '12px' },
  avatar: { width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' },
  name: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem' },
  level: { color: 'var(--accent-warning)', fontSize: '0.8rem', fontWeight: 600 },
  pointsBox: { textAlign: 'right' },
  pointsNum: { fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.5rem', color: 'var(--accent-warning)' },
  pointsLabel: { color: 'var(--text-muted)', fontSize: '0.7rem', textTransform: 'uppercase' },
  progressSection: { display: 'flex', flexDirection: 'column', gap: '6px' },
  progressLabel: { display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600 },
  progressBar: { height: '6px', background: 'rgba(139,149,201,0.15)', borderRadius: '999px', overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: '999px', background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))', transition: 'width 1s ease' },
  stats: { display: 'flex', justifyContent: 'space-around', padding: '12px 0', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' },
  stat: { textAlign: 'center' },
  statNum: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem' },
  statLabel: { color: 'var(--text-muted)', fontSize: '0.7rem', marginTop: '2px' },
  badges: { display: 'flex', flexDirection: 'column', gap: '8px' },
  badgesTitle: { fontWeight: 600, fontSize: '0.85rem' },
  badgesList: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  badge: { padding: '6px 14px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600, background: 'linear-gradient(135deg, rgba(108,92,231,0.15), rgba(0,210,255,0.15))', border: '1px solid rgba(108,92,231,0.2)' },
};
