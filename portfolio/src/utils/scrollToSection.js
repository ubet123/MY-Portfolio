const NAV_OFFSET = 88;

/**
 * Smooth-scrolls to a section and keeps the URL clean (no `#hash`).
 * Falls back to instant scrolling when the user prefers reduced motion.
 */
export const scrollToSection = (event, id) => {
  if (event) event.preventDefault();

  const target = document.getElementById(id);
  if (!target) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = Math.max(target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET, 0);

  window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });

  if (window.location.hash) {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }
};

export default scrollToSection;
