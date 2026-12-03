import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Download,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { portfolio } from '../data/portfolio.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const EMAILJS_CONFIG = {
  serviceId:'service_tt5legj',
  templateId:'template_xofdctk',
  publicKey:'co6KZBFfeC5npt879',
};

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.58, ease: [0.2, 0.7, 0.2, 1] } },
};

const isMobileViewport = () => window.matchMedia('(max-width: 768px)').matches;

function Reveal({ children, className = '', delay = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = isMobileViewport();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants = isMobile
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.58 } },
      }
    : reveal;

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      transition={{ ...variants.visible.transition, delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ eyebrow, title, copy, number }) {
  return (
    <div className="section-title">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <div className="section-title-row">
        <h2>{title}</h2>
        {number && <span className="section-number">{number}</span>}
      </div>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function SocialLinks({ compact = false }) {
  const { t } = useLanguage();
  const links = [
    { label: 'GitHub', href: portfolio.github, icon: Github },
    ...(portfolio.linkedin ? [{ label: 'LinkedIn', href: portfolio.linkedin, icon: Linkedin }] : []),
    { label: t('emailSocial'), href: `mailto:${portfolio.email}`, icon: Mail },
  ];

  return (
    <div className={`social-links${compact ? ' social-links-compact' : ''}`}>
      {links.map(({ label, href, icon: Icon }) => (
        <a key={label} href={href} aria-label={label} title={label} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
          <Icon size={17} />
          {!compact && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}

function TypingRole() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const phrases = t('roles');
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 768px)').matches);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState(prefersReducedMotion || isMobile ? phrases[0] : '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const updateMobile = () => setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateMobile);
    return () => mediaQuery.removeEventListener('change', updateMobile);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isMobile) {
      setText(phrases[0]);
      return undefined;
    }
    const phrase = phrases[phraseIndex];
    const finished = text === phrase;
    const timeout = window.setTimeout(() => {
      if (!deleting && finished) {
        setDeleting(true);
      } else if (deleting && text.length === 0) {
        setDeleting(false);
        setPhraseIndex((index) => (index + 1) % phrases.length);
      } else {
        setText(phrase.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, finished && !deleting ? 1500 : deleting ? 38 : 72);
    return () => window.clearTimeout(timeout);
  }, [deleting, phraseIndex, phrases, prefersReducedMotion, isMobile, text]);

  return (
    <span className="typing-line" aria-label={phrases[0]}>
      <span aria-hidden="true">{text}</span><span className="typing-caret" aria-hidden="true" />
    </span>
  );
}

function HeroPortrait() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const isMobile = isMobileViewport();

  return (
    <div className="portrait-stage">
      <div className="portrait-frame-wrap">
        <div className="portrait-frame">
          <motion.img
            src="/fatima-portrait.webp"
            alt={t('portraitAlt')}
            width="900"
            height="900"
            fetchPriority="high"
            initial={prefersReducedMotion ? false : isMobile ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            whileInView={prefersReducedMotion ? undefined : isMobile ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          />
        </div>
        <span className="portrait-float portrait-float-top"><Braces size={15} /> React</span>
        <span className="portrait-float portrait-float-bottom"><Layers3 size={15} /> Laravel</span>
      </div>
      <div className="hero-sparkle sparkle-two"><span /></div>
    </div>
  );
}

export function Hero() {
  const { language, t } = useLanguage();

  return (
    <section className="hero-section page-width" id="home">
      <div className="hero-copy">
        <Reveal>
          <span className="eyebrow"><span className="eyebrow-dot pulse-dot" /> {t('greeting')} {portfolio.name}</span>
          <h1>{t('heroTitleLine1')}<br /><span className="gradient-text">{t('heroTitleLine2')}</span></h1>
          <div className="hero-role"><span className="role-dash" /><TypingRole key={language} /></div>
          <p className="hero-intro">{t('bio')}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">{t('exploreWork')} <ArrowDownRight size={17} /></a>
            <a className="button button-quiet" href="/Fatima-Ezzahra-El-Gharad-CV.pdf" download="Fatima-Ezzahra-El-Gharad-CV.pdf">{t('downloadCv')} <Download size={16} /></a>
          </div>
          <div className="hero-social">
            <span className="micro-label">{t('findMe')}</span>
            <SocialLinks compact />
          </div>
        </Reveal>
      </div>
      <Reveal className="hero-art" delay={0.12}>
        <div className="hero-sparkle sparkle-one"><Sparkles size={16} /></div>
        <HeroPortrait />
        <div className="hero-art-footer">
          <span className="portrait-caption"><span>F.</span> {t('location')}</span>
          <div className="hero-side-note">
            <i aria-hidden="true" />
            <span className="hero-side-note-copy">{t('heroNote')}<br />{t('heroNoteLine2')}</span>
          </div>
        </div>
        <div className="freelance-status"><span className="availability-dot" aria-hidden="true" />{t('freelanceStatus')}</div>
      </Reveal>
      <a className="scroll-cue" href="#about"><span>{t('scroll')}</span><ArrowDown size={14} /></a>
      <span className="hero-index">FEG / {portfolio.education[0].period}</span>
    </section>
  );
}

export function About() {
  const { t } = useLanguage();
  const facts = [
    { value: '05', label: t('statProjects') },
    { value: '03', label: t('statFocus') },
    { value: '01', label: t('statCertificate') },
  ];

  return (
    <section className="section-block page-width" id="about">
      <Reveal><SectionTitle eyebrow={t('aboutEyebrow')} title={<>{t('aboutTitleStart')} <span className="gradient-text">{t('aboutTitleEnd')}</span></>} number="01" /></Reveal>
      <div className="about-grid">
        <Reveal className="about-statement">
          <p className="large-copy">{t('aboutStatement')}</p>
          <p className="body-copy">{t('bio')}</p>
          <a className="text-link" href={`mailto:${portfolio.email}`}>{t('sayHello')} <ArrowUpRight size={15} /></a>
        </Reveal>
        <Reveal className="about-right" delay={0.08}>
          <div className="about-location"><MapPin size={15} /><span>{t('basedIn')} <strong>{t('location')}</strong></span><span className="location-signal" /></div>
          <div className="stats-grid">
            {facts.map(({ value, label }) => (
              <div className="stat-card" key={label}><span className="stat-value">{value}</span><span className="stat-label">{label}</span></div>
            ))}
          </div>
          <div className="about-note"><span className="note-icon"><Code2 size={16} /></span><span>{t('aboutNote')}</span></div>
        </Reveal>
      </div>
    </section>
  );
}

export function Skills() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const isMobile = isMobileViewport();
  const categoryKeys = { Frontend: 'frontend', Backend: 'backend', Tools: 'tools' };
  const captionKeys = { Frontend: 'frontendCaption', Backend: 'backendCaption', Tools: 'toolsCaption' };

  return (
    <section className="section-block page-width" id="skills">
      <Reveal><SectionTitle eyebrow={t('skillsEyebrow')} title={<>{t('skillsTitleStart')}<br /><span className="gradient-text">{t('skillsTitleEnd')}</span></>} copy={t('skillsCopy')} number="02" /></Reveal>
      <div className="skills-grid">
        {portfolio.skills.map((group, index) => (
          <Reveal className="skill-card" key={group.category} delay={index * 0.07}>
            <div className={`skill-icon skill-icon-${index}`}><Code2 size={18} /></div>
            <div className="skill-card-heading"><h3>{t(categoryKeys[group.category])}</h3><span>0{index + 1}</span></div>
            <p className="skill-caption">{t(captionKeys[group.category])}</p>
            <div className="skill-tags">
              {group.items.map((skill, tagIndex) => (
                <motion.span
                  className="skill-tag"
                  key={skill}
                  initial={prefersReducedMotion ? false : isMobile ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  whileInView={prefersReducedMotion ? undefined : isMobile ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * tagIndex + index * 0.06 }}
                >{skill}</motion.span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Projects() {
  const { t } = useLanguage();

  return (
    <section className="section-block page-width" id="projects">
      <Reveal><div className="projects-heading"><SectionTitle eyebrow={t('projectsEyebrow')} title={<>{t('projectsTitleStart')}<br /><span className="gradient-text">{t('projectsTitleEnd')}</span></>} copy={t('projectsCopy')} number="03" /><span className="project-count"><span>05</span> {t('projectCount')}</span></div></Reveal>
      <div className="projects-grid">
        {portfolio.projects.map((project, index) => {
          const projectCard = (
            <>
              <div className="project-preview">
                <img
                  src={project.image}
                  alt={`${project.name} project preview`}
                  width="1200"
                  height="675"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="project-content">
                <span className="project-number">{project.number}</span>
                <h3>{project.name}<span className="project-arrow"><Code2 size={16} /></span></h3>
                <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            </>
          );

          return (
            <Reveal className={`project-card project-card-${index + 1}`} key={project.name} delay={index * 0.09}>
              {project.href
                ? <a className="project-card-link" href={project.href} target="_blank" rel="noreferrer">{projectCard}</a>
                : projectCard}
            </Reveal>
          );
        })}
      </div>
      <Reveal className="project-bottom-note"><span>{t('projectCta')}</span><a className="text-link" href="#contact">{t('projectCtaLink')} <ArrowUpRight size={15} /></a></Reveal>
    </section>
  );
}

function JourneyTimeline() {
  const { t } = useLanguage();

  return (
    <div className="timeline">
      {portfolio.experience.map((item, index) => (
        <Reveal className="timeline-item" key={item.tags.join('-')} delay={index * 0.08}>
          <div className="timeline-mark"><span /></div>
          <div className="timeline-card">
            <div className="timeline-card-top"><span className="timeline-label">{t('projectExperience')}</span><span className="timeline-number">0{index + 1}</span></div>
            <h3>{t('experienceTitle')}</h3><p className="timeline-organization">{t('experienceOrganization')}</p><p className="body-copy">{t('experienceDescription')}</p>
            <div className="project-stack">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Journey() {
  const { t } = useLanguage();

  return (
    <section className="section-block page-width journey-section" id="journey">
      <Reveal><SectionTitle eyebrow={t('journeyEyebrow')} title={<>{t('journeyTitleStart')} <span className="gradient-text">{t('journeyTitleEnd')}</span></>} copy={t('journeyCopy')} number="04" /></Reveal>
      <div className="journey-grid">
        <div>
          <h3 className="subsection-title"><span className="subsection-icon"><Braces size={16} /></span> {t('experience')}</h3>
          <JourneyTimeline />
        </div>
        <div className="education-column">
          <h3 className="subsection-title"><span className="subsection-icon"><GraduationCap size={17} /></span> {t('education')}</h3>
          <div className="education-list">
            {portfolio.education.map((item, index) => (
              <Reveal className="education-card" key={item.institution} delay={index * 0.08}>
                <span className="education-period">{item.period}</span>
                <h3>{t(index === 0 ? 'educationFullstack' : 'educationBaccalaureate')}</h3>
                <p>{item.institution} <span>·</span> {t('location')}</p>
                <span className="education-decoration"><GraduationCap size={21} /></span>
              </Reveal>
            ))}
          </div>
          <Reveal className="cert-card">
            <span className="cert-icon"><Check size={15} /></span>
            <span><small>{t('certification')}</small><strong>{t('javascriptCertificate')}</strong></span>
            <ArrowUpRight size={16} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useLanguage();
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (status !== 'sent') return undefined;
    const timeoutId = window.setTimeout(() => setStatus('idle'), 4000);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    if (formData.get('company')) return;

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      setStatus('error');
      return;
    }

    const serviceId = EMAILJS_CONFIG.serviceId.trim();
    const templateId = EMAILJS_CONFIG.templateId.trim();
    const publicKey = EMAILJS_CONFIG.publicKey.trim();
    const missingKeys = [
      ['serviceId', serviceId],
      ['templateId', templateId],
      ['publicKey', publicKey],
    ]
      .filter(([, value]) => !value || value.startsWith('PASTE_'))
      .map(([key]) => key);

    if (missingKeys.length > 0) {
      console.error(`EmailJS configuration is missing or still has placeholders for: ${missingKeys.join(', ')}`);
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      const { send } = await import('@emailjs/browser');
      await send(
        serviceId,
        templateId,
        { from_name: name, reply_to: email, message },
        { publicKey },
      );
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error('Failed to send contact form message via EmailJS:', {
        status: error?.status,
        text: error?.text,
      });
      setStatus('error');
    }
  };

  return (
    <section className="section-block page-width contact-section" id="contact">
      <Reveal><SectionTitle eyebrow={t('contactEyebrow')} title={<>{t('contactTitleStart')}<br /><span className="gradient-text">{t('contactTitleEnd')}</span></>} copy={t('contactCopy')} number="05" /></Reveal>
      <div className="contact-grid">
        <Reveal className="contact-info">
          <div className="contact-availability"><span className="location-signal" /> {t('contactStatus')}</div>
          <a className="contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email}<ArrowUpRight size={18} /></a>
          <p>{t('contactIntro')}</p>
          <div className="contact-location"><MapPin size={15} />{t('location')}</div>
          <SocialLinks />
          <div className="contact-decoration"><span>{t('contactDecorationFirst')}</span><span>{t('contactDecorationSecond')}</span><span className="gradient-text">{t('contactDecorationThird')}</span><ArrowDown size={19} /></div>
        </Reveal>
        <Reveal className="contact-form-wrap" delay={0.1}>
          <form
            className="contact-form"
            noValidate
            onSubmit={handleSubmit}
            onChange={() => {
              if (status === 'error') setStatus('idle');
            }}
          >
            <div className="form-heading"><span>{t('formHeading')}</span><Sparkles size={16} /></div>
            <div className="contact-honeypot">
              <input name="company" type="text" tabIndex={-1} aria-hidden="true" autoComplete="off" />
            </div>
            <div className="form-row">
              <label>{t('nameLabel')}<input name="name" type="text" placeholder={t('namePlaceholder')} autoComplete="name" required /></label>
              <label>{t('emailLabel')}<input name="email" type="email" placeholder={t('emailPlaceholder')} autoComplete="email" required /></label>
            </div>
            <label>{t('messageLabel')}<textarea name="message" rows="5" placeholder={t('messagePlaceholder')} required /></label>
            <button className="button button-primary form-submit" type="submit" disabled={status === 'sending'}>
              {t(status === 'idle' ? 'sendMessage' : status === 'sending' ? 'sendingMessage' : status === 'sent' ? 'messageSent' : 'sendError')}
              <Send size={15} />
            </button>
            <p className="form-note">{t('formNote')}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer page-width">
      <a className="brand footer-brand" href="#home"><span className="brand-mark">F<span>.</span></span><span className="brand-name">Fatima Ezzahra<span>{t('footerTagline')}</span></span></a>
      <span className="footer-center">{t('footerCenter')} <span>✳</span> {t('footerCenterEnd')}</span>
      <a className="back-top" href="#home">{t('backToTop')} <ArrowUpRight size={13} /></a>
      <span className="footer-copyright">© {new Date().getFullYear()} {portfolio.name}. {t('allRights')}</span>
    </footer>
  );
}
