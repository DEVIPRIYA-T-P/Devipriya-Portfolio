import { motion } from 'framer-motion';

const PARTICLES = [
  { id: 1, top: '12%', left: '8%', size: 4, color: 'bg-violet-400', duration: 7, delay: 0 },
  { id: 2, top: '24%', left: '84%', size: 5, color: 'bg-pink-400', duration: 9, delay: 1 },
  { id: 3, top: '42%', left: '16%', size: 3, color: 'bg-cyan-400', duration: 8, delay: 0.5 },
  { id: 4, top: '58%', left: '90%', size: 4, color: 'bg-fuchsia-400', duration: 6.5, delay: 1.5 },
  { id: 5, top: '74%', left: '12%', size: 5, color: 'bg-sky-400', duration: 8.5, delay: 2 },
  { id: 6, top: '86%', left: '72%', size: 3, color: 'bg-purple-400', duration: 7.5, delay: 0.8 },
  { id: 7, top: '18%', left: '52%', size: 3, color: 'bg-cyan-300', duration: 10, delay: 1.2 },
  { id: 8, top: '65%', left: '46%', size: 4, color: 'bg-pink-300', duration: 9.5, delay: 0.4 },
];

export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050714]" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      {/* Top-left electric purple orb */}
      <div
        className="absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full opacity-30 blur-[130px] animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, #8b5cf6 0%, #4c1d95 50%, transparent 75%)' }}
      />

      {/* Top-right cyan & blue orb */}
      <div
        className="absolute -top-24 right-[-8rem] h-[30rem] w-[30rem] rounded-full opacity-25 blur-[130px] animate-pulse-glow"
        style={{
          background: 'radial-gradient(circle, #06b6d4 0%, #2563eb 50%, transparent 75%)',
          animationDelay: '1.8s',
        }}
      />

      {/* Mid-page hot pink & magenta orb */}
      <div
        className="absolute top-[42%] left-1/2 -translate-x-1/2 h-[34rem] w-[34rem] rounded-full opacity-20 blur-[150px]"
        style={{ background: 'radial-gradient(circle, #ec4899 0%, #7e22ce 50%, transparent 75%)' }}
      />

      {/* Bottom ambient glow */}
      <div
        className="absolute -bottom-44 left-[15%] h-[28rem] w-[28rem] rounded-full opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #38bdf8 0%, #6d28d9 55%, transparent 75%)' }}
      />

      {/* Floating glowing particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute rounded-full ${p.color} shadow-[0_0_12px_currentColor]`}
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            y: [0, -24, 0],
            opacity: [0.3, 0.9, 0.3],
            scale: [1, 1.35, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}

      {/* Subtle vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 25%, transparent 35%, rgba(5, 7, 20, 0.72) 100%)',
        }}
      />
    </div>
  );
}
