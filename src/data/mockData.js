// IPL Live Connect — Mock Data Layer
// Simulates real-time match data for demo purposes

export const TEAMS = {
  CSK: { name: 'Chennai Super Kings', short: 'CSK', color: '#FFCB05', gradient: 'linear-gradient(135deg, #FFCB05, #F9A825)', logo: '🦁' },
  MI:  { name: 'Mumbai Indians', short: 'MI', color: '#004BA0', gradient: 'linear-gradient(135deg, #004BA0, #1565C0)', logo: '🛡️' },
  RCB: { name: 'Royal Challengers', short: 'RCB', color: '#EC1C24', gradient: 'linear-gradient(135deg, #EC1C24, #B71C1C)', logo: '👑' },
  KKR: { name: 'Kolkata Knight Riders', short: 'KKR', color: '#3A225D', gradient: 'linear-gradient(135deg, #3A225D, #6A1B9A)', logo: '⚔️' },
  DC:  { name: 'Delhi Capitals', short: 'DC', color: '#004C93', gradient: 'linear-gradient(135deg, #004C93, #1976D2)', logo: '🏛️' },
  SRH: { name: 'Sunrisers Hyderabad', short: 'SRH', color: '#FF822A', gradient: 'linear-gradient(135deg, #FF822A, #E65100)', logo: '☀️' },
  RR:  { name: 'Rajasthan Royals', short: 'RR', color: '#EA1A85', gradient: 'linear-gradient(135deg, #EA1A85, #AD1457)', logo: '💎' },
  PBKS:{ name: 'Punjab Kings', short: 'PBKS', color: '#DCDDDF', gradient: 'linear-gradient(135deg, #DCDDDF, #9E9E9E)', logo: '🦁' },
  GT:  { name: 'Gujarat Titans', short: 'GT', color: '#1C1C1C', gradient: 'linear-gradient(135deg, #1C1C1C, #424242)', logo: '🔱' },
  LSG: { name: 'Lucknow Super Giants', short: 'LSG', color: '#A72056', gradient: 'linear-gradient(135deg, #A72056, #880E4F)', logo: '🦌' },
};

export const PLAYERS = {
  CSK: [
    { id: 1, name: 'Ruturaj Gaikwad', role: 'Batsman', isCaptain: true },
    { id: 2, name: 'Devon Conway', role: 'Batsman' },
    { id: 3, name: 'Shivam Dube', role: 'All-Rounder' },
    { id: 4, name: 'Ravindra Jadeja', role: 'All-Rounder' },
    { id: 5, name: 'MS Dhoni', role: 'WK-Batsman' },
    { id: 6, name: 'Deepak Chahar', role: 'Bowler' },
    { id: 7, name: 'Matheesha Pathirana', role: 'Bowler' },
  ],
  MI: [
    { id: 8, name: 'Rohit Sharma', role: 'Batsman', isCaptain: true },
    { id: 9, name: 'Ishan Kishan', role: 'WK-Batsman' },
    { id: 10, name: 'Suryakumar Yadav', role: 'Batsman' },
    { id: 11, name: 'Hardik Pandya', role: 'All-Rounder' },
    { id: 12, name: 'Tim David', role: 'Batsman' },
    { id: 13, name: 'Jasprit Bumrah', role: 'Bowler' },
    { id: 14, name: 'Trent Boult', role: 'Bowler' },
  ],
};

export const BALL_OUTCOMES = ['0', '1', '2', '3', '4', '6', 'W', '0', '1', '1', '2', '0', '1', '4', '0', '1', '1', '0', '2', '1'];

export const INITIAL_MATCH = {
  id: 'match_2026_05_15_csk_mi',
  status: 'live',
  venue: 'M.A. Chidambaram Stadium, Chennai',
  batting: 'CSK',
  bowling: 'MI',
  innings: 1,
  runs: 0,
  wickets: 0,
  overs: 0.0,
  balls: [],
  currentBatsmen: [
    { ...PLAYERS.CSK[0], runs: 0, balls: 0, fours: 0, sixes: 0, sr: 0 },
    { ...PLAYERS.CSK[1], runs: 0, balls: 0, fours: 0, sixes: 0, sr: 0, onStrike: true },
  ],
  currentBowler: { ...PLAYERS.MI[6], overs: 0, maidens: 0, runsConceded: 0, wickets: 0, economy: 0 },
  runRate: 0,
  requiredRate: null,
  target: null,
  partnership: { runs: 0, balls: 0 },
  lastSixBalls: [],
  overHistory: [],
  liveUsers: 45678,
  engagementScore: 72,
};

