import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card, ProgressBar } from '../components/common';
import { Circuit, OutputIndicator } from '../components/gates';
import { Boolion } from '../components/mascot';
import { useGateLogic } from '../hooks/useGateLogic';
import { useGameProgress } from '../hooks/useGameProgress';
import { getPuzzlesForGate } from '../data/puzzles';
import { gates } from '../data/gates';
import {
  correctAnswerDialogs,
  wrongAnswerDialogs,
  hintDialogs,
  getRandomDialog
} from '../data/boolionDialogs';
import { GateType, Puzzle, BoolionPose } from '../types';
import './PuzzleScreen.css';

export function PuzzleScreen() {
  const navigate = useNavigate();
  const { gateType } = useParams<{ gateType: GateType }>();
  const { incrementAttempts, completeLevel, getLevelProgress } = useGameProgress();

  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [boolionMessage, setBoolionMessage] = useState('');
  const [boolionPose, setBoolionPose] = useState<BoolionPose>('encouraging');

  if (!gateType || !gates[gateType]) {
    navigate('/map');
    return null;
  }

  const puzzles = getPuzzlesForGate(gateType);
  const currentPuzzle = puzzles[currentPuzzleIndex];
  const gate = gates[gateType];
  const progress = (currentPuzzleIndex / puzzles.length) * 100;

  useEffect(() => {
    setBoolionMessage("You can do it! Think carefully!");
    setBoolionPose('encouraging');
    setFeedback(null);
    setShowHint(false);
  }, [currentPuzzleIndex]);

  if (!currentPuzzle) {
    // All puzzles completed
    return (
      <LevelComplete
        gateType={gateType}
        attempts={attempts}
        onContinue={() => navigate('/map')}
      />
    );
  }

  const handleCorrect = () => {
    setFeedback('correct');
    const dialog = getRandomDialog(correctAnswerDialogs);
    setBoolionMessage(dialog.text);
    setBoolionPose(dialog.pose);

    setTimeout(() => {
      setCurrentPuzzleIndex(prev => prev + 1);
    }, 1500);
  };

  const handleWrong = () => {
    setFeedback('wrong');
    setAttempts(prev => prev + 1);
    incrementAttempts(gateType);
    const dialog = getRandomDialog(wrongAnswerDialogs);
    setBoolionMessage(dialog.text);
    setBoolionPose(dialog.pose);

    setTimeout(() => {
      setFeedback(null);
    }, 1000);
  };

  const handleShowHint = () => {
    setShowHint(true);
    setBoolionMessage(hintDialogs[gateType].text);
    setBoolionPose('helping');
  };

  return (
    <div className="puzzle-screen">
      <motion.button
        className="puzzle-screen__back"
        onClick={() => navigate('/map')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        ← Map
      </motion.button>

      <motion.div
        className="puzzle-screen__header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>{gate.name} Challenge</h1>
        <div className="puzzle-screen__progress">
          <span>Puzzle {currentPuzzleIndex + 1} of {puzzles.length}</span>
          <ProgressBar progress={progress} color="green" />
        </div>
      </motion.div>

      <div className="puzzle-screen__content">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPuzzle.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <Card variant="elevated" padding="large" className="puzzle-screen__card">
              <h2 className="puzzle-screen__question">{currentPuzzle.question}</h2>

              {currentPuzzle.type === 'predict' && (
                <PredictPuzzle
                  puzzle={currentPuzzle}
                  gateType={gateType}
                  onCorrect={handleCorrect}
                  onWrong={handleWrong}
                  feedback={feedback}
                />
              )}

              {currentPuzzle.type === 'setInputs' && (
                <SetInputsPuzzle
                  puzzle={currentPuzzle}
                  gateType={gateType}
                  onCorrect={handleCorrect}
                  onWrong={handleWrong}
                  feedback={feedback}
                />
              )}

              {showHint && (
                <motion.p
                  className="puzzle-screen__hint"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  💡 Hint: {currentPuzzle.hint}
                </motion.p>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="puzzle-screen__mascot"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Boolion
            pose={boolionPose}
            message={boolionMessage}
            size="medium"
          />
        </motion.div>
      </div>

      {!showHint && attempts >= 2 && (
        <motion.div
          className="puzzle-screen__hint-button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Button onClick={handleShowHint} variant="secondary" size="small">
            Need a hint?
          </Button>
        </motion.div>
      )}

      <div className="puzzle-screen__attempts">
        Attempts: {attempts}
      </div>
    </div>
  );
}

interface PuzzleComponentProps {
  puzzle: Puzzle;
  gateType: GateType;
  onCorrect: () => void;
  onWrong: () => void;
  feedback: 'correct' | 'wrong' | null;
}

function PredictPuzzle({ puzzle, gateType, onCorrect, onWrong, feedback }: PuzzleComponentProps) {
  const gate = gates[gateType];
  const { inputs, output, setAllInputs } = useGateLogic(gateType, gate.inputCount);

  useEffect(() => {
    if (puzzle.initialInputs) {
      setAllInputs(puzzle.initialInputs);
    }
  }, [puzzle.initialInputs, setAllInputs]);

  const handleAnswer = (answer: boolean) => {
    if (feedback) return;
    if (answer === puzzle.correctAnswer) {
      onCorrect();
    } else {
      onWrong();
    }
  };

  return (
    <div className="predict-puzzle">
      <Circuit
        gateType={gateType}
        inputs={inputs}
        output={output}
        onToggleInput={() => {}}
        inputsDisabled={true}
        showLabels={true}
      />

      <div className="predict-puzzle__output-hidden">
        <span>Output: </span>
        <div className={`predict-puzzle__mystery ${feedback ? 'revealed' : ''}`}>
          {feedback ? (
            <OutputIndicator value={output} size="small" />
          ) : (
            <span className="predict-puzzle__question-mark">?</span>
          )}
        </div>
      </div>

      <div className="predict-puzzle__buttons">
        <Button
          onClick={() => handleAnswer(true)}
          variant={feedback === 'correct' && puzzle.correctAnswer === true ? 'success' : 'primary'}
          disabled={feedback !== null}
        >
          ON (1)
        </Button>
        <Button
          onClick={() => handleAnswer(false)}
          variant={feedback === 'correct' && puzzle.correctAnswer === false ? 'success' : 'danger'}
          disabled={feedback !== null}
        >
          OFF (0)
        </Button>
      </div>

      {feedback && (
        <motion.div
          className={`predict-puzzle__feedback ${feedback}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          {feedback === 'correct' ? '✓' : '✗'}
        </motion.div>
      )}
    </div>
  );
}

function SetInputsPuzzle({ puzzle, gateType, onCorrect, onWrong, feedback }: PuzzleComponentProps) {
  const gate = gates[gateType];
  const { inputs, output, toggleInput, resetInputs } = useGateLogic(gateType, gate.inputCount);

  useEffect(() => {
    resetInputs();
  }, [puzzle.id, resetInputs]);

  const handleCheck = () => {
    if (feedback) return;
    if (output === puzzle.targetOutput) {
      onCorrect();
    } else {
      onWrong();
    }
  };

  return (
    <div className="setinputs-puzzle">
      <div className="setinputs-puzzle__target">
        <span>Target output: </span>
        <OutputIndicator value={puzzle.targetOutput!} size="small" />
      </div>

      <Circuit
        gateType={gateType}
        inputs={inputs}
        output={output}
        onToggleInput={toggleInput}
        inputsDisabled={feedback !== null}
        showLabels={true}
      />

      <Button
        onClick={handleCheck}
        variant="success"
        size="large"
        disabled={feedback !== null}
      >
        Check Answer
      </Button>

      {feedback && (
        <motion.div
          className={`setinputs-puzzle__feedback ${feedback}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          {feedback === 'correct' ? '✓' : '✗'}
        </motion.div>
      )}
    </div>
  );
}

interface LevelCompleteProps {
  gateType: GateType;
  attempts: number;
  onContinue: () => void;
}

function LevelComplete({ gateType, attempts, onContinue }: LevelCompleteProps) {
  const { completeLevel } = useGameProgress();
  const navigate = useNavigate();

  useEffect(() => {
    completeLevel(gateType, attempts);
  }, []);

  // Calculate stars
  let stars = 3;
  if (attempts > 3) stars = 2;
  if (attempts > 6) stars = 1;

  return (
    <div className="level-complete">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        <Card variant="elevated" padding="large" className="level-complete__card">
          <Boolion
            pose="celebrating"
            message={stars === 3 ? "PERFECT! You're a logic master!" : "Great job! You did it!"}
            size="large"
          />
          <h1>Level Complete!</h1>
          <div className="level-complete__stars">
            {[1, 2, 3].map(i => (
              <motion.span
                key={i}
                className={`star ${i <= stars ? 'earned' : ''}`}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: i * 0.3, type: 'spring' }}
              >
                ★
              </motion.span>
            ))}
          </div>
          <p>You earned {stars} star{stars !== 1 ? 's' : ''}!</p>
          <p className="level-complete__attempts">Total attempts: {attempts}</p>
          <div className="level-complete__buttons">
            <Button onClick={onContinue} variant="primary" size="large">
              Continue to Map
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
