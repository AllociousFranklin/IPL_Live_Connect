import React, { useState } from 'react';
import { CHAT_MESSAGES } from '../data/mockData.js';
import { useMatch } from '../context/MatchContext.jsx';

export default function ChatThread() {
  const { state } = useMatch();
  const [messages, setMessages] = useState(CHAT_MESSAGES);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg = {
      id: messages.length + 1, user: 'You', avatar: '🏏',
      text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ball: state.overs.toFixed(1), reactions: {},
    };
    setMessages([...messages, newMsg]);
    setInput('');
  };

  const addReaction = (msgId, emoji) => {
    setMessages(msgs => msgs.map(m => {
      if (m.id !== msgId) return m;
      const reactions = { ...m.reactions };
      reactions[emoji] = (reactions[emoji] || 0) + 1;
      return { ...m, reactions };
    }));
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.title}>💬 Live Discussion</span>
        <span style={styles.count}>{messages.length} messages</span>
      </div>
      <div style={styles.messages}>
        {messages.map(msg => (
          <div key={msg.id} style={styles.msg}>
            <span style={styles.avatar}>{msg.avatar}</span>
            <div style={styles.msgContent}>
              <div style={styles.msgHeader}>
                <span style={styles.userName}>{msg.user}</span>
                <span style={styles.ballTag}>⚾ {msg.ball}</span>
                <span style={styles.time}>{msg.time}</span>
              </div>
              <p style={styles.msgText}>{msg.text}</p>
              <div style={styles.reactions}>
                {Object.entries(msg.reactions).map(([emoji, count]) => (
                  <button key={emoji} onClick={() => addReaction(msg.id, emoji)} style={styles.reactionBtn}>
                    {emoji} {count}
                  </button>
                ))}
                <button onClick={() => addReaction(msg.id, '🔥')} style={styles.addReaction}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={styles.inputRow}>
        <input
          style={styles.input} value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="React to this ball..."
        />
        <button onClick={handleSend} style={styles.sendBtn}>Send</button>
      </div>
    </div>
  );
}

const styles = {
  card: { background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '500px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: 'var(--font-display)', fontWeight: 700 },
  count: { color: 'var(--text-muted)', fontSize: '0.75rem' },
  messages: { flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '4px' },
  msg: { display: 'flex', gap: '10px' },
  avatar: { fontSize: '1.2rem', width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(108,92,231,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  msgContent: { flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' },
  msgHeader: { display: 'flex', alignItems: 'center', gap: '8px' },
  userName: { fontWeight: 600, fontSize: '0.8rem', color: 'var(--accent-secondary)' },
  ballTag: { fontSize: '0.65rem', padding: '1px 6px', borderRadius: '999px', background: 'rgba(108,92,231,0.15)', color: 'var(--accent-primary)' },
  time: { color: 'var(--text-muted)', fontSize: '0.7rem' },
  msgText: { fontSize: '0.85rem', lineHeight: 1.4 },
  reactions: { display: 'flex', gap: '6px', flexWrap: 'wrap' },
  reactionBtn: { padding: '2px 8px', borderRadius: '999px', fontSize: '0.7rem', background: 'rgba(139,149,201,0.1)', border: '1px solid var(--border-subtle)', cursor: 'pointer', color: 'var(--text-primary)', transition: 'all 0.2s' },
  addReaction: { padding: '2px 8px', borderRadius: '999px', fontSize: '0.7rem', background: 'rgba(139,149,201,0.05)', border: '1px dashed var(--border-subtle)', cursor: 'pointer', color: 'var(--text-muted)' },
  inputRow: { display: 'flex', gap: '8px' },
  input: { flex: 1, padding: '10px 14px', background: 'rgba(17,22,56,0.8)', border: '1px solid var(--border-subtle)', borderRadius: '10px', color: 'var(--text-primary)', fontSize: '0.85rem', outline: 'none' },
  sendBtn: { padding: '10px 20px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--accent-primary), #8B7CF7)', color: 'white', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' },
};
