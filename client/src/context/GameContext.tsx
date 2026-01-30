import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { GameState, GameAction, GateType, LevelProgress } from '../types';
import { gateOrder } from '../data/gates';

const STORAGE_KEY = 'boolion-game-progress';

const initialLevels: LevelProgress[] = gateOrder.map((gateType, index) => ({
  gateType,
  completed: false,
  stars: 0,
  attempts: 0,
  puzzlesCompleted: 0
}));

const initialState: GameState = {
  currentLevel: 0,
  levels: initialLevels,
  totalStars: 0,
  soundEnabled: true
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_LEVEL': {
      const levelIndex = gateOrder.indexOf(action.gateType);
      return {
        ...state,
        currentLevel: levelIndex
      };
    }

    case 'COMPLETE_PUZZLE': {
      const levelIndex = gateOrder.indexOf(action.gateType);
      const newLevels = [...state.levels];
      newLevels[levelIndex] = {
        ...newLevels[levelIndex],
        puzzlesCompleted: newLevels[levelIndex].puzzlesCompleted + 1
      };
      return {
        ...state,
        levels: newLevels
      };
    }

    case 'COMPLETE_LEVEL': {
      const levelIndex = gateOrder.indexOf(action.gateType);
      const newLevels = [...state.levels];
      const previousStars = newLevels[levelIndex].stars;
      const newStars = Math.max(previousStars, action.stars);

      newLevels[levelIndex] = {
        ...newLevels[levelIndex],
        completed: true,
        stars: newStars
      };

      const totalStars = newLevels.reduce((sum, level) => sum + level.stars, 0);

      return {
        ...state,
        levels: newLevels,
        totalStars
      };
    }

    case 'INCREMENT_ATTEMPTS': {
      const levelIndex = gateOrder.indexOf(action.gateType);
      const newLevels = [...state.levels];
      newLevels[levelIndex] = {
        ...newLevels[levelIndex],
        attempts: newLevels[levelIndex].attempts + 1
      };
      return {
        ...state,
        levels: newLevels
      };
    }

    case 'TOGGLE_SOUND':
      return {
        ...state,
        soundEnabled: !state.soundEnabled
      };

    case 'RESET_PROGRESS':
      return initialState;

    case 'LOAD_STATE':
      return action.state;

    default:
      return state;
  }
}

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  isLevelUnlocked: (gateType: GateType) => boolean;
  getLevelProgress: (gateType: GateType) => LevelProgress;
  getNextLevel: () => GateType | null;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState, () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure all gate types are present (in case we add new ones)
        const levels = gateOrder.map((gateType, index) => {
          const existing = parsed.levels?.find((l: LevelProgress) => l.gateType === gateType);
          return existing || initialLevels[index];
        });
        return { ...initialState, ...parsed, levels };
      }
    } catch (e) {
      console.warn('Failed to load game progress:', e);
    }
    return initialState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save game progress:', e);
    }
  }, [state]);

  const isLevelUnlocked = (gateType: GateType): boolean => {
    const index = gateOrder.indexOf(gateType);
    if (index === 0) return true;
    return state.levels[index - 1].completed;
  };

  const getLevelProgress = (gateType: GateType): LevelProgress => {
    const index = gateOrder.indexOf(gateType);
    return state.levels[index];
  };

  const getNextLevel = (): GateType | null => {
    for (let i = 0; i < gateOrder.length; i++) {
      if (!state.levels[i].completed) {
        return gateOrder[i];
      }
    }
    return null;
  };

  return (
    <GameContext.Provider value={{ state, dispatch, isLevelUnlocked, getLevelProgress, getNextLevel }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
