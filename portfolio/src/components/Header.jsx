import React from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaLocationDot } from 'react-icons/fa6';
import scrollToSection from '../utils/scrollToSection';

const ringSizes = [190, 330, 490, 670, 880, 1100, 1360];

const Header = () => {
  const reduceMotion = useReducedMotion();

  const roles = ['Frontend Developer', 'Full-Stack Developer', 'Software Engineer'];

  return (
    <section id="header" className="relative overflow-hidden">
      {/* Local abstract backdrop — orbital rings + dot field */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_52%_at_20%_26%,rgba(250,204,21,0.11),transparent_62%)]" />

        <div className="absolute left-[78%] top-[32%] h-0 w-0 sm:left-[80%] sm:top-[34%]">
          {ringSizes.map((size, i) => (
            <div
              key={size}
              className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{
                width: size,
                height: size,
                borderColor: i === 2 ? 'rgba(250,204,21,0.13)' : 'rgba(255,255,255,0.055)',
              }}
            />
          ))}

          {/* Slowly rotating dashed ring with an orbiting node */}
          <div className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2">
            <div className="animate-spin-slow relative rounded-full border border-dashed border-yellow-400/20" style={{ width: 670, height: 670 }}>
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/80 shadow-[0_0_12px_rgba(250,204,21,0.5)]" />
            </div>
          </div>
        </div>

        <div className="dot-matrix absolute inset-0" />
        <div className="grain absolute inset-0 opacity-[0.035]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#040405] to-transparent" />
      </div>

      <div className="shell relative z-10 flex min-h-screen w-full flex-col justify-center pb-20 pt-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <Motion.div
            className="lg:col-span-7"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06]">
                <FaLocationDot className="text-[11px] text-yellow-400" />
              </span>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-gray-200">
                Mumbai, India
              </p>
            </div>

            <h1 className="display mt-7 text-[clamp(3rem,9vw,6.25rem)]">
              Serene
              <br />
              <span className="text-shimmer">Dmello</span>
            </h1>

            <p className="mt-7 max-w-xl font-body text-lg leading-relaxed text-gray-300 sm:text-xl">
              Clean interfaces. Fast pages. <span className="text-yellow-400">No clutter.</span>
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(event) => scrollToSection(event, 'projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-yellow-400 px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition-colors duration-300 hover:bg-yellow-300"
              >
                View Projects
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#experience"
                onClick={(event) => {
                  event.preventDefault();
                  window.dispatchEvent(new CustomEvent('portfolio:open-about-tab', { detail: 'experience' }));
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white/[0.09] hover:text-yellow-400"
              >
                View Experience
              </a>
              <a
                href="#contact"
                onClick={(event) => scrollToSection(event, 'contact')}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white/[0.09] hover:text-yellow-400"
              >
                Contact Me
              </a>
            </div>
          </Motion.div>

          <Motion.aside
            className="lg:col-span-5 lg:pl-12"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="border-l border-white/[0.07] pl-6 lg:min-h-[240px]">
              <dl className="space-y-7">
                <div>
                  <dt className="eyebrow">Status</dt>
                  <dd className="mt-2.5 flex items-center gap-2 font-body text-sm text-white">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                    Open to opportunities
                  </dd>
                </div>

                <div>
                  <dt className="eyebrow">Roles</dt>
                  <dd className="mt-2.5 flex flex-wrap gap-2">
                    {roles.map((role) => (
                      <span
                        key={role}
                        className="whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.05] px-3 py-1 font-body text-xs text-gray-200"
                      >
                        {role}
                      </span>
                    ))}
                  </dd>
                </div>

                <div>
                  <dt className="eyebrow">Focus</dt>
                  <dd className="mt-2.5 font-body text-sm text-white">React · JavaScript · Express.js</dd>
                </div>

                <div>
                  <dt className="eyebrow">Elsewhere</dt>
                  <dd className="mt-3 flex items-center gap-2">
                    <a
                      href="https://github.com/ubet123/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-gray-300 transition-colors duration-300 hover:bg-yellow-400/10 hover:text-yellow-400"
                    >
                      <FaGithub className="text-base" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/serene-dmello/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-gray-300 transition-colors duration-300 hover:bg-yellow-400/10 hover:text-yellow-400"
                    >
                      <FaLinkedin className="text-base" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Motion.aside>
        </div>

        <div className="mt-16 flex items-center gap-3">
          <a
            href="#about"
            onClick={(event) => scrollToSection(event, 'about')}
            className="animate-scroll-hint inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 transition-colors duration-300 hover:text-yellow-400"
          >
            Scroll
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Header;
