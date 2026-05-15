import React, { useState } from 'react';
import { WATCH_PARTIES } from '../data/mockData.js';

export default function WatchParty() {
  const [parties] = useState(WATCH_PARTIES);
  const [joined, setJoined] = useState(null);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>🎉 Watch Parties</h1>
        <button style={styles.createBtn}>+ Create Room</button>
      </div>
      <p style={styles.sub}>Watch together, predict together. Private rooms with up to 50 friends.</p>

      <div style={styles.grid}>
        {parties.map(party => (
          <div key={party.id} style={{...styles.card, ...(joined === party.id ? styles.cardJoined : {})}}>
            <div style={styles.cardHeader}>
              <span style={styles.roomName}>{party.name}</span>
              <span style={{...styles.statusDot, background: party.active ? '#00E676' : '#555'}} />
            </div>
            <div style={styles.meta}>
              <span>👤 Host: {party.host}</span>
              <span>👥 {party.members}/{party.max}</span>
            </div>
            <div style={styles.memberBar}>
              <div style={{...styles.memberFill, width: `${(party.members / party.max) * 100}%`}} />
            </div>
            <div style={styles.features}>
              <span style={styles.featureTag}>🎯 Shared Predictions</span>
              <span style={styles.featureTag}>💬 Room Chat</span>
              <span style={styles.featureTag}>🏆 Leaderboard</span>
            </div>
            <button
              onClick={() => setJoined(party.id)}
              style={{...styles.joinBtn, ...(joined === party.id ? styles.joinedBtn : {})}}
            >
              {joined === party.id ? '✅ Joined' : 'Join Room →'}
            </button>
          </div>
        ))}

        {/* Create new party card */}
        <div style={styles.createCard}>
          <span style={{ fontSize: '3rem' }}>🎊</span>
          <h3 style={styles.createTitle}>Create Your Own Room</h3>
          <p style={styles.createDesc}>Invite friends, compete on predictions, celebrate together!</p>
          <button style={styles.createBtnBig}>Create Watch Party</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' },
  title: { fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800 },
  createBtn: { padding: '10px 24px', borderRadius: '999px', background: 'linear-gradient(135deg, var(--accent-primary), #8B7CF7)', color: 'white', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 15px rgba(108,92,231,0.3)' },
  sub: { color: 'var(--text-secondary)', fontSize: '0.9rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', transition: 'all 0.3s' },
  cardJoined: { borderColor: 'var(--accent-success)', boxShadow: '0 0 20px rgba(0,230,118,0.1)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  roomName: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem' },
  statusDot: { width: '10px', height: '10px', borderRadius: '50%', animation: 'blink 2s ease infinite' },
  meta: { display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.8rem' },
  memberBar: { height: '4px', background: 'rgba(139,149,201,0.15)', borderRadius: '999px', overflow: 'hidden' },
  memberFill: { height: '100%', background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))', borderRadius: '999px', transition: 'width 0.5s' },
  features: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
  featureTag: { padding: '4px 10px', borderRadius: '999px', fontSize: '0.7rem', background: 'rgba(108,92,231,0.1)', color: 'var(--accent-primary)', fontWeight: 500 },
  joinBtn: { padding: '10px', borderRadius: '10px', background: 'rgba(139,149,201,0.1)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontWeight: 600, cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' },
  joinedBtn: { background: 'rgba(0,230,118,0.12)', borderColor: 'var(--accent-success)', color: 'var(--accent-success)' },
  createCard: { background: 'linear-gradient(135deg, rgba(108,92,231,0.08), rgba(0,210,255,0.05))', border: '2px dashed rgba(108,92,231,0.3)', borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center' },
  createTitle: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' },
  createDesc: { color: 'var(--text-secondary)', fontSize: '0.85rem' },
  createBtnBig: { padding: '12px 28px', borderRadius: '999px', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', color: 'white', fontWeight: 700, cursor: 'pointer', marginTop: '8px' },
};
