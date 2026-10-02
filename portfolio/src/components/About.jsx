import React, { useState } from 'react';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import profileImage from '../assets/myprof_linkedin1.png';
import SectionHeading from './SectionHeading';

/* ─── Skill icons ─── */
const skillIcons = {
  'C++': 'https://cdn-icons-png.flaticon.com/128/6132/6132222.png',
  'JavaScript': 'https://cdn-icons-png.flaticon.com/128/5968/5968292.png',
  'TypeScript': 'https://cdn.simpleicons.org/typescript/3178C6',
  'React.js': 'https://cdn-icons-png.flaticon.com/128/15772/15772797.png',
  'Redux': 'https://cdn.simpleicons.org/redux/764ABC',
  'HTML': 'https://cdn-icons-png.flaticon.com/128/5968/5968267.png',
  'CSS': 'https://cdn-icons-png.flaticon.com/128/5968/5968242.png',
  'Tailwind CSS': 'https://img.icons8.com/?size=48&id=CIAZz2CYc6Kc&format=png',
  'Zustand': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfvZGKzE-EdY23PZe5h6-6ele0MYB73WhcGhhpZ6tE2IOk57X2dG1wYW3H&s=10',
  'Node.js': 'https://cdn-icons-png.flaticon.com/128/15484/15484303.png',
  'Express.js': 'https://cdn-icons-png.flaticon.com/128/5968/5968322.png',
  'REST APIs': 'https://cdn-icons-png.flaticon.com/128/17335/17335208.png',
  'JWT Authentication': 'https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/4/jwt-icon-138bxvrhijus263d2f2wur.png/jwt-icon-aqjx58uyj3lrxtborzgyg.png?_a=DATAiZAAZAA0',
  'Socket.IO': 'https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/2/socket.io-vtiqggzua1cqzpc603m6j8.png/socket.io-szic8qj6mzlufm30sd14p.png?_a=DATAiZAAZAA0',
  'MongoDB': 'https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/4/mongodb-icon-qfb2w72fsgmue21n54x2ar.png/mongodb-icon-tzouctvl9mlat5c2vx39sg.png?_a=DATAiZAAZAA0',
  'MySQL': 'https://cdn-icons-png.flaticon.com/128/4248/4248443.png',
  'PostgreSQL': 'https://cdn-icons-png.flaticon.com/128/5968/5968342.png',
  'Git': 'https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/3/git-icon-8q586zkd4wh37xs9in39sb.png/git-icon-ua1ejgt0kyhuc1lw1amdph.png?_a=DATAiZAAZAA0',
  'Docker': 'https://cdn.simpleicons.org/docker/2496ED',
  'GitHub': 'https://cdn-icons-png.flaticon.com/128/733/733553.png',
  'Postman': 'https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/2/postman-icon-vis2s6mumso1l99r2sl4i.png/postman-icon-r1svcbhv3fhqh0e0dscfr.png?_a=DATAiZAAZAA0',
  'Vercel': 'https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/5/vercel-icon-1e44161oavq1mzuypoj9i7.png/vercel-icon-orebx5wd0vr5kk8w161dla.png?_a=DATAiZAAZAA0',
  'Render': 'https://zonalogo.com/assets/render-logo-png-svg.webp',
  'MongoDB Atlas': 'https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/4/mongodb-icon-qfb2w72fsgmue21n54x2ar.png/mongodb-icon-tzouctvl9mlat5c2vx39sg.png?_a=DATAiZAAZAA0',
  'Cloudinary': 'https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/1/cloudinary-icon-ug0qqy8ms6ozyzy6cntbll.png/cloudinary-icon-hz05evx1htrghud89kpab4.png?_a=DATAiZAAZAA0',
};

