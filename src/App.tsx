import { useRef, useState } from 'react';
import { BackgroundGrid } from './components/layout/BackgroundGrid';
import { TopTelemetryBar } from './components/layout/TopTelemetryBar';
import { navItems } from './data/navigation';
import { BottomCliBar, type CliOutput } from './components/layout/BottomCliBar';
import { RouteOverlay } from './components/layout/RouteOverlay';
import { HeroSection } from './components/hero/HeroSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { PhilosophySection } from './components/philosophy/PhilosophySection';
import { ContactSection } from './components/contact/ContactSection';
import { PageBuilderModal } from './components/projects/PageBuilderModal';
import { ResumePreviewModal } from './components/ui/ResumePreviewModal';
import { soundFx } from './utils/sound';

const LINKEDIN_URL = 'https://www.linkedin.com/in/venkadesh-s-sakthivel/';
const GITHUB_URL = 'https://github.com/S-Venkadesh';
const LEETCODE_URL = 'https://leetcode.com/u/Venkadesh_S/';

// Section commands and their aliases
const sectionCommands: Record<string, string> = {
  about: 'hero', home: 'hero', top: 'hero', hero: 'hero',
  stack: 'skills', skills: 'skills', diagnostics: 'skills', matrix: 'skills', ai: 'skills',
  projects: 'projects', missions: 'projects', mission_log: 'projects', proj: 'projects',
  experience: 'experience', exp: 'experience', career: 'experience',
  engineering: 'philosophy', philosophy: 'philosophy', values: 'philosophy',
  contact: 'contact', comms: 'contact',
};

const helpOutput: CliOutput['lines'] = [
  { text: 'AVAILABLE COMMANDS', tone: 'accent' },
  { text: '' },
  { text: '  about        who I am' },
  { text: '  stack        skills & tooling' },
  { text: '  projects     mission log / case studies' },
  { text: '  experience   career timeline' },
  { text: '  engineering  principles & process' },
  { text: '  contact      open a transmission' },
  { text: '  resume       view the CV' },
  { text: '  github       open GitHub' },
  { text: '  linkedin     open LinkedIn' },
  { text: '  leetcode     open LeetCode' },
  { text: '  demo         launch the grid layout demo' },
  { text: '  sound on|off interface sounds' },
  { text: '  clear        clear this output' },
  { text: '' },
  { text: 'Tip: use ↑ / ↓ for command history.', tone: 'muted' },
];

