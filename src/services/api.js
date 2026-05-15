const API_KEY = '1b847d3d-ca77-4d22-a57e-cc2bae1bb541';
const BASE_URL = 'https://api.cricapi.com/v1';

/**
 * Fetches the current live matches from CricketData API
 */
export async function fetchLiveMatches() {
  try {
    const response = await fetch(`${BASE_URL}/currentMatches?apikey=${API_KEY}&offset=0`);
    const data = await response.json();
    
    if (data.status !== 'success') {
      console.warn("API Error:", data.reason || data.info || "Unknown error");
      // If blocked due to rate limit, we return a special flag so the UI knows
      if (data.reason && data.reason.includes('Blocked')) {
        return { rateLimitExceeded: true, message: data.reason };
      }
      return null;
    }
    
    // Filter for matches that have started and have score data
    const liveMatches = data.data.filter(match => match.matchStarted && match.score && match.score.length > 0);
    
    if (liveMatches.length > 0) {
      // Prioritize IPL matches (CSK vs LSG, etc.)
      const iplMatch = liveMatches.find(m => 
        m.name.toLowerCase().includes('csk') || 
        m.name.toLowerCase().includes('chennai') || 
        m.name.toLowerCase().includes('lsg') || 
        m.name.toLowerCase().includes('lucknow') ||
        m.name.toLowerCase().includes('ipl') ||
        m.name.toLowerCase().includes('premier league')
      );
      
      return iplMatch ? [iplMatch] : liveMatches;
    }
    
    return data.data;
  } catch (error) {
    console.error("Failed to fetch live matches:", error);
    return null;
  }
}

/**
 * Maps the CricketData API response to our app's Match State format
 */
export function mapApiToMatchState(apiMatch, currentState) {
  if (!apiMatch || !apiMatch.score || apiMatch.score.length === 0) return currentState;

  // Get the most recent innings score
  const currentInnings = apiMatch.score[apiMatch.score.length - 1];
  
  const runs = currentInnings.r || 0;
  const wickets = currentInnings.w || 0;
  const overs = currentInnings.o || 0;
  
  // Extract teams
  const team1 = apiMatch.teamInfo && apiMatch.teamInfo[0] ? apiMatch.teamInfo[0] : { name: apiMatch.teams[0], shortname: apiMatch.teams[0].substring(0,3).toUpperCase() };
  const team2 = apiMatch.teamInfo && apiMatch.teamInfo[1] ? apiMatch.teamInfo[1] : { name: apiMatch.teams[1], shortname: apiMatch.teams[1].substring(0,3).toUpperCase() };

  // Calculate run rate
  const rr = overs > 0 ? (runs / overs).toFixed(2) : '0.00';

  // Return merged state
  return {
    ...currentState,
    matchName: apiMatch.name,
    matchStatus: apiMatch.status,
    runs,
    wickets,
    overs,
    runRate: rr,
    teams: {
      batting: { name: team1.name, short: team1.shortname || team1.name.substring(0,3), color: '#6C5CE7' },
      bowling: { name: team2.name, short: team2.shortname || team2.name.substring(0,3), color: '#FFD740' }
    },
    // Keep UI components stable if API doesn't provide granular ball-by-ball 
    // data for the free tier without making extra calls
    isRealData: true 
  };
}
