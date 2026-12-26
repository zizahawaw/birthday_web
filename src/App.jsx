import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MusicPlayer from './components/MusicPlayer';
import FloatingDecor from './components/FloatingDecor';
import Home from './pages/Home';
import Memories from './pages/Memories';
import BirthdayCake from './pages/BirthdayCake';
import Letter from './pages/Letter';
import './App.css';

function MainExperience() {
  return (
    <>
      <section id="home" className="scroll-mt-24">
        <Home />
      </section>

      <div className="mx-auto flex max-w-xs items-center justify-center gap-3 py-2 text-[#E8A6C1]" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E8A6C1]/60" />
        <span className="text-sm">♡</span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E8A6C1]/60" />
      </div>

      <section id="memories" className="scroll-mt-24">
        <Memories />
      </section>

      <div className="mx-auto flex max-w-xs items-center justify-center gap-3 py-2 text-[#E8A6C1]" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E8A6C1]/60" />
        <span className="text-sm">✦</span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E8A6C1]/60" />
      </div>

      <section id="wish" className="scroll-mt-24">
        <BirthdayCake />
      </section>

      <div className="mx-auto flex max-w-xs items-center justify-center gap-3 py-2 text-[#E8A6C1]" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E8A6C1]/60" />
        <span className="text-sm">♡</span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E8A6C1]/60" />
      </div>

      <section id="letter" className="scroll-mt-24">
        <Letter />
      </section>
    </>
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
            <Routes>
              <Route path="*" element={<MainExperience />} />
            </Routes>
          </main>
          <footer className="pb-8 text-center text-xs text-[#795467]/60">
            Made with endless love for Reta ♡
          </footer>
        </div>
        <MusicPlayer />
      </div>
    </BrowserRouter>
  );
}
