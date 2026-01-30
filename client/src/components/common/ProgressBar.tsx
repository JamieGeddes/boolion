import { motion } from 'framer-motion';
import './ProgressBar.css';

interface ProgressBarProps {
  progress: number; // 0-100
  color?: 'green' | 'orange' | 'purple';
  height?: number;
  showLabel?: boolean;
}

export function ProgressBar({
  progress,
  color = 'green',
  height = 12,
  showLabel = false
}: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="progress-bar-container">
      <div
        className={`progress-bar progress-bar--${color}`}
        style={{ height }}
      >
        <motion.div
          className="progress-bar__fill"
          initial={{ width: 0 }}
          animate={{ width: `${clampedProgress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      {showLabel && (
        <span className="progress-bar__label">{Math.round(clampedProgress)}%</span>
      )}
    </div>
  );
}
