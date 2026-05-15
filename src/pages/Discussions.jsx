import React from 'react';
import ChatThread from '../components/ChatThread.jsx';
import PollWidget from '../components/PollWidget.jsx';
import { useMatch } from '../context/MatchContext.jsx';
import { formatOvers } from '../utils/helpers.js';

const THREAD_TYPES = [
  { label: '📍 Ball-by-Ball', active: true },
  { label: '🏏 Wicket Analysis', active: false },
  { label: '⏸️ Timeout Speculation', active: false },
  { label: '🔮 Match Predictions', active: false },
];

export default function Discussions() {
  const { state } = useMatch();

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>💬 Smart Discussions</h1>
        <span style={styles.sub}>Context-aware threads tied to match moments</span>
      </div>

      <div style={styles.threadTabs}>
        {THREAD_TYPES.map((t, i) => (
          <button key={i} style={{...styles.tab, ...(t.active ? styles.tabActive : {})}}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={styles.grid}>
        <div style={styles.mainCol}>
          <div style={styles.overHeader}>
            <span style={styles.overTitle}>Over {Math.floor(state.overs) + 1} Discussion</span>
            <span style={styles.overBall}>Ball {formatOvers(state.overs)}</span>
          </div>
          <ChatThread />
        </div>
        <div style={styles.sideCol}>
          <PollWidget
            question="Rate the last over (1-5):"
            options={['⭐', '⭐⭐', '⭐⭐⭐', '⭐⭐⭐⭐', '⭐⭐⭐⭐⭐']}
            duration={30}
          />
          <div style={styles.rulesCard}>
            <h3 style={styles.rulesTitle}>📜 Discussion Rules</h3>
            <ul style={styles.rulesList}>
              <li style={styles.rule}>🤖 AI-moderated for spam & toxicity</li>
              <li style={styles.rule}>🔗 Comments auto-linked to deliveries</li>
              <li style={styles.rule}>🌐 Multi-language support (HI, EN, TA, TE)</li>
              <li style={styles.rule}>⭐ Top contributors earn badges</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' },
  header: { display: 'flex', flexDirection: 'column', gap: '4px' },
  title: { fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800 },
  sub: { color: 'var(--text-secondary)', fontSize: '0.9rem' },
  threadTabs: { display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' },
  tab: { padding: '8px 18px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600, whiteSpace: 'nowrap', background: 'rgba(139,149,201,0.08)', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s' },
  tabActive: { background: 'rgba(108,92,231,0.2)', borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)' },
  grid: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', alignItems: 'start' },
  mainCol: { display: 'flex', flexDirection: 'column', gap: '12px' },
  sideCol: { display: 'flex', flexDirection: 'column', gap: '16px' },
  overHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  overTitle: { fontFamily: 'var(--font-display)', fontWeight: 700 },
  overBall: { padding: '4px 12px', borderRadius: '999px', fontSize: '0.75rem', background: 'rgba(108,92,231,0.15)', color: 'var(--accent-primary)', fontWeight: 600 },
  rulesCard: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px' },
  rulesTitle: { fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '12px', fontSize: '0.95rem' },
  rulesList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  rule: { fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 },
};
