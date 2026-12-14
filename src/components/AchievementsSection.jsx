import { motion } from 'framer-motion';
import { Award, Flame, Sparkles, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import AnimatedCounter from './AnimatedCounter';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  trophy: Trophy,
  sparkles: Sparkles,
  award: Award,
  flame: Flame,
};

export default function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Milestones & Recognition"
          title="Achievements & Awards"
          subtitle="Competitive hackathons, national-level selection, and consistent algorithmic problem solving."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Trophy;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                style={{ boxShadow: `0 18px 45px ${item.glowColor}` }}
                className="glass-card glow-border group relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 overflow-hidden"
              >
                {/* Top gradient highlight */}
                <div
                  className={`absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${item.gradient} opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-45`}
                />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} p-[1px] shadow-lg`}
                    >
                      <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#080c21]">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    {item.counterValue !== null ? (
                      <div className="text-right">
                        <div
                          className={`font-display text-3xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}
                        >
                          <AnimatedCounter
                            target={item.counterValue}
                            suffix={item.counterSuffix || ''}
                          />
                        </div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          {item.counterLabel}
                        </div>
                      </div>
                    ) : (
                      <span
                        className={`rounded-full bg-gradient-to-r ${item.gradient} px-3 py-1 text-xs font-semibold text-white shadow-md`}
                      >
                        {item.counterLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-white group-hover:text-violet-200 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div
                  className={`mt-6 h-1 w-full rounded-full bg-gradient-to-r ${item.gradient} opacity-65 group-hover:opacity-100 transition-opacity`}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
