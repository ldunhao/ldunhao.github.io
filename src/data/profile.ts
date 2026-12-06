export const profile = {
  name: 'Lucas Dunhão',
  logo: {
    base: 'ld',
    dot: '.',
  },
  email: 'ldunhao.dev@gmail.com',
  links: {
    github: 'https://github.com/ldunhao',
    githubAllRepos: 'https://github.com/ldunhao?tab=repositories',
    githubDisplay: 'github.com/ldunhao ↗',
    githubContact: 'GitHub · @ldunhao ↗',
    linkedin: 'https://linkedin.com/in/ldunhao',
    linkedinDisplay: 'linkedin.com/in/ldunhao ↗',
    linkedinContact: 'LinkedIn · /in/ldunhao ↗',
  },
  repos: {
    secondBrain: 'https://github.com/ldunhao/second-brain',
    orca: 'https://github.com/ldunhao/orca-dev-flow-bots',
  },
  rotatingCompetencies: [
    'Backend & APIs',
    'Cloud & AWS',
    'Event-Driven Systems',
    'RAG & LLMs',
    'AI Workflows',
  ] as const,
  secondBrain: {
    slug: 'ldunhao / second-brain',
    name: 'Second Brain',
    repoText: 'github.com/ldunhao/second-brain',
    npxCommand: '$ npx ldunhao@latest add second-brain',
    chips: ['TypeScript', 'CLI / npx', 'AI Skills', 'Orca Bots'] as const,
  },
  teaser: {
    chips: ['Orca Bots', 'Agent Skills'] as const,
    npxCommand: 'npx ldunhao@latest add orca-dev-flow-bots',
    checkOrca: '✓ orca-dev-flow-bots (6 bots + 3 gates)',
    checkPermissions: '✓ permissions (Claude Code & Antigravity)',
  },
} as const
