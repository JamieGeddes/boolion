import { Gate, GateType } from '../types';

export const gates: Record<GateType, Gate> = {
  NOT: {
    id: 'NOT',
    name: 'NOT Gate',
    description: 'Inverts the input - if ON becomes OFF, if OFF becomes ON',
    inputCount: 1,
    evaluate: (inputs) => !inputs[0],
    symbol: '!'
  },
  AND: {
    id: 'AND',
    name: 'AND Gate',
    description: 'Output is ON only when ALL inputs are ON',
    inputCount: 2,
    evaluate: (inputs) => inputs[0] && inputs[1],
    symbol: '&'
  },
  OR: {
    id: 'OR',
    name: 'OR Gate',
    description: 'Output is ON when ANY input is ON',
    inputCount: 2,
    evaluate: (inputs) => inputs[0] || inputs[1],
    symbol: '|'
  },
  XOR: {
    id: 'XOR',
    name: 'XOR Gate',
    description: 'Output is ON when inputs are DIFFERENT',
    inputCount: 2,
    evaluate: (inputs) => inputs[0] !== inputs[1],
    symbol: '^'
  },
  NAND: {
    id: 'NAND',
    name: 'NAND Gate',
    description: 'Output is OFF only when ALL inputs are ON (opposite of AND)',
    inputCount: 2,
    evaluate: (inputs) => !(inputs[0] && inputs[1]),
    symbol: '!&'
  },
  NOR: {
    id: 'NOR',
    name: 'NOR Gate',
    description: 'Output is ON only when ALL inputs are OFF (opposite of OR)',
    inputCount: 2,
    evaluate: (inputs) => !(inputs[0] || inputs[1]),
    symbol: '!|'
  }
};

export const gateOrder: GateType[] = ['NOT', 'AND', 'OR', 'XOR', 'NAND', 'NOR'];

export function evaluateGate(gateType: GateType, inputs: boolean[]): boolean {
  return gates[gateType].evaluate(inputs);
}
