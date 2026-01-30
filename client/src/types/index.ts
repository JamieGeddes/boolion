export type GateType = 'NOT' | 'AND' | 'OR' | 'XOR' | 'NAND' | 'NOR';

export type PuzzleType = 'predict' | 'setInputs' | 'identify';

export interface Gate {
  id: GateType;
  name: string;
  description: string;
  inputCount: 1 | 2;
  evaluate: (inputs: boolean[]) => boolean;
  symbol: string;
}

export interface Lesson {
  gateType: GateType;
  title: string;
  introduction: string;
  analogy: string;
  howItWorks: string;
  truthTable: TruthTableRow[];
}

export interface TruthTableRow {
  inputs: boolean[];
  output: boolean;
}

export interface Puzzle {
  id: string;
  gateType: GateType;
  type: PuzzleType;
  question: string;
  initialInputs?: boolean[];
  targetOutput?: boolean;
  correctAnswer?: boolean | boolean[] | GateType;
  hint: string;
}

export interface LevelProgress {
  gateType: GateType;
  completed: boolean;
  stars: number;
  attempts: number;
  puzzlesCompleted: number;
}

export interface GameState {
  currentLevel: number;
  levels: LevelProgress[];
  totalStars: number;
  soundEnabled: boolean;
}

export type BoolionPose = 'welcoming' | 'teaching' | 'encouraging' | 'celebrating' | 'helping' | 'thinking';

export interface BoolionDialog {
  pose: BoolionPose;
  text: string;
}

export type GameAction =
  | { type: 'START_LEVEL'; gateType: GateType }
  | { type: 'COMPLETE_PUZZLE'; gateType: GateType }
  | { type: 'COMPLETE_LEVEL'; gateType: GateType; stars: number }
  | { type: 'INCREMENT_ATTEMPTS'; gateType: GateType }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'RESET_PROGRESS' }
  | { type: 'LOAD_STATE'; state: GameState };
