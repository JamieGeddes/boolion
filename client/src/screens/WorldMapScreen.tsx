import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { StarRating, Card } from '../components/common';
import { GateDisplay } from '../components/gates';
import { Boolion } from '../components/mascot';
import { useGameProgress } from '../hooks/useGameProgress';
import { gateOrder, gates } from '../data/gates';
import { GateType } from '../types';
import './WorldMapScreen.css';

const levelColors: Record<GateType, string> = {
  NOT: '#9575CD',  // Purple
  AND: '#FF9800',  // Orange
  OR: '#42A5F5',   // Blue
  XOR: '#26A69A',  // Teal
  NAND: '#FFD54F', // Yellow
  NOR: '#7CB342'   // Green
};

const levelPositions = [
  { x: 15, y: 70 },
  { x: 35, y: 45 },
  { x: 55, y: 65 },
  { x: 75, y: 40 },
  { x: 45, y: 20 },
  { x: 85, y: 15 }
];

export function WorldMapScreen() {
  const navigate = useNavigate();
  const { isLevelUnlocked, getLevelProgress, getNextLevel } = useGameProgress();
  const nextLevel = getNextLevel();

  const handleLevelClick = (gateType: GateType) => {
    if (isLevelUnlocked(gateType)) {
      const progress = getLevelProgress(gateType);
      if (progress.completed) {
        navigate(`/puzzle/${gateType}`);
      } else {
        navigate(`/lesson/${gateType}`);
      }
    }
  };

  return (
    <div className="world-map-screen">
      <motion.div
        className="world-map-screen__header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>Logic Gate Islands</h1>
        <p>Choose your adventure!</p>
      </motion.div>

      <div className="world-map-screen__map">
        {/* Path connecting islands */}
        <svg className="world-map-screen__paths" viewBox="0 0 100 100" preserveAspectRatio="none">
          {levelPositions.slice(0, -1).map((pos, i) => {
            const next = levelPositions[i + 1];
            const unlocked = isLevelUnlocked(gateOrder[i + 1]);
            return (
              <motion.line
                key={i}
                x1={pos.x}
                y1={pos.y}
                x2={next.x}
                y2={next.y}
                stroke={unlocked ? 'var(--color-yellow)' : 'var(--color-gray-light)'}
                strokeWidth="0.8"
                strokeDasharray={unlocked ? '0' : '2'}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              />
            );
          })}
        </svg>

        {/* Level nodes */}
        {gateOrder.map((gateType, index) => {
          const unlocked = isLevelUnlocked(gateType);
          const progress = getLevelProgress(gateType);
          const position = levelPositions[index];
          const isNext = gateType === nextLevel;

          return (
            <motion.div
              key={gateType}
              className={`world-map-screen__level ${unlocked ? 'unlocked' : 'locked'} ${isNext ? 'next' : ''}`}
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                '--level-color': levelColors[gateType]
              } as React.CSSProperties}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
              onClick={() => handleLevelClick(gateType)}
            >
              <div className="world-map-screen__level-island">
                <GateDisplay type={gateType} size="small" />
              </div>
              <span className="world-map-screen__level-name">{gates[gateType].name}</span>
              {progress.completed && (
                <div className="world-map-screen__level-stars">
                  <StarRating stars={progress.stars} size="small" />
                </div>
              )}
              {!unlocked && (
                <div className="world-map-screen__level-lock">🔒</div>
              )}
              {isNext && !progress.completed && (
                <motion.div
                  className="world-map-screen__level-indicator"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="world-map-screen__mascot"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Boolion
          pose={nextLevel ? 'encouraging' : 'celebrating'}
          message={nextLevel
            ? `Let's tackle the ${gates[nextLevel].name}!`
            : "You've completed all levels! Amazing!"
          }
          size="medium"
          bubblePosition="right"
        />
      </motion.div>

      <motion.button
        className="world-map-screen__back"
        onClick={() => navigate('/')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Home
      </motion.button>
    </div>
  );
}
