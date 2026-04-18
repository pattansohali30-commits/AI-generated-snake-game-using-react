import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 flex flex-col items-center justify-between p-4 sm:p-8 font-sans overflow-hidden relative selection:bg-magenta-500 selection:text-white animate-tear">
      
      {/* Dynamic Background Noise / Tear */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden static-noise-bg mix-blend-screen"></div>
      
      {/* SCANLINE OVERLAY */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] z-50 opacity-40"></div>

      {/* Header */}
      <header className="z-10 text-center mb-8 mt-4 relative">
        <h1 
          className="text-4xl sm:text-6xl font-black italic tracking-tighter glitch-text animate-glitch uppercase font-sans"
          data-text="SYSTEM.SNAKE_PROTOCOL"
        >
          SYSTEM.SNAKE_PROTOCOL
        </h1>
        <p className="text-[#f0f] font-mono tracking-[0.2em] text-sm mt-2 uppercase animate-pulse opacity-80">
          [ ERR: AUDIO SUBROUTINE INACTIVE ]
        </p>
      </header>

      {/* Main Content Area */}
      <main className="z-10 flex-1 flex flex-col items-center justify-center w-full max-w-5xl mb-12 relative animate-tear">
        <div className="bg-black border-4 border-[#0ff] shadow-[-10px_10px_0_#f0f] p-6 relative">
          {/* Machine corners */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-white"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-white"></div>
          
          <div className="relative z-10 font-mono text-xs mb-2 text-cyan-700 animate-pulse">
            &gt; init grid_matrix... OK
          </div>

          <div className="relative">
             <SnakeGame />
          </div>
        </div>
      </main>

      {/* Footer / Music Player */}
      <footer className="z-10 w-full flex justify-center pb-4 relative animate-glitch">
        <MusicPlayer />
      </footer>
    </div>
  );
}
