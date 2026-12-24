import React, { useState } from 'react';
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  BrainCircuit, Database, Globe, GraduationCap, Sparkles,
  Terminal, ChevronDown
} from 'lucide-react';

// Add your real public email, GitHub, LinkedIn, and portrait photo when ready.
const PROFILE = {
  email: '',
  githubUrl: 'https://github.com/kondurumanisaikumarr-debug',
  linkedinUrl: '',
  photoSrc: '',
};

const projects = [
  {
    number: '01',
    title: 'Smartphone Price Prediction',
    category: 'MACHINE LEARNING',
    description:
      'A regression project that estimates smartphone prices using product features such as RAM, storage and other specifications.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'EDA'],
    result: 'Model evaluation: R² around 94% on the reported experiment',
    link: '',
  },
  {
    number: '02',
    title: 'PhishGuard Gmail',
    category: 'CYBERSECURITY · NLP',
    description:
      'A student project exploring phishing email detection and helping users identify suspicious email content.',
    tags: ['Python', 'NLP', 'Machine Learning', 'Streamlit'],
    result: 'Email-risk analysis prototype',
    link: '',
  },
  {
    number: '03',
    title: 'Jarvis AI',
    category: 'VOICE ASSISTANT',
    description:
      'A personal voice-assistant project experimenting with wake-word detection, speech recognition and spoken responses.',
    tags: ['Python', 'OpenWakeWord', 'Faster-Whisper', 'pyttsx3'],
    result: 'Voice interaction prototype',
    link: 'https://github.com/kondurumanisaikumarr-debug/jarvis-ai',
  },
  {
    number: '04',
    title: 'Student Management System',
    category: 'APPLICATION DEVELOPMENT',
    description:
      'A student-focused application concept for organizing and managing student information.',
    tags: ['Programming', 'Database', 'CRUD'],
    result: 'Academic project',
    link: '',
  },
  {
    number: '05',
    title: 'Steel Quality Prediction',
    category: 'DATA SCIENCE',
    description:
      'A data science project idea focused on exploring manufacturing data and predicting product quality.',
    tags: ['Python', 'Pandas', 'Machine Learning'],
    result: 'Exploratory / learning project',
    link: '',
  },
];

