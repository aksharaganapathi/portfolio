import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Award,
  Bot,
  BrainCircuit,
  Briefcase,
  Check,
  Clock,
  Cloud,
  Code2,
  Copy,
  Database,
  Github,
  GraduationCap,
  Languages,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Network,
  Smartphone,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

const EMAIL_USER = 'aksharaganapathi1';
const EMAIL_DOMAIN = 'gmail.com';
const EMAIL = `${EMAIL_USER}@${EMAIL_DOMAIN}`;
const GITHUB_URL = 'https://github.com/aksharaganapathi';
const LINKEDIN_URL = 'https://www.linkedin.com/in/aksharaganapathi';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const CHIP = 'rounded-full border border-line bg-page px-2.5 py-1 text-xs font-medium text-muted';
const TILE = 'grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent';

const GLANCE = [
  { icon: Briefcase, label: 'Now', value: 'Software Development Engineer at AWS', detail: 'Gen AI for AWS Glue' },
  { icon: Clock, label: 'Previously', value: 'AWS RDS · Samsung Research America' },
  { icon: GraduationCap, label: 'Education', value: 'M.S. Computer Science, UT Dallas' },
  { icon: Layers, label: 'Focus', value: 'Distributed systems · Cloud reliability · AI infrastructure' },
];

const INTERESTS = [
  { icon: Network, label: 'Distributed systems & backend engineering' },
  { icon: Cloud, label: 'Cloud infrastructure & reliability' },
  { icon: Sparkles, label: 'AI/ML infrastructure & agentic systems' },
  { icon: Database, label: 'Big data & distributed processing' },
];

const EXPERIENCE = [
  {
    company: 'Amazon Web Services (AWS)',
    role: 'Software Development Engineer',
    type: 'Full-time',
    period: 'Aug 2026 – Present',
    location: 'Palo Alto, CA · On-site',
    current: true,
    logo: 'AWS',
    logoClass: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300',
    summary: 'Building generative AI capabilities for AWS Glue, the AWS serverless data integration service.',
    bullets: [],
    tech: ['Python', 'Java', 'Generative AI', 'AWS Glue'],
  },
  {
    company: 'Amazon Web Services (AWS)',
    role: 'Software Development Engineer Intern',
    type: 'Internship',
    period: 'Jun 2025 – Aug 2025',
    location: 'Palo Alto, CA · On-site',
    logo: 'AWS',
    logoClass: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300',
    summary: null,
    bullets: [
      'Built automation to find and manage unused PostgreSQL replication slots in Amazon RDS, preventing unbounded WAL growth and storage problems.',
      'Improved observability with CloudWatch logging for replication slot anomalies and added proactive warnings.',
      'Wrote unit and integration tests to validate system behavior and improve reliability.',
      'Delivered operational improvements that reduce manual work, customer storage risk, and support load.',
    ],
    tech: ['Java', 'Amazon RDS', 'PostgreSQL', 'CloudWatch'],
  },
  {
    company: 'Samsung Research America (SRA)',
    role: 'Network Testing Engineer I',
    type: 'Internship',
    period: 'May 2024 – May 2025',
    location: 'Plano, TX · On-site',
    logo: 'SRA',
    logoClass: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300',
    summary: null,
    bullets: [
      'Built Android framework components in Java and Kotlin for Wi-Fi-based user localization and mobile sensing.',
      'Built an Android app that collects device sensor data for internal machine learning and research projects.',
      'Wrote automation and data-validation tools to improve data quality and streamline testing workflows.',
      'Tested and debugged mobile software components to improve reliability.',
    ],
    tech: ['Kotlin', 'Java', 'Android SDK', 'SQLite', 'JUnit'],
  },
  {
    company: 'iCode School Franchise',
    role: 'Technical Lead',
    type: 'Part-time',
    period: 'Aug 2022 – Feb 2023',
    location: 'Dallas, TX',
    logo: 'iC',
    logoClass: 'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300',
    summary: null,
    bullets: [
      'Led hands-on programming lessons and mentored junior staff on student coding projects.',
      'Helped students build programming fundamentals, debugging skills, and confidence through project-based learning.',
      'Worked with families and clients to support student engagement and learning outcomes.',
    ],
    tech: ['JavaScript', 'Java'],
  },
];

