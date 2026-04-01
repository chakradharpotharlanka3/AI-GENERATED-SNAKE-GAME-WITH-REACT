import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 120;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const directionRef = useRef(direction);
  directionRef.current = direction;

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // eslint-disable-next-line no-loop-func
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, [snake]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) {
        if (e.key === 'Enter') resetGame();
        return;
      }

      const { x, y } = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prev => {
        const head = prev[0];
        const newHead = { x: head.x + directionRef.current.x, y: head.y + directionRef.current.y };

        // Wall collision
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true);
          return prev;
        }

        // Self collision
        if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          generateFood();
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, SPEED);
    return () => clearInterval(interval);
  }, [food, gameOver, isPaused, generateFood]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    generateFood();
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 relative overflow-hidden">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 text-cyan-glitch text-3xl md:text-5xl tracking-[0.2em] glitch-text font-bold z-20 mix-blend-screen" data-text={`SCORE:${score.toString().padStart(4, '0')}`}>
        SCORE:{score.toString().padStart(4, '0')}
      </div>
      <div className="absolute top-4 right-4 text-magenta-glitch text-xl tracking-widest font-bold bg-magenta-glitch/20 px-2">
        {isPaused ? 'SYS.PAUSED' : 'SYS.ACTIVE'}
      </div>

      <div
        className="grid bg-black border-4 border-cyan-glitch shadow-[0_0_30px_rgba(0,255,255,0.3)] mt-12 relative"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: 'min(100%, 500px)',
          aspectRatio: '1/1'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-glitch/5 to-transparent animate-pulse pointer-events-none"></div>
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some(segment => segment.x === x && segment.y === y);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isFood = food.x === x && food.y === y;

          return (
            <div
              key={i}
              className={`
                w-full h-full border-[1px] border-cyan-glitch/10
                ${isHead ? 'bg-cyan-glitch shadow-[0_0_15px_#0ff] z-10 relative' : ''}
                ${isSnake && !isHead ? 'bg-cyan-glitch/80 border-cyan-glitch/50' : ''}
                ${isFood ? 'bg-magenta-glitch shadow-[0_0_20px_#f0f] animate-ping z-10 relative' : ''}
              `}
            />
          );
        })}
      </div>

      {gameOver && (
        <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center backdrop-blur-md z-30 border-glitch m-4">
          <h2 className="text-5xl md:text-7xl text-magenta-glitch mb-4 glitch-text font-bold tracking-widest" data-text="FATAL_ERROR">FATAL_ERROR</h2>
          <p className="text-cyan-glitch text-2xl md:text-3xl mb-8 font-bold bg-cyan-glitch/20 px-4 py-1">BIOMASS CONSUMED: {score}</p>
          <button
            onClick={resetGame}
            className="px-8 py-4 border-4 border-cyan-glitch text-cyan-glitch hover:bg-cyan-glitch hover:text-black transition-colors uppercase tracking-[0.3em] cursor-pointer font-bold text-xl shadow-[0_0_20px_rgba(0,255,255,0.5)] hover:shadow-[0_0_40px_rgba(0,255,255,0.8)]"
          >
            REBOOT_SYSTEM
          </button>
        </div>
      )}
    </div>
  );
}
