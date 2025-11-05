import React from 'react';
import { PlayerProvider } from './context/PlayerContext';
import Home from './pages/Home';
import './styles/globals.css';
import './styles/theme.css';

const App: React.FC = () => {
  return (
    <PlayerProvider>
      <Home />
    </PlayerProvider>
  );
};

export default App;