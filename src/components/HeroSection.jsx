import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Github, Linkedin, Sparkles, Terminal } from 'lucide-react';
import { HERO_STATS, PERSONAL_INFO } from '../data/portfolioData';
import AnimatedCounter from './AnimatedCounter';

function useTypewriter(words, typingSpeed = 68, deletingSpeed = 38, pauseMs = 1700) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (!isDeleting && charIndex < currentWord.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), typingSpeed);
    } else if (!isDeleting && charIndex === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), deletingSpeed);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [words, wordIndex, charIndex, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return words[wordIndex].slice(0, charIndex);
}

function HeroVisual3D() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 14, rotateY: x * 14 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
      className="relative mx-auto flex w-full max-w-[480px] items-center justify-center py-6 [perspective:1200px]"
    >
      {/* Floating ambient gradient shapes */}
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 left-6 h-20 w-20 rounded-2xl bg-gradient-to-br from-violet-500/40 to-fuchsia-500/20 border border-violet-400/30 backdrop-blur-md shadow-lg shadow-violet-500/20"
      />
      <motion.div
        animate={{ y: [0, 18, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute -bottom-3 right-6 h-24 w-24 rounded-full bg-gradient-to-tr from-cyan-500/35 to-blue-600/20 border border-cyan-400/30 backdrop-blur-md shadow-lg shadow-cyan-500/20"
      />

      {/* Orbital glow ring */}
      <div className="absolute h-80 w-80 sm:h-96 sm:w-96 rounded-full border border-dashed border-violet-400/25 animate-[spin_28s_linear_infinite]" />
      <div className="absolute h-64 w-64 sm:h-72 sm:w-72 rounded-full border border-cyan-400/20 animate-[spin_20s_linear_infinite_reverse]" />

      {/* Main 3D tilted holographic developer prism */}
      <motion.div
        animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="glass-card glow-border relative w-full rounded-3xl p-6 sm:p-7 shadow-2xl"
      >
        {/* Top window bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" />
            <span className="h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          </div>
          <span className="font-mono text-xs text-lavender-200 text-violet-300/90">
            devipriya.profile.tsx
          </span>
        </div>

        {/* Abstract 3D Geometric SVG Core */}
        <div className="relative my-5 flex items-center justify-center">
          <svg
            viewBox="0 0 320 170"
            className="w-full max-w-[300px] drop-shadow-[0_0_24px_rgba(168,85,247,0.35)]"
            aria-label="Abstract 3D developer geometric illustration"
          >
            <defs>
              <linearGradient id="prismGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
              <linearGradient id="prismGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="prismFace" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#c084fc" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Connecting neural nodes */}
            <g stroke="url(#prismGrad1)" strokeWidth="1.2" strokeOpacity="0.45">
              <line x1="56" y1="44" x2="160" y2="28" />
              <line x1="264" y1="48" x2="160" y2="28" />
              <line x1="56" y1="44" x2="96" y2="128" />
              <line x1="264" y1="48" x2="224" y2="128" />
              <line x1="96" y1="128" x2="224" y2="128" />
            </g>

            {/* Isometric 3D Prism */}
            <polygon
              points="160,22 224,62 160,104 96,62"
              fill="url(#prismGrad1)"
              fillOpacity="0.28"
              stroke="url(#prismGrad1)"
              strokeWidth="2"
            />
            <polygon
              points="96,62 160,104 160,152 96,112"
              fill="url(#prismFace)"
              stroke="#a855f7"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            <polygon
              points="224,62 160,104 160,152 224,112"
              fill="url(#prismGrad2)"
              fillOpacity="0.35"
              stroke="#38bdf8"
              strokeOpacity="0.8"
              strokeWidth="1.5"
            />

            {/* Floating glowing vertices */}
            <circle cx="56" cy="44" r="5" fill="#ec4899" />
            <circle cx="264" cy="48" r="5" fill="#06b6d4" />
            <circle cx="160" cy="22" r="4.5" fill="#c084fc" />
            <circle cx="96" cy="128" r="4" fill="#38bdf8" />
            <circle cx="224" cy="128" r="4" fill="#f472b6" />
          </svg>
        </div>

        {/* Code snippet inside card */}
        <div className="rounded-2xl bg-[#070a1b]/90 border border-violet-400/20 p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-300">
          <div>
            <span className="text-fuchsia-400">const</span>{' '}
            <span className="text-cyan-300">developer</span>{' '}
            <span className="text-slate-400">=</span> {'{'}
          </div>
          <div className="pl-4">
            <span className="text-violet-300">name</span>:{' '}
            <span className="text-emerald-300">&apos;{PERSONAL_INFO.name}&apos;</span>,
          </div>
          <div className="pl-4">
            <span className="text-violet-300">focus</span>:{' '}
            <span className="text-amber-300">[&apos;Web Dev&apos;, &apos;AI/ML&apos;, &apos;DSA&apos;]</span>,
          </div>
          <div className="pl-4">
            <span className="text-violet-300">location</span>:{' '}
            <span className="text-pink-300">&apos;{PERSONAL_INFO.shortLocation}&apos;</span>,
          </div>
          <div>{'}'};</div>
        </div>

        {/* Floating 3D Badges */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transform: 'translateZ(36px)' }}
          className="absolute right-2 sm:-right-6 top-14 flex items-center gap-2 rounded-2xl border border-cyan-400/35 bg-[#090e26]/95 px-3.5 py-2 shadow-xl shadow-cyan-500/15"
        >
          <Cpu className="h-4 w-4 text-cyan-400" />
          <span className="text-xs font-semibold text-cyan-200">AI / ML</span>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          style={{ transform: 'translateZ(36px)' }}
          className="absolute left-2 sm:-left-6 bottom-16 flex items-center gap-2 rounded-2xl border border-fuchsia-400/35 bg-[#120b29]/95 px-3.5 py-2 shadow-xl shadow-fuchsia-500/15"
        >
          <Terminal className="h-4 w-4 text-fuchsia-400" />
          <span className="text-xs font-semibold text-fuchsia-200">950+ Solved</span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function HeroSection() {
  const typedText = useTypewriter(PERSONAL_INFO.heroRoles);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-x-clip pt-28 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-fuchsia-200 backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-cyan-300" />
            <span>{PERSONAL_INFO.title}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-bold leading-[1.08] tracking-tight text-white">
            Hi, I&apos;m{' '}
            <span className="gradient-text-animated block sm:inline">
              {PERSONAL_INFO.name}
            </span>
          </h1>

          {/* Typing effect line */}
          <div className="flex items-center gap-2.5 min-h-[2.25rem] text-lg sm:text-2xl font-display font-semibold text-violet-200">
            <Code2 className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400 shrink-0" />
            <span>
              {typedText}
              <span className="ml-0.5 inline-block h-6 w-[2.5px] align-middle bg-gradient-to-b from-fuchsia-400 to-cyan-400 animate-pulse" />
            </span>
          </div>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
            {PERSONAL_INFO.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-xl shadow-fuchsia-500/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-cyan-500/30 cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="glow-border inline-flex items-center gap-2.5 rounded-2xl bg-[#0e1330]/80 px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:bg-[#151c44] hover:text-white cursor-pointer"
            >
              <span>Let&apos;s Connect</span>
            </button>

            {/* Hero Social Icons */}
            <div className="flex items-center gap-3 pl-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/25 bg-[#0e1330]/80 text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400 hover:text-white hover:shadow-[0_0_24px_rgba(139,92,246,0.45)]"
              >
                <Github className="h-5 w-5" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className="group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/25 bg-[#0e1330]/80 text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-white hover:shadow-[0_0_24px_rgba(6,182,212,0.45)]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* 3 Animated Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
            {HERO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 + idx * 0.12 }}
                className="glass-card glow-border rounded-2xl p-4 sm:p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div
                  className={`font-display text-2xl sm:text-3xl font-bold bg-gradient-to-r ${stat.accent} bg-clip-text text-transparent`}
                >
                  <AnimatedCounter
                    target={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="mt-1 text-xs sm:text-sm font-medium text-slate-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right 3D Illustration */}
        <div className="lg:col-span-5">
          <HeroVisual3D />
        </div>
      </div>
    </section>
  );
}
