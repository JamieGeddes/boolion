import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common';
import { Boolion } from '../components/mascot';
import { useGameProgress } from '../hooks/useGameProgress';
import { welcomeDialogs } from '../data/boolionDialogs';
import './HomeScreen.css';

export function HomeScreen() {
  const navigate = useNavigate();
  const { getNextLevel, state } = useGameProgress();
  const nextLevel = getNextLevel();
  const hasProgress = state.totalStars > 0;

  const handleStart = () => {
    navigate('/map');
  };

  const handleContinue = () => {
    if (nextLevel) {
      navigate(`/lesson/${nextLevel}`);
    } else {
      navigate('/map');
    }
  };

  return (
    <div className="home-screen">
      <motion.div
        className="home-screen__content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.img
          src="/images/boolion_banner.png"
          alt="Boolion - Learn Logic Gates"
          className="home-screen__banner"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        />

        <motion.h1
          className="home-screen__title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Learn Logic Gates with Boolion!
        </motion.h1>

        <motion.p
          className="home-screen__subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          An adventure through the world of computer logic
        </motion.p>

        <motion.div
          className="home-screen__mascot"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Boolion
            pose="welcoming"
            message={welcomeDialogs[0].text}
            size="large"
          />
        </motion.div>

        <motion.div
          className="home-screen__buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Button onClick={handleStart} size="large" variant="primary">
            Start Learning
          </Button>
          {hasProgress && (
            <Button onClick={handleContinue} size="large" variant="secondary">
              Continue ({state.totalStars} stars)
            </Button>
          )}
        </motion.div>

        {hasProgress && (
          <motion.p
            className="home-screen__progress"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {state.levels.filter(l => l.completed).length} of 6 levels completed
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