export const PREDICTION_TYPES = [
  { id: 'next_ball', label: 'Next Ball Outcome', options: ['Dot', '1 Run', '2 Runs', 'Boundary', 'Six', 'Wicket'], points: 10 },
  { id: 'over_runs', label: 'Runs in This Over', options: ['0-4', '5-8', '9-12', '13+'], points: 15 },
  { id: 'powerplay', label: 'Powerplay Score', options: ['Under 40', '40-55', '56-70', '70+'], points: 20 },
  { id: 'top_scorer', label: 'Top Scorer', options: ['Gaikwad', 'Conway', 'Dube', 'Dhoni', 'Other'], points: 30 },
  { id: 'match_winner', label: 'Match Winner', options: ['CSK', 'MI'], points: 50 },
];

export const LEADERBOARD = [
  { rank: 1, name: 'CricketKing_99', avatar: '👑', points: 2450, predictions: 142, accuracy: 68, level: 'Legend', badge: '🎯' },
  { rank: 2, name: 'DhoniForever', avatar: '💛', points: 2180, predictions: 128, accuracy: 64, level: 'Expert', badge: '🔥' },
  { rank: 3, name: 'MumbaiMagic', avatar: '💙', points: 1990, predictions: 115, accuracy: 61, level: 'Expert', badge: '🧠' },
  { rank: 4, name: 'IPLProphet', avatar: '🔮', points: 1870, predictions: 108, accuracy: 59, level: 'Enthusiast', badge: '⚡' },
  { rank: 5, name: 'BoundaryHunter', avatar: '🏏', points: 1650, predictions: 95, accuracy: 55, level: 'Enthusiast', badge: '🎯' },
  { rank: 6, name: 'SixerMachine', avatar: '💥', points: 1540, predictions: 90, accuracy: 52, level: 'Fan', badge: '🔥' },
  { rank: 7, name: 'SpinWizard', avatar: '🌀', points: 1420, predictions: 88, accuracy: 50, level: 'Fan', badge: '🧠' },
  { rank: 8, name: 'PaceAttack', avatar: '🚀', points: 1380, predictions: 82, accuracy: 48, level: 'Fan', badge: '⚡' },
  { rank: 9, name: 'Rajesh_Fan', avatar: '🏆', points: 1250, predictions: 76, accuracy: 46, level: 'Rookie', badge: '🎯' },
  { rank: 10, name: 'WicketAlert', avatar: '🎪', points: 1100, predictions: 70, accuracy: 44, level: 'Rookie', badge: '🔥' },
];

export const CHAT_MESSAGES = [
  { id: 1, user: 'CricketKing_99', avatar: '👑', text: 'Gaikwad looking solid today! 🔥', time: '19:32', ball: '4.2', reactions: { '🔥': 24, '👏': 12 } },
  { id: 2, user: 'DhoniForever', avatar: '💛', text: 'That cover drive was absolute class', time: '19:33', ball: '4.3', reactions: { '❤️': 18, '🔥': 8 } },
  { id: 3, user: 'MumbaiMagic', avatar: '💙', text: 'Bumrah needs to come back soon', time: '19:33', ball: '4.4', reactions: { '👀': 15 } },
  { id: 4, user: 'IPLProphet', avatar: '🔮', text: 'Predicting 180+ for CSK at this rate', time: '19:34', ball: '4.5', reactions: { '🎯': 20, '🤔': 6 } },
  { id: 5, user: 'BoundaryHunter', avatar: '🏏', text: 'FOUR! Through the covers! 💥', time: '19:35', ball: '5.1', reactions: { '🔥': 45, '💥': 22 } },
];

