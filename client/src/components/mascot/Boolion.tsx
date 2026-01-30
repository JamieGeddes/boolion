import { motion, TargetAndTransition } from 'framer-motion';
import { BoolionPose } from '../../types';
import { SpeechBubble } from './SpeechBubble';
import './Boolion.css';

interface BoolionProps {
  pose?: BoolionPose;
  message?: string;
  size?: 'small' | 'medium' | 'large';
  showMessage?: boolean;
  bubblePosition?: 'left' | 'right' | 'top' | 'bottom';
}

// Simple SVG lion mascot
function LionSVG({ pose }: { pose: BoolionPose }) {
  // Different expressions based on pose
  const expressions: Record<BoolionPose, { eyes: string; mouth: string }> = {
    welcoming: { eyes: '◠', mouth: '◡' },
    teaching: { eyes: '•', mouth: '○' },
    encouraging: { eyes: '◠', mouth: '◡' },
    celebrating: { eyes: '✧', mouth: 'D' },
    helping: { eyes: '•', mouth: '?' },
    thinking: { eyes: '•', mouth: '~' }
  };

  const expr = expressions[pose];

  return (
    <svg viewBox="0 0 100 100" className="boolion-svg">
      {/* Mane */}
      <circle cx="50" cy="50" r="45" fill="var(--color-orange)" />
      <circle cx="50" cy="50" r="38" fill="var(--color-yellow)" />

      {/* Face */}
      <circle cx="50" cy="55" r="28" fill="var(--color-orange-light)" />

      {/* Ears */}
      <circle cx="25" cy="30" r="10" fill="var(--color-orange)" />
      <circle cx="75" cy="30" r="10" fill="var(--color-orange)" />
      <circle cx="25" cy="30" r="6" fill="#f8bbd9" />
      <circle cx="75" cy="30" r="6" fill="#f8bbd9" />

      {/* Eyes */}
      <text x="38" y="52" fontSize="12" textAnchor="middle" fill="var(--color-gray-dark)">
        {expr.eyes}
      </text>
      <text x="62" y="52" fontSize="12" textAnchor="middle" fill="var(--color-gray-dark)">
        {expr.eyes}
      </text>

      {/* Nose */}
      <ellipse cx="50" cy="60" rx="6" ry="4" fill="#8d6e63" />

      {/* Mouth */}
      <text x="50" y="73" fontSize="14" textAnchor="middle" fill="var(--color-gray-dark)">
        {expr.mouth}
      </text>

      {/* Whiskers */}
      <line x1="30" y1="58" x2="18" y2="55" stroke="var(--color-gray)" strokeWidth="1" />
      <line x1="30" y1="62" x2="18" y2="62" stroke="var(--color-gray)" strokeWidth="1" />
      <line x1="30" y1="66" x2="18" y2="69" stroke="var(--color-gray)" strokeWidth="1" />
      <line x1="70" y1="58" x2="82" y2="55" stroke="var(--color-gray)" strokeWidth="1" />
      <line x1="70" y1="62" x2="82" y2="62" stroke="var(--color-gray)" strokeWidth="1" />
      <line x1="70" y1="66" x2="82" y2="69" stroke="var(--color-gray)" strokeWidth="1" />
    </svg>
  );
}

export function Boolion({
  pose = 'welcoming',
  message,
  size = 'medium',
  showMessage = true,
  bubblePosition = 'right'
}: BoolionProps) {
  // Animation variants based on pose
  const animations: Record<BoolionPose, TargetAndTransition> = {
    welcoming: {
      rotate: [0, -5, 5, 0],
      transition: { duration: 1, repeat: Infinity, repeatDelay: 2 }
    },
    teaching: {
      y: [0, -3, 0],
      transition: { duration: 0.5, repeat: Infinity, repeatDelay: 1 }
    },
    encouraging: {
      scale: [1, 1.05, 1],
      transition: { duration: 0.5, repeat: Infinity, repeatDelay: 0.5 }
    },
    celebrating: {
      rotate: [0, -10, 10, -10, 10, 0],
      y: [0, -10, 0],
      transition: { duration: 0.6, repeat: Infinity, repeatDelay: 1 }
    },
    helping: {
      rotate: [0, 5, 0],
      transition: { duration: 0.8, repeat: Infinity }
    },
    thinking: {
      rotate: [0, -3, 3, 0],
      transition: { duration: 2, repeat: Infinity }
    }
  };

  return (
    <div className={`boolion boolion--${size} boolion--bubble-${bubblePosition}`}>
      <motion.div
        className="boolion__character"
        animate={animations[pose]}
      >
        <LionSVG pose={pose} />
      </motion.div>
      {message && showMessage && (
        <div className="boolion__bubble">
          <SpeechBubble text={message} position={bubblePosition} />
        </div>
      )}
    </div>
  );
}
