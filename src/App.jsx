import { useEffect, useState } from 'react';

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

const CARD_ROWS = [
  { label: 'Now', value: 'Software Development Engineer, AWS', detail: 'Gen AI for AWS Glue' },
  { label: 'Before', value: 'Amazon RDS · Samsung Research America' },
  { label: 'School', value: 'M.S. & B.S. Computer Science', detail: 'The University of Texas at Dallas' },
  { label: 'Also', value: 'Kali — an open-source app for learning the Kannada script' },
];

const INTERESTS = [
  'Distributed systems & backend engineering',
  'Cloud infrastructure & reliability',
  'AI/ML infrastructure & agentic systems',
  'Big data & distributed processing',
];

const EXPERIENCE = [
  {
    company: 'Amazon Web Services',
    role: 'Software Development Engineer',
    type: 'Full-time',
    period: 'Aug 2026 — Present',
    location: 'Palo Alto, CA · On-site',
    current: true,
    summary: "I work on generative AI for AWS Glue, AWS's serverless data integration service. Day to day that means Python and Java, and finding practical places to put AI to work in real data pipelines.",
    tech: 'Python · Java · Generative AI · AWS Glue',
  },
  {
    company: 'Amazon Web Services',
    role: 'Software Development Engineer Intern',
    type: 'Internship',
    period: 'Jun 2025 — Aug 2025',
    location: 'Palo Alto, CA · On-site',
    current: false,
    summary: 'I joined the RDS team to work on PostgreSQL reliability. I built automation that finds unused replication slots on customer instances and cleans them up, which keeps WAL logs from growing without limit and quietly eating storage. I also improved CloudWatch logging so replication-slot anomalies surface early with proactive warnings, and backed the work with unit and integration tests. The goal was simple: fewer surprises for customers, and less manual cleanup for support.',
    tech: 'Java · Amazon RDS · PostgreSQL · CloudWatch',
  },
  {
    company: 'Samsung Research America',
    role: 'Network Testing Engineer I',
    type: 'Internship',
    period: 'May 2024 — May 2025',
    location: 'Plano, TX · On-site',
    current: false,
    summary: 'I built Android framework components in Java and Kotlin for Wi-Fi-based user localization and mobile sensing. I shipped an Android app that collects device sensor data for internal machine learning and research projects, and wrote automation and validation tools that made test data cleaner and testing faster. I also tested and debugged mobile software across the stack.',
    tech: 'Kotlin · Java · Android SDK · SQLite · JUnit',
  },
  {
    company: 'iCode School',
    role: 'Technical Lead',
    type: 'Part-time',
    period: 'Aug 2022 — Feb 2023',
    location: 'Dallas, TX',
    current: false,
    summary: 'I led hands-on coding lessons and mentored junior instructors. I helped students build real projects, learn to debug, and gain the confidence to explain their own work, and I worked with families to keep them part of the process.',
    tech: 'JavaScript · Java',
  },
];

const FEATURED_PROJECT = {
  description: "An open-source web app that teaches the Kannada script the way you'd learn a code: match a letter's shape to its sound, then build it into real words. Lessons mix audio, recognition, and typing practice.",
  tech: 'Open source · Language learning · Web app',
  links: [
    { label: 'Live site', href: 'https://kali-silk-seven.vercel.app' },
    { label: 'Source', href: 'https://github.com/aksharaganapathi/kali' },
  ],
};

const PROJECTS = [
  {
    title: 'Autonomous Robotic Arm',
    description: 'A team project from my robotics course: teaching an SO-101 arm to stack cups by sight. OpenCV finds the cup, camera pixels map to robot coordinates, and an inverse-kinematics pipeline drives the grasp.',
    tech: 'Python · OpenCV · Inverse kinematics',
    links: [{ label: 'Source', href: 'https://github.com/aksharaganapathi/so101-cup-stacking' }],
    award: null,
    plate: RobotPlate,
    plateClass: 'bg-[#d7e3dd] text-[#173f39] dark:bg-[#182b27] dark:text-[#8ed0c3]',
  },
  {
    title: 'ClarityAI',
    description: "A full-stack study app that turns your notes into flashcards. Because it uses retrieval-augmented generation, the cards stay grounded in your material and the feedback matches what you're studying.",
    tech: 'RAG · LLMs · Full-stack',
    links: [],
    award: null,
    plate: CardsPlate,
    plateClass: 'bg-[#eee0c2] text-[#6b450f] dark:bg-[#2b2314] dark:text-[#e6c17a]',
  },
  {
    title: 'DrugRadar',
    description: 'A hackathon web app that checks whether medications interact or cause side effects. NLP handles casual, free-form searches and returns clear answers fast. It took 3rd place in the Saints track, sponsored by Geico.',
    tech: 'NLP · Respell API · AWS',
    links: [],
    award: '3rd place · Hack AI',
    plate: CapsulePlate,
    plateClass: 'bg-ink text-paper',
  },
];

