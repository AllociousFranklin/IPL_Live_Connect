import React, { useState } from 'react';
import { useMatch } from '../context/MatchContext.jsx';

export default function PredictionCard({ prediction }) {
  const { state, dispatch } = useMatch();
  const [selected, setSelected] = useState(null);
  const [locked, setLocked] = useState(false);

  const handleSelect = (option) => {
    if (locked) return;
    setSelected(option);
  };

  const handleLock = () => {
    if (!selected || locked) return;
    setLocked(true);
    dispatch({ type: 'ADD_PREDICTION', payload: { type: prediction.id, choice: selected, timestamp: Date.now() } });
    // Simulate result after delay
    setTimeout(() => {
      const won = Math.random() > 0.55;
      if (won) dispatch({ type: 'ADD_POINTS', payload: prediction.points });
    }, 10000);
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.title}>{prediction.label}</span>
        <span style={styles.points}>+{prediction.points} pts</span>
      </div>
      <div style={styles.options}>
        {prediction.options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleSelect(opt)}
            style={{
              ...styles.option,
              ...(selected === opt ? styles.optionSelected : {}),
              ...(locked ? styles.optionLocked : {}),
            }}
          >
            {opt}
          </button>
        ))}
      </div>
      {selected && !locked && (
        <button onClick={handleLock} style={styles.lockBtn}>
          🔒 Lock Prediction
        </button>
      )}
      {locked && (
        <div style={styles.lockedMsg}>
          ✅ Locked: <strong>{selected}</strong> — Result incoming...
        </div>
      )}
    </div>
  );
}

const styles = {
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem' },
  points: { padding: '3px 10px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700, background: 'rgba(255,215,64,0.15)', color: 'var(--accent-warning)' },
  options: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  option: {
    padding: '8px 16px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 600,
    background: 'rgba(139,149,201,0.1)', border: '1px solid var(--border-subtle)',
    color: 'var(--text-primary)', cursor: 'pointer', transition: 'all 0.2s',
  },
  optionSelected: {
    background: 'rgba(108,92,231,0.25)', borderColor: 'var(--accent-primary)',
    color: 'var(--accent-primary)', boxShadow: '0 0 12px rgba(108,92,231,0.2)',
  },
  optionLocked: { opacity: 0.6, cursor: 'default' },
  lockBtn: {
    padding: '10px', borderRadius: '10px', fontWeight: 700, fontSize: '0.85rem',
    background: 'linear-gradient(135deg, var(--accent-primary), #8B7CF7)',
    color: 'white', cursor: 'pointer', transition: 'all 0.2s',
    boxShadow: '0 4px 15px rgba(108,92,231,0.3)',
  },
  lockedMsg: { padding: '10px', borderRadius: '10px', fontSize: '0.8rem', background: 'rgba(0,230,118,0.1)', color: 'var(--accent-success)', textAlign: 'center' },
};
