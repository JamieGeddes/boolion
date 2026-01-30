# Boolion

![Boolion Banner](images/boolion_banner.png)

An educational web game teaching children (ages 9-12) about logic gates through interactive puzzles and a friendly lion mascot guide.

## Features

- **6 Logic Gates**: Learn NOT, AND, OR, XOR, NAND, and NOR gates with kid-friendly explanations
- **Interactive Circuits**: Toggle switches and watch signals flow through gates in real-time
- **Guided Learning**: Boolion the lion provides contextual hints and encouragement
- **Progressive Difficulty**: Start with simple NOT gates and work up to complex combinations
- **Star Ratings**: Earn up to 3 stars per level based on performance
- **Progress Tracking**: Your progress is saved locally so you can continue anytime

## Game Screens

- **Home**: Welcome screen with Boolion introducing the game
- **World Map**: Navigate between unlocked gate levels
- **Lessons**: Learn how each gate works with visual demonstrations
- **Puzzles**: Test your knowledge by predicting gate outputs
- **Level Complete**: Celebrate achievements and see your star rating

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/boolion.git
cd boolion

# Install dependencies
npm install
```

### Development

```bash
# Run development server (port 5173)
npm run dev

# Build for production
npm run build
```

## Project Structure

```
boolion/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/     # UI components
│       │   ├── common/     # Button, Card, ProgressBar, StarRating
│       │   ├── gates/      # Circuit, GateDisplay, InputSwitch, Wire
│       │   └── mascot/     # Boolion character and SpeechBubble
│       ├── screens/        # Game screens (Home, WorldMap, Lesson, Puzzle)
│       ├── context/        # GameContext, AudioContext (state management)
│       ├── data/           # Gate definitions, lessons, puzzles, dialogs
│       ├── hooks/          # Custom hooks (useLocalStorage, useGateLogic)
│       └── types/          # TypeScript type definitions
└── images/                 # Game assets
```

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Navigation
- **Framer Motion** - Animations
- **use-sound** - Audio feedback
- **React Context + useReducer** - State management
- **localStorage** - Progress persistence

## Logic Gates

The game teaches gates in this order, building on previous concepts:

| Gate | Description | Kid-Friendly Analogy |
|------|-------------|---------------------|
| NOT | Flips the signal | An "opposite day" switch |
| AND | ON only when both inputs are ON | Both friends must agree to play |
| OR | ON when any input is ON | Either friend can start the fun |
| XOR | ON when inputs are different | Only one friend can have the ball |
| NAND | Opposite of AND | Both friends DON'T agree |
| NOR | Opposite of OR | Neither friend wants to play |

## License

This project is licensed under the MIT License.
