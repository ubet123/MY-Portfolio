import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa6';
import BharatSecureImg from '../assets/project_img/bs-portfolio.webp';
import BrightBuildsImg from '../assets/project_img/brightbuilds-portfolio.avif';
import OrgFlowImg from '../assets/project_img/management-coaching-business-dealing-mentor-concept_53876-133858.avif';
import FlickHiveImg from '../assets/project_img/flickhive-portfolio.webp';
import SectionHeading from './SectionHeading';

const projectsData = [
  {
    id: 1,
    title: 'BharatSecure',
    description:
      'A women safety platform featuring SOS alerts, danger zone mapping, voice commands, and live location sharing.',
    image: BharatSecureImg,
    link: 'https://bharat-secure-ochre.vercel.app/',
    repo: 'https://github.com/JACELL100/BharatSecureNew',
    color: '#FFB020',
    tag: 'Full Stack',
    tech: ['React', 'Node.js', 'MongoDB', 'Maps API'],
  },
  {
    id: 2,
    title: 'BrightBuilds',
    description:
      'A student project showcase platform that maps creative coding projects to SDGs, with ratings, filters, and mentorship features.',
    image: BrightBuildsImg,
    link: 'https://bright-builds.vercel.app/',
    repo: 'https://github.com/Shane-Dias/BrightBuilds',
    color: '#3ECF8E',
    tag: 'Full Stack',
    tech: ['React', 'Express', 'MongoDB', 'Tailwind'],
  },
  {
    id: 3,
    title: 'OrgFlow',
    description:
      'A task management system for organizations with role-based dashboards, task tracking, and progress monitoring.',
    image: OrgFlowImg,
    link: 'https://org-flow-six.vercel.app/',
    repo: 'https://github.com/ubet123/OrgFlow',
    color: '#8E7CFF',
    tag: 'Full Stack',
    tech: ['React', 'Node.js', 'MongoDB', 'Zustand'],
  },
  {
    id: 4,
    title: 'FlickHive',
    description:
      'A favorite movies and TV tracker with filtering, dark mode, and local storage persistence for a seamless experience.',
    image: FlickHiveImg,
    link: 'https://flick-hive-yg8z.vercel.app/',
    repo: 'https://github.com/ubet123/FlickHive',
    color: '#FF6B78',
    tag: 'Frontend',
    tech: ['React', 'TMDB API', 'CSS3'],
  },
];

const Projects = () => {
  const [activeProjectId, setActiveProjectId] = useState(null);
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!activeProjectId) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProjectId]);

  useEffect(() => {
    if (!activeProjectId) {
      triggerRef.current?.focus();
      return undefined;
    }

    dialogRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveProjectId(null);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeProjectId]);

  const activeProject = projectsData.find((project) => project.id === activeProjectId);

  const openProject = (id) => {
    triggerRef.current = document.activeElement;
    setActiveProjectId(id);
  };

  return (
    <section id="projects" className="relative overflow-hidden py-24 md:py-32">
      {/* Arc motif */}
      <div className="pointer-events-none absolute -right-[30%] top-[6%] h-[900px] w-[900px] rounded-full border border-white/[0.045]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-[16%] top-[18%] h-[620px] w-[620px] rounded-full border border-white/[0.028]" aria-hidden="true" />

      <div className="shell relative">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            index="02"
            label="Selected Work"
            title="Projects"
            description="A focused collection of products where I combine clean interface design, performance, and real-world utility."
          />
        </Motion.div>

        <div className="mt-16 space-y-16 lg:space-y-24">
          {projectsData.map((project, i) => {
            const reversed = i % 2 === 1;
            return (
              <Motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="group"
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                    <button
                      type="button"
                      onClick={() => openProject(project.id)}
                      aria-haspopup="dialog"
                      className="block w-full overflow-hidden rounded-[24px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover grayscale-[45%] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                      />
                    </button>
                  </div>

                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.05] font-mono text-[11px] font-medium"
                        style={{ color: project.color }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="eyebrow">{project.tag}</span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-extrabold text-white md:text-3xl lg:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-gray-400 md:text-base">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gray-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <button
                        type="button"
                        onClick={() => openProject(project.id)}
                        className="group/cta inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-yellow-400 transition-colors duration-300 hover:text-yellow-300"
                      >
                        Explore project
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>

                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400 transition-colors duration-300 hover:text-yellow-400"
                      >
                        <FaGithub className="text-sm" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
              </Motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <Motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProjectId(null)}
          >
            <Motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              tabIndex={-1}
              className="surface max-h-[90vh] w-full max-w-4xl overflow-y-auto outline-none"
              onClick={(event) => event.stopPropagation()}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-56 overflow-hidden rounded-t-[28px] md:h-full md:rounded-l-[28px] md:rounded-tr-none">
                  <img src={activeProject.image} alt={activeProject.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-transparent to-transparent md:bg-gradient-to-r" />
                </div>

                <div className="p-7 md:p-9">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: activeProject.color }} />
                    <span className="eyebrow">{activeProject.tag}</span>
                  </div>

                  <h3
                    id="project-dialog-title"
                    className="mt-4 font-display text-2xl font-extrabold text-white md:text-3xl"
                  >
                    {activeProject.title}
                  </h3>

                  <p className="mt-4 font-body text-base leading-relaxed text-gray-400">{activeProject.description}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gray-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition-colors duration-300 hover:bg-yellow-300"
                    >
                      Visit Project
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                    <a
                      href={activeProject.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white/[0.1] hover:text-yellow-400"
                    >
                      <FaGithub className="text-sm" />
                      View code
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveProjectId(null)}
                      className="rounded-full bg-white/[0.06] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white/[0.1] hover:text-yellow-400"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
