import { motion } from 'framer-motion';
import { Calendar, GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function EducationSection() {
  return (
    <section id="education" className="relative overflow-x-clip py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Academic Journey"
          title="Education"
          subtitle="A strong academic foundation built through consistent performance and dedication."
        />

        <div className="relative">
          {/* Vertical glowing timeline spine */}
          <div
            className="absolute left-5 sm:left-8 top-2 bottom-2 w-0.5 bg-gradient-to-b from-violet-500 via-fuchsia-500 to-cyan-400 opacity-60"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EDUCATION_LIST.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Glowing Milestone Node */}
                <div
                  className={`absolute left-1.5 sm:left-4 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${edu.gradient} p-[2px] shadow-[0_0_20px_rgba(168,85,247,0.55)]`}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#070a1d]">
                    <GraduationCap className="h-4 w-4 text-white" />
                  </div>
                </div>

                {/* Glassmorphism Card */}
                <div className="glass-card glow-border group rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-slate-300 mb-3">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        <span>{edu.period}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-violet-200 transition-colors">
                        {edu.degree}
                      </h3>

                      <p className="mt-1.5 text-sm sm:text-base text-slate-300">
                        {edu.institution}
                      </p>
                    </div>

                    <div
                      className={`inline-flex shrink-0 items-center gap-2 self-start rounded-2xl border px-4 py-2.5 text-sm font-semibold ${edu.badgeColor}`}
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>
                        {edu.scoreLabel}: <strong className="text-white">{edu.scoreValue}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
