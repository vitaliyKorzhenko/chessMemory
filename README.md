# Chess Memory Trainer

A React + TypeScript web application for training chess memory skills. Memorize chess positions and recreate them to improve your visual memory.

## Features

- **Home Screen**: View progress stats (Points, Level, Streak) and start training
- **Training Mode**: Study random chess positions (3-10 pieces) for 10 seconds, then recreate them
- **Result Screen**: Check accuracy, view correct/wrong pieces, and track progress
- **Progress System**: Points, levels, and streaks stored in localStorage
- **Modern UI**: Clean, minimalistic design with TailwindCSS

## Tech Stack

- React 18 + TypeScript
- Vite for build tooling
- TailwindCSS for styling
- Local storage for progress persistence

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd chessMemory
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## How to Play

1. **Start Training**: Click "Start Training" on the home screen
2. **Memorize**: Study the random chess position for 10 seconds
3. **Recreate**: Place pieces on the board to match the original position
4. **Check Result**: Click "Check Result" to see your accuracy
5. **Progress**: Earn points, build streaks, and level up

## Project Structure

```
src/
├── components/
│   ├── Home.tsx          # Home screen with stats
│   ├── Training.tsx      # Training mode with chess board
│   ├── Result.tsx        # Results and progress update
│   └── ProgressBar.tsx   # Visual progress indicator
├── types/
│   └── index.ts          # TypeScript interfaces
├── App.tsx               # Main app component
├── main.tsx              # App entry point
└── index.css             # TailwindCSS imports
```

## Future Enhancements

- Firebase authentication integration
- More complex chess positions
- Difficulty levels
- Leaderboards
- Sound effects and animations
- Mobile-responsive design improvements

## License

MIT License
