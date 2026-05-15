import React from 'react';
import { useMatch } from '../context/MatchContext.jsx';

export default function WinProbability() {
  const { state } = useMatch();
  const { teams, winProbability } = state;
  const battingProb = Math.round(winProbability);
  const bowlingProb = 100 - battingProb;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.title}>📊 Win Probability</span>
        <span style={styles.aiTag}>AI Powered</span>
      </div>
      <div style={styles.teams}>
        <div style={styles.teamLabel}>
          <span style={{...styles.dot, background: teams.batting.color}} />
          <span>{teams.batting.short}</span>
          <span style={{...styles.prob, color: battingProb > 50 ? 'var(--accent-success)' : 'var(--text-secondary)'}}>{battingProb}%</span>
        </div>
        <div style={styles.teamLabel}>
          <span style={{...styles.dot, background: teams.bowling.color}} />
          <span>{teams.bowling.short}</span>
          <span style={{...styles.prob, color: bowlingProb > 50 ? 'var(--accent-success)' : 'var(--text-secondary)'}}>{bowlingProb}%</span>
        </div>
      </div>
      <div style={styles.barContainer}>
        <div style={{...styles.barFill, width: `${battingProb}%`, background: teams.batting.gradient, boxShadow: `0 0 12px ${teams.batting.color}44`}} />
        <div style={{...styles.barFill, width: `${bowlingProb}%`, background: teams.bowling.gradient, boxShadow: `0 0 12px ${teams.bowling.color}44`}} />
      </div>
      <div style={styles.footer}>
        <span style={styles.footerText}>Based on current match situation, run rate & historical data</span>
      </div>
    </div>
  );
}

const styles = {
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' },
  aiTag: { padding: '2px 8px', borderRadius: '999px', fontSize: '0.65rem', fontWeight: 600, background: 'linear-gradient(135deg, rgba(108,92,231,0.2), rgba(0,210,255,0.2))', color: 'var(--accent-secondary)', border: '1px solid rgba(0,210,255,0.2)' },
  teams: { display: 'flex', justifyContent: 'space-between' },
  teamLabel: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 600 },
  dot: { width: '10px', height: '10px', borderRadius: '50%' },
  prob: { fontWeight: 800, fontSize: '1.1rem', fontFamily: 'var(--font-display)' },
  barContainer: { display: 'flex', height: '12px', borderRadius: '999px', overflow: 'hidden', gap: '2px', background: 'rgba(139,149,201,0.1)' },
  barFill: { height: '100%', borderRadius: '999px', transition: 'width 0.8s cubic-bezier(0.4,0,0.2,1)' },
  footer: { textAlign: 'center' },
  footerText: { color: 'var(--text-muted)', fontSize: '0.7rem' },
};
