import React from 'react';
import { useMatch } from '../context/MatchContext.jsx';

export default function MomentumGraph() {
  const { state } = useMatch();
  const { overHistory, teams } = state;

  const maxRuns = Math.max(12, ...overHistory.filter(Boolean).map(o => o.runs));
  const width = 100;
  const height = 60;

  const points = overHistory.filter(Boolean).map((o, i) => {
    const x = (i / Math.max(19, overHistory.length - 1)) * width;
    const y = height - (o.runs / maxRuns) * (height - 10);
    return `${x},${y}`;
  });

  const linePath = points.length > 1 ? `M ${points.join(' L ')}` : '';
  const areaPath = linePath ? `${linePath} L ${points[points.length - 1].split(',')[0]},${height} L 0,${height} Z` : '';

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.title}>📈 Match Momentum</span>
        <span style={styles.sub}>Runs per over</span>
      </div>
      <div style={styles.graphContainer}>
        {overHistory.filter(Boolean).length < 2 ? (
          <div style={styles.placeholder}>Graph builds as match progresses...</div>
        ) : (
          <svg viewBox={`0 0 ${width} ${height + 5}`} style={styles.svg}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent-primary)" />
                <stop offset="100%" stopColor="var(--accent-secondary)" />
              </linearGradient>
            </defs>
            {/* Grid lines */}
            {[0, 1, 2, 3].map(i => (
              <line key={i} x1="0" y1={height * i / 3} x2={width} y2={height * i / 3} stroke="rgba(139,149,201,0.1)" strokeWidth="0.3" />
            ))}
            {/* Area fill */}
            <path d={areaPath} fill="url(#areaGrad)" />
            {/* Line */}
            <path d={linePath} fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Dots */}
            {overHistory.filter(Boolean).map((o, i) => {
              const x = (i / Math.max(19, overHistory.length - 1)) * width;
              const y = height - (o.runs / maxRuns) * (height - 10);
              return <circle key={i} cx={x} cy={y} r="1.5" fill="var(--accent-secondary)" />;
            })}
          </svg>
        )}
      </div>
      {/* Over labels */}
      <div style={styles.labels}>
        {overHistory.filter(Boolean).slice(-6).map((o, i) => (
          <div key={i} style={styles.overLabel}>
            <span style={{...styles.overRuns, color: o.runs >= 10 ? 'var(--accent-warning)' : o.runs <= 4 ? 'var(--accent-success)' : 'var(--text-primary)'}}>{o.runs}</span>
            <span style={styles.overNum}>Ov {overHistory.indexOf(o) + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' },
  sub: { color: 'var(--text-muted)', fontSize: '0.75rem' },
  graphContainer: { height: '120px', position: 'relative' },
  svg: { width: '100%', height: '100%' },
  placeholder: { height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic' },
  labels: { display: 'flex', justifyContent: 'space-around' },
  overLabel: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' },
  overRuns: { fontWeight: 700, fontSize: '0.9rem' },
  overNum: { color: 'var(--text-muted)', fontSize: '0.65rem' },
};
