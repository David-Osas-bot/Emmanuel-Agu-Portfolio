import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { ArrowDownRight, ArrowUpRight, Check, Download, ExternalLink, Github, Instagram, Linkedin, Mail, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { content, Project } from '@/data/content';
import '@/index.css';

const queryClient = new QueryClient();

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? 'visible' : ''} ${delay ? `delay-${delay}` : ''} ${className}`}>{children}</div>;
}

function scrollToSection(id: string, closeMenu?: () => void) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  closeMenu?.();
}

function Header({ onBookCall }: { onBookCall: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const navItems = [['intro', 'Intro'], ['about', 'About'], ['work', 'Works'], ['awards', 'Awards'], ['articles', 'Articles']];
  return (
    <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav">
        <button className="brand" onClick={() => scrollToSection('intro', () => setMenuOpen(false))} data-testid="button-brand">
          <span className="brand-mark" aria-hidden="true" /> ALEX.
        </button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} data-testid="button-mobile-menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {navItems.map(([id, label]) => (
            <button className="nav-link" key={id} onClick={() => scrollToSection(id, () => setMenuOpen(false))} data-testid={`button-nav-${id}`}>{label}</button>
          ))}
          <button className="nav-cta" onClick={() => { setMenuOpen(false); onBookCall(); }} data-testid="button-nav-contact">Say hello <ArrowUpRight size={13} /></button>
        </nav>
      </div>
    </header>
  );
}

function Hero({ onBookCall }: { onBookCall: () => void }) {
  const downloadCv = () => {
    const cv = `ALEX MORGAN\nSenior Software Engineer\n\nI turn complex product ideas into calm, high-leverage systems.\n\nExperience\nSenior Software Engineer, Northstar Health (2022 — now)\nProduct Engineer, Field Notes (2020 — 22)\nSoftware Engineer, Morrow Studio (2017 — 20)\n\nhello@alexmorgan.dev`;
    const url = URL.createObjectURL(new Blob([cv], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Alex-Morgan-CV.txt';
    link.click();
    URL.revokeObjectURL(url);
  };
  return (
    <section className="hero" id="intro">
      <div className="container hero-grid">
        <div>
          <Reveal><div className="hero-kicker eyebrow"><span className="pulse" /> Available for select collaborations</div></Reveal>
          <Reveal delay={1}><h1 className="hero-title">Hello, I’m <em>Alex.</em><br />I build the<br />in-between.</h1></Reveal>
          <Reveal delay={2}><p className="hero-lede">Senior software engineer turning complex product ideas into calm, high-leverage systems — with equal respect for the architecture and the person using it.</p></Reveal>
          <Reveal delay={3}><div className="hero-actions">
            <button className="button button-primary" onClick={onBookCall} data-testid="button-book-call">Book a call <ArrowUpRight size={15} /></button>
            <button className="button button-quiet" onClick={downloadCv} data-testid="button-download-cv"><Download size={15} /> Download CV</button>
          </div></Reveal>
        </div>
        <Reveal className="hero-side" delay={2}>
          <div className="portrait-card" aria-label="Abstract portrait illustration of Alex Morgan">
            <div className="portrait-code">const alex = {`{`}<br />&nbsp;&nbsp;craft: “useful”,<br />&nbsp;&nbsp;mode: “curious”,<br />&nbsp;&nbsp;signal: true<br />{`}`};</div>
            <div className="portrait-shape" aria-hidden="true" />
            <div className="portrait-label">Engineer / collaborator /<br />professional simplifier</div>
          </div>
          <div className="hero-note"><span><strong>Based in</strong> New York, NY</span><span><strong>Local time</strong> EST — 09:41</span></div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return <section className="section dark-section" id="about">
    <div className="container">
      <Reveal><div className="section-header"><span className="eyebrow">01 / The short version</span><p className="section-intro">The useful context, before the case studies.</p></div></Reveal>
      <div className="about-grid">
        <Reveal><span className="eyebrow">A little about me</span></Reveal>
        <Reveal delay={1}><div>
          <p className="about-copy">I like ambitious problems, <span>clear language</span>, and software that earns its place in someone’s day. Over the last 9 years, I’ve helped teams move from “we should” to “it works.”</p>
          <div className="about-details">
            <div><span className="stat-number">9+</span><span className="stat-label">years building products</span></div>
            <div><span className="stat-number">14</span><span className="stat-label">products shipped</span></div>
            <div><span className="stat-number">3</span><span className="stat-label">continents collaborated across</span></div>
          </div>
        </div></Reveal>
      </div>
    </div>
  </section>;
}

function Skills() {
  return <section className="section" id="skills">
    <div className="container">
      <Reveal><div className="section-header"><h2 className="section-title">Tools are<br /><em>just a means.</em></h2><p className="section-intro">A well-chosen stack gives the idea room to breathe. These are the tools I reach for most.</p></div></Reveal>
      <div className="skills-grid">{content.skills.map((group, index) => <Reveal key={group.label} delay={index + 1}><div className="skill-group"><h3>{group.label}</h3><div className="skill-list">{group.items.map((skill) => <span className="skill-pill" key={skill} data-testid={`skill-${skill.toLowerCase().replaceAll(' ', '-')}`}>{skill}</span>)}</div></div></Reveal>)}</div>
    </div>
  </section>;
}

function Experience() {
  return <section className="section dark-section" id="experience">
    <div className="container">
      <Reveal><div className="section-header"><span className="eyebrow">02 / The long version</span><p className="section-intro">A record of choosing the useful path over the impressive one.</p></div></Reveal>
      <div className="timeline-wrap">
        <Reveal><h2 className="section-title">Work that<br /><span style={{ color: 'var(--cyan)' }}>holds up.</span></h2></Reveal>
        <div className="timeline">{content.experience.map((item, index) => <Reveal key={item.company} delay={index + 1}><article className="timeline-item" data-testid={`experience-${index}`}><div className="timeline-date">{item.period}</div><div><h3 className="timeline-role">{item.role}</h3><p className="timeline-company">{item.company}</p><p className="timeline-desc">{item.description}</p><div className="timeline-tags">{item.tags.map((tag) => <span className="tech-pill" key={tag}>{tag}</span>)}</div></div></article></Reveal>)}</div>
      </div>
      <Reveal><div className="education"><span className="eyebrow">Education & other signals</span><div className="education-list">{content.education.map((item) => <div className="education-card" key={item.title}><h4>{item.title}</h4><p>{item.school}</p></div>)}</div></div></Reveal>
    </div>
  </section>;
}

function ProjectArt({ project }: { project: Project }) {
  return <div className={`project-art ${project.color}`}><div className="art-grid" /><div className="art-window" /><div className="art-number">{project.number}</div></div>;
}

function Works() {
  return <section className="section work-section" id="work">
    <div className="container">
      <Reveal><div className="section-header"><h2 className="section-title">Selected<br /><em>work.</em></h2><p className="section-intro">A few places where the code, the constraints, and the people all lined up.</p></div></Reveal>
      <div className="projects">{content.projects.map((project, index) => <Reveal key={project.id} delay={(index % 3) + 1}><article className="project-card" data-testid={`project-card-${project.id}`}><ProjectArt project={project} /><div className="project-body"><div className="project-meta"><span>{project.category}</span><span>Case study {project.number}</span></div><h3 className="project-title">{project.title}</h3><p className="project-description">{project.description}</p><div className="project-footer"><div className="skill-list">{project.tags.map((tag) => <span className="tech-pill" key={tag}>{tag}</span>)}</div><a className="project-link" href={project.href} target="_blank" rel="noreferrer" data-testid={`link-project-${project.id}`}>View project <ExternalLink size={14} /></a></div></div></article></Reveal>)}</div>
    </div>
  </section>;
}

function Awards() {
  return <section className="section awards" id="awards"><div className="container"><Reveal><div className="section-header"><div><span className="eyebrow">03 / Nice things people said</span><h2 className="section-title">A few<br />markers.</h2></div><p className="section-intro">Recognition is a lagging indicator. Still, it’s nice when the work gets noticed.</p></div></Reveal><div className="award-list">{content.awards.map((award, index) => <Reveal key={award.name} delay={(index % 3) + 1}><div className="award-row" data-testid={`award-${index}`}><span className="award-year">{award.year}</span><span className="award-name">{award.name}</span><span className="award-org">{award.organization}</span><ArrowUpRight size={16} /></div></Reveal>)}</div></div></section>;
}

function Articles() {
  return <section className="section" id="articles"><div className="container"><Reveal><div className="section-header"><h2 className="section-title">Thinking<br /><em>out loud.</em></h2><p className="section-intro">Notes on interfaces, infrastructure, and the parts of building that don’t fit in a ticket.</p></div></Reveal><div className="article-grid">{content.articles.map((article, index) => <a className="article-card" href="https://medium.com" target="_blank" rel="noreferrer" key={article.title} data-testid={`link-article-${index}`}><span className="article-tag">{article.category}</span><h3>{article.title}</h3><div className="article-bottom"><span>{article.readTime}</span><span className="arrow-circle"><ArrowDownRight size={15} /></span></div></a>)}</div></div></section>;
}

function Testimonials() {
  return <section className="section testimonial-section"><div className="container"><Reveal><div className="section-header"><span className="eyebrow">The good kind of feedback</span><p className="section-intro">From people I’ve been lucky enough to build alongside.</p></div></Reveal><div className="quote-grid">{content.testimonials.map((item, index) => <Reveal key={item.name} delay={index + 1}><article className="quote-card" data-testid={`testimonial-${index}`}><div><span className="quote-mark">“</span><p className="quote">{item.quote}</p></div><div className="person"><span className="avatar">{item.initials}</span><span><span className="person-name">{item.name}</span><span className="person-role">{item.role}</span></span></div></article></Reveal>)}</div></div></section>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };
  return <section className="section contact-section" id="contact"><div className="container"><div className="contact-grid"><Reveal><div><span className="eyebrow">04 / Your turn</span><h2 className="contact-title">Say<br /><span style={{ color: 'var(--signal)' }}>hello.</span></h2><p className="contact-copy">Have a knotty product problem, a new thing to build, or simply a good question? I’d like to hear about it.</p><a className="mail-link" href={`mailto:${content.email}`} data-testid="link-email">{content.email} <ArrowUpRight size={15} /></a></div></Reveal><Reveal delay={1}><form className="contact-form" onSubmit={submit} data-testid="form-contact">{sent ? <div className="form-success" data-testid="status-contact-success"><Check size={17} /> Thanks — I’ll get back to you within two working days.</div> : <><div className="field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" required placeholder="Ada Lovelace" data-testid="input-contact-name" /></div><div className="field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" required placeholder="ada@company.com" data-testid="input-contact-email" /></div><div className="field"><label htmlFor="contact-message">What are you working on?</label><textarea id="contact-message" name="message" required placeholder="A little context goes a long way..." data-testid="input-contact-message" /></div><button className="button button-primary" type="submit" data-testid="button-send-message">Send message <ArrowUpRight size={15} /></button></>}</form></Reveal></div><footer className="footer"><span>© 2025 Alex Morgan. Built with care, not ceremony.</span><div className="socials">{content.socials.map((social) => <a className="social-link" href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} key={social.label} data-testid={`link-social-${social.label.toLowerCase().replaceAll(' ', '-')}`}>{social.label}</a>)}</div></footer></div></section>;
}

function CallModal({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState('Tuesday · 10:00 AM');
  const [confirmed, setConfirmed] = useState(false);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);
  return <AnimatePresence><motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}><motion.div className="modal" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} role="dialog" aria-modal="true" aria-labelledby="call-modal-title"><div className="modal-top"><div><span className="eyebrow">A low-pressure first step</span><h2 id="call-modal-title">Let’s find<br />a good time.</h2></div><button className="close-button" onClick={onClose} aria-label="Close booking dialog" data-testid="button-close-modal"><X size={18} /></button></div>{confirmed ? <div className="modal-confirmed"><Check size={25} color="var(--signal-dark)" /><p><strong>That’s on the calendar.</strong><br />I’ll send a note to confirm the details at hello@alexmorgan.dev.</p></div> : <><p>Pick a placeholder slot below and I’ll follow up with a real calendar invite. No forms with twelve required fields.</p><div className="time-options">{['Tuesday · 10:00 AM', 'Wednesday · 2:30 PM', 'Thursday · 09:00 AM', 'Friday · 11:30 AM'].map((time) => <button className={`time-option ${selected === time ? 'selected' : ''}`} key={time} onClick={() => setSelected(time)} data-testid={`button-time-${time.split(' ')[0].toLowerCase()}`}><strong>{time}</strong><span>30 min · video call</span></button>)}</div><div className="modal-actions"><button className="button button-primary" onClick={() => setConfirmed(true)} data-testid="button-confirm-call">Request this time <ArrowUpRight size={15} /></button><button className="button button-quiet" onClick={onClose} data-testid="button-cancel-call">Not yet</button></div></>}</motion.div></motion.div></AnimatePresence>;
}

function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  return <div className="portfolio-shell"><Header onBookCall={() => setModalOpen(true)} /><main><Hero onBookCall={() => setModalOpen(true)} /><About /><Skills /><Experience /><Works /><Awards /><Articles /><Testimonials /><Contact /></main>{modalOpen && <CallModal onClose={() => setModalOpen(false)} />}</div>;
}

function Router() {
  return <Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter></TooltipProvider></QueryClientProvider>;
}

export default App;