const skillGroups = [
  { icon: Code2, title: 'Programming', skills: ['Python', 'Java', 'C'] },
  { icon: BrainCircuit, title: 'AI & Machine Learning', skills: ['Machine Learning', 'NLP', 'Data Analysis', 'Scikit-learn'] },
  { icon: Globe, title: 'Web Development', skills: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { icon: Database, title: 'Tools & Data', skills: ['Pandas', 'NumPy', 'SQL', 'Git basics'] },
];

const navItems = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const showPhoto = Boolean(PROFILE.photoSrc) && !photoError;

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">M</span>
          <span>MANI<span className="brand-dot">.</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> OPEN TO INTERNSHIPS &amp; PLACEMENT OPPORTUNITIES
            </div>
            <p className="hero-kicker">Hello, I&apos;m</p>
            <h1>Konduru Mani<br /><span>Sai Kumar Reddy.</span></h1>
            <h2 className="hero-role">Aspiring <span>AI/ML Engineer</span></h2>
            <p className="hero-description">
              I’m a B.Tech Artificial Intelligence &amp; Machine Learning student who enjoys building
              practical projects, exploring intelligent systems and turning ideas into useful applications.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button button-ghost" href="#contact">
                Get in touch <Mail size={16} />
              </a>
            </div>
            <div className="hero-socials">
              {PROFILE.githubUrl && (
                <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github />
                </a>
              )}
              {PROFILE.linkedinUrl && (
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin />
                </a>
              )}
              {(PROFILE.githubUrl || PROFILE.linkedinUrl) && <span className="social-line" />}
              <span className="muted-small">Based in Kavali, Andhra Pradesh, India</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-a" aria-hidden="true" />
            <div className="visual-orbit orbit-b" aria-hidden="true" />
            <div className="photo-frame">
              {showPhoto ? (
                <img
                  src={PROFILE.photoSrc}
                  alt="Portrait of Konduru Mani Sai Kumar Reddy"
                  loading="eager"
                  decoding="async"
                  onError={() => setPhotoError(true)}
                />
              ) : (
                <div className="photo-placeholder">
                  <div className="placeholder-icon"><span>MS</span></div>
                  <strong>Mani Sai Kumar Reddy</strong>
                  <small>B.Tech AI &amp; ML · PBR VITS College</small>
                </div>
              )}
              <div className="photo-caption">
                <span className="caption-pulse" /> BUILDING. LEARNING. IMPROVING.
              </div>
            </div>
            <div className="float-card float-card-top">
              <BrainCircuit size={19} />
              <span><b>AI &amp; ML</b><small>Curious builder</small></span>
            </div>
            <div className="float-card float-card-bottom">
              <Terminal size={19} />
              <span><b>Code to create</b><small>One project at a time</small></span>
            </div>
            <div className="visual-label">PORTFOLIO / 2026</div>
          </div>

          <a href="#about" className="scroll-cue">
            <span>SCROLL TO EXPLORE</span>
            <ChevronDown size={16} />
          </a>
        </section>

        <section className="intro-strip" aria-label="Core focus areas">
          <div className="strip-inner">
            <span>PYTHON</span><i />
            <span>MACHINE LEARNING</span><i />
            <span>DATA SCIENCE</span><i />
            <span>REACT</span><i />
            <span>PROBLEM SOLVING</span>
          </div>
        </section>

        <section className="section section-wrap" id="about">
          <div className="section-heading">
            <p className="section-index">01 / ABOUT ME</p>
            <h2>Curiosity into<br /><span>capability.</span></h2>
          </div>
          <div className="about-content">
            <p className="about-lead">
              I’m currently pursuing my B.Tech in Artificial Intelligence &amp; Machine Learning at PBR VITS College, Kavali.
            </p>
            <p className="body-copy">
              I’m strengthening my foundations in programming, machine learning and web development through coursework and
              hands-on projects. I enjoy learning by building, solving problems and understanding how technology can make
              everyday tasks easier.
            </p>
            <div className="about-facts">
              <div><span>01</span><b>Learn continuously</b></div>
              <div><span>02</span><b>Build practical projects</b></div>
              <div><span>03</span><b>Grow as an engineer</b></div>
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="skills">
          <div className="section-heading">
            <p className="section-index">02 / TOOLKIT</p>
            <h2>Skills &amp; <span>technologies.</span></h2>
            <p className="heading-note">Technologies I&apos;m learning and using in my academic and personal projects.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map(({ icon: Icon, title, skills }, i) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-top">
                  <span className="skill-icon"><Icon size={21} /></span>
                  <span className="skill-count">0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <div className="skill-tags">
                  {skills.map((s) => <span key={s}>{s}</span>)}
                </div>
              </article>
            ))}
          </div>
          <div className="soft-skills">
            <span>ALSO BRINGING</span>
            <b>Communication</b>
            <b>Problem solving</b>
            <b>Teamwork</b>
            <b>Adaptability</b>
          </div>
        </section>

        <section className="section section-wrap projects-section" id="projects">
          <div className="section-heading project-heading">
            <div>
              <p className="section-index">03 / SELECTED WORK</p>
              <h2>Projects that<br /><span>make ideas real.</span></h2>
            </div>
            <p className="heading-note">
              A selection of academic and personal projects focused on machine learning, NLP, and software development.
            </p>
          </div>
          <div className="projects-list">
            {projects.map((p) => (
              <article className="project-row" key={p.number}>
                <div className="project-number">/{p.number}</div>
                <div className="project-main">
                  <p className="project-category">{p.category}</p>
                  <h3>{p.title}</h3>
                  <p className="project-description">{p.description}</p>
                  <div className="project-tags">
                    {p.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  <p className="project-result"><Sparkles size={14} />{p.result}</p>
                </div>
                <div className="project-link">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title}`}>
                      <ArrowUpRight />
                    </a>
                  ) : (
                    <span className="private-link" title="Repository link coming soon" aria-label="Repository link coming soon">
                      <Github />
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-wrap education-section" id="education">
          <div className="section-heading">
            <p className="section-index">04 / EDUCATION</p>
            <h2>The learning<br /><span>journey.</span></h2>
          </div>
          <div className="education-card">
            <div className="edu-icon"><GraduationCap size={27} /></div>
            <div className="edu-details">
              <p className="project-category">2024 — 2028 · CURRENTLY PURSUING</p>
              <h3>Bachelor of Technology</h3>
              <p className="edu-branch">Artificial Intelligence &amp; Machine Learning</p>
              <p className="body-copy">PBR VITS College, Kavali, Andhra Pradesh</p>
            </div>
            <div className="cgpa"><strong>7.0</strong><span>CGPA</span></div>
          </div>
        </section>

        <section className="section section-wrap contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" aria-hidden="true" />
            <p className="section-index">05 / CONTACT</p>
            <h2>Have an opportunity?<br /><span>Let&apos;s connect.</span></h2>
            <p className="contact-copy">
              I&apos;m interested in learning opportunities, internships and entry-level roles where I can contribute,
              learn and grow.
            </p>
            <div className="contact-actions">
              {PROFILE.email && (
                <a className="button button-primary" href={`mailto:${PROFILE.email}`}>
                  Email me <Mail size={17} />
                </a>
              )}
              {PROFILE.linkedinUrl && (
                <a className="button button-ghost" href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn <ArrowUpRight size={17} />
                </a>
              )}
              {!PROFILE.email && !PROFILE.linkedinUrl && (
                <a className="button button-primary" href="#projects">
                  Explore my projects <ArrowUpRight size={17} />
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">M</span>
          <span>MANI<span className="brand-dot">.</span></span>
        </a>
        <p>Designed &amp; built with curiosity. © 2026 Konduru Mani Sai Kumar Reddy</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
