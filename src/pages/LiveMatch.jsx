import React from 'react';
import ScoreCard from '../components/ScoreCard.jsx';
import WinProbability from '../components/WinProbability.jsx';
import MomentumGraph from '../components/MomentumGraph.jsx';
import PredictionCard from '../components/PredictionCard.jsx';
import ChatThread from '../components/ChatThread.jsx';
import InsightPanel from '../components/InsightPanel.jsx';
import TimeoutActivity from '../components/TimeoutActivity.jsx';
import PollWidget from '../components/PollWidget.jsx';
import BadgeDisplay from '../components/BadgeDisplay.jsx';
import { PREDICTION_TYPES } from '../data/mockData.js';
import { useMatch } from '../context/MatchContext.jsx';

export default function LiveMatch() {
  const { state } = useMatch();

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>📺 Live Match Command Center</h1>
        <div style={styles.badges}>
          <span style={styles.phaseBadge}>
            {state.phase.icon} {state.phase.name}
          </span>
          <span style={styles.engBadge}>
            🔥 Engagement: {state.engagementScore}%
          </span>
        </div>
      </div>

      <div style={styles.grid}>
        {/* Left Column - Score & Stats */}
        <div style={styles.leftCol}>
          <ScoreCard />
          <WinProbability />
          <MomentumGraph />
          <TimeoutActivity />
        </div>

        {/* Center Column - Engagement */}
        <div style={styles.centerCol}>
          <PollWidget
            question={state.phase.name === 'Powerplay' ? 'Will they cross 50 in the powerplay?' : state.phase.name === 'Death Overs' ? 'Will they score 15+ in this over?' : 'Will there be a wicket in the next 2 overs?'}
            options={['Yes', 'No', 'Maybe']}
          />
          <PredictionCard prediction={PREDICTION_TYPES[0]} />
          <PredictionCard prediction={PREDICTION_TYPES[1]} />
          <InsightPanel />
        </div>

        {/* Right Column - Social */}
        <div style={styles.rightCol}>
          <BadgeDisplay />
          <ChatThread />
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' },
  title: { fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800 },
  badges: { display: 'flex', gap: '8px' },
  phaseBadge: { padding: '6px 14px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600, background: 'rgba(108,92,231,0.15)', color: 'var(--accent-primary)' },
  engBadge: { padding: '6px 14px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600, background: 'rgba(255,82,82,0.12)', color: '#FF5252' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', alignItems: 'start' },
  leftCol: { display: 'flex', flexDirection: 'column', gap: '16px' },
  centerCol: { display: 'flex', flexDirection: 'column', gap: '16px' },
  rightCol: { display: 'flex', flexDirection: 'column', gap: '16px' },
};

// Responsive override
if (typeof document !== 'undefined') {
  const s = document.createElement('style');
  s.textContent = `
    @media (max-width: 1024px) {
      .live-grid { grid-template-columns: 1fr 1fr !important; }
    }
    @media (max-width: 768px) {
      .live-grid { grid-template-columns: 1fr !important; }
    }
  `;
  document.head.appendChild(s);
}
