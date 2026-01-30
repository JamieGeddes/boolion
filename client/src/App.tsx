import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import { AudioProvider } from './context/AudioContext';
import { HomeScreen, WorldMapScreen, LessonScreen, PuzzleScreen } from './screens';

function App() {
  return (
    <BrowserRouter>
      <GameProvider>
        <AudioProvider>
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/map" element={<WorldMapScreen />} />
            <Route path="/lesson/:gateType" element={<LessonScreen />} />
            <Route path="/puzzle/:gateType" element={<PuzzleScreen />} />
          </Routes>
        </AudioProvider>
      </GameProvider>
    </BrowserRouter>
  );
}

export default App;
