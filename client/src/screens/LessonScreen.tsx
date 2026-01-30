import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card } from '../components/common';
import { Circuit } from '../components/gates';
import { Boolion } from '../components/mascot';
import { useGateLogic } from '../hooks/useGateLogic';
import { lessons } from '../data/lessons';
import { gates } from '../data/gates';
import { levelIntroDialogs } from '../data/boolionDialogs';
import { GateType } from '../types';
import './LessonScreen.css';

type LessonStep = 'intro' | 'analogy' | 'how' | 'demo' | 'ready';

export function LessonScreen() {
  const navigate = useNavigate();
  const { gateType } = useParams<{ gateType: GateType }>();
  const [step, setStep] = useState<LessonStep>('intro');

  if (!gateType || !lessons[gateType]) {
    navigate('/map');
    return null;
  }

  const lesson = lessons[gateType];
  const gate = gates[gateType];
  const introDialog = levelIntroDialogs[gateType];

  const steps: LessonStep[] = ['intro', 'analogy', 'how', 'demo', 'ready'];
  const currentStepIndex = steps.indexOf(step);

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setStep(steps[nextIndex]);
    }
  };

  const handlePrev = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setStep(steps[prevIndex]);
    }
  };

  const handleStartPuzzle = () => {
    navigate(`/puzzle/${gateType}`);
  };

  return (
    <div className="lesson-screen">
      <motion.button
        className="lesson-screen__back"
        onClick={() => navigate('/map')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        ← Map
      </motion.button>

      <motion.div
        className="lesson-screen__progress"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {steps.map((s, i) => (
          <div
            key={s}
            className={`lesson-screen__progress-dot ${i <= currentStepIndex ? 'active' : ''}`}
          />
        ))}
      </motion.div>

      <div className="lesson-screen__content">
        <AnimatePresence mode="wait">
          {step === 'intro' && (
            <LessonCard key="intro" title={lesson.title}>
              <Boolion
                pose={introDialog[0].pose}
                message={introDialog[0].text}
                size="medium"
              />
              <p className="lesson-screen__text">{lesson.introduction}</p>
            </LessonCard>
          )}

          {step === 'analogy' && (
            <LessonCard key="analogy" title="Real World Example">
              <Boolion
                pose="teaching"
                message={introDialog[1]?.text || "Let me explain!"}
                size="medium"
              />
              <p className="lesson-screen__text">{lesson.analogy}</p>
            </LessonCard>
          )}

          {step === 'how' && (
            <LessonCard key="how" title="How It Works">
              <Boolion
                pose="teaching"
                message="Here's the key rule!"
                size="medium"
              />
              <p className="lesson-screen__text">{lesson.howItWorks}</p>
              <TruthTableDisplay gateType={gateType} />
            </LessonCard>
          )}

          {step === 'demo' && (
            <LessonCard key="demo" title="Try It Yourself!">
              <Boolion
                pose="encouraging"
                message="Toggle the switches and see what happens!"
                size="small"
              />
              <InteractiveDemo gateType={gateType} />
            </LessonCard>
          )}

          {step === 'ready' && (
            <LessonCard key="ready" title="Ready for the Challenge?">
              <Boolion
                pose="celebrating"
                message="You've learned the basics! Time to test your knowledge!"
                size="large"
              />
              <Button onClick={handleStartPuzzle} size="large" variant="success">
                Start Puzzles!
              </Button>
            </LessonCard>
          )}
        </AnimatePresence>
      </div>

      <div className="lesson-screen__nav">
        <Button
          onClick={handlePrev}
          variant="secondary"
          disabled={currentStepIndex === 0}
        >
          ← Previous
        </Button>
        {step !== 'ready' ? (
          <Button onClick={handleNext} variant="primary">
            Next →
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function LessonCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
    >
      <Card variant="elevated" padding="large" className="lesson-screen__card">
        <h2 className="lesson-screen__card-title">{title}</h2>
        {children}
      </Card>
    </motion.div>
  );
}

function TruthTableDisplay({ gateType }: { gateType: GateType }) {
  const lesson = lessons[gateType];
  const gate = gates[gateType];

  return (
    <div className="truth-table">
      <table>
        <thead>
          <tr>
            {gate.inputCount === 1 ? (
              <th>Input</th>
            ) : (
              <>
                <th>A</th>
                <th>B</th>
              </>
            )}
            <th>Output</th>
          </tr>
        </thead>
        <tbody>
          {lesson.truthTable.map((row, i) => (
            <tr key={i}>
              {row.inputs.map((input, j) => (
                <td key={j} className={input ? 'on' : 'off'}>
                  {input ? '1' : '0'}
                </td>
              ))}
              <td className={row.output ? 'on' : 'off'}>
                {row.output ? '1' : '0'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InteractiveDemo({ gateType }: { gateType: GateType }) {
  const gate = gates[gateType];
  const { inputs, output, toggleInput } = useGateLogic(gateType, gate.inputCount);

  return (
    <div className="lesson-screen__demo">
      <Circuit
        gateType={gateType}
        inputs={inputs}
        output={output}
        onToggleInput={toggleInput}
        showLabels={true}
      />
    </div>
  );
}
