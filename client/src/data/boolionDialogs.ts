import { BoolionDialog, GateType } from '../types';

export const welcomeDialogs: BoolionDialog[] = [
  { pose: 'welcoming', text: "ROAR! Welcome to Boolion's Logic Gate Adventure!" },
  { pose: 'welcoming', text: "I'm Boolion, your friendly logic lion guide!" },
  { pose: 'teaching', text: "Together, we'll learn how computers think using logic gates!" }
];

export const levelIntroDialogs: Record<GateType, BoolionDialog[]> = {
  NOT: [
    { pose: 'welcoming', text: "Let's start with the simplest gate - the NOT gate!" },
    { pose: 'teaching', text: "It's like a magical mirror that flips everything around!" }
  ],
  AND: [
    { pose: 'welcoming', text: "Now let's learn the AND gate!" },
    { pose: 'teaching', text: "Think of it like a treasure chest that needs TWO keys!" }
  ],
  OR: [
    { pose: 'welcoming', text: "Time to explore the OR gate!" },
    { pose: 'teaching', text: "It's like having two doors - either one will let you in!" }
  ],
  XOR: [
    { pose: 'welcoming', text: "The XOR gate is a tricky one!" },
    { pose: 'thinking', text: "It likes when things are DIFFERENT!" }
  ],
  NAND: [
    { pose: 'welcoming', text: "NAND is a powerful gate!" },
    { pose: 'teaching', text: "It's an AND gate with a twist at the end!" }
  ],
  NOR: [
    { pose: 'welcoming', text: "Last but not least - the NOR gate!" },
    { pose: 'teaching', text: "It's like an OR gate wearing opposite-day glasses!" }
  ]
};

export const encouragementDialogs: BoolionDialog[] = [
  { pose: 'encouraging', text: "You're doing great! Keep it up!" },
  { pose: 'encouraging', text: "Almost there! Try again!" },
  { pose: 'encouraging', text: "Don't give up! You've got this!" },
  { pose: 'helping', text: "Remember to check the truth table!" },
  { pose: 'helping', text: "Think about what each input does!" }
];

export const correctAnswerDialogs: BoolionDialog[] = [
  { pose: 'celebrating', text: "ROAR! That's correct!" },
  { pose: 'celebrating', text: "Amazing work! You're a logic superstar!" },
  { pose: 'celebrating', text: "Purrfect! You nailed it!" },
  { pose: 'celebrating', text: "Fantastic! Your brain is sparking!" }
];

export const wrongAnswerDialogs: BoolionDialog[] = [
  { pose: 'helping', text: "Not quite! Let's try again!" },
  { pose: 'encouraging', text: "Close! Think about it one more time." },
  { pose: 'helping', text: "Hmm, that's not right. Need a hint?" }
];

export const levelCompleteDialogs: Record<number, BoolionDialog[]> = {
  1: [{ pose: 'celebrating', text: "Good job! You completed the level!" }],
  2: [{ pose: 'celebrating', text: "Great work! Two stars - you're getting good!" }],
  3: [{ pose: 'celebrating', text: "ROAR! THREE STARS! You're a logic master!" }]
};

export const hintDialogs: Record<GateType, BoolionDialog> = {
  NOT: { pose: 'helping', text: "The NOT gate always gives the OPPOSITE of what goes in!" },
  AND: { pose: 'helping', text: "AND needs BOTH inputs to be ON to say YES!" },
  OR: { pose: 'helping', text: "OR says YES if ANY input is ON!" },
  XOR: { pose: 'helping', text: "XOR says YES only when inputs are DIFFERENT!" },
  NAND: { pose: 'helping', text: "NAND is AND flipped - it says NO only when both are ON!" },
  NOR: { pose: 'helping', text: "NOR is OR flipped - it says YES only when both are OFF!" }
};

export function getRandomDialog(dialogs: BoolionDialog[]): BoolionDialog {
  return dialogs[Math.floor(Math.random() * dialogs.length)];
}
