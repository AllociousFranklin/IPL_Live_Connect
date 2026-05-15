// Utility helpers for IPL Live Connect

export function formatOvers(overs) {
  const o = Math.floor(overs);
  const b = Math.round((overs % 1) * 10);
  return `${o}.${b}`;
}

export function getRunColor(outcome) {
  if (outcome === '6') return '#FFD740';
  if (outcome === '4') return '#00D2FF';
  if (outcome === 'W') return '#FF5252';
  if (outcome === '0') return '#555E8A';
  return '#8B95C9';
}

export function getOutcomeEmoji(outcome) {
  if (outcome === '6') return '💥';
  if (outcome === '4') return '🔥';
  if (outcome === 'W') return '💔';
  if (outcome === '0') return '⚫';
  return '🏏';
}

export function timeAgo(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  return `${Math.floor(diff / 3600000)}h ago`;
}

export function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}
