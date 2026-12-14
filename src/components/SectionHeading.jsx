import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`mb-14 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl'}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-violet-300 mb-4 ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-400 animate-pulse" />
          {eyebrow}
        </div>
      )}

      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
        <span className="gradient-text">{title}</span>
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-300/90 leading-relaxed">{subtitle}</p>
      )}

      <div
        className={`mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-400 ${
          isCenter ? 'mx-auto' : ''
        }`}
      />
    </motion.div>
  );
}
