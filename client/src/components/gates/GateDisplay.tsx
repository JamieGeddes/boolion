import { motion } from 'framer-motion';
import { GateType } from '../../types';
import './GateDisplay.css';

interface GateDisplayProps {
  type: GateType;
  size?: 'small' | 'medium' | 'large';
  highlighted?: boolean;
}

const gateShapes: Record<GateType, JSX.Element> = {
  NOT: (
    <svg viewBox="0 0 100 80" className="gate-svg">
      <polygon
        points="10,10 70,40 10,70"
        fill="var(--color-purple-light)"
        stroke="var(--color-purple)"
        strokeWidth="3"
      />
      <circle
        cx="78"
        cy="40"
        r="8"
        fill="white"
        stroke="var(--color-purple)"
        strokeWidth="3"
      />
      <text x="30" y="48" className="gate-label">NOT</text>
    </svg>
  ),
  AND: (
    <svg viewBox="0 0 100 80" className="gate-svg">
      <path
        d="M10,10 L50,10 Q90,10 90,40 Q90,70 50,70 L10,70 Z"
        fill="var(--color-orange-light)"
        stroke="var(--color-orange)"
        strokeWidth="3"
      />
      <text x="35" y="48" className="gate-label">AND</text>
    </svg>
  ),
  OR: (
    <svg viewBox="0 0 100 80" className="gate-svg">
      <path
        d="M10,10 Q30,40 10,70 Q50,70 90,40 Q50,10 10,10"
        fill="var(--color-blue-light)"
        stroke="var(--color-sky-blue)"
        strokeWidth="3"
      />
      <text x="35" y="48" className="gate-label">OR</text>
    </svg>
  ),
  XOR: (
    <svg viewBox="0 0 100 80" className="gate-svg">
      <path
        d="M20,10 Q40,40 20,70 Q60,70 90,40 Q60,10 20,10"
        fill="var(--color-teal-light)"
        stroke="var(--color-teal)"
        strokeWidth="3"
      />
      <path
        d="M10,10 Q30,40 10,70"
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth="3"
      />
      <text x="38" y="48" className="gate-label">XOR</text>
    </svg>
  ),
  NAND: (
    <svg viewBox="0 0 100 80" className="gate-svg">
      <path
        d="M10,10 L45,10 Q80,10 80,40 Q80,70 45,70 L10,70 Z"
        fill="var(--color-yellow-light)"
        stroke="var(--color-yellow-dark)"
        strokeWidth="3"
      />
      <circle
        cx="88"
        cy="40"
        r="7"
        fill="white"
        stroke="var(--color-yellow-dark)"
        strokeWidth="3"
      />
      <text x="25" y="48" className="gate-label">NAND</text>
    </svg>
  ),
  NOR: (
    <svg viewBox="0 0 100 80" className="gate-svg">
      <path
        d="M10,10 Q30,40 10,70 Q50,70 80,40 Q50,10 10,10"
        fill="var(--color-green-light)"
        stroke="var(--color-green)"
        strokeWidth="3"
      />
      <circle
        cx="88"
        cy="40"
        r="7"
        fill="white"
        stroke="var(--color-green)"
        strokeWidth="3"
      />
      <text x="30" y="48" className="gate-label">NOR</text>
    </svg>
  )
};

export function GateDisplay({ type, size = 'medium', highlighted = false }: GateDisplayProps) {
  return (
    <motion.div
      className={`gate-display gate-display--${size} ${highlighted ? 'gate-display--highlighted' : ''}`}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
    >
      {gateShapes[type]}
    </motion.div>
  );
}
