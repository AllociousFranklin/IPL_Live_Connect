import React from 'react';
import PredictionCard from '../components/PredictionCard.jsx';
import LeaderboardTable from '../components/LeaderboardTable.jsx';
import BadgeDisplay from '../components/BadgeDisplay.jsx';
import { PREDICTION_TYPES } from '../data/mockData.js';
import { useMatch } from '../context/MatchContext.jsx';

export default function Predictions() {
  const { state } = useMatch();

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>🎯 Prediction League</h1>
        <div style={styles.pointsBox}>
          <span style={styles.pointsLabel}>Your Points</span>
          <span style={styles.pointsNum}>{state.userPoints || 0}</span>
        </div>
      </div>

      <div style={styles.grid}>
        <div style={styles.leftCol}>
          <div style={styles.sectionTitle}>Active Predictions</div>
          {PREDICTION_TYPES.map(p => (
            <PredictionCard key={p.id} prediction={p} />
          ))}
        </div>
        <div style={styles.rightCol}>
          <BadgeDisplay />
          <LeaderboardTable />
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' },
  title: { fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800 },
  pointsBox: { display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 20px', borderRadius: '999px', background: 'rgba(255,215,64,0.1)', border: '1px solid rgba(255,215,64,0.2)' },
  pointsLabel: { color: 'var(--text-muted)', fontSize: '0.8rem' },
  pointsNum: { fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.3rem', color: 'var(--accent-warning)' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'start' },
  leftCol: { display: 'flex', flexDirection: 'column', gap: '16px' },
  rightCol: { display: 'flex', flexDirection: 'column', gap: '16px' },
  sectionTitle: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-secondary)' },
};
