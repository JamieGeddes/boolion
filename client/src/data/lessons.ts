import { Lesson } from '../types';

export const lessons: Record<string, Lesson> = {
  NOT: {
    gateType: 'NOT',
    title: 'The NOT Gate - The Opposite Maker!',
    introduction: "Welcome to your first logic gate! The NOT gate is the simplest gate of all. It only has ONE input and ONE output.",
    analogy: "Think of a NOT gate like a light switch. When the switch is OFF (0), the light is ON (1). When the switch is ON (1), the light is OFF (0). It always does the OPPOSITE of what you give it!",
    howItWorks: "Whatever goes in, the opposite comes out! If you put in ON (1), you get OFF (0). If you put in OFF (0), you get ON (1). It's like a magical mirror that shows the reverse!",
    truthTable: [
      { inputs: [false], output: true },
      { inputs: [true], output: false }
    ]
  },
  AND: {
    gateType: 'AND',
    title: 'The AND Gate - Both Must Agree!',
    introduction: "The AND gate has TWO inputs. It only outputs ON when BOTH inputs are ON.",
    analogy: "Imagine a treasure chest with TWO locks. You need BOTH keys to open it! If you only have one key, the chest stays locked. That's exactly how an AND gate works.",
    howItWorks: "Both inputs must be ON (1) to get an ON (1) output. If either input is OFF (0), or both are OFF, the output is OFF (0). Both must agree to say YES!",
    truthTable: [
      { inputs: [false, false], output: false },
      { inputs: [false, true], output: false },
      { inputs: [true, false], output: false },
      { inputs: [true, true], output: true }
    ]
  },
  OR: {
    gateType: 'OR',
    title: 'The OR Gate - Any One Will Do!',
    introduction: "The OR gate also has TWO inputs. It outputs ON when ANY input is ON.",
    analogy: "Picture a room with TWO doors. You can enter through EITHER door - it doesn't matter which one! As long as at least one door is open, you can get in.",
    howItWorks: "If ANY input is ON (1), the output is ON (1). The only way to get OFF (0) is if BOTH inputs are OFF (0). One yes is enough!",
    truthTable: [
      { inputs: [false, false], output: false },
      { inputs: [false, true], output: true },
      { inputs: [true, false], output: true },
      { inputs: [true, true], output: true }
    ]
  },
  XOR: {
    gateType: 'XOR',
    title: 'The XOR Gate - Different is Special!',
    introduction: "XOR stands for 'Exclusive OR'. It's a special gate that outputs ON only when the inputs are DIFFERENT.",
    analogy: "Think about a hallway light with switches at BOTH ends. Flipping EITHER switch changes the light. But if both switches are in the same position, the light behaves the same way. It's the DIFFERENCE that matters!",
    howItWorks: "When inputs are DIFFERENT (one ON, one OFF), output is ON (1). When inputs are the SAME (both ON or both OFF), output is OFF (0). It's like asking 'Are these different?'",
    truthTable: [
      { inputs: [false, false], output: false },
      { inputs: [false, true], output: true },
      { inputs: [true, false], output: true },
      { inputs: [true, true], output: false }
    ]
  },
  NAND: {
    gateType: 'NAND',
    title: 'The NAND Gate - NOT AND Together!',
    introduction: "NAND is short for 'NOT AND'. It's an AND gate with a NOT gate at the end!",
    analogy: "Remember the treasure chest with two locks? NAND is like an alarm that goes OFF only when both keys are used. Any other combination keeps the alarm ON!",
    howItWorks: "Take what an AND gate would output, then flip it! NAND outputs OFF (0) only when BOTH inputs are ON (1). Every other combination gives ON (1).",
    truthTable: [
      { inputs: [false, false], output: true },
      { inputs: [false, true], output: true },
      { inputs: [true, false], output: true },
      { inputs: [true, true], output: false }
    ]
  },
  NOR: {
    gateType: 'NOR',
    title: 'The NOR Gate - NOT OR Together!',
    introduction: "NOR is short for 'NOT OR'. It's an OR gate with a NOT gate at the end!",
    analogy: "Imagine a quiet room detector. It only shows 'quiet' (ON) when ALL the noise sources (inputs) are OFF. If ANY noise source is ON, it shows 'noisy' (OFF)!",
    howItWorks: "Take what an OR gate would output, then flip it! NOR outputs ON (1) only when BOTH inputs are OFF (0). Any ON input gives OFF (0) output.",
    truthTable: [
      { inputs: [false, false], output: true },
      { inputs: [false, true], output: false },
      { inputs: [true, false], output: false },
      { inputs: [true, true], output: false }
    ]
  }
};
