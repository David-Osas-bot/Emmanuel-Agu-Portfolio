import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Download,
  ExternalLink,
  Play,
  Menu,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  createContext,
  FormEvent,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { content, Project } from '@/data/content';
import portraitImage from '@assets/WhatsApp_Image_2026-07-31_at_5.07.16_PM_1786099657036.jpeg';
import '@/index.css';
import cvFile from "@assets/Agu-Emmanuel-CV.pdf";

const queryClient = new QueryClient();

const resolveAsset = (path: string) =>
  /^(https?:|data:|\/)/.test(path) ? path : `${import.meta.env.BASE_URL}${path}`;

const liveShot = (url: string) =>
  `https://image.thum.io/get/width/1200/crop/750/${url}`;

function AwardImage({ award }: { award: (typeof content.awards)[number] }) {
  const sources = [
    award.image && resolveAsset(award.image),
    award.href?.startsWith('http') ? liveShot(award.href) : undefined,
  ].filter(Boolean) as string[];

  const [index, setIndex] = useState(0);
  const src = sources[index];

  if (!src) {
    return (
      <div className="pf-fallback">
        <span>{award.name}</span>
      </div>
    );
  }

  return (
    <img
      key={src}
      src={src}
      alt={`${award.name} website preview`}
      loading="lazy"
      decoding="async"
      onError={() => setIndex((i) => i + 1)}
    />
  );
}

const LoadingContext = createContext(false);


