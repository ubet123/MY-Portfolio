import React, { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import scrollToSection from '../utils/scrollToSection';

const navItems = [
  { label: 'Home', href: '#header', id: 'header' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('header');
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionsRef = useRef([]);
  const progressRef = useRef(null);
  const frameRef = useRef(0);

  /* Cache each section's document offset, and refresh it whenever the page
     height changes (images loading, fonts, resize, tab panel switches). */
  useEffect(() => {
    const measure = () => {
      sectionsRef.current = navItems
        .map((item) => {
          const element = document.getElementById(item.id);
          return element ? { id: item.id, top: element.getBoundingClientRect().top + window.scrollY } : null;
        })
        .filter(Boolean);
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(document.body);
    window.addEventListener('resize', measure);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  /* One rAF-throttled scroll handler drives the header state, the progress bar
     (written straight to the DOM, so scrolling causes no React re-render) and
     the active-section marker. */
  useEffect(() => {
    const update = () => {
      frameRef.current = 0;

      const y = window.scrollY;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;

      setScrolled(y > 24);

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }

      const sections = sectionsRef.current;
      if (!sections.length) return;

      const line = y + window.innerHeight * 0.32;
      let current = sections[0].id;

      for (let i = 0; i < sections.length; i += 1) {
        if (sections[i].top <= line) current = sections[i].id;
      }

      if (y + window.innerHeight >= doc.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-[#040405]/80 backdrop-blur-xl' : ''
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between">
        <a
          href="#header"
          onClick={(event) => scrollToSection(event, 'header')}
          className="font-display text-lg font-extrabold tracking-tight text-white"
        >
          Serene<span className="text-yellow-400">.</span>
        </a>

        <nav className="hidden md:block" aria-label="Primary">
          <div className="flex items-center gap-1 rounded-full bg-white/[0.04] p-1.5">
            {navItems.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => scrollToSection(event, item.id)}
                  aria-current={active ? 'true' : undefined}
                  className={`relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    active ? 'text-yellow-400' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <Motion.span
                      layoutId="navActive"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-yellow-400/10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="rounded-full bg-white/[0.05] p-2.5 text-white transition-colors duration-300 hover:text-yellow-400 md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="shell pb-4 md:hidden">
          <div className="surface overflow-hidden p-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => {
                  scrollToSection(event, item.id);
                  setMenuOpen(false);
                }}
                className="block rounded-2xl px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gray-300 transition-colors duration-200 hover:bg-white/[0.05] hover:text-yellow-400"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Scroll progress */}
      <div className="absolute inset-x-0 bottom-0 h-px" aria-hidden="true">
        <div ref={progressRef} className="h-full origin-left bg-yellow-400/70" style={{ transform: 'scaleX(0)' }} />
      </div>
    </header>
  );
};

export default Navbar;
