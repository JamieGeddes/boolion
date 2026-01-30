import { motion } from 'framer-motion';
import './OutputIndicator.css';

interface OutputIndicatorProps {
  value: boolean;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

export function OutputIndicator({ value, size = 'medium', showLabel = true }: OutputIndicatorProps) {
  return (
    <div className={`output-indicator output-indicator--${size}`}>
      <motion.div
        className={`output-indicator__bulb ${value ? 'output-indicator__bulb--on' : 'output-indicator__bulb--off'}`}
        animate={{
          boxShadow: value
            ? [
                '0 0 20px var(--color-teal), 0 0 40px var(--color-teal), 0 0 60px var(--color-teal)',
                '0 0 25px var(--color-teal), 0 0 50px var(--color-teal), 0 0 75px var(--color-teal)',
                '0 0 20px var(--color-teal), 0 0 40px var(--color-teal), 0 0 60px var(--color-teal)'
              ]
            : '0 0 0 transparent'
        }}
        transition={value ? {
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut'
        } : { duration: 0.3 }}
      >
        <motion.div
          className="output-indicator__inner"
          animate={{
            opacity: value ? 1 : 0.3
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
      {showLabel && (
        <motion.span
          className="output-indicator__label"
          animate={{
            color: value ? 'var(--color-teal)' : 'var(--color-red)'
          }}
        >
          {value ? 'ON (1)' : 'OFF (0)'}
        </motion.span>
      )}
    </div>
  );
}
