import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, FolderGit2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Internships & Practical Work"
          title="Experience"
          subtitle="Hands-on industry internships across frontend web design and AI-powered intelligent systems."
        />

        <div className="relative">
          {/* Vertical accent line on larger screens */}
          <div
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-cyan-400/60 via-violet-500/60 to-fuchsia-500/60"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                className="glass-card glow-border group relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
              >
                {/* Top colorful accent bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${exp.accent}`}
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="inline-flex items-center gap-2.5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${exp.accent} p-[1px]`}
                      >
                        <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#080c21]">
                          <Briefcase className="h-5 w-5 text-white" />
                        </div>
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                          Organization
                        </span>
                        <h3 className="font-display text-xl font-bold text-white">
                          {exp.company}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-mono ${exp.badgeBg}`}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.duration}
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="text-lg sm:text-xl font-display font-semibold gradient-text">
                      {exp.role}
                    </div>

                    {exp.project && (
                      <div className="mt-2.5 inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-cyan-200">
                        <FolderGit2 className="h-4 w-4 text-cyan-400 shrink-0" />
                        <span>Project: {exp.project}</span>
                      </div>
                    )}
                  </div>

                  <ul className="space-y-3 mt-5">
                    {exp.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                        <CheckCircle2 className="h-4 w-4 mt-1 shrink-0 text-fuchsia-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
