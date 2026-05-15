import React from 'react';
import { useNavigate } from 'react-router-dom';

const FEATURES = [
  { icon: '⚡', title: 'Zero-Delay Scores', desc: 'Get ball-by-ball updates faster than any stream. Never be behind the action.', color: '#00D2FF' },
  { icon: '🎯', title: 'Predict & Win', desc: 'Predict the next ball, over runs, match winner. Earn points and climb the leaderboard.', color: '#6C5CE7' },
  { icon: '💬', title: 'Smart Discussions', desc: 'Comments linked to specific deliveries. No noise, just context-aware cricket talk.', color: '#00E676' },
  { icon: '🧠', title: 'AI Insights', desc: 'Gemini-powered analysis. Ask anything about the match in natural language.', color: '#FFD740' },
  { icon: '🎉', title: 'Watch Parties', desc: 'Create private rooms with friends. Shared predictions, reactions, and leaderboards.', color: '#FF5252' },
  { icon: '😂', title: 'Meme Hub', desc: 'Share match memes tagged to specific moments. Vote for the meme of the match.', color: '#FF6B35' },
];

const PAIN_POINTS = [
  { problem: 'Stream lags behind TV by 2-5 balls', solution: 'Real-time scores with zero delay', icon: '📺' },
  { problem: 'Excessive ads even for paid users', solution: '100% ad-free companion experience', icon: '🚫' },
  { problem: 'Nothing to do during timeouts', solution: 'Auto-triggered quizzes & polls', icon: '⏸️' },
  { problem: 'Need 5+ apps during a match', solution: 'Everything in one unified dashboard', icon: '📱' },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroGlow} />
        <div style={styles.heroBadge}>🏏 IPL 2026 Season Live</div>
        <h1 style={styles.heroTitle}>
          The <span style={styles.gradient}>Second Screen</span> That Cricket Deserves
        </h1>
        <p style={styles.heroSub}>
          Stop juggling 5 apps during an IPL match. One platform for scores, predictions, discussions, and fun — designed to use alongside your TV or Hotstar.
        </p>
        <div style={styles.heroBtns}>
          <button onClick={() => navigate('/live')} style={styles.ctaPrimary}>
            🔴 Enter Live Match
          </button>
          <button onClick={() => navigate('/predictions')} style={styles.ctaSecondary}>
            🎯 Start Predicting
          </button>
        </div>
        <div style={styles.liveIndicator}>
          <span style={styles.livePulse} />
          <span>CSK vs MI — Live Now — 45,678 fans connected</span>
        </div>
      </section>

      {/* Pain Points */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>😤 Tired of This?</h2>
        <div style={styles.painGrid}>
          {PAIN_POINTS.map((p, i) => (
            <div key={i} style={styles.painCard}>
              <span style={styles.painIcon}>{p.icon}</span>
              <div style={styles.painProblem}>{p.problem}</div>
              <div style={styles.painArrow}>↓</div>
              <div style={styles.painSolution}>✅ {p.solution}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>🚀 Everything You Need, Nothing You Don't</h2>
        <div style={styles.featureGrid}>
          {FEATURES.map((f, i) => (
            <div key={i} style={{...styles.featureCard, animation: `slideUp 0.5s ease ${i * 0.1}s both`}}>
              <div style={{...styles.featureIcon, background: `${f.color}15`, boxShadow: `0 0 20px ${f.color}15`}}>
                <span style={{ fontSize: '2rem' }}>{f.icon}</span>
              </div>
              <h3 style={{...styles.featureTitle, color: f.color}}>{f.title}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to Transform Your IPL Experience?</h2>
        <p style={styles.ctaSub}>Join 45,000+ fans already connected</p>
        <button onClick={() => navigate('/live')} style={styles.ctaBig}>
          🏏 Jump Into the Live Match →
        </button>
      </section>
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: '60px', paddingBottom: '60px' },
  hero: { textAlign: 'center', padding: '60px 20px 40px', position: 'relative', overflow: 'hidden' },
  heroGlow: { position: 'absolute', top: '-50%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(108,92,231,0.15) 0%, transparent 70%)', pointerEvents: 'none' },
  heroBadge: { display: 'inline-flex', padding: '6px 16px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600, background: 'rgba(255,82,82,0.12)', color: '#FF5252', border: '1px solid rgba(255,82,82,0.2)', marginBottom: '20px' },
  heroTitle: { fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.03em', maxWidth: '700px', margin: '0 auto 20px' },
  gradient: { background: 'linear-gradient(135deg, #6C5CE7, #00D2FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  heroSub: { color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '540px', margin: '0 auto 32px' },
  heroBtns: { display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' },
  ctaPrimary: { padding: '14px 32px', borderRadius: '999px', background: 'linear-gradient(135deg, #6C5CE7, #8B7CF7)', color: 'white', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 4px 20px rgba(108,92,231,0.4)', transition: 'all 0.2s' },
  ctaSecondary: { padding: '14px 32px', borderRadius: '999px', background: 'rgba(139,149,201,0.1)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s' },
  liveIndicator: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '32px', color: 'var(--text-muted)', fontSize: '0.85rem' },
  livePulse: { width: '8px', height: '8px', borderRadius: '50%', background: '#FF5252', animation: 'blink 1s ease-in-out infinite' },
  section: { padding: '0 20px', maxWidth: '1100px', margin: '0 auto', width: '100%' },
  sectionTitle: { fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, textAlign: 'center', marginBottom: '32px' },
  painGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' },
  painCard: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' },
  painIcon: { fontSize: '2rem' },
  painProblem: { color: 'var(--accent-danger)', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'line-through', opacity: 0.7 },
  painArrow: { color: 'var(--text-muted)', fontSize: '1.2rem' },
  painSolution: { color: 'var(--accent-success)', fontSize: '0.85rem', fontWeight: 600 },
  featureGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' },
  featureCard: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '24px', transition: 'all 0.3s' },
  featureIcon: { width: '56px', height: '56px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' },
  featureTitle: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '8px' },
  featureDesc: { color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 },
  ctaSection: { textAlign: 'center', padding: '40px 20px', background: 'linear-gradient(135deg, rgba(108,92,231,0.08), rgba(0,210,255,0.05))', borderRadius: '24px', margin: '0 20px' },
  ctaTitle: { fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' },
  ctaSub: { color: 'var(--text-secondary)', marginBottom: '24px' },
  ctaBig: { padding: '16px 40px', borderRadius: '999px', background: 'linear-gradient(135deg, #6C5CE7, #00D2FF)', color: 'white', fontWeight: 800, fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 4px 25px rgba(108,92,231,0.4)', transition: 'all 0.2s' },
};
