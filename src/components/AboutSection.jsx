import { motion } from 'framer-motion';
import { Award, Building2, Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const DETAIL_META = {
  Degree: {
    icon: GraduationCap,
    gradient: 'from-violet-500/25 to-purple-500/10',
    iconColor: 'text-violet-300',
  },
  College: {
    icon: Building2,
    gradient: 'from-fuchsia-500/25 to-pink-500/10',
    iconColor: 'text-fuchsia-300',
  },
  Graduation: {
    icon: Calendar,
    gradient: 'from-cyan-500/25 to-blue-500/10',
    iconColor: 'text-cyan-300',
  },
  CGPA: {
    icon: Award,
    gradient: 'from-amber-400/25 to-pink-500/10',
    iconColor: 'text-amber-300',
  },
  Location: {
    icon: MapPin,
    gradient: 'from-blue-500/25 to-indigo-500/10',
    iconColor: 'text-sky-300',
  },
};

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="A Little About Me"
          subtitle="Combining academic excellence with curiosity for software development and intelligent systems."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Narrative Bio Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-card glow-border lg:col-span-7 rounded-3xl p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-mono text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>WHO I AM</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                Turning curiosity into{' '}
                <span className="gradient-text">real-world software</span> &amp;{' '}
                <span className="gradient-text">AI solutions</span>.
              </h3>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300">
                {PERSONAL_INFO.aboutText}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Web Development', 'AI & Machine Learning', 'Problem Solving', 'Continuous Learning'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-xl border border-violet-400/20 bg-violet-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-violet-200"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Profile Information Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="glass-card glow-border lg:col-span-5 rounded-3xl p-6 sm:p-8"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-white">Profile Snapshot</h3>
              <span className="rounded-full bg-gradient-to-r from-violet-500/20 to-cyan-500/20 border border-violet-400/30 px-3 py-1 text-xs font-mono text-cyan-300">
                CSE &apos;28
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {PERSONAL_INFO.profileDetails.map((item) => {
                const meta = DETAIL_META[item.label] || DETAIL_META.Degree;
                const Icon = meta.icon;

                return (
                  <div
                    key={item.label}
                    className="group flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#080c21]/75 p-3.5 transition-all duration-300 hover:border-violet-400/35 hover:bg-[#0d1230]"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${meta.gradient} border border-white/10 ${meta.iconColor} transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-sm sm:text-[15px] font-semibold text-white break-words">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