function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // inside Reveal, replace the existing useEffect with:
  const loading = useContext(LoadingContext);

  useEffect(() => {
    if (loading) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [loading]);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} ${delay ? `delay-${delay}` : ''
        } ${className}`}
    >
      {children}
    </div>
  );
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

  const navItems = [
    ['intro', 'Intro'],
    ['about', 'About'],
    ['video', 'Video'],
    ['awards', 'Awards'],
    ['articles', 'Articles'],
  ];

  return (
    <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav">
        <button
          className="brand"
          onClick={() => scrollToSection('intro', () => setMenuOpen(false))}
          data-testid="button-brand"
        >
          <span className="brand-mark" aria-hidden="true" /> GENZ Manager
        </button>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          data-testid="button-mobile-menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav
          className={`nav-links ${menuOpen ? 'open' : ''}`}
          aria-label="Main navigation"
        >
          {navItems.map(([id, label]) => (
            <button
              className="nav-link"
              key={id}
              onClick={() => scrollToSection(id, () => setMenuOpen(false))}
              data-testid={`button-nav-${id}`}
            >
              {label}
            </button>
          ))}
          <button
            className="nav-cta"
            onClick={() => {
              setMenuOpen(false);
              onBookCall();
            }}
            data-testid="button-nav-contact"
          >
            Say hello <ArrowUpRight size={13} />
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero({ onBookCall }: { onBookCall: () => void }) {

  return (
    <section className="hero" id="intro">
      <div className="container hero-grid">
        <div>
          <Reveal>
            <div className="hero-kicker eyebrow">
              <span className="pulse" /> Managing hospitality with intent
            </div>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="hero-title">
              GenZ <em>Manager.</em>
              <br />
              Making room
              <br />
              for better.
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="hero-lede">
              {content.role} at {content.company}. {content.name} is a career-driven entrepreneur and legal professional with strong interests in business development, hospitality management, and technology-driven enterprise solutions. He is committed to building sustainable businesses through strategic leadership, operational efficiency, and innovative thinking. With a solid foundation in law and several years of managerial experience in the hospitality industry, he brings discipline, analytical thinking, and strong organizational skills to business leadership.

            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="hero-actions">
              <button
                className="button button-primary"
                onClick={onBookCall}
                data-testid="button-book-call"
              >
                Book a conversation <ArrowUpRight size={15} />
              </button>
              <a
                className="button button-quiet"
                href={cvFile}
                download="Agu-Emmanuel-CV.pdf"
                data-testid="button-download-cv"
              >
                <Download size={15} /> Download profile
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal className="hero-side" delay={2}>
          <div className="portrait-card" aria-label="Portrait of Agu Emmanuel">
            <img
              className="portrait-image"
              src={portraitImage}
              alt="Agu Emmanuel in a tailored suit"
            />
            <div className="portrait-label">
              <strong>On the floor, in the detail</strong>
              Hospitality operator / team builder /<br />
              commercially curious / Legal Professional.
            </div>
          </div>
          <div className="hero-note">
            <span>
              <strong>Based in</strong> Lagos, Nigeria
            </span>
            <span>
              <strong>Focus</strong> People · place · performance
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section dark-section" id="about">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">01 / The short version</span>
            <p className="section-intro">The useful context, before the initiatives.</p>
          </div>
        </Reveal>
        <div className="about-grid">
          <Reveal>
            <span className="eyebrow">A little about me</span>
          </Reveal>
          <Reveal delay={1}>
            <div>
              <p className="about-copy">
                {content.name} is dedicated to continuous learning, personal growth,
                and creating impactful ventures that generate value and opportunities for others.<br />
                <span>Passionate about entrepreneurship and service excellence</span>{' '}: <br />
                he continually seeks opportunities to expand his expertise and develop solutions
                that improve business performance and deliver meaningful experiences to customers and communities.
              </p>
              <div className="about-details">
                <div>
                  <span className="stat-number">7+</span>
                  <span className="stat-label">years in hospitality leadership</span>
                </div>
                <div>
                  <span className="stat-number">3</span>
                  <span className="stat-label">
                    operating lenses: guest, team, business
                  </span>
                </div>
                <div>
                  <span className="stat-number">1</span>
                  <span className="stat-label">belief: good places are built together</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function EducationGroup() {
  return (
    <section className="section" id="education">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2 className="section-title">
              Grounded in
              <br />
              <em>craft & learning.</em>
            </h2>
            <p className="section-intro">
              Academic qualifications, industry certifications, and executive training that establish a rigorous foundation in hospitality operations and business leadership.
            </p>
          </div>
        </Reveal>
        <div className="skills-grid">
          {content.educations.map((group, index) => (
            <Reveal key={group.label} delay={index + 1}>
              <div className="skill-group">
                <h3>{group.label}</h3>
                <div className="skill-list">
                  {group.items.map((skill) => (
                    <span
                      className="skill-pill"
                      key={skill}
                      data-testid={`skill-${skill.toLowerCase().replaceAll(' ', '-')}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section dark-section" id="experience">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">02 / The long version</span>
            <p className="section-intro">
              A record of putting the guest, the team, and the commercial reality in the same
              room.
            </p>
          </div>
        </Reveal>
        <div className="timeline-wrap">
          <Reveal>
            <h2 className="section-title">
              Work that
              <br />
              <em>holds up.</em>
            </h2>
          </Reveal>
          <div className="timeline">
            {content.experience.map((item, index) => (
              <Reveal key={`${item.company}-${item.period}`} delay={index + 1}>
                <article className="timeline-item" data-testid={`experience-${index}`}>
                  <div className="timeline-date">{item.period}</div>
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-company">{item.company}</p>
                    <p className="timeline-desc">{item.description}</p>
                    <div className="timeline-tags">
                      {item.tags.map((tag) => (
                        <span className="tech-pill" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal>
          <div className="education">
            <span className="eyebrow">Education & other signals</span>
            <div className="education-list">
              {content.education.map((item) => (
                <div className="education-card" key={item.title}>
                  <h4>{item.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectArt({ project }: { project: Project }) {
  return (
    <div className={`project-art ${project.color}`}>
      <div className="art-grid" />
      <div className="art-window" />
      <div className="art-number">{project.number}</div>
    </div>
  );
}


function VideoSection() {
  const [playing, setPlaying] = useState(false);
  const { youtubeId, title, description, channelUrl } = content.video;

  return (
    <section className="section" id="video">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">In motion</span>
            <h2 className="section-title">
              See it
              <br />
              <em>in action.</em>
            </h2>
            <p className="section-intro">{description}</p>
          </div>
        </Reveal>
        <Reveal delay={1}>
          <div className="video-frame">
            {playing ? (
              <iframe
                className="video-iframe"
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                data-testid="video-embed"
              />
            ) : (
              <button
                className="video-thumb"
                onClick={() => setPlaying(true)}
                aria-label={`Play video: ${title}`}
                data-testid="button-play-video"
              >
                <img
                  className="video-thumb-image"
                  src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
                  alt={title}
                  loading="lazy"
                />
                <span className="video-play-icon" aria-hidden="true">
                  <Play size={28} fill="currentColor" />
                </span>
              </button>
            )}
          </div>
          <div className="video-footer">
            <span className="video-caption">{title}</span>
            <a
              className="video-channel-link"
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-video-channel"
            >
              Visit the channel <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
      </div >
    </section >
  );
}


function Awards() {
  return (
    <section className="section work-section" id="awards">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div>
              <span className="eyebrow">03 / Accomplishments</span>
              <h2 className="section-title">
                Key
                <br />
                <em>milestones.</em>
              </h2>
            </div>
            <p className="section-intro">
              Ventures built and businesses scaled, from hospitality to AI-driven platforms.
            </p>
          </div>
        </Reveal>

        <div className="pf-grid">
          {content.awards.map((award, index) => {
            const external = award.href?.startsWith('http');
            const media = (
              <>
                <AwardImage award={award} />
                <span className="pf-badge">{award.category}</span>
              </>
            );

            return (
              <Reveal key={award.name} delay={(index % 3) + 1} className="pf-item">
                <article className="pf-card" data-testid={`award-card-${index}`}>
                  {external ? (
                    <a
                      className="pf-media"
                      href={award.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${award.name}`}
                      tabIndex={-1}
                    >
                      {media}
                    </a>
                  ) : (
                    <div className="pf-media">{media}</div>
                  )}

                  <div className="pf-body">
                    <div className="pf-meta">
                      <span className="pf-role">{award.organization}</span>
                      <span>{award.year}</span>
                    </div>
                    <h3 className="pf-title">{award.name}</h3>
                    <p className="pf-desc">{award.description}</p>
                    {award.highlight && (
                      <p className="pf-highlight">{award.highlight}</p>
                    )}
                    <ul className="pf-tags">
                      {award.tags.map((tag) => (
                        <li className="pf-tag" key={tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="pf-footer">
                      {external ? (
                        <a
                          className="pf-link"
                          href={award.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid={`link-award-${index}`}
                        >
                          Visit site <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <button
                          className="pf-link"
                          onClick={() => scrollToSection('contact')}
                          data-testid={`link-award-${index}`}
                        >
                          Get in touch <ArrowUpRight size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Articles() {
  return (
    <section className="section" id="articles">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2 className="section-title">
              Thinking
              <br />
              <em>out loud.</em>
            </h2>
            <p className="section-intro">
              Notes on service, teams, and the operating choices that make a hospitality
              business worth returning to.
            </p>
          </div>
        </Reveal>
        <div className="article-grid">
          {content.articles.map((article, index) => (
            <a
              className="article-card"
              href={article.href}
              key={article.title}
              data-testid={`link-article-${index}`}
            >
              <span className="article-tag">{article.category}</span>
              <h3>{article.title}</h3>
              <div className="article-bottom">
                <span>{article.readTime}</span>
                <span className="arrow-circle">
                  <ArrowDownRight size={15} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section testimonial-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">The good kind of feedback</span>
            <p className="section-intro">
              From people I have been lucky enough to build alongside.
            </p>
          </div>
        </Reveal>
        <div className="quote-grid">
          {content.testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index + 1}>
              <article className="quote-card" data-testid={`testimonial-${index}`}>
                <div>
                  <span className="quote-mark">“</span>
                  <p className="quote">{item.quote}</p>
                </div>
                <div className="person">
                  <span className="avatar">{item.initials}</span>
                  <span>
                    <span className="person-name">{item.name}</span>
                    <span className="person-role">{item.role}</span>
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', 'a4aaba42-9cc6-4fe7-9813-e0ecd25068b3');
    // Optional but nice to have:
    formData.append('subject', 'New message from GenZ CEO portfolio');
    formData.append('from_name', 'GenZ CEO Portfolio');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        setStatus('sent');
        form.reset();
      } else {
        console.error('Web3Forms error:', result);
        setStatus('error');
      }
    } catch (error) {
      console.error('Contact form submit failed:', error);
      setStatus('error');
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <Reveal>
            <div>
              <span className="eyebrow">04 / Your turn</span>
              <h2 className="contact-title">
                Say
                <br />
                <span>hello.</span>
              </h2>
              <p className="contact-copy">
                Have a new hospitality idea, a partnership to explore, or a team and operation
                ready for its next chapter? I would like to hear about it.
              </p>
              <a
                className="mail-link"
                href={`mailto:${content.email}`}
                data-testid="link-email"
              >
                {content.email} <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <form className="contact-form" onSubmit={submit} data-testid="form-contact">
              {status === 'sent' ? (
                <div className="form-success" data-testid="status-contact-success">
                  <Check size={17} /> Thanks — I will get back to you within two working
                  days.
                </div>
              ) : (
                <>
                  <div className="field">
                    <label htmlFor="contact-name">Your name</label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      placeholder="Your name"
                      data-testid="input-contact-name"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-email">Email address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      data-testid="input-contact-email"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-message">What are you working on?</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      placeholder="A little context goes a long way..."
                      data-testid="input-contact-message"
                    />
                  </div>
                  <button
                    className="button button-primary"
                    type="submit"
                    data-testid="button-send-message"
                  >
                    Send message <ArrowUpRight size={15} />
                  </button>
                </>
              )}
            </form>
          </Reveal>
        </div>
        <footer className="footer">
          <span>© 2025 GenZ Manager. Business and Hospitality, with intent.</span>
          <div className="socials">
            {content.socials.map((social) => (
              <a
                className="social-link"
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                key={social.label}
                data-testid={`link-social-${social.label.toLowerCase().replaceAll(' ', '-')}`}
              >
                {social.label}
              </a>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}

function useCalendlyScript() {
  useEffect(() => {
    if (document.getElementById('calendly-widget-script')) return;
    const script = document.createElement('script');
    script.id = 'calendly-widget-script';
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);
}

const CALENDLY_URL = 'https://calendly.com/nmesomaagu';

function CallModal({ onClose }: { onClose: () => void }) {
  const [confirmed, setConfirmed] = useState(false);
  useCalendlyScript();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  // Listen for Calendly's postMessage events to detect a real booking
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://calendly.com') return;
      if (e.data?.event === 'calendly.event_scheduled') {
        setConfirmed(true);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(event) => {
          if (event.currentTarget === event.target) onClose();
        }}
      >
        <motion.div
          className={`modal ${confirmed ? '' : 'modal-calendly'}`}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="call-modal-title"
        >
          <div className="modal-top">
            <div>
              <span className="eyebrow">A low-pressure first step</span>
              <h2 id="call-modal-title">
                Let’s find
                <br />a good time.
              </h2>
            </div>
            <button
              className="close-button"
              onClick={onClose}
              aria-label="Close booking dialog"
              data-testid="button-close-modal"
            >
              <X size={18} />
            </button>
          </div>
          {confirmed ? (
            <div className="modal-confirmed">
              <Check size={25} color="var(--signal-dark)" />
              <p>
                <strong>That is on the calendar.</strong>
                <br />You'll get a confirmation email from Calendly — I'll follow up personally before we talk.
              </p>
            </div>
          ) : (
            <>
              <br />
              <p>Pick a time below — you'll get a real calendar invite instantly.</p>
              <div
                className="calendly-inline-widget"
                data-url={CALENDLY_URL}
                style={{ minWidth: '280px', height: '650px' }}
                data-testid="calendly-widget"
              />
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}


function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="portfolio-shell">
      <Header onBookCall={() => setModalOpen(true)} />
      <main>
        <Hero onBookCall={() => setModalOpen(true)} />
        <About />
        <EducationGroup />
        <Experience />
        <VideoSection />
        <Awards />
        <Articles />
        <Testimonials />
        <Contact />
      </main>
      {modalOpen && <CallModal onClose={() => setModalOpen(false)} />}
    </div>
  );
}


function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

// const PRELOADER_KEY = 'preloader-seen';

// const hasSeenPreloader = () => {
//   try {
//     return sessionStorage.getItem(PRELOADER_KEY) === '1';
//   } catch {
//     return false;
//   }
// };

function usePreloadProgress(minMs: number) {
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    let raf = 0;
    let finishTimer: number | undefined;
    let assetsReady = false;
    const start = performance.now();

    const pageLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) =>
          window.addEventListener('load', () => resolve(), { once: true })
        );
    const fontsReady = document.fonts?.ready?.then(() => undefined) ?? Promise.resolve();
    const heroReady = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = portraitImage;
    });
    const safetyTimeout = new Promise<void>((resolve) => window.setTimeout(resolve, 8000));

    Promise.race([Promise.all([pageLoaded, fontsReady, heroReady]), safetyTimeout]).then(
      () => {
        assetsReady = true;
      }
    );

    const tick = (now: number) => {
      const timeProgress = Math.min((now - start) / minMs, 1) * 100;
      // hold at 92% until the real assets are ready
      const target = assetsReady ? timeProgress : Math.min(timeProgress, 92);
      setProgress((p) => Math.max(p, target));

      if (assetsReady && timeProgress >= 100) {
        finishTimer = window.setTimeout(() => setComplete(true), 400);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(finishTimer);
    };
  }, [minMs]);

  return { progress, complete };
}

const WORDMARK = 'GENZ MANAGER'.split('');
const EASE = [0.76, 0, 0.24, 1] as const;

function Preloader({ onFinish }: { onFinish: () => void }) {
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { progress, complete } = usePreloadProgress(reduceMotion ? 500 : 2200);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (complete) onFinish();
  }, [complete, onFinish]);

  return (
    <motion.div
      className="pl-root"
      role="status"
      aria-live="polite"
      aria-label="Loading"
      exit={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div className="pl-panel pl-top" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: EASE }} />
      <motion.div className="pl-panel pl-bottom" exit={{ y: '100%' }} transition={{ duration: 0.9, ease: EASE }} />

      <motion.div className="pl-content" exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.5 }}>
        <motion.span
          className="pl-mark"
          aria-hidden="true"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        <div className="pl-word" aria-hidden="true">
          {WORDMARK.map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.25 + i * 0.05, duration: 0.7, ease: EASE }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <motion.div className="pl-foot" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
        <span className="pl-tag">Managing hospitality with intent</span>
        <span className="pl-count">
          {Math.round(progress)}
          <small>%</small>
        </span>
      </motion.div>

      <motion.div className="pl-bar" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
        <i style={{ transform: `scaleX(${progress / 100})` }} />
      </motion.div>
    </motion.div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const finish = useCallback(() => setLoading(false), []);

  return (
    <LoadingContext.Provider value={loading}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
        </TooltipProvider>
      </QueryClientProvider>
      <AnimatePresence>{loading && <Preloader onFinish={finish} />}</AnimatePresence>
    </LoadingContext.Provider>
  );
}

export default App;