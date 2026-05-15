import React, { useState } from 'react';

export default function MemeCard({ meme }) {
  const [upvotes, setUpvotes] = useState(meme.upvotes);
  const [downvotes, setDownvotes] = useState(meme.downvotes);
  const [voted, setVoted] = useState(null);

  const vote = (type) => {
    if (voted) return;
    setVoted(type);
    if (type === 'up') setUpvotes(u => u + 1);
    else setDownvotes(d => d + 1);
  };

  return (
    <div style={styles.card}>
      <div style={styles.memePreview}>
        <span style={styles.emoji}>{meme.emoji}</span>
      </div>
      <div style={styles.info}>
        <p style={styles.title}>{meme.title}</p>
        <div style={styles.meta}>
          <span style={styles.user}>by {meme.user}</span>
          <span style={styles.ball}>⚾ {meme.ball}</span>
        </div>
        <div style={styles.votes}>
          <button onClick={() => vote('up')} style={{...styles.voteBtn, ...(voted === 'up' ? styles.votedUp : {})}}>
            👍 {upvotes}
          </button>
          <button onClick={() => vote('down')} style={{...styles.voteBtn, ...(voted === 'down' ? styles.votedDown : {})}}>
            👎 {downvotes}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', overflow: 'hidden', transition: 'all 0.2s', cursor: 'pointer' },
  memePreview: { height: '140px', background: 'linear-gradient(135deg, rgba(108,92,231,0.15), rgba(0,210,255,0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: '4rem' },
  info: { padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' },
  title: { fontWeight: 600, fontSize: '0.9rem', lineHeight: 1.3 },
  meta: { display: 'flex', gap: '10px', alignItems: 'center' },
  user: { color: 'var(--text-muted)', fontSize: '0.75rem' },
  ball: { fontSize: '0.65rem', padding: '2px 8px', borderRadius: '999px', background: 'rgba(108,92,231,0.12)', color: 'var(--accent-primary)' },
  votes: { display: 'flex', gap: '8px' },
  voteBtn: { padding: '4px 12px', borderRadius: '8px', fontSize: '0.8rem', background: 'rgba(139,149,201,0.08)', border: '1px solid var(--border-subtle)', cursor: 'pointer', transition: 'all 0.2s', color: 'var(--text-primary)' },
  votedUp: { borderColor: 'var(--accent-success)', background: 'rgba(0,230,118,0.12)', color: 'var(--accent-success)' },
  votedDown: { borderColor: 'var(--accent-danger)', background: 'rgba(255,82,82,0.12)', color: 'var(--accent-danger)' },
};
