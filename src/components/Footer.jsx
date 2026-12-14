import { ArrowUp, Github, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'GitHub', href: PERSONAL_INFO.github, icon: Github, external: true },
  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin, icon: Linkedin, external: true },
  { label: 'Instagram', href: PERSONAL_INFO.instagram, icon: Instagram, external: true },
  { label: 'Email', href: PERSONAL_INFO.emailHref, icon: Mail, external: false },
  { label: 'Phone', href: PERSONAL_INFO.phoneHref, icon: Phone, external: false },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-violet-400/15 bg-gradient-to-b from-[#070a1b]/90 to-[#040611] px-4 sm:px-6 lg:px-8 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Branding & Tagline */}
          <div className="text-center md:text-left">
            <div className="font-display text-lg sm:text-xl font-bold text-white">
              Designed &amp; Built by{' '}
              <span className="gradient-text">{PERSONAL_INFO.name}</span>
            </div>
            <p className="mt-1.5 text-sm text-slate-400">
              Turning ideas into meaningful digital experiences.
            </p>
          </div>

          {/* Social & Contact Links */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {FOOTER_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  aria-label={link.label}
                  title={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/45 hover:text-white hover:shadow-[0_0_18px_rgba(56,189,248,0.35)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-violet-400/30 bg-violet-500/15 px-3.5 py-2 text-xs font-semibold text-violet-200 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500/25 hover:text-white cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p>{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
