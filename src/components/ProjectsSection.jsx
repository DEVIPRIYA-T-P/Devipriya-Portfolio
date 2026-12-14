import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

function ProjectVisual({ type }) {
  if (type === 'fixit') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#130d2e] via-[#0c112b] to-[#081a2c] p-4 flex items-center justify-center">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-fuchsia-500/25 blur-2xl" />
        <div className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-cyan-500/20 blur-2xl" />
        <svg viewBox="0 0 340 160" className="w-full h-full max-w-[320px]" aria-hidden="true">
          <defs>
            <linearGradient id="fixitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          {/* Dashboard card frame */}
          <rect x="20" y="14" width="300" height="132" rx="14" fill="#090d22" stroke="url(#fixitGrad)" strokeWidth="1.5" strokeOpacity="0.7" />
          <circle cx="40" cy="30" r="4" fill="#f43f5e" />
          <circle cx="53" cy="30" r="4" fill="#fbbf24" />
          <circle cx="66" cy="30" r="4" fill="#34d399" />
          {/* AI Duplicate Detection Node */}
          <rect x="38" y="48" width="128" height="36" rx="8" fill="#171238" stroke="#a855f7" strokeOpacity="0.6" />
          <circle cx="54" cy="66" r="7" fill="#a855f7" fillOpacity="0.3" stroke="#c084fc" />
          <rect x="68" y="59" width="84" height="5" rx="2.5" fill="#e2d9f3" fillOpacity="0.85" />
          <rect x="68" y="69" width="56" height="4" rx="2" fill="#a78bfa" fillOpacity="0.55" />
          {/* Duplicate link arrow */}
          <path d="M166 66 C188 66, 188 66, 206 66" stroke="#ec4899" strokeWidth="2" strokeDasharray="4 3" />
          {/* Technician Assignment & SLA */}
          <rect x="206" y="48" width="96" height="36" rx="8" fill="#0f2336" stroke="#06b6d4" strokeOpacity="0.65" />
          <rect x="218" y="59" width="70" height="5" rx="2.5" fill="#67e8f9" />
          <rect x="218" y="69" width="48" height="4" rx="2" fill="#38bdf8" fillOpacity="0.6" />
          {/* Bottom SLA Progress */}
          <rect x="38" y="98" width="264" height="32" rx="8" fill="#0f1530" stroke="#ffffff" strokeOpacity="0.08" />
          <rect x="50" y="111" width="180" height="6" rx="3" fill="#1e293b" />
          <rect x="50" y="111" width="132" height="6" rx="3" fill="url(#fixitGrad)" />
          <rect x="242" y="107" width="48" height="14" rx="7" fill="#ec4899" fillOpacity="0.22" stroke="#f472b6" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (type === 'support-ai') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#091833] via-[#0e1030] to-[#1a0d30] p-4 flex items-center justify-center">
        <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-cyan-500/25 blur-2xl" />
        <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-violet-500/25 blur-2xl" />
        <svg viewBox="0 0 340 160" className="w-full h-full max-w-[320px]" aria-hidden="true">
          <defs>
            <linearGradient id="aiAgentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          {/* Left incoming ticket */}
          <rect x="20" y="26" width="92" height="108" rx="12" fill="#0b1228" stroke="#38bdf8" strokeOpacity="0.5" />
          <rect x="32" y="42" width="54" height="6" rx="3" fill="#38bdf8" />
          <rect x="32" y="56" width="68" height="4" rx="2" fill="#94a3b8" fillOpacity="0.5" />
          <rect x="32" y="66" width="58" height="4" rx="2" fill="#94a3b8" fillOpacity="0.4" />
          <rect x="32" y="88" width="68" height="16" rx="6" fill="#ec4899" fillOpacity="0.2" stroke="#f472b6" strokeOpacity="0.7" />
          <rect x="32" y="110" width="52" height="12" rx="6" fill="#8b5cf6" fillOpacity="0.2" />
          {/* Center AI Brain Hub */}
          <circle cx="170" cy="80" r="28" fill="#131036" stroke="url(#aiAgentGrad)" strokeWidth="2.2" />
          <circle cx="170" cy="80" r="14" fill="url(#aiAgentGrad)" fillOpacity="0.3" />
          <path d="M114 80 H140 M200 80 H226" stroke="url(#aiAgentGrad)" strokeWidth="2" strokeDasharray="3 3" />
          {/* Right routed portals */}
          <rect x="228" y="24" width="92" height="30" rx="8" fill="#0d1b34" stroke="#22d3ee" strokeOpacity="0.6" />
          <rect x="240" y="36" width="64" height="6" rx="3" fill="#67e8f9" />
          <rect x="228" y="65" width="92" height="30" rx="8" fill="#151238" stroke="#a855f7" strokeOpacity="0.6" />
          <rect x="240" y="77" width="68" height="6" rx="3" fill="#d8b4fe" />
          <rect x="228" y="106" width="92" height="30" rx="8" fill="#1b102d" stroke="#f472b6" strokeOpacity="0.6" />
          <rect x="240" y="118" width="56" height="6" rx="3" fill="#f9a8d4" />
        </svg>
      </div>
    );
  }

  // temp-converter
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#230c29] via-[#120d2a] to-[#0b1530] p-4 flex items-center justify-center">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-rose-500/25 blur-2xl" />
      <div className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-amber-400/20 blur-2xl" />
      <svg viewBox="0 0 340 160" className="w-full h-full max-w-[320px]" aria-hidden="true">
        <defs>
          <linearGradient id="tempGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        {/* Thermometer illustration */}
        <rect x="52" y="22" width="24" height="92" rx="12" fill="#0b1026" stroke="#f472b6" strokeWidth="2" />
        <circle cx="64" cy="120" r="18" fill="#0b1026" stroke="#f472b6" strokeWidth="2" />
        <rect x="59" y="48" width="10" height="68" rx="5" fill="url(#tempGrad)" />
        <circle cx="64" cy="120" r="12" fill="#ec4899" />
        {/* Scale conversion cards */}
        <rect x="116" y="24" width="194" height="32" rx="10" fill="#0d132e" stroke="#fbbf24" strokeOpacity="0.55" />
        <text x="134" y="45" fill="#fde68a" fontSize="13" fontWeight="700" fontFamily="monospace">°C  Celsius</text>
        <rect x="116" y="64" width="194" height="32" rx="10" fill="#0d132e" stroke="#ec4899" strokeOpacity="0.55" />
        <text x="134" y="85" fill="#fbcfe8" fontSize="13" fontWeight="700" fontFamily="monospace">°F  Fahrenheit</text>
        <rect x="116" y="104" width="194" height="32" rx="10" fill="#0d132e" stroke="#22d3ee" strokeOpacity="0.55" />
        <text x="134" y="125" fill="#a5f3fc" fontSize="13" fontWeight="700" fontFamily="monospace">K   Kelvin</text>
      </svg>
    </div>
  );
}

export default function ProjectsSection() {
  const openRepo = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Featured Work"
          title="Project Showcase"
          subtitle="Real-world applications spanning AI-powered platforms, full-stack engineering, and responsive web interfaces."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              onClick={() => openRepo(project.githubUrl)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openRepo(project.githubUrl);
                }
              }}
              role="link"
              tabIndex={0}
              aria-label={`${project.title} — Open GitHub repository`}
              className="glass-card glow-border group relative flex flex-col justify-between rounded-3xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <div>
                {/* Project Visual */}
                <div className="relative mb-5">
                  <ProjectVisual type={project.visualType} />
                  <span
                    className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#060919]/85 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-mono text-slate-200`}
                  >
                    <Layers className="h-3 w-3 text-cyan-400" />
                    {project.shortTag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold leading-snug text-white group-hover:text-cyan-200 transition-colors">
                  {project.title}
                </h3>

                {/* Description bullets */}
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                  {project.descriptionPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-violet-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Badges */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-violet-400/25 bg-violet-500/10 px-2.5 py-1 text-xs font-mono text-violet-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer — independent click handling */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r ${project.accent} px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:brightness-110 hover:shadow-cyan-500/30`}
                >
                  <Github className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
