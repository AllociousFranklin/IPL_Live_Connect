import React, { useState, useEffect } from 'react';

export default function PollWidget({ question, options, duration = 15 }) {
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [votes, setVotes] = useState(options.map(() => Math.floor(Math.random() * 200 + 50)));
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) { setEnded(true); return; }
    const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft]);

  const totalVotes = votes.reduce((a, b) => a + b, 0);

  const handleVote = (i) => {
    if (selected !== null || ended) return;
    setSelected(i);
    const newVotes = [...votes];
    newVotes[i] += 1;
    setVotes(newVotes);
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.title}>🗳️ Quick Poll</span>
        {!ended && <span style={{...styles.timer, color: timeLeft <= 5 ? '#FF5252' : 'var(--accent-warning)'}}>{timeLeft}s</span>}
        {ended && <span style={styles.ended}>Ended</span>}
      </div>
      <p style={styles.question}>{question}</p>
      <div style={styles.options}>
        {options.map((opt, i) => {
          const pct = totalVotes > 0 ? Math.round(votes[i] / totalVotes * 100) : 0;
          const isWinner = ended && votes[i] === Math.max(...votes);
          return (
            <button key={i} onClick={() => handleVote(i)} style={{...styles.option, ...(selected === i ? styles.optionSelected : {}), ...(isWinner ? styles.optionWinner : {})}}>
              <div style={{...styles.optionFill, width: (selected !== null || ended) ? `${pct}%` : '0%'}} />
              <span style={styles.optionText}>{opt}</span>
              {(selected !== null || ended) && <span style={styles.optionPct}>{pct}%</span>}
            </button>
          );
        })}
      </div>
      <div style={styles.footer}>{totalVotes.toLocaleString()} votes</div>
    </div>
  );
}

const styles = {
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: 'var(--font-display)', fontWeight: 700 },
  timer: { fontWeight: 800, fontFamily: 'var(--font-display)', fontSize: '1.1rem' },
  ended: { fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 },
  question: { fontSize: '0.95rem', fontWeight: 600, lineHeight: 1.4 },
  options: { display: 'flex', flexDirection: 'column', gap: '8px' },
  option: { position: 'relative', padding: '12px 16px', borderRadius: '10px', background: 'rgba(139,149,201,0.08)', border: '1px solid var(--border-subtle)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', overflow: 'hidden', transition: 'all 0.2s', color: 'var(--text-primary)', textAlign: 'left', fontSize: '0.85rem' },
  optionSelected: { borderColor: 'var(--accent-primary)' },
  optionWinner: { borderColor: 'var(--accent-success)', background: 'rgba(0,230,118,0.08)' },
  optionFill: { position: 'absolute', left: 0, top: 0, bottom: 0, background: 'rgba(108,92,231,0.12)', transition: 'width 0.8s ease', borderRadius: '10px' },
  optionText: { position: 'relative', zIndex: 1, fontWeight: 500 },
  optionPct: { position: 'relative', zIndex: 1, fontWeight: 700, color: 'var(--accent-primary)' },
  footer: { textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem' },
};
