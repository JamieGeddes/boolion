import { useState, useCallback } from 'react';
import { GateType } from '../types';
import { evaluateGate } from '../data/gates';

export function useGateLogic(gateType: GateType, inputCount: number) {
  const [inputs, setInputs] = useState<boolean[]>(() =>
    Array(inputCount).fill(false)
  );

  const output = evaluateGate(gateType, inputs);

  const toggleInput = useCallback((index: number) => {
    setInputs(prev => {
      const newInputs = [...prev];
      newInputs[index] = !newInputs[index];
      return newInputs;
    });
  }, []);

  const setInput = useCallback((index: number, value: boolean) => {
    setInputs(prev => {
      const newInputs = [...prev];
      newInputs[index] = value;
      return newInputs;
    });
  }, []);

  const resetInputs = useCallback(() => {
    setInputs(Array(inputCount).fill(false));
  }, [inputCount]);

  const setAllInputs = useCallback((newInputs: boolean[]) => {
    setInputs(newInputs);
  }, []);

  return {
    inputs,
    output,
    toggleInput,
    setInput,
    resetInputs,
    setAllInputs
  };
}