const PROJECTS = [
  {
    title: 'Kali (ಕಲಿ)',
    tag: 'EdTech',
    description: 'An open-source web app for learning the Kannada script. It connects glyph shapes to sounds, then builds them into real words through audio, recognition, and typing exercises.',
    icon: Languages,
    iconClass: 'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300',
    tech: ['Open source', 'Web app'],
    award: null,
    links: [
      { label: 'Live site', href: 'https://kali-silk-seven.vercel.app' },
      { label: 'Source', href: 'https://github.com/aksharaganapathi/kali' },
    ],
  },
  {
    title: 'Autonomous Robotic Arm',
    tag: 'Robotics',
    description: 'A vision-based pick-and-place pipeline for the SO-101 robot arm. It detects objects with OpenCV, maps camera pixels to robot coordinates, and runs inverse kinematics to automate cup stacking.',
    icon: Bot,
    iconClass: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300',
    tech: ['Python', 'OpenCV', 'Inverse kinematics'],
    award: null,
    links: [
      { label: 'Source', href: 'https://github.com/aksharaganapathi/so101-cup-stacking' },
    ],
  },
  {
    title: 'ClarityAI',
    tag: 'Generative AI',
    description: 'A full-stack study platform that uses retrieval-augmented generation (RAG) to create custom flashcards and give context-aware feedback.',
    icon: BrainCircuit,
    iconClass: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300',
    tech: ['RAG', 'LLMs', 'Full-stack'],
    award: null,
    links: [],
  },
  {
    title: 'DrugRadar',
    tag: 'Healthcare',
    description: 'A web app that checks over-the-counter and prescription drugs for interactions and side effects. NLP handles different search queries and returns fast, accurate results.',
    icon: Activity,
    iconClass: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300',
    tech: ['NLP', 'Respell API', 'AWS'],
    award: '3rd place · Hack AI (Saints track)',
    links: [],
  },
];

const SKILL_GROUPS = [
  { title: 'Languages', icon: Code2, skills: ['Java', 'Python', 'Kotlin', 'JavaScript', 'C++'] },
  { title: 'Cloud & infrastructure', icon: Cloud, skills: ['AWS', 'Amazon RDS', 'Amazon CloudWatch', 'PostgreSQL', 'Distributed systems'] },
  { title: 'AI & data', icon: Database, skills: ['Generative AI', 'RAG', 'NLP', 'Agentic systems', 'Distributed data processing'] },
  { title: 'Mobile & quality', icon: Smartphone, skills: ['Android SDK', 'SQLite', 'JUnit', 'Test automation', 'Debugging'] },
];

const EDUCATION = [
  { degree: 'M.S. Computer Science', school: 'The University of Texas at Dallas', period: 'Aug 2025 – May 2026' },
  { degree: 'B.S. Computer Science', school: 'The University of Texas at Dallas', period: 'Aug 2022 – May 2025' },
];

const CERTIFICATION = {
  name: 'Oracle Certified Associate, Java SE 8 Programmer',
  issuer: 'Oracle',
  date: 'Issued Apr 2022',
};

