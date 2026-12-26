import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';

const PRIMARY_TRACK = "/music/Taylor Swift - Mine (Taylor's Version).mp3";
const FALLBACK_TRACK = '/music/birthday.mp3';

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [src, setSrc] = useState(PRIMARY_TRACK);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [isMuted, setIsMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const handleAudioError = () => {
    if (src !== FALLBACK_TRACK) {
      setSrc(FALLBACK_TRACK);
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="metadata"
        onError={handleAudioError}
        onEnded={() => setIsPlaying(false)}
      />

      <motion.div
        layout
        className="glass-card flex items-center gap-2.5 rounded-full px-3 py-2 shadow-lg"
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E8A6C1] to-[#C87596] text-white shadow-sm transition-transform hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex items-center gap-2 pr-1 text-left"
        >
          <div className="flex flex-col">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#795467]">
              <Music className="h-3 w-3 text-[#C87596]" />
              Birthday Song
            </span>
            <span className="text-[11px] text-[#795467]/70">
              {isPlaying ? 'Playing softly ♡' : 'Tap play for music'}
            </span>
          </div>

          {/* Animated Equalizer Bars */}
          <div className="flex h-4 items-end gap-0.5 pl-1" aria-hidden="true">
            {[0, 1, 2, 3].map((bar) => (
              <motion.span
                key={bar}
                animate={
                  isPlaying
                    ? {
                        height: ['4px', '14px', '7px', '16px', '5px'],
                      }
                    : { height: '4px' }
                }
                transition={
                  isPlaying
                    ? {
                        duration: 0.9 + bar * 0.15,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }
                    : { duration: 0.2 }
                }
                className="w-1 rounded-full bg-[#C87596]"
              />
            ))}
          </div>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 overflow-hidden border-l border-[#E8A6C1]/40 pl-2.5 pr-1"
            >
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                className="text-[#C87596] transition hover:text-[#795467]"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setVolume(val);
                  if (val > 0 && isMuted) setIsMuted(false);
                }}
                aria-label="Music volume"
                className="h-1.5 w-16 cursor-pointer accent-[#C87596]"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
