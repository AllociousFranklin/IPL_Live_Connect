import React from 'react';
import MemeCard from '../components/MemeCard.jsx';
import { MEMES } from '../data/mockData.js';

const FILTERS = ['🔥 Trending', '🆕 New', '🏆 Top Rated', '⏸️ Timeout'];

export default function MemeHub() {
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>😂 Meme Hub</h1>
        <button style={styles.uploadBtn}>📤 Upload Meme</button>
      </div>
      <p style={styles.sub}>Match memes tagged to specific moments. Vote for the meme of the match!</p>

      <div style={styles.filters}>
        {FILTERS.map((f, i) => (
          <button key={i} style={{...styles.filter, ...(i === 0 ? styles.filterActive : {})}}>
            {f}
          </button>
        ))}
      </div>

      <div style={styles.grid}>
        {MEMES.map(meme => (
          <MemeCard key={meme.id} meme={meme} />
        ))}
      </div>

      {/* Featured Meme */}
      <div style={styles.featured}>
        <h2 style={styles.featuredTitle}>🏆 Meme of the Match</h2>
        <div style={styles.featuredCard}>
          <span style={{ fontSize: '5rem' }}>😭</span>
          <h3 style={styles.featuredName}>"RCB fans every year"</h3>
          <p style={styles.featuredStats}>👍 445 upvotes · by CricFunny</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' },
  title: { fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800 },
  uploadBtn: { padding: '10px 24px', borderRadius: '999px', background: 'linear-gradient(135deg, var(--accent-orange), #E65100)', color: 'white', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 15px rgba(255,107,53,0.3)' },
  sub: { color: 'var(--text-secondary)', fontSize: '0.9rem' },
  filters: { display: 'flex', gap: '8px', overflowX: 'auto' },
  filter: { padding: '8px 18px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600, whiteSpace: 'nowrap', background: 'rgba(139,149,201,0.08)', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)', cursor: 'pointer' },
  filterActive: { background: 'rgba(255,107,53,0.15)', borderColor: 'var(--accent-orange)', color: 'var(--accent-orange)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' },
  featured: { marginTop: '20px', textAlign: 'center' },
  featuredTitle: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem', marginBottom: '16px' },
  featuredCard: { background: 'linear-gradient(135deg, rgba(108,92,231,0.1), rgba(0,210,255,0.08))', border: '2px solid rgba(255,215,64,0.3)', borderRadius: '20px', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', boxShadow: '0 0 40px rgba(255,215,64,0.08)' },
  featuredName: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem' },
  featuredStats: { color: 'var(--text-secondary)', fontSize: '0.9rem' },
};
