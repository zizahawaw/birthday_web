import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import MusicPlayer from './components/MusicPlayer';
import FloatingDecor from './components/FloatingDecor';
import Home from './pages/Home';
import Memories from './pages/Memories';
import BirthdayCake from './pages/BirthdayCake';
import Letter from './pages/Letter';
import './App.css';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/wish" element={<BirthdayCake />} />
        <Route path="/letter" element={<Letter />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="dreamy-gradient relative min-h-screen w-full text-[#795467]">
        <FloatingDecor />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <footer className="pb-6 text-center text-xs text-[#795467]/60">
            Made with endless love for Reta ♡
          </footer>
        </div>
        <MusicPlayer />
      </div>
    </BrowserRouter>
  );
}
