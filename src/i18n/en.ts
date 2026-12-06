import type { Dictionary } from './pt'

export const en: Dictionary = {
  nav: {
    about: 'About',
    projects: 'Projects',
    setup: 'Dev Setup',
    contact: 'Contact',
  },
  common: {
    copy: 'Copy',
    copied: 'Copied ✓',
    cliSoon: 'CLI coming soon',
    backHome: '← Back to Home',
  },
  seo: {
    title: 'Lucas Dunhão — Software Engineer',
    description:
      'Portfolio of Lucas Dunhão, Software Engineer: backend, AWS cloud, event-driven systems and multi-agent workflows.',
  },
  footer: {
    copyright: (year: number) => `© ${year} Lucas Dunhão`,
    tagline: 'Software Engineering · Cloud · AI Workflows',
  },
  notFound: {
    title: '404 · Page not found',
  },
  home: {
    hero: {
      badgeRole: 'Software Engineer',
      tagline:
        'I build distributed cloud architectures, event-driven systems and multi-agent workflows focused on clarity, autonomy and scale.',
      viewProjects: 'View projects',
      exploreSetup: 'Explore Dev Setup →',
    },
    terminal: {
      role: 'Software Engineer',
      npxNote: '↳ 6 Orca bots · agent skills',
    },
    about: {
      eyebrow: '01 / ABOUT',
      title: 'Career path',
      bio: 'Senior Software Engineer at Betha Sistemas. I design and build critical backend platforms, event-driven multi-tenant cloud architectures and engineering workflows powered by AI agents.',
      education: 'B.Sc. Computer Science · UERJ',
      downloadCv: 'Download CV (PDF)',
    },
    jobs: {
      betha: {
        meta: 'Senior Software Engineer · Remote · Santa Catarina, BR',
        period: 'Dec 2022 — Present',
        bullets: [
          "Designed and built Betha's BSP (Business Solution Provider) platform, integrating the company's products directly with Meta's WhatsApp Cloud API, removing intermediaries, cutting costs and increasing technological autonomy.",
          'Event-driven multi-tenant architecture with per-client isolation, asynchronous webhook processing, messaging and usage control.',
          'Applied AI solutions with MCP and Agentic AI, including a multi-agent engineering workflow (Claude Code & Codex) with context engineering, automated validations and human approval on critical decisions.',
          'Technical reference for the team on architecture decisions, code review, complex problems and performance and scalability improvements.',
        ],
      },
      owse: {
        meta: 'Full Stack Developer · Rio de Janeiro, BR',
        period: 'Jun 2021 — Dec 2022',
        bullets: [
          'Modernized applications and built features for the logistics of the Port of Vila Velha (ES), improving operational efficiency.',
          'Trained interns, took part in sprint planning and resolved critical production incidents.',
        ],
      },
    },
    projects: {
      eyebrow: '02 / GITHUB PROJECTS',
      title: 'Building in public',
      description:
        "A space for the open-source projects, CLIs and engineering experiments I'm building on GitHub.",
      previewComment: '// future preview · no screenshot',
      inProgress: 'In progress',
      secondBrainDescription:
        'Central hub of AI skills, engineering patterns and an npx CLI to replicate my full setup on any machine.',
      viewOnGithub: 'View on GitHub ↗',
      allRepos: 'See all repositories at github.com/ldunhao ↗',
    },
    teaser: {
      eyebrow: '03 / DEV SETUP & TOOLKIT',
      title: 'My portable engineering environment',
      description:
        'Code-pattern skills and the orca-dev-flow-bots multi-agent flow, organized to import quickly on any machine.',
      cta: 'Explore Dev Setup →',
      terminalTitle: 'import-env.sh',
      checkSkills: '✓ skills (dev-flow & code patterns)',
    },
    contact: {
      eyebrow: '04 / CONTACT',
      title: "Let's talk?",
      description:
        'Always open to exchanging ideas about distributed architecture, AWS cloud, AI systems and open-source projects.',
      copyEmail: 'Copy email',
    },
  },
  setup: {
    hero: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Dev Setup',
      title: 'Dev Setup & Toolkit',
      description:
        'My code-pattern skills and orca-dev-flow-bots configuration, organized to replicate my environment on any computer — with instant file preview and future npx install.',
      npxComment: '# installs bots + skills via second-brain',
      copyCommand: 'Copy command',
    },
    filters: {
      all: (n: number) => `All (${n})`,
      orca: (n: number) => `Orca Bots (${n})`,
      skill: (n: number) => `Skills (${n})`,
    },
    search: {
      placeholder: 'Search skill or bot...',
    },
    empty: {
      message: (q: string) => `No items found for “${q}”.`,
      clear: 'Clear search',
    },
    orca: {
      eyebrow: 'FEATURED · ORCA AGENT IDE',
      viewFile: 'View / Copy file',
      viewFileShort: 'View file',
      copyNpx: 'Copy npx',
    },
    pipeline: {
      orchestrator: 'alignment · gates',
      scout: 'facts · path:line',
      planner: '≤3 rounds · AC',
      coder: 'worktree · tests',
    },
    catalog: {
      heading: 'SKILLS CATALOG',
      hint: 'Select multiple items to generate a single npx command',
      selected: 'Selected in bundle',
      viewFile: 'View / Copy file →',
      comingSoon: 'Coming soon',
    },
    items: {
      'orca-dev-flow-bots': {
        name: 'orca-dev-flow-bots',
        description:
          'A 6-bot multi-agent flow that turns ideas into reviewed, committed code in a dedicated worktree, with 3 human approval gates and role-isolated permissions.',
        tags: [
          'Orca Bots',
          'orchestrator',
          'scout',
          'planner',
          'plan-reviewer',
          'coder',
          'code-reviewer',
        ],
      },
      'dev-flow': {
        name: 'dev-flow',
        description:
          'Shared protocol for the 6 Orca bots: approval gates, worktrees, severities and templates.',
        tags: ['Skill'],
      },
      'backend-patterns': {
        name: 'backend-patterns',
        description:
          'Personal conventions for multi-tenant architecture, async messaging, testing and backend observability.',
        tags: ['Code Pattern'],
      },
    },
    bundle: {
      selected: 'selected',
      clear: 'Clear',
      copy: 'Copy bundle',
    },
    drawer: {
      title: {
        'orca-dev-flow-bots': 'Orca Bots',
        'dev-flow': 'dev-flow',
      },
      fileCount: (n: number) => `${n} files in the package`,
      destination: 'Destination:',
      copyPath: 'Copy path',
      copyContent: 'Copy file contents',
      github: 'GitHub ↗',
    },
    footer: {
      backHome: '← Back to Home',
    },
  },
  a11y: {
    language: 'Select language',
    githubProfile: "Lucas Dunhão's GitHub profile",
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menuTitle: 'Navigation',
    close: 'Close',
    breadcrumb: 'Breadcrumb',
    bundleRegion: 'Selected bundle',
    search: 'Search setup catalog',
    selectForBundle: (name: string) => `Select ${name} for bundle`,
    packageFiles: 'Package files',
  },
}
