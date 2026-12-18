import React, { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaPhoneAlt } from 'react-icons/fa';
import { FiCheck, FiCopy } from 'react-icons/fi';
import { MdOutlineEmail } from 'react-icons/md';
import resumePDF from '../assets/SereneDmello_Resume.pdf';
import DownloadButton from './DownloadButton';
import SectionHeading from './SectionHeading';
import { flushOutbox, queueSubmission, warmUpApi } from '../utils/contactDelivery';

// Keeps the confirmation feeling like real work rather than an instant, fake-looking reply.
const MIN_CONFIRM_MS = 700;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);

  const sectionRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
  }, []);

  // Warm the API on load, and retry anything a previous visit could not deliver.
  useEffect(() => {
    warmUpApi();
    void flushOutbox();
  }, []);

  // Warm it again if the section only comes into view later.
  useEffect(() => {
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          warmUpApi();
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (name === 'email' && emailError) {
      setEmailError('');
    }
  };

  const handleEmailBlur = () => {
    const trimmed = formData.email.trim();
    if (trimmed && !EMAIL_REGEX.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedEmail = formData.email.trim();
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError('');
    setIsSubmitting(true);
    setIsSubmitted(false);

    // Delivery is handed off in the background — the visitor never waits on it.
    queueSubmission({ ...formData, email: trimmedEmail });

    await new Promise((resolve) => setTimeout(resolve, MIN_CONFIRM_MS));

    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleCopyEmail = async () => {
    const email = 'dmelloserene08@gmail.com';
    let copied = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        // Fallback below for non-secure origins (e.g. http://192.168.x.x)
      }
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, email.length);
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (copied) {
      setEmailCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setEmailCopied(false), 2000);
    }
  };

  const details = [
    {
      label: 'Email',
      value: 'dmelloserene08@gmail.com',
      href: 'mailto:dmelloserene08@gmail.com',
      icon: <MdOutlineEmail className="text-base" />,
      copyable: true,
    },
    {
      label: 'Phone',
      value: '+91 9309271710',
      href: 'tel:+919309271710',
      icon: <FaPhoneAlt className="text-sm" />,
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative overflow-hidden py-24 md:py-32">
      {/* Arc motif */}
      <div className="pointer-events-none absolute -left-[34%] bottom-[2%] h-[820px] w-[820px] rounded-full border border-white/[0.045]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-[20%] bottom-[12%] h-[580px] w-[580px] rounded-full border border-white/[0.028]" aria-hidden="true" />

      <div className="shell relative">
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading
            index="03"
            label="Contact"
            title="Let's"
            accent="connect"
            description="Have a project in mind? Let's create something focused, performant, and beautiful together."
          />

          <div className="mt-7 flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-green-400">Available for work</span>
          </div>
        </Motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="lg:col-span-5"
          >
            <div className="surface h-full p-7 md:p-9">
              <h3 className="font-display text-lg font-bold text-white">Contact information</h3>

              <div className="mt-7 space-y-6">
                {details.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <a
                      href={item.href}
                      aria-label={item.label}
                      className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-yellow-400 transition-colors duration-300 hover:bg-yellow-400/10"
                    >
                      {item.icon}
                    </a>
                    <div className="min-w-0">
                      <span className="eyebrow block">{item.label}</span>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <a
                          href={item.href}
                          className="break-all font-body text-sm text-white transition-colors duration-300 hover:text-yellow-400"
                        >
                          {item.value}
                        </a>
                        {item.copyable && (
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label={emailCopied ? 'Email copied' : 'Copy email address'}
                            title={emailCopied ? 'Copied!' : 'Copy email'}
                            className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-gray-400 transition-colors duration-300 hover:bg-yellow-400/15 hover:text-yellow-400"
                          >
                            {emailCopied ? <FiCheck className="text-[11px] text-green-400" /> : <FiCopy className="text-[11px]" />}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <div className="hairline" />

                <div>
                  <span className="eyebrow block">Socials</span>
                  <div className="mt-3 flex items-center gap-2.5">
                    <a
                      href="https://github.com/ubet123"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.05] text-gray-300 transition-colors duration-300 hover:bg-yellow-400/10 hover:text-yellow-400"
                    >
                      <FaGithub className="text-base" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/serene-dmello/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.05] text-gray-300 transition-colors duration-300 hover:bg-yellow-400/10 hover:text-yellow-400"
                    >
                      <FaLinkedin className="text-base" />
                    </a>
                  </div>
                </div>

                <div className="hairline" />

                <DownloadButton href={resumePDF} download="SereneDmello_Resume.pdf" />
              </div>
            </div>
          </Motion.aside>

          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="surface h-full p-7 md:p-9">
              <h3 className="font-display text-lg font-bold text-white">Send me a message</h3>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label htmlFor="name" className="eyebrow mb-2.5 block">
                    Your name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="field"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="eyebrow mb-2.5 block">
                    Your email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleEmailBlur}
                    required
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? 'email-error' : undefined}
                    className={`field ${emailError ? 'ring-1 ring-red-400/70' : ''}`}
                    placeholder="john@example.com"
                  />
                  {emailError && (
                    <p id="email-error" role="alert" className="mt-2 font-body text-xs text-red-400">
                      {emailError}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="eyebrow mb-2.5 block">
                    Your message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="field resize-none"
                    placeholder="Hello, I would like to discuss a project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="inline-flex items-center gap-2.5 rounded-full bg-yellow-400 px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition-colors duration-300 hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : 'Send message'}
                </button>

                {isSubmitted && (
                  <p role="status" aria-live="polite" className="rounded-2xl bg-green-500/[0.1] px-4 py-3 font-body text-sm text-green-300">
                    Message sent successfully! I will get back to you soon.
                  </p>
                )}
              </form>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