const SKILL_ROWS = [
  { label: 'Languages', items: 'Java · Python · Kotlin · JavaScript · C++' },
  { label: 'Cloud & infra', items: 'AWS · Amazon RDS · Amazon CloudWatch · PostgreSQL' },
  { label: 'AI & data', items: 'Generative AI · RAG · NLP · Agentic systems · Distributed data processing' },
  { label: 'Mobile & testing', items: 'Android SDK · SQLite · JUnit · Test automation · Debugging' },
];

const EDUCATION = [
  { degree: 'M.S. Computer Science', school: 'The University of Texas at Dallas', years: '2025 — 2026' },
  { degree: 'B.S. Computer Science', school: 'The University of Texas at Dallas', years: '2022 — 2025' },
];

const SMALL_PLATE = 'relative grid aspect-square w-24 shrink-0 place-items-center overflow-hidden rounded-[3px] border border-ink/70 md:w-28';

function formatLocalTime() {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date());
}

function useLocalTime() {
  const [time, setTime] = useState(() => formatLocalTime());

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatLocalTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

function Asterisk({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" className={className}>
      <path d="M12 3v18" />
      <path d="M4.2 7.5l15.6 9" />
      <path d="M19.8 7.5L4.2 16.5" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
    </svg>
  );
}

function KaliPlate() {
  return (
    <div className="relative flex aspect-[5/4] w-full items-center justify-center overflow-hidden rounded-[3px] border border-ink/75 bg-[#efdccd] text-[#a4370f] dark:bg-[#2b2019] dark:text-[#ff8a5c]">
      <span className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.2em] text-ink/65 uppercase">Plate 01 — Kali</span>
      <span lang="kn" aria-hidden="true" className="kannada translate-y-1 text-[7.5rem] leading-none select-none sm:text-[9rem] md:text-[10.5rem]">
        ಕ
      </span>
      <span className="absolute right-4 bottom-3 font-mono text-[10px] tracking-[0.2em] text-ink/65 uppercase">
        <span lang="kn" className="kannada tracking-normal">ಕ</span> · ka, first letter
      </span>
    </div>
  );
}

function RobotPlate() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full p-2.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 84h68" strokeWidth="2.5" />
      <rect x="34" y="68" width="20" height="12" rx="1.5" />
      <circle cx="44" cy="68" r="3.4" fill="currentColor" stroke="none" />
      <path d="M44 68L30 44" />
      <circle cx="30" cy="44" r="3.4" fill="currentColor" stroke="none" />
      <path d="M30 44L58 34" />
      <circle cx="58" cy="34" r="3.4" fill="currentColor" stroke="none" />
      <path d="M58 34L70 28" />
      <path d="M58 34L67 43" />
      <path d="M62 54h18l-2.5 16h-13z" />
    </svg>
  );
}

function CardsPlate() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full p-2.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="18" y="18" width="38" height="44" rx="3" opacity="0.45" />
      <rect x="27" y="25" width="38" height="44" rx="3" opacity="0.7" />
      <rect x="36" y="32" width="38" height="44" rx="3" />
      <path d="M44 46h22" />
      <path d="M44 54h16" />
      <path d="M44 62h12" />
      <path d="M78 18v10M73 23h10" strokeWidth="2.4" />
    </svg>
  );
}

function CapsulePlate() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full p-2.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="22" y="22" width="52" height="24" rx="12" />
      <path d="M48 22v24" />
      <path d="M79 52v12M73 58h12" />
      <path d="M14 78h16l5-9 6 16 5-9h36" />
    </svg>
  );
}

