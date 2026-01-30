import { motion, AnimatePresence } from 'framer-motion';
import './SpeechBubble.css';

interface SpeechBubbleProps {
  text: string;
  position?: 'left' | 'right' | 'top' | 'bottom';
  visible?: boolean;
}

export function SpeechBubble({ text, position = 'right', visible = true }: SpeechBubbleProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={`speech-bubble speech-bubble--${position}`}
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -10 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <div className="speech-bubble__content">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {text}
            </motion.span>
          </div>
          <div className="speech-bubble__tail" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
