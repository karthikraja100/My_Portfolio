import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import blackBg from '../blackbg.jpg';

const HeroSection: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navLinks = ['About', 'Experience', 'Projects', 'Contact'];

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <section
      className="h-auto sm:h-screen flex flex-col relative"
      style={{ overflowX: 'clip', background: '#0C0C0C' }}
      id="hero"
    >
      {/* 3D Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url(${blackBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'bottom center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.55,
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* Navbar */}
      <FadeIn delay={0} y={-20} className="relative z-50">
        <nav className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 w-full">
          {/* Desktop Links */}
          <div className="hidden sm:flex flex-wrap gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="
                  text-sm sm:text-base md:text-lg lg:text-[1.4rem]
                  font-medium uppercase tracking-wider
                  transition-opacity duration-200 hover:opacity-70
                "
                style={{ color: '#D7E2EA', textDecoration: 'none' }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Desktop Social Links */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="https://github.com/karthikraja100"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors duration-300"
              aria-label="GitHub"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/karthikraja-sivakumar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>

          {/* Mobile Hamburger Icon */}
          <div className="sm:hidden flex justify-end w-full">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-slate-300 hover:text-white transition-colors p-2"
              aria-label="Open Mobile Menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </nav>
      </FadeIn>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-[#0C0C0C] flex flex-col pt-8 px-6 sm:hidden">
          <div className="flex justify-end w-full">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-slate-300 hover:text-white transition-colors p-2"
              aria-label="Close Mobile Menu"
            >
              <X size={32} />
            </button>
          </div>
          
          <div className="flex flex-col items-center gap-10 mt-20">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-black uppercase tracking-widest text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70"
                style={{ textDecoration: 'none' }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Mobile Social Links placed at bottom left and right */}
          <div className="absolute bottom-10 left-8 right-8 flex justify-between">
            <a
              href="https://github.com/karthikraja100"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors duration-300 flex items-center gap-2"
              aria-label="GitHub"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span className="font-medium text-sm tracking-widest uppercase">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/karthikraja-sivakumar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors duration-300 flex items-center gap-2"
              aria-label="LinkedIn"
            >
              <span className="font-medium text-sm tracking-widest uppercase">LinkedIn</span>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      )}

      {/* Availability Pill */}
      <div className="w-full flex justify-center mt-12 sm:mt-8 md:mt-4 relative z-20">
        <FadeIn delay={0.1} y={20}>
          <div className="flex items-center gap-3 px-5 py-2.5 bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.15] hover:bg-white/[0.05] transition-all rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.05)] cursor-default">
            <div className="relative flex items-center justify-center">
              <span className="absolute inline-flex h-3 w-3 rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </div>
            <span className="text-slate-200 text-xs sm:text-sm font-medium tracking-wide uppercase">Open to new opportunities</span>
          </div>
        </FadeIn>
      </div>

      {/* Hero Heading */}
      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="
              hero-heading
              font-black uppercase tracking-tight leading-none
              whitespace-nowrap w-full
              /* FIX: Scaled down text sizes to fit 'KARTHIKRAJA' (11 chars) in the viewport */
              text-[10vw] sm:text-[9.5vw] md:text-[9vw] lg:text-[8.5vw]
              mt-6 sm:mt-4 md:-mt-5
              px-2
            "
          >
            <br></br>Hi, i&apos;m<br></br> Karthikraja</h1>
        </FadeIn>
      </div>

      {/* Portrait - absolutely centered */}
      <FadeIn
        delay={0.6}
        y={30}
        className="relative sm:absolute left-1/2 -translate-x-1/2 z-10 sm:top-auto sm:translate-y-0 sm:bottom-0 mt-8 sm:mt-0"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          className="w-[240px] sm:w-[360px] md:w-[440px] lg:w-[520px]"
        >
          <img
            src="/karthik.png"
            alt="Creator Portrait"
            className="w-full h-auto object-contain select-none pointer-events-none"
            draggable={false}
          />
        </Magnet>
      </FadeIn>

      {/* Bottom bar */}
      <div
        className="
          flex flex-col sm:flex-row justify-between items-center sm:items-end
          gap-6 sm:gap-0
          pt-6 sm:pt-0
          pb-8 sm:pb-8 md:pb-10
          px-4 sm:px-6 md:px-10
          mt-auto
          relative z-20
        "
      >
        {/* Left: descriptor text */}
        <FadeIn delay={0.35} y={20}>
          <p
            className="
              max-w-[280px] sm:max-w-[220px] md:max-w-[260px]
              text-center sm:text-left
              font-light uppercase tracking-wide leading-snug
            "
            style={{
              color: '#D7E2EA',
              fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)',
            }}
          >
            a software developer driven by crafting scalable, real-world solutions
          </p>
        </FadeIn>

        {/* Right: Contact Button */}
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
