import { createContext, useContext, ReactNode, useCallback } from 'react';
import useSound from 'use-sound';
import { useGame } from './GameContext';

// Sound URLs - using placeholder sounds from a free sound library
// In production, these would be custom sounds
const SOUNDS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  toggle: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  correct: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  wrong: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3',
  levelComplete: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  star: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3'
};

interface AudioContextValue {
  playClick: () => void;
  playToggle: () => void;
  playCorrect: () => void;
  playWrong: () => void;
  playLevelComplete: () => void;
  playStar: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const { state } = useGame();
  const soundEnabled = state.soundEnabled;

  const [playClickSound] = useSound(SOUNDS.click, { volume: 0.5 });
  const [playToggleSound] = useSound(SOUNDS.toggle, { volume: 0.5 });
  const [playCorrectSound] = useSound(SOUNDS.correct, { volume: 0.5 });
  const [playWrongSound] = useSound(SOUNDS.wrong, { volume: 0.3 });
  const [playLevelCompleteSound] = useSound(SOUNDS.levelComplete, { volume: 0.5 });
  const [playStarSound] = useSound(SOUNDS.star, { volume: 0.4 });

  const playClick = useCallback(() => {
    if (soundEnabled) playClickSound();
  }, [soundEnabled, playClickSound]);

  const playToggle = useCallback(() => {
    if (soundEnabled) playToggleSound();
  }, [soundEnabled, playToggleSound]);

  const playCorrect = useCallback(() => {
    if (soundEnabled) playCorrectSound();
  }, [soundEnabled, playCorrectSound]);

  const playWrong = useCallback(() => {
    if (soundEnabled) playWrongSound();
  }, [soundEnabled, playWrongSound]);

  const playLevelComplete = useCallback(() => {
    if (soundEnabled) playLevelCompleteSound();
  }, [soundEnabled, playLevelCompleteSound]);

  const playStar = useCallback(() => {
    if (soundEnabled) playStarSound();
  }, [soundEnabled, playStarSound]);

  return (
    <AudioContext.Provider value={{
      playClick,
      playToggle,
      playCorrect,
      playWrong,
      playLevelComplete,
      playStar
    }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
