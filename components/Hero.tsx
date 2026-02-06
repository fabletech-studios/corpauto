import React, { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { Divider } from './Divider';

// Floating Particles Component
const Particles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number; pulse: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.3 + 0.05,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.01;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        const currentAlpha = p.alpha * (0.5 + 0.5 * Math.sin(p.pulse));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 170, 255, ${currentAlpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-[1] pointer-events-none" />;
};

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center bg-brandDark text-center px-5 overflow-hidden">
      {/* Abstract Automotive Light Streaks Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-brandDark to-[#050508]"></div>

        {/* Animated light streaks */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brandCyan/30 to-transparent animate-[streakMove_8s_ease-in-out_infinite]"></div>
          <div className="absolute top-[48%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brandCyan/10 to-transparent animate-[streakMove_8s_ease-in-out_infinite_1s]"></div>
          <div className="absolute top-[55%] left-0 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[streakMove_12s_ease-in-out_infinite_2s]"></div>
          <div className="absolute top-[45%] right-0 w-1/2 h-[1px] bg-gradient-to-l from-transparent via-white/5 to-transparent animate-[streakMove_10s_ease-in-out_infinite_3s]"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-[40%] left-0 w-[200%] h-[1px] bg-gradient-to-r from-transparent via-brandCyan/[0.07] to-transparent rotate-[2deg] animate-[streakMove_15s_ease-in-out_infinite_4s]"></div>
          </div>
        </div>

        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brandCyan/[0.03] rounded-full blur-[120px] animate-[breathe_6s_ease-in-out_infinite]"></div>

        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-brandCyan/[0.04] to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-brandCyan/[0.03] to-transparent"></div>

        {/* Grid texture */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `linear-gradient(rgba(0,170,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,170,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}></div>
      </div>

      {/* Floating particles */}
      <Particles />

      {/* Content */}
      <div className="relative z-10 max-w-5xl">
        {/* Logo — matching business card: Montserrat Bold, wider, one word */}
        <h1 className="font-body text-6xl sm:text-8xl md:text-9xl lg:text-[140px] font-semibold leading-none tracking-tight mb-4 opacity-0 animate-[heroIn_1.2s_cubic-bezier(0.16,1,0.3,1)_0.3s_forwards]">
          <span className="text-brandCyan drop-shadow-[0_0_40px_rgba(0,170,255,0.3)]">Corp</span><span className="text-white">Auto</span>
        </h1>

        {/* Single white divider line — like the business card */}
        <div className="w-32 sm:w-48 h-[1px] bg-white/30 mx-auto mb-8 opacity-0 animate-[heroLineIn_1.5s_cubic-bezier(0.16,1,0.3,1)_0.5s_forwards]"></div>

        <p className="text-zinc-400 font-body text-xs md:text-base uppercase tracking-[0.4em] mb-16 max-w-md md:max-w-2xl mx-auto opacity-0 animate-[heroIn_1.2s_cubic-bezier(0.16,1,0.3,1)_0.6s_forwards] leading-loose font-medium">
          Premium Pre-Owned &bull; Cleveland, Georgia
        </p>

        <div className="opacity-0 animate-[heroIn_1.2s_cubic-bezier(0.16,1,0.3,1)_0.9s_forwards] w-full px-4 sm:px-0 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href="#inventory"
            className="inline-block w-full sm:w-auto bg-brandCyan hover:brightness-110 active:scale-95 text-white font-bold px-14 py-6 rounded-sm transition-all transform md:hover:-translate-y-1 shadow-[0_20px_50px_rgba(0,170,255,0.3)] uppercase tracking-widest text-[10px] md:text-sm"
          >
            Browse Inventory
          </a>
          <a
            href="tel:7068650040"
            className="inline-block w-full sm:w-auto border border-white/10 hover:border-brandCyan/50 text-white/70 hover:text-white font-bold px-14 py-6 rounded-sm transition-all uppercase tracking-widest text-[10px] md:text-sm backdrop-blur-sm"
          >
            (706) 865-0040
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hidden md:flex absolute bottom-24 animate-bounce opacity-20 flex-col items-center gap-3">
        <span className="text-zinc-500 text-[8px] uppercase tracking-[0.4em] font-bold">Scroll</span>
        <ChevronDown size={20} className="text-brandCyan" />
      </div>

      <div className="absolute bottom-0 w-full">
        <Divider />
      </div>

      <style>{`
        @keyframes heroIn {
          from { opacity: 0; transform: translateY(40px); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes heroLineIn {
          from { opacity: 0; width: 0; }
          to { opacity: 1; }
        }
        @keyframes streakMove {
          0% { transform: translateX(-100%); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        @keyframes breathe {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
          50% { transform: translate(-50%, -50%) scale(1.15); opacity: 1; }
        }
      `}</style>
    </section>
  );
};