function Header({ isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const themeLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <a href="#top" className="inline-flex items-center gap-2.5 rounded-lg" aria-label="Akshara Ganapathi, back to top">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-display text-xl italic leading-none text-page" aria-hidden="true">
            A
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink">Akshara Ganapathi</span>
        </a>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-accent-soft hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink md:hidden"
          >
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="border-t border-line md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-accent-soft hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function SectionHeading({ index, eyebrow, title, action }) {
  return (
    <div className="mb-9 md:mb-11">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
            {index} <span className="text-faint">/</span> {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl leading-none tracking-tight text-ink sm:text-5xl">{title}</h2>
        </div>
        {action ? (
          <a
            href={action.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 pb-1 text-sm font-medium text-accent underline-offset-4 transition-colors hover:underline"
          >
            {action.label} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="pt-14 pb-16 md:pt-24 md:pb-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="hero-enter">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-muted sm:text-[13px]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Software Development Engineer at AWS
          </p>

          <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight text-ink text-balance sm:text-6xl lg:text-7xl">
            Hi, I&rsquo;m Akshara.
            <span className="mt-1 block italic text-accent">I build reliable systems at cloud scale.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg">
            I work at the intersection of cloud infrastructure, distributed systems, and AI-powered data processing. Right now, I&rsquo;m on the Gen AI team for AWS Glue in Palo Alto.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
            <a
              href={`mailto:${EMAIL}`}
              className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-page transition-opacity hover:opacity-85"
            >
              <Mail size={16} aria-hidden="true" /> Get in touch
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-accent-soft"
            >
              <Linkedin size={16} className="text-accent" aria-hidden="true" /> LinkedIn
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-accent-soft"
            >
              <Github size={16} className="text-accent" aria-hidden="true" /> GitHub
            </a>
          </div>

          <p className="mt-7 flex items-center gap-1.5 text-sm text-faint">
            <MapPin size={15} className="text-accent" aria-hidden="true" /> San Francisco Bay Area
          </p>
        </div>

        <div className="hero-enter-delayed w-full lg:justify-self-end">
          <aside className="w-full rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-7 lg:max-w-md" aria-label="At a glance">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft text-accent" aria-hidden="true">
                <Sparkles size={15} />
              </span>
              <h2 className="font-display text-2xl tracking-tight text-ink">At a glance</h2>
            </div>
            <ul className="mt-2 divide-y divide-line">
              {GLANCE.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex gap-3.5 py-3.5">
                    <Icon size={16} className="mt-0.5 shrink-0 text-faint" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{item.label}</p>
                      <p className="mt-1 text-sm font-medium leading-snug text-ink">{item.value}</p>
                      {item.detail ? <p className="mt-0.5 text-xs text-muted">{item.detail}</p> : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-14 md:py-20">
      <SectionHeading index="01" eyebrow="About" title="A bit about me" />

      <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        <div className="space-y-5 text-[1.0625rem] leading-relaxed text-muted text-pretty">
          <p className="text-lg leading-relaxed text-ink sm:text-xl">
            I&rsquo;m a software development engineer at AWS, working where cloud infrastructure, distributed systems, and AI-powered data processing meet.
          </p>
          <p>
            I like to build scalable, reliable systems and understand how large-scale cloud services work under the hood. My experience spans distributed data processing, backend systems, cloud infrastructure, and software automation.
          </p>
          <p>
            Before my current role, I interned at AWS on the RDS team, where I worked on PostgreSQL operational reliability. I also worked at Samsung Research America on Android systems, sensor data collection, and tooling for mobile machine learning workflows.
          </p>
          <p>
            I enjoy hard engineering problems, new technologies, and systems that stay reliable at scale.
          </p>
        </div>

        <div>
          <aside className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-7" aria-label="Areas of interest">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-ink">
              <Sparkles size={15} className="text-accent" aria-hidden="true" /> Areas of interest
            </h3>
            <ul className="mt-5 space-y-4">
              {INTERESTS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-center gap-3">
                    <span className={TILE} aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <span className="text-sm font-medium leading-snug text-ink">{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-14 md:py-20">
      <SectionHeading index="02" eyebrow="Experience" title="Where I’ve worked" />

      <div className="space-y-5">
        {EXPERIENCE.map((job) => (
          <div key={`${job.company}-${job.role}`}>
            <article className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:gap-6">
                <div
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border font-mono text-sm font-semibold ${job.logoClass}`}
                  aria-hidden="true"
                >
                  {job.logo}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">{job.role}</h3>
                    {job.current ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" /> Current
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1 text-sm font-medium text-accent">
                    {job.company} <span className="font-normal text-faint">· {job.type}</span>
                  </p>

                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-faint">
                    <span>{job.period}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} aria-hidden="true" />
                      {job.location}
                    </span>
                  </p>

                  {job.summary ? (
                    <p className="mt-4 text-[15px] leading-relaxed text-muted text-pretty">{job.summary}</p>
                  ) : null}

                  {job.bullets.length > 0 ? (
                    <ul className="mt-4 space-y-2.5">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                          <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {job.tech.map((item) => (
                      <li key={item} className={CHIP}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-14 md:py-20">
      <SectionHeading
        index="03"
        eyebrow="Projects"
        title="Things I’ve built"
        action={{ label: 'More on GitHub', href: GITHUB_URL }}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {PROJECTS.map((project) => {
          const Icon = project.icon;
          return (
            <div key={project.title} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <span className={`grid h-10 w-10 place-items-center rounded-xl border ${project.iconClass}`} aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="rounded-full border border-line bg-page px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-faint">
                    {project.tag}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">{project.title}</h3>
                  {project.award ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
                      <Award size={12} aria-hidden="true" /> {project.award}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted text-pretty">{project.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {project.tech.map((item) => (
                    <li key={item} className={CHIP}>
                      {item}
                    </li>
                  ))}
                </ul>

                {project.links.length > 0 ? (
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                      >
                        {link.label} <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SkillsEducation() {
  return (
    <section id="skills" className="py-14 md:py-20">
      <SectionHeading index="04" eyebrow="Skills & education" title="What I work with" />

      <div className="grid gap-5 sm:grid-cols-2">
        {SKILL_GROUPS.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.title} className="h-full">
              <article className="h-full rounded-2xl border border-line bg-surface p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className={TILE} aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-ink">{group.title}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="rounded-lg border border-line bg-page px-3 py-1.5 text-sm text-ink">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          );
        })}
      </div>

      <div className="mt-12 md:mt-14">
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-faint">Education &amp; certifications</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {EDUCATION.map((item) => (
            <article key={item.degree} className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
              <span className={TILE} aria-hidden="true">
                <GraduationCap size={16} />
              </span>
              <h4 className="mt-4 text-base font-semibold tracking-tight text-ink">{item.degree}</h4>
              <p className="mt-1 text-sm leading-snug text-muted">{item.school}</p>
              <p className="mt-3 font-mono text-xs text-faint">{item.period}</p>
            </article>
          ))}

          <article className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
            <span className={TILE} aria-hidden="true">
              <Award size={16} />
            </span>
            <h4 className="mt-4 text-base font-semibold tracking-tight text-ink">{CERTIFICATION.name}</h4>
            <p className="mt-1 text-sm leading-snug text-muted">{CERTIFICATION.issuer}</p>
            <p className="mt-3 font-mono text-xs text-faint">{CERTIFICATION.date}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="pt-14 pb-16 md:pt-20 md:pb-20">
      <div>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-12 sm:px-10 sm:py-16 md:px-14">
          <div className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-accent-2/10 blur-3xl" aria-hidden="true" />

          <div className="relative max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
              05 <span className="text-faint">/</span> Contact
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-ink text-balance sm:text-5xl">
              Let&rsquo;s <span className="italic text-accent">connect</span>.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted text-pretty sm:text-lg">
              Always happy to connect with anyone working on infrastructure, distributed systems, and AI. The fastest way to reach me is email.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-page transition-opacity hover:opacity-85"
              >
                <Mail size={16} aria-hidden="true" /> Email me
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-page px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-accent-soft"
              >
                <Linkedin size={16} className="text-accent" aria-hidden="true" /> LinkedIn
                <ArrowUpRight size={14} className="text-faint" aria-hidden="true" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-page px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-accent-soft"
              >
                <Github size={16} className="text-accent" aria-hidden="true" /> GitHub
                <ArrowUpRight size={14} className="text-faint" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-faint">{EMAIL}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-page px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                {copied ? (
                  <Check size={13} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy size={13} aria-hidden="true" />
                )}
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-7 text-sm text-faint sm:flex-row">
        <p>© {new Date().getFullYear()} Akshara Ganapathi</p>
        <a href="#top" className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-accent">
          Back to top <ArrowUpRight size={14} className="-rotate-45" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = window.localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved === 'dark';
    } catch {
      /* ignore storage errors */
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      /* ignore storage errors */
    }
  }, [isDark]);

  return (
    <div id="top" className="relative min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-page"
      >
        Skip to content
      </a>

      <div className="page-backdrop" aria-hidden="true" />
      <div className="page-grid" aria-hidden="true" />

      <Header isDark={isDark} onToggleTheme={() => setIsDark((value) => !value)} />

      <main id="main" className="mx-auto w-full max-w-6xl px-6">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <SkillsEducation />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
