import { motion } from 'framer-motion';
import { GateType } from '../../types';
import { gates } from '../../data/gates';
import { InputSwitch } from './InputSwitch';
import { OutputIndicator } from './OutputIndicator';
import { GateDisplay } from './GateDisplay';
import { Wire } from './Wire';
import './Circuit.css';

interface CircuitProps {
  gateType: GateType;
  inputs: boolean[];
  output: boolean;
  onToggleInput: (index: number) => void;
  inputsDisabled?: boolean;
  showLabels?: boolean;
}

export function Circuit({
  gateType,
  inputs,
  output,
  onToggleInput,
  inputsDisabled = false,
  showLabels = true
}: CircuitProps) {
  const gate = gates[gateType];
  const inputCount = gate.inputCount;

  return (
    <motion.div
      className="circuit"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="circuit__inputs">
        {inputCount === 1 ? (
          <div className="circuit__input-row circuit__input-row--single">
            <InputSwitch
              value={inputs[0]}
              onChange={() => onToggleInput(0)}
              label={showLabels ? 'Input' : undefined}
              disabled={inputsDisabled}
            />
            <Wire active={inputs[0]} length={40} />
          </div>
        ) : (
          <>
            <div className="circuit__input-row">
              <InputSwitch
                value={inputs[0]}
                onChange={() => onToggleInput(0)}
                label={showLabels ? 'Input A' : undefined}
                disabled={inputsDisabled}
              />
              <Wire active={inputs[0]} length={40} />
            </div>
            <div className="circuit__input-row">
              <InputSwitch
                value={inputs[1]}
                onChange={() => onToggleInput(1)}
                label={showLabels ? 'Input B' : undefined}
                disabled={inputsDisabled}
              />
              <Wire active={inputs[1]} length={40} />
            </div>
          </>
        )}
      </div>

      <div className="circuit__gate">
        <GateDisplay type={gateType} size="large" />
      </div>

      <div className="circuit__output">
        <Wire active={output} length={40} />
        <OutputIndicator value={output} size="large" />
      </div>
    </motion.div>
  );
}
