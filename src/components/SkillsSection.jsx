import { motion } from 'framer-motion';
import { BrainCircuit, Clock, Code, Cpu, Layers, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

function SkillIcon({ iconKey }) {
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M12 2C9.5 2 8 3.2 8 5.2V7h4v1H6.5C4.5 8 3 9.5 3 12s1.5 4 3.5 4H8v-2.2C8 11.8 9.4 10.5 11.5 10.5h4.3c1.2 0 2.2-1 2.2-2.2V5.2C18 3.2 15.8 2 12 2Z"
            fill="#38bdf8"
          />
          <circle cx="10" cy="4.8" r="0.9" fill="#070a1b" />
          <path
            d="M12 22c2.5 0 4-1.2 4-3.2V17h-4v-1h5.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H16v2.2c0 2-1.4 3.3-3.5 3.3H8.2c-1.2 0-2.2 1-2.2 2.2v3.1C6 20.8 8.2 22 12 22Z"
            fill="#f472b6"
          />
          <circle cx="14" cy="19.2" r="0.9" fill="#070a1b" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M9 17.5c3.5.9 7.8.2 8.5-1.2M8 14.5c2.8.8 6.4.4 7.5-.7M10 11.5c1.8.6 4.2.4 5-.4"
            stroke="#fb923c"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12.5 3.5c1.2 1.4-.9 2.6-.4 4 .3.8 1.2 1.2 1.2 2M15.2 4.5c.9 1.1-.7 2-.3 3.1"
            stroke="#f472b6"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6.5 20.5c3.5 1 8.5.8 11-.4"
            stroke="#c084fc"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <polygon
            points="12,2 21,7 21,17 12,22 3,17 3,7"
            stroke="#38bdf8"
            strokeWidth="1.8"
            fill="rgba(56,189,248,0.14)"
          />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fill="#e0f2fe"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
          >
            C
          </text>
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="#a78bfa" strokeWidth="1.8" fill="rgba(167,139,250,0.15)" />
          <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" stroke="#a78bfa" strokeWidth="1.8" />
          <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" stroke="#38bdf8" strokeWidth="1.8" />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
            stroke="#fb7185"
            strokeWidth="1.8"
            fill="rgba(251,113,133,0.15)"
          />
          <path d="M8.5 8.5h7l-.3 2.5H9l.3 3 2.7.8 2.7-.8.2-1.8" stroke="#fda4af" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
            stroke="#22d3ee"
            strokeWidth="1.8"
            fill="rgba(34,211,238,0.15)"
          />
          <path d="M8.5 8.5h7l-.5 5.5-3 1-3-1-.2-1.8" stroke="#67e8f9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'problem-solving':
      return <BrainCircuit className="h-6 w-6 text-emerald-300" />;
    case 'time-management':
      return <Clock className="h-6 w-6 text-pink-300" />;
    default:
      return <Code className="h-6 w-6 text-violet-300" />;
  }
}

const CATEGORY_ICONS = {
  languages: Cpu,
  web: Layers,
  professional: Sparkles,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical & Professional Skills"
          subtitle="Languages, web technologies, and foundational engineering strengths applied across projects and coursework."
        />

        <div className="space-y-10">
          {SKILL_CATEGORIES.map((category, catIdx) => {
            const CatIcon = CATEGORY_ICONS[category.id] || Code;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: catIdx * 0.1 }}
                className={`glass-card rounded-3xl p-6 sm:p-8 border border-white/10 bg-gradient-to-br ${category.gradient}`}
              >
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15">
                      <CatIcon className={`h-5 w-5 ${category.accentColor}`} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300/85">{category.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: skillIdx * 0.06 }}
                      whileHover={{ y: -5 }}
                      className={`glow-border group relative flex flex-col justify-between rounded-2xl bg-[#070b1f]/85 p-5 border border-white/10 transition-all duration-300 ${category.borderGlow}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 transition-transform duration-300 group-hover:scale-110">
                            <SkillIcon iconKey={skill.iconKey} />
                          </div>

                          {skill.level && (
                            <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
                              {skill.level}
                            </span>
                          )}
                        </div>

                        <h4 className="mt-4 font-display text-lg font-bold text-white">
                          {skill.name}
                        </h4>

                        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300/90">
                          {skill.description}
                        </p>
                      </div>

                      {/* Level indicator ONLY when actual skill-level info exists (Python & Java = Intermediate) */}
                      {skill.level === 'Intermediate' && (
                        <div className="mt-4 pt-3 border-t border-white/10">
                          <div className="mb-1.5 flex items-center justify-between text-[11px] font-mono text-slate-300">
                            <span>Proficiency</span>
                            <span className="text-cyan-300">{skill.level}</span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5" aria-label={`${skill.name} level: ${skill.level}`}>
                            <motion.span
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.45 }}
                              className={`h-1.5 rounded-full bg-gradient-to-r ${skill.gradient} origin-left`}
                            />
                            <motion.span
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.45, delay: 0.12 }}
                              className={`h-1.5 rounded-full bg-gradient-to-r ${skill.gradient} origin-left`}
                            />
                            <span className="h-1.5 rounded-full bg-white/10" />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
