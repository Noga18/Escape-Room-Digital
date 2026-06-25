import React, { createContext, useContext, useState, useEffect } from 'react';

export type PlanetId = 'jupiter' | 'saturn' | 'mars' | 'uranus' | 'earth' | 'neptune' | 'venus' | 'mercury';

export const planetOrder: PlanetId[] = [
  'jupiter', 'saturn', 'mars', 'uranus', 'earth', 'neptune', 'venus', 'mercury'
];

const GAME_DURATION = 40 * 60 * 1000; // 40 minutes in milliseconds

interface GameState {
  completedPlanets: PlanetId[];
  unlockedPlanet: PlanetId;
  startTime: number;
  endTime: number | null;
  timerEnd: number;
}

interface GameContextType {
  state: GameState;
  completePlanet: (planet: PlanetId) => void;
  resetGame: () => void;
  getPlanetStatus: (planet: PlanetId) => 'locked' | 'unlocked' | 'completed';
  getRemainingTime: () => number;
  isTimeUp: () => boolean;
}

const initialState: GameState = {
  completedPlanets: [],
  unlockedPlanet: 'jupiter',
  startTime: Date.now(),
  endTime: null,
  timerEnd: Date.now() + GAME_DURATION,
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('spaceEscapeRoom_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migrate old state: add timerEnd if missing
        if (!parsed.timerEnd) {
          return { ...parsed, timerEnd: Date.now() + GAME_DURATION };
        }
        return parsed;
      } catch (e) {
        return initialState;
      }
    }
    return initialState;
  });

  useEffect(() => {
    localStorage.setItem('spaceEscapeRoom_state', JSON.stringify(state));
  }, [state]);

  const completePlanet = (planet: PlanetId) => {
    setState((prev) => {
      if (prev.completedPlanets.includes(planet)) return prev;
      
      const newCompleted = [...prev.completedPlanets, planet];
      const nextPlanetIndex = planetOrder.indexOf(planet) + 1;
      const nextPlanet = nextPlanetIndex < planetOrder.length ? planetOrder[nextPlanetIndex] : planet;
      
      return {
        ...prev,
        completedPlanets: newCompleted,
        unlockedPlanet: newCompleted.length === planetOrder.length ? 'mercury' : nextPlanet,
        endTime: newCompleted.length === planetOrder.length ? Date.now() : null,
      };
    });
  };

  const resetGame = () => {
    setState({ ...initialState, startTime: Date.now(), timerEnd: Date.now() + GAME_DURATION });
  };

  const getPlanetStatus = (planet: PlanetId): 'locked' | 'unlocked' | 'completed' => {
    if (state.completedPlanets.includes(planet)) return 'completed';
    const planetIdx = planetOrder.indexOf(planet);
    const unlockedIdx = planetOrder.indexOf(state.unlockedPlanet);
    if (planetIdx === unlockedIdx) return 'unlocked';
    return 'locked';
  };

  const getRemainingTime = () => {
    return Math.max(0, state.timerEnd - Date.now());
  };

  const isTimeUp = () => {
    return Date.now() >= state.timerEnd;
  };

  return (
    <GameContext.Provider value={{ state, completePlanet, resetGame, getPlanetStatus, getRemainingTime, isTimeUp }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
