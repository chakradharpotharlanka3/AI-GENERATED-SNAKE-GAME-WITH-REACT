import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 gap-8 relative font-mono crt">
      <div className="noise-bg"></div>

      <header className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-start md:items-end border-b-4 border-cyan-glitch pb-4 z-10 relative">
        <div className="absolute top-0 left-0 w-full h-full bg-magenta-glitch/10 blur-xl pointer-events-none"></div>
        <div>
          <h1 className="text-5xl md:text-7xl font-bold text-cyan-glitch glitch-text" data-text="SYS.CORE_V9">
            SYS.CORE_V9
          </h1>
          <p className="text-magenta-glitch tracking-[0.3em] mt-2 text-sm md:text-lg font-bold bg-magenta-glitch/20 inline-block px-2">
            [ UNAUTHORIZED ACCESS DETECTED ]
          </p>
        </div>
        <div className="mt-4 md:mt-0 text-left md:text-right text-xs md:text-sm text-cyan-glitch/80 tracking-widest uppercase">
          <p className="animate-pulse">MEM_DUMP: 0x00FF4A_ERR</p>
          <p>UPLINK: <span className="text-magenta-glitch">UNSTABLE</span></p>
          <p>SEC_PROTOCOL: OVERRIDDEN</p>
        </div>
      </header>

      <main className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 z-10 flex-1 min-h-0">
        <div className="flex-1 min-h-[400px] lg:min-h-0 relative group flex justify-center items-center border-glitch bg-black/80 p-2">
          {/* Glitchy border effect */}
          <div className="absolute -inset-2 bg-gradient-to-r from-cyan-glitch to-magenta-glitch opacity-30 blur-md group-hover:opacity-60 transition duration-100 pointer-events-none mix-blend-screen"></div>
          <SnakeGame />
        </div>

        <aside className="w-full lg:w-96 flex flex-col gap-8">
          <MusicPlayer />

          <div className="border-glitch bg-black/80 p-4 flex-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-glitch/20 blur-2xl"></div>
            <h3 className="text-magenta-glitch border-b-2 border-magenta-glitch/50 pb-2 mb-4 tracking-[0.2em] text-xl font-bold uppercase">
              SYS.LOGS //
            </h3>
            <ul className="text-sm md:text-base text-cyan-glitch space-y-4 font-bold">
              <li className="flex gap-2"><span className="text-magenta-glitch">ERR_</span> <span>INITIALIZING BIOMASS...</span></li>
              <li className="flex gap-2"><span className="text-magenta-glitch">WARN</span> <span>AUDIO_CORE ONLINE</span></li>
              <li className="flex gap-2"><span className="text-magenta-glitch">INFO</span> <span>AWAITING INPUT...</span></li>
              <li className="animate-pulse text-magenta-glitch bg-magenta-glitch/10 p-1 border-l-4 border-magenta-glitch">&gt; INPUT: W,A,S,D / ARROWS</li>
              <li className="text-cyan-glitch/60">&gt; EXEC: SPACE TO PAUSE</li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}
