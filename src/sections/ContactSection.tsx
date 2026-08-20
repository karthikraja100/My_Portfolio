import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from '../components/FadeIn';

const contacts = [
  {
    id: 'email',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    label: 'Email',
    value: 'karthikraja200226@gmail.com',
    href: 'mailto:karthikraja200226@gmail.com',
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 'phone',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.57 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.48 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.29 6.29l1.18-1.29a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: 'Phone',
    value: '+91 99449 10261',
    href: 'tel:+919944910261',
    color: 'from-pink-500 to-rose-600',
  },
  {
    id: 'github',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    label: 'GitHub',
    value: 'github.com/karthikraja100',
    href: 'https://github.com/karthikraja100',
    color: 'from-slate-500 to-zinc-600',
  },
  {
    id: 'linkedin',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    label: 'LinkedIn',
    value: 'https://www.linkedin.com/in/karthikraja-sivakumar/',
    href: 'https://www.linkedin.com/in/karthikraja-sivakumar/',
    color: 'from-blue-500 to-cyan-600',
  },
];


// ── Toast ──────────────────────────────────────────────────
const Toast: React.FC<{ visible: boolean }> = ({ visible }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-3 px-5 py-3 rounded-full text-sm font-semibold text-white shadow-2xl"
        style={{ background: 'linear-gradient(123deg, #B600A8, #7621B0)' }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        Email copied!
      </motion.div>
    )}
  </AnimatePresence>
);

const ContactSection: React.FC = () => {
  const [toastVisible, setToastVisible] = useState(false);

  const copyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('karthikraja200226@gmail.com').then(() => {
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 2500);
    });
  };

  return (
    <>
    <section
      id="contact"
      className="relative px-5 sm:px-8 md:px-10 py-24 sm:py-32 overflow-hidden"
      style={{ background: '#0C0C0C' }}
    >
      {/* Ambient glow blobs */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.08) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(118,33,176,0.08) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-4"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Contact
          </h2>
          <p className="text-center text-slate-400 text-sm sm:text-base uppercase tracking-[0.25em] mb-16 sm:mb-20">
            Let's build something great together
          </p>
        </FadeIn>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {contacts.map((item, index) => (
            <FadeIn key={item.id} delay={0.1 + index * 0.08} y={30}>
              <a
                href={item.href}
                target={item.id === 'github' || item.id === 'linkedin' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group relative flex items-center gap-5 p-6 sm:p-7 rounded-2xl border border-white/[0.07] transition-all duration-500 hover:border-white/20 hover:-translate-y-1 block"
                style={{ background: 'rgba(255,255,255,0.03)', textDecoration: 'none' }}
              >
                {/* Hover glow */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none`} />

                {/* Icon bubble */}
                <div className={`relative flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg`}>
                  {item.icon}
                </div>

                {/* Text */}
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    {item.label}
                  </span>
                  <span className="text-slate-200 font-medium text-sm sm:text-base truncate group-hover:text-white transition-colors duration-300">
                    {item.value}
                  </span>
                </div>

                {/* Copy button — email only */}
                {item.id === 'email' && (
                  <button
                    id="copy-email-btn"
                    onClick={copyEmail}
                    title="Copy email"
                    className="flex-shrink-0 p-2 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all duration-200"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  </button>
                )}

                {/* Arrow */}
                <div className="ml-auto flex-shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 text-slate-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>

      </div>

      {/* Footer */}
      <FadeIn delay={0.6} y={20}>
        <footer className="mt-20 border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-5xl mx-auto">
          <p className="text-slate-600 text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} Karthikraja S. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs uppercase tracking-widest">
            Built with React · Framer Motion · Tailwind CSS
          </p>
        </footer>
      </FadeIn>
    </section>
    <Toast visible={toastVisible} />
    </>
  );
};

export default ContactSection;
