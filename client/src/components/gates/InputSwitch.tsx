import { motion } from 'framer-motion';
import './InputSwitch.css';

interface InputSwitchProps {
  value: boolean;
  onChange: () => void;
  label?: string;
  disabled?: boolean;
}

export function InputSwitch({ value, onChange, label, disabled = false }: InputSwitchProps) {
  return (
    <div className="input-switch-container">
      {label && <span className="input-switch-label">{label}</span>}
      <motion.button
        className={`input-switch ${value ? 'input-switch--on' : 'input-switch--off'} ${disabled ? 'input-switch--disabled' : ''}`}
        onClick={disabled ? undefined : onChange}
        whileTap={disabled ? undefined : { scale: 0.95 }}
        disabled={disabled}
        aria-pressed={value}
        aria-label={label || 'Toggle switch'}
      >
        <motion.div
          className="input-switch__track"
          animate={{
            backgroundColor: value ? 'var(--color-teal)' : 'var(--color-red)'
          }}
          transition={{ duration: 0.2 }}
        />
        <motion.div
          className="input-switch__thumb"
          animate={{
            x: value ? 32 : 0,
            boxShadow: value
              ? '0 2px 8px rgba(38, 166, 154, 0.5)'
              : '0 2px 8px rgba(239, 83, 80, 0.5)'
          }}
          transition={{
            type: 'spring',
            stiffness: 500,
            damping: 30
          }}
        />
        <span className="input-switch__value">{value ? '1' : '0'}</span>
      </motion.button>
    </div>
  );
}
