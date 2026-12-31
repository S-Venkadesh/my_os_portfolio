import { useEffect, useRef, useState } from 'react';
import type { ComponentType, CSSProperties, FormEvent, ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  ExternalLink,
  FileText,
  Leaf,
  Mail,
  MapPin,
  Moon,
  Send,
  Sparkles as SparklesIcon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { achievementsData, missionsData } from '../../data/experienceData';
import { coreValues, frameworkSteps } from '../../data/philosophyData';
import { projectsData, type Project } from '../../data/projectsData';
import { skillsData } from '../../data/skillsData';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { ResumePreviewModal } from '../ui/ResumePreviewModal';
import { soundFx } from '../../utils/sound';

const socials: { label: string; href: string; icon: ComponentType<{ className?: string }>; tone: string }[] = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/venkadesh-s-sakthivel/', icon: LinkedinIcon, tone: 'blue' },
  { label: 'GITHUB', href: 'https://github.com/S-Venkadesh', icon: GithubIcon, tone: 'green' },
  { label: 'LEETCODE', href: 'https://leetcode.com/u/Venkadesh_S/', icon: Code2, tone: 'ochre' },
];
const fireflyPositions: [number, number, number, number][] = [
  [8, 22, 0.2, 3.2], [18, 70, 2.1, 4.8], [31, 40, 1.4, 3.5], [44, 79, 3.4, 5.2], [58, 27, 1.8, 3.3],
  [69, 62, 0.9, 4.7], [78, 34, 2.8, 3.4], [88, 72, 1.1, 5.1], [95, 18, 3.7, 3.1], [53, 87, 2.5, 4.5],
];

interface NatureSceneProps {
  id: string;
  image: string;
  className?: string;
  children: ReactNode;
}

function NatureScene({ id, image, className = '', children }: NatureSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <motion.section ref={sectionRef} id={id} className={`nature-scene ${className}`}>
      <motion.div
        aria-hidden="true"
        className="scene-art"
        style={{ backgroundImage: `url("${image}")`, y: imageY }}
      />
      <div className="scene-wash" aria-hidden="true" />
      <div className="scene-night-shade" aria-hidden="true" />
      {children}
    </motion.section>
  );
}

function SceneTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="scene-title">
      <p className="eyebrow"><Leaf size={15} /> {eyebrow}</p>
      <h2>{title}</h2>
      <p className="scene-description">{description}</p>
    </div>
  );
}