export function App() {
  const [isResumePreviewOpen, setIsResumePreviewOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isGridModalOpen, setIsGridModalOpen] = useState(false);
  const [cliStatusMessage, setCliStatusMessage] = useState('SYS_READY // AWAITING DIRECTIVES');
  const [cliOutput, setCliOutput] = useState<CliOutput | null>(null);
  const [route, setRoute] = useState<{ label: string; key: number } | null>(null);
  const routeTimer = useRef<number | undefined>(undefined);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });

    const label = navItems.find((item) => item.id === sectionId)?.label ?? sectionId.toUpperCase();
    setRoute({ label, key: Date.now() });
    window.clearTimeout(routeTimer.current);
    routeTimer.current = window.setTimeout(() => setRoute(null), 900);
  };

  const print = (command: string, lines: CliOutput['lines']) => setCliOutput({ command, lines });

  const handleViewResume = () => {
    setIsResumePreviewOpen(true);
  };

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase().replace(/\s+/g, ' ');

    const section = sectionCommands[cleanCmd];
    if (section) {
      const label = navItems.find((item) => item.id === section)?.label ?? section.toUpperCase();
      setCliStatusMessage(`NAVIGATING: /${label}`);
      setCliOutput(null);
      scrollToSection(section);
      return;
    }

    if (cleanCmd.startsWith('sudo hire')) {
      soundFx.playGlitch();
      setCliStatusMessage('ACCESS_DENIED');
      print(cmd, [
        { text: 'ACCESS_DENIED', tone: 'error' },
        { text: '' },
        { text: 'Recruiter authorization required.' },
        { text: '→ CONTACT SYSTEM ADMIN (type "contact")', tone: 'accent' },
      ]);
      return;
    }

    if (cleanCmd.startsWith('sudo')) {
      soundFx.playGlitch();
      print(cmd, [{ text: 'Permission denied. This incident will be reported to MINE', tone: 'error' }]);
      return;
    }

    switch (cleanCmd) {
      case 'help':
        soundFx.playBeep();
        setCliStatusMessage('SYS_READY // HELP LOADED');
        print(cmd, helpOutput);
        break;

      case 'whoami':
        print(cmd, [
          { text: 'VENKADESH S.', tone: 'accent' },
          { text: 'Senior Frontend Engineer · 5+ years · React, TypeScript, real-time UI, accessibility' },
        ]);
        break;

      case 'resume':
      case 'cv':
        soundFx.playBeep();
        handleViewResume();
        setCliStatusMessage('OPENING: RESUME PREVIEW');
        print(cmd, [{ text: 'Viewing VENKADESH-FE-RESUME.pdf', tone: 'success' }]);
        break;

      case 'github':
      case 'linkedin':
      case 'leetcode': {
        const url = cleanCmd === 'github'
          ? GITHUB_URL
          : cleanCmd === 'linkedin'
            ? LINKEDIN_URL
            : LEETCODE_URL;
        window.open(url, '_blank', 'noopener,noreferrer');
        setCliStatusMessage(`OPENING: ${cleanCmd.toUpperCase()}`);
        print(cmd, [{ text: `Opening ${url}`, tone: 'success' }]);
        break;
      }

      case 'demo':
      case 'grid':
        setCliStatusMessage('LAUNCHING: GRID_LAYOUT_DEMO');
        setIsGridModalOpen(true);
        break;

      case 'sound on':
        soundFx.setMuted(false);
        soundFx.playPowerUp();
        setCliStatusMessage('AUDIO: ON');
        break;

      case 'sound off':
        soundFx.setMuted(true);
        setCliStatusMessage('AUDIO: MUTED');
        break;

      case 'clear':
        setCliOutput(null);
        setCliStatusMessage('SYS_READY // BUFFER CLEARED');
        break;

      default:
        soundFx.playGlitch();
        setCliStatusMessage('COMMAND UNRECOGNIZED');
        print(cmd, [
          { text: `command not found: ${cmd}`, tone: 'error' },
          { text: 'Type "help" for available commands.', tone: 'muted' },
        ]);
        break;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-200 selection:bg-[#00F0FF]/30 selection:text-[#00F0FF]">
      <BackgroundGrid />

      <TopTelemetryBar onNavClick={scrollToSection} />
      <RouteOverlay route={route} />

      <main className="relative z-10">
        <HeroSection
          onContactClick={() => setIsContactModalOpen(true)}
          onViewResume={handleViewResume}
          onScrollNext={() => scrollToSection('skills')}
        />

        {/* 01: System Diagnostics (Stack) */}
        <SkillsSection />

        {/* 02: Mission Log (Projects) */}
        <ProjectsSection />

        {/* 03: Career Protocol (Experience) */}
        <ExperienceSection />

        {/* 04: Engineering Core (Principles) */}
        <PhilosophySection />

        {/* 05: Transmission (Contact) */}
        <ContactSection
          isContactModalOpen={isContactModalOpen}
          setIsContactModalOpen={setIsContactModalOpen}
          onViewResume={handleViewResume}
        />
      </main>

      <BottomCliBar
        onExecuteCommand={handleCommand}
        onDismissOutput={() => setCliOutput(null)}
        statusMessage={cliStatusMessage}
        output={cliOutput}
      />

      <ResumePreviewModal
        isOpen={isResumePreviewOpen}
        onClose={() => setIsResumePreviewOpen(false)}
      />

      <PageBuilderModal
        isOpen={isGridModalOpen}
        onClose={() => setIsGridModalOpen(false)}
      />
    </div>
  );
}

export default App;
