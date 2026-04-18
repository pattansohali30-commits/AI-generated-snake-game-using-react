import { useState, useRef, useEffect } from 'react';
import { PLAYLIST } from '../constants';
import { Play, Pause, SkipForward, SkipBack, Music2, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch((e) => {
        console.error("Audio playback failed:", e);
        setIsPlaying(false);
      });
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 p-4 bg-black border-2 border-[#f0f] shadow-[5px_5px_0_#0ff] w-full max-w-3xl z-10 transition-all font-mono rounded-none">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={nextTrack}
        loop={false}
      />

      {/* Album Art Cover / Glitch Box */}
      <div className="relative group shrink-0 border border-[#0ff] p-1 bg-black">
        <div className={`absolute inset-0 bg-[#f0f] mix-blend-screen opacity-0 group-hover:opacity-50 transition duration-75 ${isPlaying ? 'animate-glitch' : ''}`}></div>
        <img 
          src={currentTrack.cover} 
          alt="Album Art" 
          className="relative w-24 h-24 sm:w-20 sm:h-20 object-cover grayscale contrast-150"
        />
        {isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
             <div className="w-full flex gap-1 justify-center items-end h-8 px-2 mix-blend-screen">
                <span className="w-1.5 bg-[#0ff] animate-[bounce_1s_infinite] h-full"></span>
                <span className="w-1.5 bg-[#f0f] animate-[bounce_1.2s_infinite_0.1s] h-2/3"></span>
                <span className="w-1.5 bg-[#0ff] animate-[bounce_0.8s_infinite_0.2s] h-4/5"></span>
             </div>
          </div>
        )}
      </div>

      {/* Track Info */}
      <div className="flex-1 text-center sm:text-left min-w-0">
        <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
          <Music2 className="w-4 h-4 text-[#f0f]" />
          <h3 className="text-xl font-black text-[#0ff] truncate tracking-widest uppercase sans-serif">
            {currentTrack.title}
          </h3>
        </div>
        <p className="text-xs text-white bg-[#f0f] inline-block px-1 tracking-widest uppercase truncate font-sans">
          {currentTrack.artist}
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-3 items-center shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={prevTrack}
            className="p-2 text-white hover:text-[#0ff] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="px-4 py-2 bg-[#f0f] text-black hover:bg-black hover:text-[#f0f] border border-[#f0f] font-black tracking-widest uppercase transition-all cursor-pointer text-xs"
          >
            {isPlaying ? (
              '[ PAUSE ]'
            ) : (
              '[ PLAY ]'
            )}
          </button>
          
          <button 
            onClick={nextTrack}
            className="p-2 text-white hover:text-[#0ff] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
        
        {/* Volume Control */}
        <div className="flex items-center gap-2 w-full max-w-[150px]">
          <button onClick={toggleMute} className="text-[#0ff] hover:text-[#f0f] transition cursor-pointer">
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-full h-1 bg-gray-800 appearance-none cursor-pointer accent-[#0ff]"
          />
        </div>
      </div>
    </div>
  );
}
