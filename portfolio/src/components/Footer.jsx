import React from 'react';
import { motion as Motion } from 'framer-motion';
import scrollToSection from '../utils/scrollToSection';

const Footer = () => {
  return (
    <Motion.footer
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="relative mt-10 py-10"
    >
      <div className="shell">
        <div className="hairline" />

        <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a
              href="#header"
              onClick={(event) => scrollToSection(event, 'header')}
              className="font-display text-lg font-extrabold text-white"
            >
              Serene<span className="text-yellow-400">.</span>
            </a>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500 sm:block">
              Mumbai, India
            </span>
            <a
              href="#header"
              onClick={(event) => scrollToSection(event, 'header')}
              className="group inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-gray-300 transition-colors duration-300 hover:bg-yellow-400/10 hover:text-yellow-400"
            >
              Back to top
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </Motion.footer>
  );
};

export default Footer;
