import React from 'react';
import { useMatch } from '../context/MatchContext.jsx';
import { formatOvers, getRunColor, getOutcomeEmoji } from '../utils/helpers.js';

export default function ScoreCard() {
  const { state } = useMatch();
  const { teams, runs, wickets, overs, runRate, partnership, currentBatsmen, currentBowler, lastSixBalls, lastBallOutcome, matchName, matchStatus, isRealData } = state;

  return (
    <div style={styles.card}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.teamInfo}>
          <span style={{...styles.teamLogo, background: teams.batting.gradient}}>{isRealData ? '🏏' : teams.batting.logo}</span>
          <div>
            <div style={styles.teamName}>{isRealData ? matchName : teams.batting.name}</div>
            <div style={styles.venue}>{isRealData ? matchStatus : `vs ${teams.bowling.name}`}</div>
          </div>
        </div>
        <div className="badge badge-live" style={styles.liveBadge}>
          <span style={styles.liveDot} /> LIVE
        </div>
      </div>

      {/* Score */}
      <div style={styles.scoreRow}>
        <div style={{...styles.mainScore, animation: lastBallOutcome ? 'scoreFlash 0.6s ease' : 'none'}}>
          {runs}<span style={styles.wicketSlash}>/{wickets}</span>
        </div>
        <div style={styles.overInfo}>
          <div style={styles.oversText}>{formatOvers(overs)} overs</div>
          <div style={styles.rrText}>CRR: {runRate}</div>
        </div>
      </div>

      {/* Last 6 Balls */}
      <div style={styles.ballsRow}>
        <span style={styles.ballsLabel}>Last 6:</span>
        <div style={styles.ballsContainer}>
          {lastSixBalls.map((ball, i) => (
            <span key={i} style={{...styles.ball, background: `${getRunColor(ball)}22`, color: getRunColor(ball), border: `1px solid ${getRunColor(ball)}44`}}>
              {ball}
            </span>
          ))}
          {lastSixBalls.length === 0 && <span style={styles.noBalls}>Match starting...</span>}
        </div>
      </div>

      {/* Batsmen */}
      <div style={styles.batsmenSection}>
        {currentBatsmen.map((bat, i) => (
          <div key={i} style={{...styles.batsmanRow, background: bat.onStrike ? 'rgba(108,92,231,0.1)' : 'transparent'}}>
            <div style={styles.batsmanName}>
              {bat.onStrike && <span style={styles.strikeIndicator}>●</span>}
              {bat.name} {bat.isCaptain ? '(c)' : ''}
            </div>
            <div style={styles.batsmanStats}>
              <span style={styles.batsmanRuns}>{bat.runs}</span>
              <span style={styles.batsmanBalls}>({bat.balls})</span>
              <span style={styles.batsmanExtras}>{bat.fours}×4 {bat.sixes}×6</span>
              <span style={styles.sr}>SR: {bat.sr || '0.0'}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bowler */}
      <div style={styles.bowlerRow}>
        <span style={styles.bowlerLabel}>🎳 {currentBowler.name}</span>
        <span style={styles.bowlerStats}>
          {currentBowler.wickets}/{currentBowler.runsConceded}
        </span>
      </div>

      {/* Partnership */}
      <div style={styles.partnershipRow}>
        <span style={styles.pLabel}>Partnership:</span>
        <span style={styles.pValue}>{partnership.runs} ({partnership.balls})</span>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: 'var(--bg-glass)', backdropFilter: 'blur(20px)',
    border: '1px solid var(--border-subtle)', borderRadius: '16px',
    padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px',
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  teamInfo: { display: 'flex', alignItems: 'center', gap: '12px' },
  teamLogo: { width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' },
  teamName: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' },
  venue: { color: 'var(--text-secondary)', fontSize: '0.8rem' },
  liveBadge: { display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 12px', background: 'rgba(255,82,82,0.15)', borderRadius: '999px', color: '#FF5252', fontSize: '0.75rem', fontWeight: 700 },
  liveDot: { width: '6px', height: '6px', borderRadius: '50%', background: '#FF5252', animation: 'blink 1s ease-in-out infinite' },
  scoreRow: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' },
  mainScore: { fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 900, letterSpacing: '-0.02em' },
  wicketSlash: { color: 'var(--text-secondary)', fontSize: '2rem' },
  overInfo: { textAlign: 'right' },
  oversText: { color: 'var(--text-secondary)', fontSize: '0.9rem' },
  rrText: { color: 'var(--accent-secondary)', fontWeight: 600, fontSize: '0.85rem' },
  ballsRow: { display: 'flex', alignItems: 'center', gap: '10px' },
  ballsLabel: { color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 500 },
  ballsContainer: { display: 'flex', gap: '6px' },
  ball: { width: '30px', height: '30px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 },
  noBalls: { color: 'var(--text-muted)', fontSize: '0.8rem', fontStyle: 'italic' },
  batsmenSection: { display: 'flex', flexDirection: 'column', gap: '4px' },
  batsmanRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderRadius: '8px', transition: 'all 0.2s' },
  batsmanName: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 500 },
  strikeIndicator: { color: 'var(--accent-primary)', fontSize: '0.6rem' },
  batsmanStats: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' },
  batsmanRuns: { fontWeight: 800, fontSize: '1rem' },
  batsmanBalls: { color: 'var(--text-secondary)' },
  batsmanExtras: { color: 'var(--text-muted)', fontSize: '0.75rem' },
  sr: { color: 'var(--accent-secondary)', fontSize: '0.75rem', fontWeight: 600 },
  bowlerRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(0,210,255,0.06)', borderRadius: '8px' },
  bowlerLabel: { fontSize: '0.85rem' },
  bowlerStats: { fontWeight: 700, color: 'var(--accent-secondary)' },
  partnershipRow: { display: 'flex', justifyContent: 'space-between', padding: '6px 12px', borderTop: '1px solid var(--border-subtle)' },
  pLabel: { color: 'var(--text-muted)', fontSize: '0.8rem' },
  pValue: { fontWeight: 600, fontSize: '0.85rem' },
};
