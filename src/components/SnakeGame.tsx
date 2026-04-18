import { useSnakeGame } from '../hooks/useSnakeGame';
import { GRID_SIZE } from '../constants';
import { useCallback, useEffect, useRef } from 'react';

export default function SnakeGame() {
  const { snake, food, score, gameOver, isPaused, resetGame, setIsPaused } = useSnakeGame();
  
  // Raw glaring cyan for snake, magenta for food
  const snakeColor = 'bg-[#0ff] shadow-[0_0_5px_#0ff]';
  const foodColor = 'bg-[#f0f] shadow-[0_0_10px_#f0f] animate-pulse';

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="flex justify-between w-full max-w-[400px] mb-2 font-sans font-bold text-xs uppercase">
        <div className="text-[#0ff] mix-blend-screen animate-pulse">[SCORE:{score.toString().padStart(4, '0')}]</div>
        <div className="text-[#f0f] flex gap-4">
          <button 
            onClick={() => {
              if (gameOver) resetGame();
              else setIsPaused(!isPaused);
            }} 
            className="hover:text-white transition cursor-pointer hover:underline"
          >
            &gt; {gameOver ? 'REBOOT' : isPaused ? 'EXECUTE' : 'HALT'}
          </button>
        </div>
      </div>
      
      <div 
        className="relative border border-[#0ff] bg-black overflow-hidden flex"
        style={{
          width: `${GRID_SIZE * 20}px`,
          height: `${GRID_SIZE * 20}px`,
        }}
      >
        {/* Draw Line Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

        {/* Draw Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className={`absolute ${snakeColor} ${i === 0 ? 'bg-white border text-black' : ''}`}
            style={{
              width: '20px',
              height: '20px',
              left: `${segment.x * 20}px`,
              top: `${segment.y * 20}px`,
              opacity: i === 0 ? 1 : 0.8,
              zIndex: 10
            }}
          />
        ))}

        {/* Draw Food */}
        <div
          className={`absolute ${foodColor}`}
          style={{
            width: '20px',
            height: '20px',
            left: `${food.x * 20}px`,
            top: `${food.y * 20}px`,
            zIndex: 5
          }}
        />

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 bg-[#f0f]/20 flex flex-col items-center justify-center z-20 backdrop-blur-[2px] border-4 border-[#f0f] animate-glitch">
            <h2 
              className="text-2xl font-black text-white tracking-widest glitch-text font-sans mb-4"
              data-text="FATAL_ERROR"
            >
              FATAL_ERROR
            </h2>
            <button
              onClick={resetGame}
              className="px-4 py-2 border border-white bg-black text-[#0ff] text-xs font-bold uppercase tracking-wider hover:bg-[#0ff] hover:text-black transition-all cursor-pointer"
            >
              &gt; SYS_REBOOT
            </button>
          </div>
        )}
        
        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-[#0ff]/10 flex flex-col items-center justify-center z-20 blur-[0.5px]">
            <h2 
              className="text-xl font-bold text-[#0ff] tracking-wider animate-pulse font-sans drop-shadow-[0_0_5px_#0ff]"
            >
              [ SUSPENDED ]
            </h2>
          </div>
        )}
      </div>
      <div className="mt-4 text-[#0ff]/50 text-[10px] font-mono tracking-widest flex flex-col gap-1 items-center uppercase">
        <span>&gt; INP: [ARROWS|WASD]</span>
        <span>&gt; BRK: [SPACE]</span>
      </div>
    </div>
  );
}
