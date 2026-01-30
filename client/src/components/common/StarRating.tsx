import { motion } from 'framer-motion';
import './StarRating.css';

interface StarRatingProps {
  stars: number; // 0-3
  maxStars?: number;
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
}

export function StarRating({
  stars,
  maxStars = 3,
  size = 'medium',
  animated = false
}: StarRatingProps) {
  return (
    <div className={`star-rating star-rating--${size}`}>
      {Array.from({ length: maxStars }).map((_, index) => (
        <motion.span
          key={index}
          className={`star ${index < stars ? 'star--filled' : 'star--empty'}`}
          initial={animated ? { scale: 0, rotate: -180 } : undefined}
          animate={animated ? { scale: 1, rotate: 0 } : undefined}
          transition={animated ? {
            delay: index * 0.2,
            type: 'spring',
            stiffness: 300,
            damping: 15
          } : undefined}
        >
          ★
        </motion.span>
      ))}
    </div>
  );
}
