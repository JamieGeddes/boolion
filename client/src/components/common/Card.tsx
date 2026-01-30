import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import './Card.css';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'small' | 'medium' | 'large';
  className?: string;
  onClick?: () => void;
  animate?: boolean;
}

export function Card({
  children,
  variant = 'default',
  padding = 'medium',
  className = '',
  onClick,
  animate = false
}: CardProps) {
  const Component = animate ? motion.div : 'div';
  const animationProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  } : {};

  return (
    <Component
      className={`card card--${variant} card--padding-${padding} ${onClick ? 'card--clickable' : ''} ${className}`}
      onClick={onClick}
      {...animationProps}
    >
      {children}
    </Component>
  );
}
