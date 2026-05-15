import React, { useState, useEffect } from 'react';
import { QUIZ_QUESTIONS } from '../data/mockData.js';
import { useMatch } from '../context/MatchContext.jsx';

export default function TimeoutActivity() {
  const { state, dispatch } = useMatch();
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);

  const q = QUIZ_QUESTIONS[qIndex];

  useEffect(() => {
    if (timeLeft <= 0) { handleNext(); return; }
    const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft]);

  const handleAnswer = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answer) {
      setScore(s => s + 15);
      dispatch({ type: 'ADD_POINTS', payload: 15 });
    }
  };

  const handleNext = () => {
    if (qIndex < QUIZ_QUESTIONS.length - 1) {
      setQIndex(qIndex + 1);
      setSelected(null);
      setTimeLeft(10);
    }
  };

  if (!state.isTimeout) {
    return (
      <div style={styles.card}>
        <div style={styles.dormant}>
          <span style={{ fontSize: '2rem' }}>⏸️</span>
          <span style={styles.dormantText}>Timeout activities will auto-launch during strategic timeouts!</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{...styles.card, borderColor: 'rgba(255,215,64,0.3)', boxShadow: '0 0 30px rgba(255,215,64,0.1)'}}>
      <div style={styles.header}>
        <span style={styles.title}>⚡ Strategic Timeout Quiz!</span>
        <span style={{...styles.timer, color: timeLeft <= 3 ? '#FF5252' : 'var(--accent-warning)'}}>{timeLeft}s</span>
      </div>
      <div style={styles.scoreRow}>
        <span style={styles.qNum}>Q{qIndex + 1}/{QUIZ_QUESTIONS.length}</span>
        <span style={styles.scoreText}>Score: {score} pts</span>
      </div>
      <p style={styles.question}>{q.q}</p>
      <div style={styles.options}>
        {q.options.map((opt, i) => (
          <button key={i} onClick={() => handleAnswer(i)} style={{
            ...styles.option,
            ...(selected === i && i === q.answer ? styles.correct : {}),
            ...(selected === i && i !== q.answer ? styles.wrong : {}),
            ...(selected !== null && i === q.answer ? styles.correct : {}),
          }}>
            {opt}
          </button>
        ))}
      </div>
      {selected !== null && (
        <button onClick={handleNext} style={styles.nextBtn}>
          {qIndex < QUIZ_QUESTIONS.length - 1 ? 'Next →' : 'Done!'}
        </button>
      )}
    </div>
  );
}

const styles = {
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', transition: 'all 0.3s' },
  dormant: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', padding: '20px', textAlign: 'center' },
  dormantText: { color: 'var(--text-muted)', fontSize: '0.85rem' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent-warning)' },
  timer: { fontWeight: 900, fontFamily: 'var(--font-display)', fontSize: '1.3rem' },
  scoreRow: { display: 'flex', justifyContent: 'space-between' },
  qNum: { color: 'var(--text-muted)', fontSize: '0.8rem' },
  scoreText: { color: 'var(--accent-warning)', fontWeight: 700, fontSize: '0.85rem' },
  question: { fontSize: '1rem', fontWeight: 600, lineHeight: 1.4 },
  options: { display: 'flex', flexDirection: 'column', gap: '8px' },
  option: { padding: '12px 16px', borderRadius: '10px', background: 'rgba(139,149,201,0.08)', border: '1px solid var(--border-subtle)', cursor: 'pointer', transition: 'all 0.2s', color: 'var(--text-primary)', textAlign: 'left', fontSize: '0.9rem', fontWeight: 500 },
  correct: { borderColor: 'var(--accent-success)', background: 'rgba(0,230,118,0.15)', color: 'var(--accent-success)' },
  wrong: { borderColor: 'var(--accent-danger)', background: 'rgba(255,82,82,0.15)', color: 'var(--accent-danger)' },
  nextBtn: { padding: '10px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--accent-warning), #FFA000)', color: '#0a0e27', fontWeight: 700, cursor: 'pointer', textAlign: 'center' },
};