function AmbientParticles({ isNight }: { isNight: boolean }) {
  return (
    <div className={`ambient-particles ${isNight ? 'is-night' : 'is-day'}`} aria-hidden="true">
      {fireflyPositions.map(([left, top, delay, size], index) => (
        <span key={index} className={isNight ? 'firefly' : 'pollen'} style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s`, '--particle-size': `${size}px` } as CSSProperties} />
      ))}
    </div>
  );
}

function NatureNav({ isNight, isMuted, onToggleTheme, onToggleSound, onScroll }: { isNight: boolean; isMuted: boolean; onToggleTheme: () => void; onToggleSound: () => void; onScroll: (id: string) => void }) {
  const nav = [
    ['ABOUT', 'about'], ['STACK', 'skills'], ['PROJECTS', 'projects'],
    ['EXPERIENCE', 'experience'], ['ENGINEERING', 'engineering'], ['CONTACT', 'contact'],
  ];
  return (
    <header className="nature-header">
      <a href="#hero" className="nature-brand" onClick={(event) => { event.preventDefault(); onScroll('hero'); }}>
        <span className="brand-leaf"><Leaf size={20} /></span>
        <span><strong>Venkadesh S.</strong><small>FRONTEND ENGINEER</small></span>
      </a>
      <nav className="nature-nav" aria-label="Main navigation">
        {nav.map(([label, id]) => (
          <button key={id} className="nature-nav-link" onClick={() => onScroll(id)}>{label}</button>
        ))}
      </nav>
      <button
        type="button"
        className={`theme-medallion sound-medallion ${isMuted ? 'is-muted' : ''}`}
        onClick={onToggleSound}
        aria-label={isMuted ? 'Unmute portfolio sounds' : 'Mute portfolio sounds'}
        aria-pressed={!isMuted}
        title={isMuted ? 'Unmute sounds' : 'Mute sounds'}
      >
        <span className="medallion-face">{isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}</span>
      </button>
      <button
        type="button"
        className="theme-medallion"
        onClick={onToggleTheme}
        aria-label={isNight ? 'Switch to daytime painting' : 'Switch to moonlit painting'}
        aria-pressed={isNight}
        title={isNight ? 'Switch to day' : 'Switch to night'}
      >
        <span className="medallion-face">{isNight ? <Moon size={19} /> : <Sun size={19} />}</span>
      </button>
    </header>
  );
}

function SocialButtons() {
  return (
    <div className="social-buttons">
      {socials.map(({ label, href, icon: Icon, tone }) => (
        <a key={label} className={`nature-button social-button wood-${tone}`} href={href} target="_blank" rel="noopener noreferrer">
        <Icon className="nature-social-icon" /> <span>{label}</span>
        </a>
      ))}
    </div>
  );
}

function Hero({ reducedMotion, onViewResume, onContact }: { reducedMotion: boolean; onViewResume: () => void; onContact: () => void }) {
  return (
    <NatureScene id="hero" image="/nature-hero-day.jpg" className="hero-scene">
      <div className={`warm-light warm-light-hero ${reducedMotion ? 'is-still' : ''}`} aria-hidden="true" />
      <div className="hero-layout nature-container">
        <motion.article className="parchment-card hero-card" initial={reducedMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: 'easeOut' }}>
          <p className="eyebrow"><Leaf size={15} /> A FRONTEND ENGINEER’S FIELD NOTES</p>
          <h1>VENKADESH S.</h1>
          <p className="hero-role">SENIOR FRONTEND ENGINEER</p>
          <p className="wood-plaque">I build scalable product experiences that are fast, accessible &amp; reliable.</p>
          <p className="hero-copy">5+ years building enterprise SaaS products with React, TypeScript and modern frontend architecture. Focused on complex UI systems, real-time experiences, accessibility and AI-assisted engineering.</p>
          <div className="hero-actions">
            <button className="nature-button wood-teal" onClick={onViewResume}><FileText size={18} /> [VIEW_CV]</button>
            <button className="nature-button wood-clay" onClick={onContact}><Mail size={18} /> [CONTACT]</button>
          </div>
          <SocialButtons />
        </motion.article>
      </div>
      <div className="hero-bottom nature-container">
        <div><strong>EXPERIENCE</strong><span>5+ YEARS</span></div>
        <p><span>Scroll to explore the nature trail</span><ArrowDown size={16} /></p>
        <div><strong>SPECIALIZATION</strong><span>FRONTEND / REAL-TIME / A11Y</span></div>
      </div>
    </NatureScene>
  );
}

function AboutSection() {
  const [selectedValue, setSelectedValue] = useState(0);
  const value = coreValues[selectedValue] ?? coreValues[0];

  return (
    <NatureScene id="about" image="/nature-river-day.jpg" className="about-scene">
      <div className="nature-container section-layout about-layout">
        <motion.article className="parchment-card story-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
          <SceneTitle eyebrow="A NOTE FROM THE TRAIL" title="About me" description="A little about the person behind the interfaces." />
          <p>I’m a frontend engineer who enjoys making complex product ideas feel clear, human and easy to use. My work spans customer-facing chat, low-code builders, design systems and real-time experiences.</p>
          <p>Outside the code, I’m drawn to calm, thoughtful details—the same things I try to bring to the products I build.</p>
          <div className="about-signoff"><MapPin size={17} /><span>Chennai, India</span><span className="signoff-dot">·</span><span>Available for new challenges</span></div>
          <p className="stepping-label">Choose a stepping stone to find a value I return to.</p>
          <div className="stepping-stones" role="group" aria-label="Core values">
            {coreValues.slice(0, 3).map((item, index) => (
              <button key={item.codename} className={`stepping-stone ${selectedValue === index ? 'is-selected' : ''}`} onClick={() => setSelectedValue(index)} aria-pressed={selectedValue === index}>
                {item.title}
              </button>
            ))}
          </div>
          {value && <AnimatePresence mode="wait"><motion.p key={value.codename} className="river-value" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{value.summary}</motion.p></AnimatePresence>}
        </motion.article>
        <div className="river-note" aria-hidden="true"><BookOpen size={19} /><span>Keep a little room for curiosity.</span></div>
      </div>
    </NatureScene>
  );
}

function SkillsSection() {
  const [selected, setSelected] = useState(skillsData[0]?.id ?? 'frontend');
  const category = skillsData.find((item) => item.id === selected) ?? skillsData[0];
  return (
    <NatureScene id="skills" image="/nature-treehouse-day.jpg" className="skills-scene">
      <div className="nature-container section-layout">
        <SceneTitle eyebrow="THE TREEHOUSE WORKBENCH" title="Stack & tools" description="A practical toolkit for building calm, resilient product experiences." />
        <div className="skill-workbench">
          <div className="skill-shelf" role="tablist" aria-label="Skill categories">
            {skillsData.map((item, index) => (
              <button
                key={item.id}
                className={`nature-button skill-tab ${selected === item.id ? 'is-selected' : ''}`}
                role="tab"
                aria-selected={selected === item.id}
                onClick={() => setSelected(item.id)}
              >
                <span className="skill-tab-number">0{index + 1}</span>{item.name}
              </button>
            ))}
          </div>
          {category && (
            <AnimatePresence mode="wait">
              <motion.article key={category.id} className="parchment-card skill-detail" role="tabpanel" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.22 }}>
                <div className="skill-detail-top"><p className="eyebrow"><SparklesIcon size={15} /> {category.code}</p><span className="skill-meter">{category.telemetryPercent}%</span></div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <div className="skill-jars">
                  {category.skills.map((skill) => (
                    <div className="skill-jar" key={skill.name}>
                      <span className="skill-jar-name">{skill.name}</span>
                      <span className="skill-jar-level">{skill.level}</span>
                    </div>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          )}
        </div>
      </div>
    </NatureScene>
  );
}

function ProjectCardNature({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <motion.article className="parchment-card project-card" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.35 }}>
      <div className="project-card-heading"><span className="eyebrow">{project.mission}</span><span className="project-category">{project.category === 'PERSONAL' ? 'PERSONAL BUILD' : project.org}</span></div>
      <h3>{project.title}</h3>
      <p className="project-meta">{project.org} <span>·</span> {project.role}</p>
      <p className="project-summary">{project.summary}</p>
      <div className="project-tags">{project.focus.slice(0, 3).map((focus) => <span key={focus}>{focus}</span>)}</div>
      <p className="project-result"><SparklesIcon size={15} /> {project.result}</p>
      <div className="project-actions">
        <button className="nature-button wood-teal" onClick={() => onOpen(project)}>VIEW STORY <ArrowRight size={15} /></button>
        {project.liveUrl && <a className="nature-button wood-green" href={project.liveUrl} target="_blank" rel="noopener noreferrer">LIVE PROJECT <ExternalLink size={15} /></a>}
      </div>
    </motion.article>
  );
}

function ProjectStoryModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="nature-modal-backdrop" role="presentation" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="parchment-card nature-modal project-story-modal" role="dialog" aria-modal="true" aria-label={`${project.title} project story`} onClick={(event) => event.stopPropagation()} initial={{ y: 18, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: 0.98 }}>
            <button className="modal-close nature-button wood-paper" aria-label="Close project story" onClick={onClose}><X size={18} /></button>
            <p className="eyebrow">{project.codename} · {project.org}</p>
            <h2>{project.title}</h2>
            <section><h3>The challenge</h3><p>{project.problem}</p></section>
            <section><h3>How I approached it</h3><ul>{project.approach.map((step) => <li key={step}>{step}</li>)}</ul></section>
            <section><h3>What changed</h3><p>{project.result}</p></section>
            {project.liveUrl && <a className="nature-button wood-green" href={project.liveUrl} target="_blank" rel="noopener noreferrer">OPEN LIVE PROJECT <ExternalLink size={15} /></a>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProjectsSection() {
  const [filter, setFilter] = useState<'ALL' | 'PERSONAL' | 'WORK'>('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const filtered = projectsData.filter((project) => filter === 'ALL' || (filter === 'PERSONAL' ? project.org === 'Personal Project' : project.org !== 'Personal Project'));
  return (
    <NatureScene id="projects" image="/nature-meadow-day.jpg" className="projects-scene">
      <div className="nature-container section-layout">
        <SceneTitle eyebrow="THE MEADOW GALLERY" title="Selected projects" description="Production work and personal builds, gathered along the trail." />
        <div className="project-filters" role="group" aria-label="Filter projects">
          {(['ALL', 'WORK', 'PERSONAL'] as const).map((value) => (
            <button key={value} className={`nature-button wood-paper ${filter === value ? 'is-active' : ''}`} onClick={() => setFilter(value)}>{value === 'ALL' ? 'All work' : value === 'WORK' ? 'Production' : 'Personal projects'}</button>
          ))}
        </div>
        <div className="nature-project-grid">
          {filtered.map((project) => <ProjectCardNature key={project.id} project={project} onOpen={setActiveProject} />)}
        </div>
      </div>
      <ProjectStoryModal project={activeProject} onClose={() => setActiveProject(null)} />
    </NatureScene>
  );
}

function ExperienceSection() {
  const [activeId, setActiveId] = useState(missionsData[0]?.id ?? '');
  const active = missionsData.find((item) => item.id === activeId) ?? missionsData[0];
  return (
    <NatureScene id="experience" image="/nature-meadow-day.jpg" className="experience-scene">
      <div className="nature-container section-layout">
        <SceneTitle eyebrow="MILESTONES ALONG THE MEADOW" title="Experience" description="Choose a signpost to explore each chapter." />
        <div className="experience-layout">
          <div className="experience-signposts">
            {missionsData.map((mission, index) => (
              <button key={mission.id} type="button" className={`signpost-button ${activeId === mission.id ? 'is-active' : ''}`} aria-pressed={activeId === mission.id} onClick={() => setActiveId(mission.id)}>
                <span className="signpost-post" aria-hidden="true" />
                <span className="signpost-plank"><small>0{index + 1} · {mission.period}</small><strong>{mission.company}</strong><span>{mission.role}</span>{activeId === mission.id && <small className="signpost-active-label"><Check size={11} /> SELECTED</small>}</span>
              </button>
            ))}
          </div>
          {active && (
            <AnimatePresence mode="wait">
              <motion.article key={active.id} className="parchment-card experience-detail" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.25 }}>
                <p className="eyebrow"><MapPin size={15} /> {active.location} · {active.department}</p>
                <h3>{active.role}</h3>
                <p className="experience-period"><span className="selected-office-badge"><Check size={12} /> SELECTED</span>{active.company} · {active.period}</p>
                <p>{active.focusSummary}</p>
                <h4>Highlights</h4>
                <ul className="highlight-list">{active.keyWins.slice(0, 4).map((win) => <li key={win}><Check size={15} /> {win}</li>)}</ul>
                <div className="project-tags">{active.techStack.slice(0, 7).map((tech) => <span key={tech}>{tech}</span>)}</div>
              </motion.article>
            </AnimatePresence>
          )}
        </div>
        <div className="achievement-row">{achievementsData.map((award) => <div className="achievement-card" key={award.id}><span>{award.icon}</span><strong>{award.title}</strong><small>{award.issuer}</small></div>)}</div>
      </div>
    </NatureScene>
  );
}

function EngineeringSection() {
  const [step, setStep] = useState(0);
  const currentStep = frameworkSteps[step] ?? frameworkSteps[0];
  return (
    <section id="engineering" className="nature-engineering-section">
      <div className="nature-container section-layout">
        <SceneTitle eyebrow="THE PRACTICE OF MAKING" title="Engineering, with care" description="Good craft is equal parts curiosity, clarity and follow-through." />
        <div className="values-grid">{coreValues.map((value) => <article className="parchment-card value-card" key={value.codename}><span className="value-number">{value.codename}</span><h3>{value.title}</h3><p>{value.summary}</p></article>)}</div>
        <div className="framework-card parchment-card">
          <div className="framework-heading"><div><p className="eyebrow">A SMALL, REPEATABLE LOOP</p><h3>From question to shipped work</h3></div><span>01 — 06</span></div>
          <div className="framework-tabs">{frameworkSteps.map((item, index) => <button key={item.number} className={`nature-button wood-paper ${step === index ? 'is-active' : ''}`} onClick={() => setStep(index)} aria-pressed={step === index}>{item.number} {item.name}</button>)}</div>
          {currentStep && <AnimatePresence mode="wait"><motion.div key={currentStep.number} className="framework-detail" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}><h4>{currentStep.name} <span>· {currentStep.code}</span></h4><p>{currentStep.description}</p><div className="framework-output"><strong>KEY ACTION</strong><span>{currentStep.keyAction}</span><strong>DELIVERABLE</strong><span>{currentStep.tacticalOutput}</span></div></motion.div></AnimatePresence>}
        </div>
      </div>
    </section>
  );
}

function ContactModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);
  if (!isOpen) return null;

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');
    setSent(true);
    window.location.href = `mailto:venkadeshrenugadevi@gmail.com?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
  };

  return (
    <AnimatePresence>
      <motion.div className="nature-modal-backdrop" role="presentation" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div className="parchment-card nature-modal contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title" onClick={(event) => event.stopPropagation()} initial={{ y: 16, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 10, scale: 0.98 }}>
          <button className="modal-close nature-button wood-paper" aria-label="Close contact form" onClick={onClose}><X size={18} /></button>
          <p className="eyebrow"><Mail size={15} /> A NOTE ON THE TRAIL</p>
          <h2 id="contact-modal-title">Let’s talk</h2>
          {sent ? <p className="contact-sent">Your email app is opening with your note.</p> : (
            <form onSubmit={sendMessage} className="nature-contact-form">
              <label>Your name<input name="name" required autoComplete="name" /></label>
              <label>Your email<input type="email" name="email" required autoComplete="email" /></label>
              <label>Your message<textarea name="message" rows={4} required /></label>
              <button className="nature-button wood-clay" type="submit"><Send size={16} /> OPEN EMAIL DRAFT</button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ContactSection({ onOpenContact }: { onOpenContact: () => void }) {
  return (
    <NatureScene id="contact" image="/nature-lakeside-day.jpg" className="contact-scene">
      <div className="warm-light warm-light-contact" aria-hidden="true" />
      <div className="nature-container section-layout contact-layout">
        <article className="parchment-card contact-card">
          <SceneTitle eyebrow="A LETTERBOX BY THE LAKE" title="Let’s build something thoughtful." description="Have an interesting frontend problem, product idea, or opportunity? I’d love to hear about it." />
          <div className="contact-details"><a href="mailto:venkadeshrenugadevi@gmail.com"><Mail size={17} /> venkadeshrenugadevi@gmail.com</a><span><MapPin size={17} /> Chennai, India</span></div>
          <div className="contact-actions"><button className="nature-button wood-clay" onClick={onOpenContact}><Mail size={17} /> WRITE A NOTE</button><button className="nature-button wood-teal" onClick={() => window.location.href = 'mailto:venkadeshrenugadevi@gmail.com'}>EMAIL DIRECTLY <ArrowRight size={16} /></button></div>
          <SocialButtons />
        </article>
      </div>
      <footer className="nature-footer nature-container"><span>Designed &amp; built with care by Venkadesh S.</span><span>React · TypeScript · a little forest magic</span></footer>
    </NatureScene>
  );
}

export default function NaturePortfolio() {
  const [isNight, setIsNight] = useState(false);
  const [isMuted, setIsMuted] = useState(() => soundFx.getMuted());
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const reducedMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.001 });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  useEffect(() => {
    document.documentElement.dataset.theme = isNight ? 'night' : 'day';
    return () => { delete document.documentElement.dataset.theme; };
  }, [isNight]);

  useEffect(() => {
    const interactive = 'button:not([disabled]), a[href], [role="tab"]';
    const playHover = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const target = (event.target as Element | null)?.closest(interactive);
      if (!target) return;
      const from = event.relatedTarget;
      if (!(from instanceof Node) || !target.contains(from)) soundFx.playHover();
    };
    const playClick = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest(interactive)) soundFx.playClick();
    };

    document.addEventListener('pointerover', playHover, true);
    document.addEventListener('click', playClick, true);
    return () => {
      document.removeEventListener('pointerover', playHover, true);
      document.removeEventListener('click', playClick, true);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setIsLoading(false);
      return;
    }
    const timeout = window.setTimeout(() => setIsLoading(false), 720);
    return () => window.clearTimeout(timeout);
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
    <div className="nature-portfolio" data-theme={isNight ? 'night' : 'day'}>
      <AnimatePresence>
        {isLoading && <motion.div className="paint-loader" role="status" aria-live="polite" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <div className="paint-loader-art" aria-hidden="true" />
          <div className="paint-loader-copy"><Leaf size={20} /><span>Painting the path...</span></div>
        </motion.div>}
      </AnimatePresence>
      <motion.div className="trail-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <NatureNav
        isNight={isNight}
        isMuted={isMuted}
        onToggleTheme={() => setIsNight((night) => !night)}
        onToggleSound={() => setIsMuted(soundFx.toggleMute())}
        onScroll={scrollTo}
      />
      <AmbientParticles isNight={isNight} />
      <main>
        <Hero reducedMotion={reducedMotion} onViewResume={() => setIsResumeOpen(true)} onContact={() => setIsContactOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EngineeringSection />
        <ContactSection onOpenContact={() => setIsContactOpen(true)} />
      </main>
      <ResumePreviewModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <a className="back-to-top nature-button wood-paper" href="#hero" onClick={(event) => { event.preventDefault(); scrollTo('hero'); }} aria-label="Back to top"><ArrowDown size={16} /></a>
    </div>
    </MotionConfig>
  );
}
