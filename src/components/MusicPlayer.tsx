import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'ALGORITHM_01.WAV', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'NEURAL_DECAY.MP3', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'SYNTHETIC_SOUL.FLAC', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) setProgress((current / duration) * 100);
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="w-full border-glitch bg-black/80 p-4 flex flex-col gap-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-magenta-glitch/20 blur-3xl rounded-full pointer-events-none"></div>
      <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-cyan-glitch/20 blur-3xl rounded-full pointer-events-none"></div>

      <audio
        ref={audioRef}
        src={TRACKS[currentTrack].url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <div className="flex justify-between items-end border-b-2 border-magenta-glitch/50 pb-2 z-10">
        <div>
          <div className="text-xs text-cyan-glitch/70 tracking-[0.2em] mb-1 font-bold">CURRENT_AUDIO_STREAM</div>
          <div className="text-2xl text-magenta-glitch font-bold glitch-text" data-text={TRACKS[currentTrack].title}>
            {TRACKS[currentTrack].title}
          </div>
        </div>
        <div className="text-cyan-glitch text-sm font-bold bg-cyan-glitch/20 px-2 py-1">
          TRK [{currentTrack + 1}/{TRACKS.length}]
        </div>
      </div>

      <div className="w-full h-4 bg-black border-2 border-cyan-glitch/50 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiAvPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSI0IiBmaWxsPSIjMzMzIiAvPgo8L3N2Zz4=')] opacity-50"></div>
        <div
          className="absolute top-0 left-0 h-full bg-cyan-glitch shadow-[0_0_15px_#0ff] transition-all duration-100 mix-blend-screen"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="flex justify-between items-center mt-2 z-10">
        <button onClick={toggleMute} className="text-cyan-glitch hover:text-magenta-glitch transition-colors cursor-pointer border border-cyan-glitch/30 p-2 hover:border-magenta-glitch">
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>

        <div className="flex gap-4 items-center">
          <button onClick={prevTrack} className="text-cyan-glitch hover:text-magenta-glitch transition-colors cursor-pointer border border-cyan-glitch/30 p-2 hover:border-magenta-glitch">
            <SkipBack size={24} />
          </button>
          <button
            onClick={togglePlay}
            className="w-16 h-16 flex items-center justify-center border-4 border-cyan-glitch text-cyan-glitch hover:bg-cyan-glitch hover:text-black transition-all shadow-[0_0_15px_rgba(0,255,255,0.4)] cursor-pointer"
          >
            {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-2" />}
          </button>
          <button onClick={nextTrack} className="text-cyan-glitch hover:text-magenta-glitch transition-colors cursor-pointer border border-cyan-glitch/30 p-2 hover:border-magenta-glitch">
            <SkipForward size={24} />
          </button>
        </div>

        <div className="text-sm text-magenta-glitch font-bold tracking-[0.2em] animate-pulse bg-magenta-glitch/10 px-2 py-1 border border-magenta-glitch/30">
          {isPlaying ? 'STREAMING...' : 'STANDBY'}
        </div>
      </div>
    </div>
  );
}
