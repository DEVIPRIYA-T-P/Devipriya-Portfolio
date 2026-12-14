import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Info,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const SOCIAL_CARDS = [
  {
    name: 'GitHub',
    href: PERSONAL_INFO.github,
    icon: Github,
    external: true,
    gradient: 'from-violet-600 via-purple-600 to-indigo-600',
    glow: 'hover:shadow-[0_0_28px_rgba(139,92,246,0.5)]',
  },
  {
    name: 'LinkedIn',
    href: PERSONAL_INFO.linkedin,
    icon: Linkedin,
    external: true,
    gradient: 'from-cyan-500 via-blue-600 to-indigo-600',
    glow: 'hover:shadow-[0_0_28px_rgba(6,182,212,0.5)]',
  },
  {
    name: 'Instagram',
    href: PERSONAL_INFO.instagram,
    icon: Instagram,
    external: true,
    gradient: 'from-fuchsia-500 via-pink-500 to-amber-500',
    glow: 'hover:shadow-[0_0_28px_rgba(236,72,153,0.5)]',
  },
  {
    name: 'Email',
    href: PERSONAL_INFO.emailHref,
    icon: Mail,
    external: false,
    gradient: 'from-rose-500 via-fuchsia-500 to-purple-600',
    glow: 'hover:shadow-[0_0_28px_rgba(244,63,94,0.5)]',
  },
  {
    name: 'Phone',
    href: PERSONAL_INFO.phoneHref,
    icon: Phone,
    external: false,
    gradient: 'from-emerald-400 via-cyan-500 to-blue-600',
    glow: 'hover:shadow-[0_0_28px_rgba(52,211,153,0.5)]',
  },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitNotice, setSubmitNotice] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!formData.message.trim()) {
      nextErrors.message = 'Please enter a message.';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitNotice(null);
      return;
    }

    setErrors({});
    // Do not pretend messages are sent without a backend or email integration configured.
    setSubmitNotice({
      subject: formData.subject.trim(),
      body: `Hi Devipriya,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`,
    });
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact & Socials"
          title="Let's Connect & Create Something Amazing!"
          subtitle="Have an exciting opportunity, project idea or just want to connect? Feel free to reach out. I'd love to hear from you!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Contact Cards + Social Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Email Card */}
            <div className="glass-card glow-border rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-start justify-between gap-4">
                <a href={PERSONAL_INFO.emailHref} className="group flex items-start gap-4 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500/25 to-fuchsia-500/20 border border-fuchsia-400/35 text-fuchsia-300 transition-transform duration-300 group-hover:scale-105">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Email
                    </div>
                    <div className="mt-1 text-base sm:text-lg font-semibold text-white group-hover:text-fuchsia-300 transition-colors break-all">
                      {PERSONAL_INFO.email}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      Click to open default email app
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="shrink-0 rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-fuchsia-400/40 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="glass-card glow-border rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-start justify-between gap-4">
                <a href={PERSONAL_INFO.phoneHref} className="group flex items-start gap-4 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/25 to-emerald-500/20 border border-cyan-400/35 text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Phone
                    </div>
                    <div className="mt-1 text-base sm:text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {PERSONAL_INFO.phone}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      Click to initiate a call on supported devices
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="shrink-0 rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-card rounded-3xl p-6 border border-white/10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-blue-500/20 border border-violet-400/35 text-violet-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Location
                  </div>
                  <div className="mt-1 text-base font-semibold text-white">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Cards with Tooltips */}
            <div className="glass-card glow-border rounded-3xl p-6">
              <div className="mb-4 text-sm font-display font-semibold text-slate-200">
                Connect Across Platforms
              </div>
              <div className="flex flex-wrap items-center gap-3.5">
                {SOCIAL_CARDS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      aria-label={social.name}
                      className={`group relative flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${social.gradient} p-[1px] transition-all duration-300 hover:-translate-y-1.5 ${social.glow}`}
                    >
                      <span className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#080c21]/90 text-white transition-colors group-hover:bg-transparent">
                        <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                      </span>

                      {/* Tooltip */}
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#090d22] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-200 group-hover:-top-11 group-hover:opacity-100"
                      >
                        {social.name}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-7"
          >
            <div className="glass-card glow-border rounded-3xl p-6 sm:p-9">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Get In Touch
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Fill out the form below to validate your inquiry or launch a pre-filled email.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-200 mb-2">
                      Your Name <span className="text-pink-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-2xl border bg-[#070b1d]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all duration-200 focus:ring-2 ${
                        errors.name
                          ? 'border-rose-500/70 focus:ring-rose-500/40'
                          : 'border-violet-400/20 focus:border-cyan-400 focus:ring-cyan-400/25'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-200 mb-2">
                      Your Email <span className="text-pink-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-2xl border bg-[#070b1d]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all duration-200 focus:ring-2 ${
                        errors.email
                          ? 'border-rose-500/70 focus:ring-rose-500/40'
                          : 'border-violet-400/20 focus:border-cyan-400 focus:ring-cyan-400/25'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-200 mb-2">
                    Subject <span className="text-pink-400">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What would you like to discuss?"
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full rounded-2xl border bg-[#070b1d]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all duration-200 focus:ring-2 ${
                      errors.subject
                        ? 'border-rose-500/70 focus:ring-rose-500/40'
                        : 'border-violet-400/20 focus:border-cyan-400 focus:ring-cyan-400/25'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-200 mb-2">
                    Message <span className="text-pink-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full resize-none rounded-2xl border bg-[#070b1d]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all duration-200 focus:ring-2 ${
                      errors.message
                        ? 'border-rose-500/70 focus:ring-rose-500/40'
                        : 'border-violet-400/20 focus:border-cyan-400 focus:ring-cyan-400/25'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-xl shadow-fuchsia-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-500/30 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>

                {/* Honest feedback explaining backend/email integration requirement */}
                {submitNotice && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 rounded-2xl border border-cyan-400/35 bg-cyan-500/10 p-4 text-sm text-slate-200"
                    role="status"
                  >
                    <div className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-cyan-300 shrink-0 mt-0.5" />
                      <div className="space-y-2.5">
                        <p className="font-semibold text-white">
                          Form Validated — Email Integration Required for Direct Delivery
                        </p>
                        <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                          This portfolio currently runs as a static frontend without a configured backend API or email service (such as EmailJS, Formspree, or a custom server), so messages cannot be delivered automatically from this form yet.
                        </p>
                        <a
                          href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                            submitNotice.subject
                          )}&body=${encodeURIComponent(submitNotice.body)}`}
                          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/30 transition-colors"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Send via Your Email Client Instead</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
