import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { INITIAL_MATCH, TEAMS, PLAYERS, generateBallOutcome, getPhase, calculateWinProbability } from '../data/mockData.js';
import { fetchLiveMatches, mapApiToMatchState } from '../services/api.js';

const MatchContext = createContext(null);

function matchReducer(state, action) {
  switch (action.type) {
    case 'NEW_BALL': {
      const outcome = action.payload;
      const runsScored = outcome === 'W' ? 0 : parseInt(outcome) || 0;
      const newWickets = outcome === 'W' ? state.wickets + 1 : state.wickets;
      const newRuns = state.runs + runsScored;

      // Calculate overs
      const currentBalls = Math.round((state.overs % 1) * 10);
      let newOvers;
      if (currentBalls >= 5) {
        newOvers = Math.floor(state.overs) + 1;
      } else {
        newOvers = Math.floor(state.overs) + (currentBalls + 1) / 10;
      }
      newOvers = Math.round(newOvers * 10) / 10;

      const lastSix = [...state.lastSixBalls, outcome].slice(-6);
      const phase = getPhase(newOvers);
      const winProb = calculateWinProbability(newRuns, newWickets, newOvers, state.innings);
      const rr = newOvers > 0 ? (newRuns / newOvers).toFixed(2) : '0.00';

      // Update batsmen
      const batsmen = state.currentBatsmen.map((b, i) => {
        if (!b.onStrike) return b;
        return {
          ...b,
          runs: b.runs + runsScored,
          balls: b.balls + 1,
          fours: outcome === '4' ? b.fours + 1 : b.fours,
          sixes: outcome === '6' ? b.sixes + 1 : b.sixes,
          sr: ((b.runs + runsScored) / (b.balls + 1) * 100).toFixed(1),
        };
      });

      // Rotate strike on odd runs
      if (runsScored % 2 === 1) {
        batsmen.forEach(b => b.onStrike = !b.onStrike);
      }

      // Update bowler
      const bowler = {
        ...state.currentBowler,
        runsConceded: state.currentBowler.runsConceded + runsScored,
        wickets: outcome === 'W' ? state.currentBowler.wickets + 1 : state.currentBowler.wickets,
      };

      // Over history
      const overHistory = [...state.overHistory];
      const currentOver = Math.floor(newOvers);
      if (!overHistory[currentOver]) overHistory[currentOver] = { balls: [], runs: 0 };
      if (overHistory[currentOver - 1] === undefined && currentOver > 0) {
        overHistory[currentOver - 1] = overHistory[currentOver - 1] || { balls: [], runs: 0 };
      }
      const oh = overHistory[Math.floor(state.overs)] || { balls: [], runs: 0 };
      oh.balls.push(outcome);
      oh.runs += runsScored;
      overHistory[Math.floor(state.overs)] = oh;

      return {
        ...state,
        runs: newRuns,
        wickets: newWickets,
        overs: newOvers,
        lastSixBalls: lastSix,
        balls: [...state.balls, { over: newOvers, outcome, runs: newRuns, wickets: newWickets }],
        currentBatsmen: batsmen,
        currentBowler: bowler,
        phase,
        winProbability: winProb,
        runRate: rr,
        overHistory,
        partnership: outcome === 'W'
          ? { runs: 0, balls: 0 }
          : { runs: state.partnership.runs + runsScored, balls: state.partnership.balls + 1 },
        liveUsers: state.liveUsers + Math.floor(Math.random() * 100 - 30),
        engagementScore: Math.min(100, Math.max(50, state.engagementScore + (outcome === '6' ? 5 : outcome === '4' ? 3 : outcome === 'W' ? 8 : -1))),
        lastBallOutcome: outcome,
      };
    }
    case 'SET_REAL_MATCH_DATA': {
      return mapApiToMatchState(action.payload, state);
    }
    case 'ADD_PREDICTION':
      return { ...state, userPredictions: [...(state.userPredictions || []), action.payload] };
    case 'ADD_POINTS':
      return { ...state, userPoints: (state.userPoints || 0) + action.payload };
    case 'SET_TIMEOUT_ACTIVE':
      return { ...state, isTimeout: action.payload };
    default:
      return state;
  }
}

const initialState = {
  ...INITIAL_MATCH,
  phase: getPhase(0),
  winProbability: 50,
  lastBallOutcome: null,
  userPredictions: [],
  userPoints: 0,
  isTimeout: false,
  teams: { batting: TEAMS.CSK, bowling: TEAMS.MI },
};

export function MatchProvider({ children }) {
  const [state, dispatch] = useReducer(matchReducer, initialState);

  const simulateBall = useCallback(() => {
    if (state.overs >= 20 || state.wickets >= 10) return;
    const outcome = generateBallOutcome();
    dispatch({ type: 'NEW_BALL', payload: outcome });
  }, [state.overs, state.wickets]);

  useEffect(() => {
    let isFetching = false;
    
    const updateLiveData = async () => {
      if (isFetching) return;
      isFetching = true;
      
      try {
        const liveMatches = await fetchLiveMatches();
        
        if (liveMatches && liveMatches.rateLimitExceeded) {
          console.warn("API Rate limit hit! Falling back to simulation mode.");
          // Fallback to simulation if rate limited
          if (state.overs < 20 && state.wickets < 10) {
            simulateBall();
          }
          return;
        }

        if (liveMatches && Array.isArray(liveMatches) && liveMatches.length > 0) {
          // Because we updated api.js, liveMatches[0] will be the CSK vs LSG match if it exists!
          dispatch({ type: 'SET_REAL_MATCH_DATA', payload: liveMatches[0] });
        } else {
          // Fallback to simulated data if no live matches
          if (state.overs < 20 && state.wickets < 10) {
            simulateBall();
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        isFetching = false;
      }
    };

    // Initial fetch
    updateLiveData();

    // Poll every 60 seconds (CricketData API restricts free tier, don't spam it!)
    const interval = setInterval(updateLiveData, 60000);
    return () => clearInterval(interval);
  }, [simulateBall, state.overs, state.wickets]);

  // Trigger timeout at strategic overs
  useEffect(() => {
    const overNum = Math.floor(state.overs);
    if (overNum === 6 || overNum === 13) {
      const currentBalls = Math.round((state.overs % 1) * 10);
      if (currentBalls === 0) {
        dispatch({ type: 'SET_TIMEOUT_ACTIVE', payload: true });
        setTimeout(() => dispatch({ type: 'SET_TIMEOUT_ACTIVE', payload: false }), 30000);
      }
    }
  }, [state.overs]);

  return (
    <MatchContext.Provider value={{ state, dispatch, simulateBall }}>
      {children}
    </MatchContext.Provider>
  );
}

export function useMatch() {
  const ctx = useContext(MatchContext);
  if (!ctx) throw new Error('useMatch must be used within MatchProvider');
  return ctx;
}

export default MatchContext;
