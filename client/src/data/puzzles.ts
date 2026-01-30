import { Puzzle } from '../types';

export const puzzles: Puzzle[] = [
  // NOT Gate Puzzles
  {
    id: 'not-1',
    gateType: 'NOT',
    type: 'predict',
    question: 'If the input is ON (1), what will the NOT gate output?',
    initialInputs: [true],
    correctAnswer: false,
    hint: 'Remember, the NOT gate always gives you the OPPOSITE!'
  },
  {
    id: 'not-2',
    gateType: 'NOT',
    type: 'predict',
    question: 'If the input is OFF (0), what will the NOT gate output?',
    initialInputs: [false],
    correctAnswer: true,
    hint: 'The NOT gate flips the input - OFF becomes ON!'
  },
  {
    id: 'not-3',
    gateType: 'NOT',
    type: 'setInputs',
    question: 'Set the input to make the output turn ON (1).',
    targetOutput: true,
    correctAnswer: [false],
    hint: 'What input would flip to ON? Try the opposite of what you want!'
  },

  // AND Gate Puzzles
  {
    id: 'and-1',
    gateType: 'AND',
    type: 'predict',
    question: 'Both inputs are ON (1). What will the AND gate output?',
    initialInputs: [true, true],
    correctAnswer: true,
    hint: 'AND needs BOTH inputs to be ON to output ON.'
  },
  {
    id: 'and-2',
    gateType: 'AND',
    type: 'predict',
    question: 'Input A is ON (1), Input B is OFF (0). What will the AND gate output?',
    initialInputs: [true, false],
    correctAnswer: false,
    hint: 'Remember the treasure chest - you need BOTH keys!'
  },
  {
    id: 'and-3',
    gateType: 'AND',
    type: 'setInputs',
    question: 'Set the inputs to make the AND gate output ON (1).',
    targetOutput: true,
    correctAnswer: [true, true],
    hint: 'Both inputs need to be ON for AND to output ON.'
  },

  // OR Gate Puzzles
  {
    id: 'or-1',
    gateType: 'OR',
    type: 'predict',
    question: 'Input A is OFF (0), Input B is ON (1). What will the OR gate output?',
    initialInputs: [false, true],
    correctAnswer: true,
    hint: 'OR only needs ONE input to be ON!'
  },
  {
    id: 'or-2',
    gateType: 'OR',
    type: 'predict',
    question: 'Both inputs are OFF (0). What will the OR gate output?',
    initialInputs: [false, false],
    correctAnswer: false,
    hint: 'OR needs at least one ON input. What if both are OFF?'
  },
  {
    id: 'or-3',
    gateType: 'OR',
    type: 'setInputs',
    question: 'Set the inputs to make the OR gate output OFF (0).',
    targetOutput: false,
    correctAnswer: [false, false],
    hint: 'How can you make sure NO inputs are ON?'
  },

  // XOR Gate Puzzles
  {
    id: 'xor-1',
    gateType: 'XOR',
    type: 'predict',
    question: 'Input A is ON (1), Input B is OFF (0). What will the XOR gate output?',
    initialInputs: [true, false],
    correctAnswer: true,
    hint: 'XOR outputs ON when inputs are DIFFERENT!'
  },
  {
    id: 'xor-2',
    gateType: 'XOR',
    type: 'predict',
    question: 'Both inputs are ON (1). What will the XOR gate output?',
    initialInputs: [true, true],
    correctAnswer: false,
    hint: 'XOR only outputs ON when inputs are DIFFERENT. What about when they\'re the same?'
  },
  {
    id: 'xor-3',
    gateType: 'XOR',
    type: 'setInputs',
    question: 'Set the inputs to make the XOR gate output ON (1).',
    targetOutput: true,
    correctAnswer: [true, false],
    hint: 'Make the inputs DIFFERENT from each other!'
  },

  // NAND Gate Puzzles
  {
    id: 'nand-1',
    gateType: 'NAND',
    type: 'predict',
    question: 'Both inputs are ON (1). What will the NAND gate output?',
    initialInputs: [true, true],
    correctAnswer: false,
    hint: 'NAND is the OPPOSITE of AND. What would AND output here?'
  },
  {
    id: 'nand-2',
    gateType: 'NAND',
    type: 'predict',
    question: 'Input A is ON (1), Input B is OFF (0). What will the NAND gate output?',
    initialInputs: [true, false],
    correctAnswer: true,
    hint: 'First think what AND would output, then flip it!'
  },
  {
    id: 'nand-3',
    gateType: 'NAND',
    type: 'setInputs',
    question: 'Set the inputs to make the NAND gate output OFF (0).',
    targetOutput: false,
    correctAnswer: [true, true],
    hint: 'NAND only outputs OFF when both inputs are ON!'
  },

  // NOR Gate Puzzles
  {
    id: 'nor-1',
    gateType: 'NOR',
    type: 'predict',
    question: 'Both inputs are OFF (0). What will the NOR gate output?',
    initialInputs: [false, false],
    correctAnswer: true,
    hint: 'NOR is the OPPOSITE of OR. What would OR output here?'
  },
  {
    id: 'nor-2',
    gateType: 'NOR',
    type: 'predict',
    question: 'Input A is OFF (0), Input B is ON (1). What will the NOR gate output?',
    initialInputs: [false, true],
    correctAnswer: false,
    hint: 'First think what OR would output, then flip it!'
  },
  {
    id: 'nor-3',
    gateType: 'NOR',
    type: 'setInputs',
    question: 'Set the inputs to make the NOR gate output ON (1).',
    targetOutput: true,
    correctAnswer: [false, false],
    hint: 'NOR only outputs ON when BOTH inputs are OFF!'
  }
];

export function getPuzzlesForGate(gateType: string): Puzzle[] {
  return puzzles.filter(p => p.gateType === gateType);
}
