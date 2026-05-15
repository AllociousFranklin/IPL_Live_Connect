import React from 'react';
import { INSIGHTS } from '../data/mockData.js';

export default function InsightPanel() {
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.title}>🧠 AI Match Insights</span>
        <span style={styles.powered}>Powered by Gemini</span>
      </div>
      <div style={styles.list}>
        {INSIGHTS.map((insight, i) => (
          <div key={i} style={{...styles.item, animation: `slideUp 0.4s ease ${i * 0.1}s both`}}>
            <span style={styles.icon}>{insight.icon}</span>
            <div style={styles.content}>
              <span style={styles.insightTitle}>{insight.title}</span>
              <p style={styles.insightText}>{insight.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div style={styles.askBox}>
        <input style={styles.askInput} placeholder="Ask anything about this match..." />
        <button style={styles.askBtn}>Ask AI ✨</button>
      </div>
    </div>
  );
}

const styles = {
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid rgba(0,210,255,0.15)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem' },
  powered: { fontSize: '0.65rem', padding: '3px 10px', borderRadius: '999px', background: 'linear-gradient(135deg, rgba(108,92,231,0.15), rgba(0,210,255,0.15))', color: 'var(--accent-secondary)', fontWeight: 600 },
  list: { display: 'flex', flexDirection: 'column', gap: '12px' },
  item: { display: 'flex', gap: '12px', padding: '12px', borderRadius: '12px', background: 'rgba(17,22,56,0.5)', border: '1px solid var(--border-subtle)' },
  icon: { fontSize: '1.4rem', flexShrink: 0 },
  content: { display: 'flex', flexDirection: 'column', gap: '4px' },
  insightTitle: { fontWeight: 700, fontSize: '0.85rem', color: 'var(--accent-secondary)' },
  insightText: { fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 },
  askBox: { display: 'flex', gap: '8px' },
  askInput: { flex: 1, padding: '10px 14px', background: 'rgba(17,22,56,0.8)', border: '1px solid var(--border-subtle)', borderRadius: '10px', color: 'var(--text-primary)', fontSize: '0.85rem', outline: 'none' },
  askBtn: { padding: '10px 18px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--accent-secondary), #0098D4)', color: 'white', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', whiteSpace: 'nowrap' },
};