export const MEMES = [
  { id: 1, user: 'MemeKing', title: 'When Dhoni walks in at 16th over', upvotes: 342, downvotes: 12, ball: '16.1', emoji: '😎' },
  { id: 2, user: 'CricketMemes', title: 'Bumrah yorker face', upvotes: 289, downvotes: 8, ball: '12.3', emoji: '🫣' },
  { id: 3, user: 'IPLLaughs', title: 'Third umpire checking for 5 mins', upvotes: 256, downvotes: 15, ball: '8.4', emoji: '😴' },
  { id: 4, user: 'MemeLord', title: 'Timeout strategy be like', upvotes: 198, downvotes: 5, ball: 'timeout', emoji: '🤡' },
  { id: 5, user: 'CricFunny', title: 'RCB fans every year', upvotes: 445, downvotes: 67, ball: 'general', emoji: '😭' },
];

export const QUIZ_QUESTIONS = [
  { q: 'Who has the most sixes in IPL history?', options: ['Gayle', 'ABD', 'Dhoni', 'Kohli'], answer: 0 },
  { q: 'Which team won the first IPL?', options: ['CSK', 'RR', 'MI', 'KKR'], answer: 1 },
  { q: 'Most wickets in a single IPL season?', options: ['Bumrah', 'Chahal', 'Harshal', 'Bravo'], answer: 2 },
  { q: 'Fastest century in IPL?', options: ['Gayle', 'ABD', 'KL Rahul', 'Sehwag'], answer: 0 },
  { q: 'Most runs in an IPL innings?', options: ['175', '185', '190', '263'], answer: 3 },
];

export const WATCH_PARTIES = [
  { id: 1, name: 'CSK Den 🦁', host: 'Rajesh_Fan', members: 8, max: 50, team: 'CSK', active: true },
  { id: 2, name: 'Mumbai Paltan 💙', host: 'MumbaiMagic', members: 12, max: 50, team: 'MI', active: true },
  { id: 3, name: 'Cricket Nerds 🤓', host: 'IPLProphet', members: 5, max: 20, team: null, active: true },
];

export const INSIGHTS = [
  { type: 'prediction', title: 'Win Probability', text: 'CSK has a 64% chance of winning based on current run rate and wickets in hand.', icon: '📊' },
  { type: 'analysis', title: 'Key Matchup', text: 'Gaikwad averages 45.2 against pace in powerplay. MI should bring spin early.', icon: '🎯' },
  { type: 'historical', title: 'Historical Stat', text: 'CSK has won 7 of last 10 matches at Chepauk when batting first.', icon: '📚' },
  { type: 'suggestion', title: 'Strategic Insight', text: 'With 2 wickets down, CSK typically accelerate after over 12. Watch for Jadeja promotion.', icon: '💡' },
];

export const USER_PROFILE = {
  name: 'You',
  avatar: '🏏',
  level: 'Enthusiast',
  points: 1650,
  rank: 5,
  predictions: 95,
  accuracy: 55,
  badges: ['🎯 Prophet', '🔥 Streak Master', '🧠 Strategy Guru'],
  favoriteTeam: 'CSK',
};

export function getPhase(overs) {
  if (overs <= 6) return { name: 'Powerplay', color: '#00E676', icon: '⚡' };
  if (overs <= 15) return { name: 'Middle Overs', color: '#FFD740', icon: '🎯' };
  return { name: 'Death Overs', color: '#FF5252', icon: '🔥' };
}

export function generateBallOutcome() {
  const rand = Math.random();
  if (rand < 0.25) return '0';
  if (rand < 0.45) return '1';
  if (rand < 0.55) return '2';
  if (rand < 0.60) return '3';
  if (rand < 0.75) return '4';
  if (rand < 0.85) return '6';
  if (rand < 0.92) return 'W';
  return '1';
}

export function calculateWinProbability(runs, wickets, overs, innings) {
  if (innings === 1) {
    const projectedScore = overs > 0 ? (runs / overs) * 20 : 0;
    const wicketFactor = Math.max(0.3, 1 - (wickets * 0.1));
    return Math.min(85, Math.max(15, 40 + (projectedScore - 160) * 0.2 * wicketFactor));
  }
  return 50;
}
