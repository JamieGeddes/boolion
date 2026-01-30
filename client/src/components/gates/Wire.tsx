import { motion } from 'framer-motion';
import './Wire.css';

interface WireProps {
  active: boolean;
  direction?: 'horizontal' | 'vertical';
  length?: number;
}

export function Wire({ active, direction = 'horizontal', length = 60 }: WireProps) {
  return (
    <div
      className={`wire wire--${direction}`}
      style={{
        [direction === 'horizontal' ? 'width' : 'height']: length
      }}
    >
      <motion.div
        className="wire__line"
        animate={{
          backgroundColor: active ? 'var(--color-teal)' : 'var(--color-gray-light)'
        }}
        transition={{ duration: 0.2 }}
      />
      {active && (
        <motion.div
          className="wire__pulse"
          initial={{ [direction === 'horizontal' ? 'left' : 'top']: '-10%' }}
          animate={{ [direction === 'horizontal' ? 'left' : 'top']: '100%' }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      )}
    </div>
  );
}
