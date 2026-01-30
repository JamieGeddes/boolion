import { useCallback } from 'react';
import { useGame } from '../context/GameContext';
import { GateType } from '../types';

export function useGameProgress() {
  const { state, dispatch, isLevelUnlocked, getLevelProgress, getNextLevel } = useGame();

  const startLevel = useCallback((gateType: GateType) => {
    dispatch({ type: 'START_LEVEL', gateType });
  }, [dispatch]);

  const completePuzzle = useCallback((gateType: GateType) => {
    dispatch({ type: 'COMPLETE_PUZZLE', gateType });
  }, [dispatch]);

  const completeLevel = useCallback((gateType: GateType, attempts: number) => {
    // Calculate stars based on attempts
    let stars = 3;
    if (attempts > 3) stars = 2;
    if (attempts > 6) stars = 1;

    dispatch({ type: 'COMPLETE_LEVEL', gateType, stars });
  }, [dispatch]);

  const incrementAttempts = useCallback((gateType: GateType) => {
    dispatch({ type: 'INCREMENT_ATTEMPTS', gateType });
  }, [dispatch]);

  const toggleSound = useCallback(() => {
    dispatch({ type: 'TOGGLE_SOUND' });
  }, [dispatch]);

  const resetProgress = useCallback(() => {
    dispatch({ type: 'RESET_PROGRESS' });
  }, [dispatch]);

  return {
    state,
    isLevelUnlocked,
    getLevelProgress,
    getNextLevel,
    startLevel,
    completePuzzle,
    completeLevel,
    incrementAttempts,
    toggleSound,
    resetProgress
  };
}