const skillCategories = [
  {
    label: 'Programming Languages',
    color: '#facc15',
    skills: ['C++', 'JavaScript'],
  },
  {
    label: 'Frontend',
    color: '#3ECF8E',
    skills: ['React.js', 'Redux', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Zustand'],
  },
  {
    label: 'Backend',
    color: '#8E7CFF',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Socket.IO'],
  },
  {
    label: 'Databases',
    color: '#FF6B78',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    label: 'Tools',
    color: '#66D9E8',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Vercel', 'Render', 'MongoDB Atlas', 'Cloudinary'],
  },
];

const experience = {
  role: 'Frontend Developer Intern',
  company: 'Daten & Wissen Pvt. Ltd.',
  location: 'Mumbai',
  period: 'June 2026 – Present',
  stack: ['React', 'Redux', 'Tailwind', 'Node.js', 'Express', 'Django', 'MongoDB', 'Docker'],
  groups: [
    {
      label: 'Frontend & API',
      points: [
        'Shipped five admin tabs — Groups, Consumers, Permissions, Dashboard, and Audit Logs — with full CRUD, live API integration, and consumer-to-endpoint permission mapping with configurable rate limits and expiry.',
        'Built a configurable alert-dispatch system across REST, SOAP, and GraphQL with two-way token auth: frontend config UI, backend dispatcher, and a self-built test server that validated all three protocols end-to-end.',
        'Stored third-party credentials encrypted behind an LRU cache — hit/miss check before decrypt, invalidated on update and delete.',
      ],
    },
    {
      label: 'Attendance module',
      points: [
        'Owned the Scheduling and Dashboard screens — schedule validation, conflict detection, and skip-day handling for recurring schedules.',
        'Rebuilt the dashboard on six integrated endpoints with infinite-scroll pagination, debounced autocomplete, and bounding-box overlays on alert images.',
        'Fixed backend attendance-rate logic for skipped days and reworked session grouping by person, zone, and schedule; shipped end-to-end as a production Add-on.',
      ],
    },
    {
      label: 'Node infrastructure',
      points: [
        'Built a browser-based SSH terminal (xterm.js + WebSockets) with encrypted credentials, and automated node provisioning end to end — hardware config → cloud API → remote install → dependency checks → health check → live status.',
        'Added token-authenticated node heartbeats and a system-metrics API (CPU, GPU, temperature, bandwidth, memory) for live monitoring.',
        'Validated load balancing and Docker/RabbitMQ frame processing across real multi-node Ubuntu deployments.',
      ],
    },
  ],
};

const education = [
  {
    institution: 'Fr. Conceicao Rodrigues College of Engineering',
    degree: 'B.E. - Computer Engineering',
    period: '2023-Current',
    gradeLabel: 'CGPA',
    gradeValue: '9.22',
  },
  {
    institution: 'Vidyavardhinis Annasaheb Vartak College',
    degree: 'Junior College - Science - HSC',
    period: '2021-2023',
    gradeLabel: 'HSC',
    gradeValue: '80.67%',
  },
  {
    institution: 'St. Joseph English School',
    degree: 'School Education - SSC',
    period: '2011-2021',
    gradeLabel: 'SSC',
    gradeValue: '97.2%',
  },
];

const tabs = ['skills', 'experience', 'education'];

const About = () => {
  const [activeTab, setActiveTab] = useState('skills');
  const reduceMotion = useReducedMotion();

  const panelMotion = {
    initial: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    exit: reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 },
    transition: { duration: 0.35 },
  };

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      {/* Arc motif */}
      <div className="pointer-events-none absolute -left-[46%] top-[6%] h-[880px] w-[880px] rounded-full border border-white/[0.04]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-[34%] top-[16%] h-[620px] w-[620px] rounded-full border border-white/[0.025]" aria-hidden="true" />

      <div className="shell relative">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading index="01" label="About" title="A little" accent="about me" />
        </Motion.div>

        {/* Profile + bio */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <Motion.div
            className="flex items-center justify-center lg:col-span-4"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            <div className="relative aspect-square w-full max-w-[240px]">
              {/* Soft glow behind the portrait */}
              <div
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.18),transparent_68%)] blur-2xl"
                aria-hidden="true"
              />

              {/* Orbital rings + accent arc */}
              <svg className="absolute -inset-[11%]" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                <circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.055)" strokeWidth="0.6" />
                <circle cx="50" cy="50" r="49.5" stroke="rgba(255,255,255,0.09)" strokeWidth="0.6" />
                <circle
                  cx="50"
                  cy="50"
                  r="49.5"
                  stroke="rgba(250,204,21,0.65)"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeDasharray="34 277"
                  transform="rotate(-128 50 50)"
                />
              </svg>

              {/* Portrait */}
              <div className="relative h-full w-full overflow-hidden rounded-full ring-1 ring-white/10">
                <img
                  src={profileImage}
                  alt="Serene Dmello"
                  className="h-full w-full scale-[1.08] object-cover contrast-[1.06] saturate-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,transparent_30%,rgba(4,4,5,0.6)_100%)]" />
                <div className="pointer-events-none absolute inset-0 bg-yellow-400/[0.07] mix-blend-overlay" />
              </div>
            </div>
          </Motion.div>

          <Motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="surface flex h-full flex-col justify-center p-7 md:p-10">
              <p className="font-body text-base leading-relaxed text-gray-300 md:text-lg">
                I am a <span className="font-semibold text-yellow-400">MERN stack developer</span> currently pursuing
                <span className="font-semibold text-yellow-400"> B.E. in Computer Engineering</span> at
                <span className="font-semibold text-yellow-400"> Fr. CRCE</span>, with strong full-stack foundations and
                deeper frontend focus.
              </p>
              <p className="mt-5 font-body text-base leading-relaxed text-gray-300 md:text-lg">
                I have worked across <span className="font-semibold text-yellow-400">React</span>,
                <span className="font-semibold text-yellow-400"> Node.js</span>,
                <span className="font-semibold text-yellow-400"> Express</span>, and
                <span className="font-semibold text-yellow-400"> MongoDB</span> to build complete web applications, while
                specializing in scalable, responsive interfaces using
                <span className="font-semibold text-yellow-400"> React</span>,
                <span className="font-semibold text-yellow-400"> TypeScript</span>,
                <span className="font-semibold text-yellow-400"> JavaScript</span>, and
                <span className="font-semibold text-yellow-400"> Tailwind CSS</span>.
              </p>
              <p className="mt-5 font-body text-base leading-relaxed text-gray-300 md:text-lg">
                I enjoy translating product ideas into clean UX with reliable engineering, and I am eager to contribute to
                teams that value thoughtful design and maintainable code.
              </p>
            </div>
          </Motion.div>
        </div>

        {/* Skills / Experience / Education */}
        <Motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          <div className="flex justify-center">
            <div className="inline-flex gap-1 rounded-full bg-white/[0.04] p-1.5" role="tablist">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 sm:px-7 ${
                    activeTab === tab ? 'text-yellow-400' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {activeTab === tab && (
                    <Motion.span
                      layoutId="aboutTab"
                      transition={{ type: 'spring', stiffness: 480, damping: 38 }}
                      className="absolute inset-0 -z-10 rounded-full bg-yellow-400/10"
                    />
                  )}
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <AnimatePresence mode="wait">
              {/* ─── SKILLS ─── */}
              {activeTab === 'skills' && (
                <Motion.div key="skills" {...panelMotion} className="space-y-9">
                  {skillCategories.map((cat, catIdx) => (
                    <Motion.div
                      key={cat.label}
                      initial={reduceMotion ? {} : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: catIdx * 0.06 }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: cat.color }} />
                        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: cat.color }}>
                          {cat.label}
                        </h3>
                        <span className="h-px flex-1 rounded-full bg-white/[0.06]" />
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2.5">
                        {cat.skills.map((skill, i) => (
                          <Motion.div
                            key={skill}
                            initial={reduceMotion ? {} : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.28, delay: catIdx * 0.06 + i * 0.03 }}
                            className="group flex items-center gap-3 rounded-2xl bg-white/[0.035] py-2 pl-2 pr-4 transition-colors duration-300 hover:bg-white/[0.08]"
                          >
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06]">
                              {skillIcons[skill] ? (
                                <img src={skillIcons[skill]} alt="" className="h-4 w-4" loading="lazy" />
                              ) : (
                                <span className="font-mono text-xs font-semibold text-gray-500">{skill.charAt(0)}</span>
                              )}
                            </span>
                            <span className="font-body text-[13px] text-gray-300 transition-colors duration-300 group-hover:text-yellow-400">
                              {skill}
                            </span>
                          </Motion.div>
                        ))}
                      </div>
                    </Motion.div>
                  ))}
                </Motion.div>
              )}

              {/* ─── EXPERIENCE ─── */}
              {activeTab === 'experience' && (
                <Motion.div key="experience" {...panelMotion}>
                  <div className="surface p-7 md:p-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
                      <h4 className="font-display text-xl font-bold text-white md:text-2xl">{experience.role}</h4>
                      <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-green-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                        {experience.period}
                      </span>
                    </div>

                    <p className="mt-2 font-body text-sm text-gray-500">
                      {experience.company} · {experience.location}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {experience.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gray-400 transition-colors duration-300 hover:bg-yellow-400/10 hover:text-yellow-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 hairline" />

                    <div className="mt-8 space-y-7">
                      {experience.groups.map((group, i) => (
                        <Motion.div
                          key={group.label}
                          initial={reduceMotion ? {} : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: i * 0.06 }}
                        >
                          <div className="flex items-center gap-3">
                            <h5 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-yellow-400">
                              {group.label}
                            </h5>
                            <span className="h-px flex-1 rounded-full bg-white/[0.06]" />
                          </div>

                          <ul className="mt-4 space-y-3">
                            {group.points.map((point, j) => (
                              <li key={j} className="flex items-start gap-3 font-body text-sm leading-relaxed text-gray-400">
                                <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-yellow-400/70" />
                                {point}
                              </li>
                            ))}
                          </ul>
                        </Motion.div>
                      ))}
                    </div>
                  </div>
                </Motion.div>
              )}

              {/* ─── EDUCATION ─── */}
              {activeTab === 'education' && (
                <Motion.div key="education" {...panelMotion} className="relative">
                  {/* Route spine */}
                  <span
                    className="absolute bottom-4 left-4 top-4 w-px bg-gradient-to-b from-yellow-400/50 via-white/[0.09] to-transparent"
                    aria-hidden="true"
                  />

                  <ol className="space-y-9">
                    {education.map((item, i) => {
                      const isCurrent = i === 0;
                      return (
                        <Motion.li
                          key={item.institution}
                          initial={reduceMotion ? {} : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: i * 0.08 }}
                          className="relative flex gap-5"
                        >
                          {/* Stop marker */}
                          <span
                            className={`relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#040405] ${
                              isCurrent ? 'ring-1 ring-yellow-400/45' : 'ring-1 ring-white/10'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${isCurrent ? 'bg-yellow-400' : 'bg-white/30'}`}
                            />
                          </span>

                          {/* Stop details */}
                          <div className="min-w-0 pb-1">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">{item.period}</p>
                              {isCurrent && (
                                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-yellow-400">
                                  <span className="h-1 w-1 rounded-full bg-yellow-400 animate-pulse" />
                                  Current
                                </span>
                              )}
                            </div>
                            <h4 className="mt-2 font-heading text-lg font-bold text-white md:text-xl">{item.institution}</h4>
                            <p className="mt-1.5 font-body text-sm text-gray-400 md:text-base">{item.degree}</p>
                            <p className="mt-3 flex items-baseline gap-2">
                              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-500">
                                {item.gradeLabel}
                              </span>
                              <span className="font-mono text-sm font-bold tracking-tight text-yellow-400">
                                {item.gradeValue}
                              </span>
                            </p>
                          </div>
                        </Motion.li>
                      );
                    })}
                  </ol>
                </Motion.div>
              )}
            </AnimatePresence>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default About;
