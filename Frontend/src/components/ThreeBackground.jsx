import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Cybernetic Corner Wiring & Circuit Trace Component
 * Styled strictly to CodeHub's signature monochrome palette:
 * Pure Black, Clean White, and Sleek Neutral Grayscale.
 */
const ThreeBackground = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = (document.documentElement.scrollHeight - window.innerHeight) || 1;
      const current = window.scrollY || 0;
      setScrollProgress(Math.min(Math.max(current / maxScroll, 0), 1));
    };

    const handleMouseMove = (e) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  if (!isLanding) return null;

  // Compute dynamic dash offset driven by scroll
  const dashOffset = (scrollProgress * 400).toFixed(1);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none transition-opacity duration-500 text-black dark:text-white"
    >
      {/* ─────────────────────────────────────────────
         TOP-LEFT CORNER WIRING (CODEHUB MONOCHROME)
      ───────────────────────────────────────────── */}
      <svg
        className="absolute top-0 left-0 w-[280px] sm:w-[380px] md:w-[460px] h-[280px] sm:h-[380px] md:h-[460px] opacity-35 dark:opacity-40"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="chGradTl" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="currentColor" stopOpacity="0.8" />
            <stop offset="0.6" stopColor="currentColor" stopOpacity="0.4" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0.05" />
          </linearGradient>

          <filter id="chGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Corner Frame Bracket */}
        <path
          d="M 16 110 L 16 16 L 110 16"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="3" fill="currentColor" />
        <rect x="24" y="24" width="5" height="5" fill="currentColor" opacity="0.6" />

        {/* Primary Data Wire Trace (Corner to Center) */}
        <path
          d="M 16 70 L 70 70 L 140 140 L 260 140 L 320 200 L 390 200"
          stroke="url(#chGradTl)"
          strokeWidth="1.5"
          strokeDasharray="8 6"
          strokeDashoffset={dashOffset}
          filter="url(#chGlow)"
        />

        {/* Secondary Parallel Bus Trace */}
        <path
          d="M 50 16 L 50 50 L 120 120 L 230 120 L 280 170 L 350 170"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.4"
        />

        {/* Third Branching Circuit Wire */}
        <path
          d="M 16 160 L 90 160 L 160 230 L 160 320 L 210 370"
          stroke="url(#chGradTl)"
          strokeWidth="1.2"
        />

        {/* Circuit Solder Nodes */}
        <circle cx="140" cy="140" r="4" fill="currentColor" filter="url(#chGlow)" className="animate-pulse" />
        <circle cx="260" cy="140" r="3" fill="currentColor" opacity="0.75" />
        <circle cx="320" cy="200" r="3.5" fill="currentColor" />
        <circle cx="90" cy="160" r="2.5" fill="currentColor" opacity="0.6" />
        <circle cx="160" cy="230" r="3" fill="currentColor" />

        {/* CodeHub Tech Tag */}
        <text x="32" y="42" fill="currentColor" fontSize="8" fontFamily="monospace" opacity="0.55" letterSpacing="0.12em">
          CODEHUB // BUS_01
        </text>
      </svg>

      {/* ─────────────────────────────────────────────
         TOP-RIGHT CORNER WIRING (CODEHUB MONOCHROME)
      ───────────────────────────────────────────── */}
      <svg
        className="absolute top-0 right-0 w-[280px] sm:w-[380px] md:w-[460px] h-[280px] sm:h-[380px] md:h-[460px] opacity-35 dark:opacity-40"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="chGradTr" x1="400" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="currentColor" stopOpacity="0.8" />
            <stop offset="0.6" stopColor="currentColor" stopOpacity="0.4" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Outer Corner Frame Bracket */}
        <path
          d="M 384 110 L 384 16 L 290 16"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="384" cy="16" r="3" fill="currentColor" />
        <rect x="371" y="24" width="5" height="5" fill="currentColor" opacity="0.6" />

        {/* Primary Data Wire Trace */}
        <path
          d="M 384 60 L 330 60 L 260 130 L 150 130 L 90 190 L 10 190"
          stroke="url(#chGradTr)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          strokeDashoffset={-dashOffset}
        />

        {/* Secondary Parallel Bus Trace */}
        <path
          d="M 350 16 L 350 50 L 280 120 L 180 120 L 130 170 L 60 170"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.4"
        />

        {/* Downward Wire */}
        <path
          d="M 384 160 L 310 160 L 240 230 L 240 330 L 190 380"
          stroke="url(#chGradTr)"
          strokeWidth="1.2"
        />

        {/* Circuit Nodes */}
        <circle cx="260" cy="130" r="4" fill="currentColor" className="animate-pulse" />
        <circle cx="150" cy="130" r="3" fill="currentColor" opacity="0.75" />
        <circle cx="310" cy="160" r="3" fill="currentColor" opacity="0.6" />
        <circle cx="240" cy="230" r="3.5" fill="currentColor" />

        <text x="290" y="42" fill="currentColor" fontSize="8" fontFamily="monospace" opacity="0.55" letterSpacing="0.12em">
          SYS_CLK // 02
        </text>
      </svg>

      {/* ─────────────────────────────────────────────
         BOTTOM-LEFT CORNER WIRING (CODEHUB MONOCHROME)
      ───────────────────────────────────────────── */}
      <svg
        className="absolute bottom-0 left-0 w-[240px] sm:w-[320px] md:w-[400px] h-[240px] sm:h-[320px] md:h-[400px] opacity-30 dark:opacity-35"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="chGradBl" x1="0" y1="400" x2="400" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="currentColor" stopOpacity="0.75" />
            <stop offset="0.6" stopColor="currentColor" stopOpacity="0.35" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Outer Bracket */}
        <path
          d="M 16 290 L 16 384 L 110 384"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="16" cy="384" r="3" fill="currentColor" />

        {/* Circuit Bus Wire Upwards */}
        <path
          d="M 16 330 L 80 330 L 150 260 L 260 260 L 320 200"
          stroke="url(#chGradBl)"
          strokeWidth="1.2"
          strokeDasharray="5 5"
          strokeDashoffset={dashOffset}
        />

        <path
          d="M 60 384 L 60 350 L 130 280 L 210 280 L 270 220"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.35"
        />

        {/* Circuit Nodes */}
        <circle cx="150" cy="260" r="3.5" fill="currentColor" />
        <circle cx="260" cy="260" r="3" fill="currentColor" className="animate-pulse" />

        <text x="32" y="372" fill="currentColor" fontSize="8" fontFamily="monospace" opacity="0.55" letterSpacing="0.12em">
          PWR_GND // TERM
        </text>
      </svg>

      {/* ─────────────────────────────────────────────
         BOTTOM-RIGHT CORNER WIRING (CODEHUB MONOCHROME)
      ───────────────────────────────────────────── */}
      <svg
        className="absolute bottom-0 right-0 w-[240px] sm:w-[320px] md:w-[400px] h-[240px] sm:h-[320px] md:h-[400px] opacity-30 dark:opacity-35"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="chGradBr" x1="400" y1="400" x2="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="currentColor" stopOpacity="0.75" />
            <stop offset="0.6" stopColor="currentColor" stopOpacity="0.35" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Outer Bracket */}
        <path
          d="M 384 290 L 384 384 L 290 384"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="384" cy="384" r="3" fill="currentColor" />

        {/* Circuit Bus Wire Upwards */}
        <path
          d="M 384 330 L 310 330 L 240 260 L 140 260 L 80 200"
          stroke="url(#chGradBr)"
          strokeWidth="1.2"
          strokeDasharray="6 4"
          strokeDashoffset={-dashOffset}
        />

        <path
          d="M 340 384 L 340 350 L 270 280 L 180 280 L 120 220"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.35"
        />

        {/* Circuit Nodes */}
        <circle cx="240" cy="260" r="3.5" fill="currentColor" className="animate-pulse" />
        <circle cx="140" cy="260" r="3" fill="currentColor" opacity="0.6" />

        <text x="290" y="372" fill="currentColor" fontSize="8" fontFamily="monospace" opacity="0.55" letterSpacing="0.12em">
          IO_PORT // MAIN
        </text>
      </svg>

      {/* ─────────────────────────────────────────────
         INTERACTIVE MOUSE-FOLLOWING MONOCHROME SPOTLIGHT
      ───────────────────────────────────────────── */}
      <div
        className="absolute w-96 h-96 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out opacity-15 dark:opacity-10 blur-3xl bg-radial from-gray-400 via-gray-200 to-transparent dark:from-white dark:via-gray-400 dark:to-transparent"
        style={{
          left: `${(mousePos.x * 100).toFixed(1)}%`,
          top: `${(mousePos.y * 100).toFixed(1)}%`,
        }}
      />
    </div>
  );
};

export default ThreeBackground;