function Header({ isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const themeLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-6 px-6 md:px-10">
        <a href="#top" className="group inline-flex items-center gap-2.5" aria-label="Akshara Ganapathi, back to top">
          <Asterisk className="h-4 w-4 text-accent transition-transform duration-500 group-hover:rotate-90" />
          <span className="font-display text-[1.2rem] leading-none tracking-[-0.01em] text-ink">Akshara Ganapathi</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="font-mono text-[11px] tracking-[0.16em] text-soft uppercase transition-colors hover:text-accent">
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
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-rule text-soft transition-colors hover:border-ink hover:text-ink"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="cursor-pointer px-2 py-2 font-mono text-[11px] tracking-[0.16em] text-soft uppercase transition-colors hover:text-ink md:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="border-t border-rule bg-paper md:hidden">
          <nav className="mx-auto max-w-[1180px] px-6 py-3 md:px-10" aria-label="Mobile">
            {NAV_LINKS.map((item, i) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="flex items-baseline gap-4 border-b border-rule py-3 last:border-b-0">
                <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
                <span className="font-display text-2xl leading-none text-ink">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function SectionHead({ index, title, right = null }) {
  return (
    <div className="flex items-end justify-between gap-6 border-b-2 border-ink pb-3">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs tracking-[0.08em] text-accent">{index}</span>
        <h2 className="font-display text-[2rem] leading-none tracking-[-0.015em] text-ink sm:text-4xl md:text-[2.6rem]">{title}</h2>
      </div>
      {right}
    </div>
  );
}

function SpecimenCard() {
  const time = useLocalTime();

  return (
    <aside
      className="mx-auto w-full max-w-md rotate-[0.7deg] rounded-[3px] border border-ink bg-card p-5 shadow-[7px_7px_0_0_rgba(27,25,22,0.12)] sm:p-6 dark:shadow-[7px_7px_0_0_rgba(0,0,0,0.45)]"
      aria-label="Akshara at a glance"
    >
      <div className="flex items-start justify-between gap-4 border-b-2 border-ink pb-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.22em] text-faint uppercase">Specimen card · No. 01</p>
          <p className="mt-2 font-display text-[1.7rem] leading-none tracking-[-0.01em] text-ink">Akshara Ganapathi</p>
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-soft">
            <span lang="kn" className="kannada">ಅಕ್ಷರ</span> (n.) — a letter, a syllable.
          </p>
        </div>
        <span
          lang="kn"
          aria-hidden="true"
          className="kannada grid h-11 w-11 shrink-0 -rotate-6 place-items-center rounded-full border-[1.5px] border-accent pb-0.5 text-[1.35rem] leading-none text-accent"
        >
          ಅ
        </span>
      </div>

      <dl className="mt-4 space-y-3.5">
        {CARD_ROWS.map((row) => (
          <div key={row.label} className="grid grid-cols-[82px_1fr] gap-3">
            <dt className="pt-[3px] font-mono text-[10px] tracking-[0.16em] text-faint uppercase">{row.label}</dt>
            <dd className="text-[14px] leading-snug text-ink">
              {row.value}
              {row.detail ? <span className="mt-0.5 block text-[13px] text-soft">{row.detail}</span> : null}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex items-center justify-between border-t border-rule pt-3 font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
        <span>Palo Alto, CA</span>
        <span>{time} local</span>
      </div>
    </aside>
  );
}

function Hero() {
  return (
    <section className="pt-14 pb-16 md:pt-20 md:pb-24">
      <p className="hero-enter flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] tracking-[0.18em] text-soft uppercase">
        <Asterisk className="h-3 w-3 text-accent" />
        <span>Software engineer</span>
        <span className="text-faint">/</span>
        <span>Palo Alto, California</span>
      </p>

      <h1 className="hero-enter hero-enter-d1 mt-7 max-w-5xl font-display text-[2.7rem] leading-[1.03] tracking-[-0.02em] text-ink text-balance sm:text-6xl md:text-7xl lg:text-[5.3rem]">
        I build the <em className="text-accent italic">quiet parts</em> that keep big systems running.
      </h1>

      <div className="hero-enter hero-enter-d2 mt-10 grid items-start gap-10 border-t border-ink pt-8 md:mt-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <p className="max-w-xl text-lg leading-[1.65] text-soft text-pretty md:text-[1.2rem]">
            I&rsquo;m Akshara, a software engineer at AWS in Palo Alto. I work on generative AI for AWS Glue; before that I made PostgreSQL on RDS less likely to fill a disk, and Android sensors at Samsung Research easier to trust.
          </p>
          <p className="mt-4 max-w-xl text-base leading-[1.7] text-soft text-pretty md:text-lg">
            I like the unglamorous side of software: leaks cleaned up, logs that say something useful, and tests that catch trouble before a customer does.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px] font-medium">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-1.5 text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
            >
              Say hello <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-ink underline decoration-ink/25 decoration-2 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
            >
              LinkedIn <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-ink underline decoration-ink/25 decoration-2 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
            >
              GitHub <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
          <SpecimenCard />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-12 md:py-16">
      <SectionHead index="01" title="A little about me" />

      <div className="mt-9 grid gap-12 md:mt-11 md:grid-cols-12 md:gap-8">
        <div className="space-y-5 text-[17px] leading-[1.75] text-soft text-pretty md:col-span-7">
          <p className="text-xl leading-[1.6] text-ink md:text-[1.35rem]">
            My work sits where cloud infrastructure, distributed data, and AI meet. Right now I&rsquo;m on the team building generative AI for AWS Glue; before that came PostgreSQL reliability on Amazon RDS and Android tooling at Samsung Research America.
          </p>
          <p>
            I tend to ask &ldquo;what happens when it breaks?&rdquo; and it shapes how I build. On RDS, that meant writing automation to find unused PostgreSQL replication slots and clean them up before WAL logs grew without limit. On Android, it meant test tools and validation that made sensor data trustworthy.
          </p>
          <p>
            What I enjoy most is the quiet work: a cleanup job that keeps a disk from filling up, a log line that explains a failure, a test that catches a bug before a customer does. Big systems stay reliable because of small, careful decisions.
          </p>
          <p>
            I&rsquo;ve also taught programming at iCode, where I mentored new instructors and helped students debug their first real projects. I still think explaining an idea clearly is half of engineering. These days I&rsquo;m also building Kali, an open-source app that teaches the Kannada script one letter at a time.
          </p>
        </div>

        <aside className="md:col-span-4 md:col-start-9">
          <div className="border-t-2 border-ink pt-5">
            <p className="font-mono text-[10px] tracking-[0.2em] text-faint uppercase">Margin note</p>
            <p className="mt-3 font-display text-[1.9rem] leading-[1.15] tracking-[-0.01em] text-ink">
              &ldquo;Small, careful fixes are what keep <em className="text-accent italic">big systems</em> alive.&rdquo;
            </p>
          </div>

          <div className="mt-9 border-t border-rule pt-5">
            <p className="font-mono text-[10px] tracking-[0.2em] text-faint uppercase">I&rsquo;m happiest with</p>
            <ul className="mt-4 space-y-3 text-[15px] leading-snug text-ink">
              {INTERESTS.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-accent">&mdash;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-12 md:py-16">
      <SectionHead index="02" title="Where I've worked" />

      <div className="divide-y divide-rule">
        {EXPERIENCE.map((job) => (
          <article key={`${job.company}-${job.role}`} className="grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <div className="md:col-span-3">
              <p className="font-mono text-xs text-ink">{job.period}</p>
              <p className="mt-1.5 font-mono text-[11px] text-faint">{job.location}</p>
              {job.current ? (
                <span className="mt-4 inline-block -rotate-2 rounded-[2px] border-[1.5px] border-accent px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                  Now
                </span>
              ) : null}
            </div>

            <div className="md:col-span-9">
              <h3 className="font-display text-[1.7rem] leading-none tracking-[-0.01em] text-ink md:text-[2rem]">{job.company}</h3>
              <p className="mt-2 text-[15px] font-semibold text-ink">
                {job.role} <span className="font-normal text-faint">&middot; {job.type}</span>
              </p>
              <p className="mt-4 max-w-3xl text-[16px] leading-[1.75] text-soft text-pretty">{job.summary}</p>
              <p className="mt-4 font-mono text-[11px] leading-relaxed tracking-[0.08em] text-faint uppercase">{job.tech}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-12 md:py-16">
      <SectionHead
        index="03"
        title="Things I've built"
        right={
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-1.5 pb-1 font-mono text-[11px] tracking-[0.16em] text-soft uppercase transition-colors hover:text-accent sm:inline-flex"
          >
            More on GitHub <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
        }
      />

      <article className="mt-10 grid items-center gap-8 md:mt-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <KaliPlate />
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">01 &middot; Featured &middot; Open source</p>
          <h3 className="mt-3 font-display text-4xl leading-none tracking-[-0.015em] text-ink md:text-5xl">
            Kali <span lang="kn" className="kannada text-[0.82em] text-soft">(ಕಲಿ)</span>
          </h3>
          <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-faint uppercase">kali (v.) &mdash; to learn</p>
          <p className="mt-4 max-w-xl text-[16px] leading-[1.75] text-soft text-pretty">{FEATURED_PROJECT.description}</p>
          <p className="mt-4 font-mono text-[11px] tracking-[0.08em] text-faint uppercase">{FEATURED_PROJECT.tech}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-medium">
            {FEATURED_PROJECT.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
              >
                {link.label} <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
            ))}
          </div>
        </div>
      </article>

      <div className="mt-12 divide-y divide-rule border-t border-rule md:mt-16">
        {PROJECTS.map((project, i) => {
          const Plate = project.plate;
          return (
            <article key={project.title} className="grid gap-5 py-8 md:grid-cols-12 md:gap-8 md:py-10">
              <div className="md:col-span-2">
                <div className={`${SMALL_PLATE} ${project.plateClass}`}>
                  <Plate />
                </div>
              </div>

              <div className="md:col-span-9 md:col-start-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-mono text-[11px] text-accent">0{i + 2}</span>
                  <h3 className="font-display text-[1.7rem] leading-none tracking-[-0.01em] text-ink md:text-[1.9rem]">{project.title}</h3>
                  {project.award ? (
                    <span className="inline-block -rotate-1 rounded-[2px] border-[1.5px] border-accent px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-accent uppercase">
                      {project.award}
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 max-w-2xl text-[16px] leading-[1.75] text-soft text-pretty">{project.description}</p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <p className="font-mono text-[11px] tracking-[0.08em] text-faint uppercase">{project.tech}</p>
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] text-ink uppercase underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
                    >
                      {link.label} <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Toolkit() {
  return (
    <section id="skills" className="py-12 md:py-16">
      <SectionHead index="04" title="Tools & school" />

      <div className="mt-9 grid gap-12 md:mt-11 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <p className="font-mono text-[10px] tracking-[0.2em] text-faint uppercase">Toolkit</p>
          <dl className="mt-4 border-t border-rule">
            {SKILL_ROWS.map((row) => (
              <div key={row.label} className="grid grid-cols-[104px_1fr] gap-4 border-b border-rule py-4">
                <dt className="pt-0.5 font-mono text-[10px] tracking-[0.14em] text-faint uppercase">{row.label}</dt>
                <dd className="text-[15px] leading-relaxed text-ink">{row.items}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <p className="font-mono text-[10px] tracking-[0.2em] text-faint uppercase">Education &amp; certificate</p>
          <div className="mt-4 border-t border-rule">
            {EDUCATION.map((item) => (
              <article key={item.degree} className="border-b border-rule py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl leading-snug tracking-[-0.01em] text-ink">{item.degree}</h3>
                  <span className="shrink-0 font-mono text-[11px] text-faint">{item.years}</span>
                </div>
                <p className="mt-1 text-sm text-soft">{item.school}</p>
              </article>
            ))}
            <article className="py-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl leading-snug tracking-[-0.01em] text-ink">Oracle Certified Associate</h3>
                <span className="shrink-0 font-mono text-[11px] text-faint">2022</span>
              </div>
              <p className="mt-1 text-sm text-soft">Java SE 8 Programmer &middot; Oracle</p>
            </article>
          </div>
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
    <section id="contact" className="py-12 md:py-16">
      <div className="border-t-2 border-ink pt-8 md:pt-10">
        <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">05 &middot; Say hello</p>
        <h2 className="mt-5 max-w-4xl font-display text-[2.5rem] leading-[1.04] tracking-[-0.02em] text-ink text-balance sm:text-5xl md:text-[3.6rem]">
          Good conversations make better systems. <em className="text-accent italic">Let&rsquo;s have one.</em>
        </h2>
        <p className="mt-6 max-w-xl text-[17px] leading-[1.75] text-soft text-pretty">
          I&rsquo;m always glad to talk about infrastructure, distributed systems, AI, teaching, or whatever you&rsquo;re building. Email is the fastest way to reach me.
        </p>

        <div className="mt-9">
          <a
            href={`mailto:${EMAIL}`}
            className="font-display text-xl leading-none tracking-[-0.01em] break-all text-ink underline decoration-accent decoration-2 underline-offset-[8px] transition-colors hover:text-accent sm:text-3xl md:text-[2.2rem]"
          >
            {EMAIL}
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-[11px] tracking-[0.16em] uppercase">
          <button type="button" onClick={handleCopyEmail} className="cursor-pointer text-soft transition-colors hover:text-ink">
            [ {copied ? 'copied' : 'copy address'} ]
          </button>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-soft transition-colors hover:text-accent">
            LinkedIn ↗
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-soft transition-colors hover:text-accent">
            GitHub ↗
          </a>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center gap-3 px-6 py-7 font-mono text-[10px] tracking-[0.16em] text-faint uppercase md:px-10 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Akshara Ganapathi</p>
        <p className="hidden md:block">Set in Fraunces, Instrument Sans &amp; IBM Plex Mono</p>
        <a href="#top" className="transition-colors hover:text-ink">
          Back to top ↑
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[2px] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>

      <div className="paper-grain" aria-hidden="true" />

      <Header isDark={isDark} onToggleTheme={() => setIsDark((value) => !value)} />

      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[1180px] px-6 outline-none md:px-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Toolkit />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
