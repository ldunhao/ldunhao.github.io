export const pt = {
  nav: {
    about: 'Sobre',
    projects: 'Projetos',
    setup: 'Dev Setup',
    contact: 'Contato',
  },
  common: {
    copy: 'Copiar',
    copied: 'Copiado ✓',
    cliSoon: 'CLI em breve',
    backHome: '← Voltar para Home',
  },
  seo: {
    title: 'Lucas Dunhão — Engenheiro de Software',
    description:
      'Portfólio de Lucas Dunhão, Engenheiro de Software: backend, cloud AWS, sistemas orientados a eventos e workflows multiagente.',
  },
  footer: {
    copyright: (year: number) => `© ${year} Lucas Dunhão`,
    tagline: 'Engenharia de Software · Cloud · AI Workflows',
  },
  notFound: {
    title: '404 · Página não encontrada',
  },
  home: {
    hero: {
      badgeRole: 'Engenheiro de Software',
      tagline:
        'Construo arquiteturas distribuídas em nuvem, sistemas orientados a eventos e workflows multiagente focados em clareza, autonomia e escala.',
      viewProjects: 'Ver projetos',
      exploreSetup: 'Explorar Dev Setup →',
    },
    terminal: {
      role: 'Engenheiro de Software',
      npxNote: '↳ 6 bots Orca · agent skills',
    },
    about: {
      eyebrow: '01 / SOBRE',
      title: 'Evolução profissional',
      bio: 'Engenheiro de Software Sênior na Betha Sistemas. Atuo no desenho e na construção de plataformas backend críticas, arquiteturas multi-tenant orientadas a eventos em nuvem e fluxos de engenharia potencializados por agentes de IA.',
      education: 'B.Sc. Ciência da Computação · UERJ',
      downloadCv: 'Baixar CV (PDF)',
    },
    jobs: {
      betha: {
        meta: 'Engenheiro de Software Sênior · Remoto · Santa Catarina, BR',
        period: 'Dez 2022 — Hoje',
        bullets: [
          'Concepção e desenvolvimento da plataforma BSP (Business Solution Provider) que integra os produtos da Betha diretamente à WhatsApp Cloud API da Meta, eliminando intermediários, reduzindo custos e ampliando a autonomia tecnológica.',
          'Arquitetura multi-tenant orientada a eventos com isolamento por cliente, processamento assíncrono de webhooks, mensageria e controle de consumo.',
          'Desenvolvimento de soluções de IA aplicada com MCP e Agentic AI, incluindo um workflow multiagente de engenharia (Claude Code & Codex) com engenharia de contexto, validações automatizadas e aprovação humana em decisões críticas.',
          'Referência técnica do time em decisões de arquitetura, code review, problemas complexos e melhorias de performance e escalabilidade.',
        ],
      },
      owse: {
        meta: 'Desenvolvedor Full Stack · Rio de Janeiro, BR',
        period: 'Jun 2021 — Dez 2022',
        bullets: [
          'Modernização de aplicações e desenvolvimento de funcionalidades para a logística do porto de Vila Velha (ES), elevando eficiência operacional.',
          'Treinamento de estagiários, participação no planejamento de sprints e resolução de incidentes críticos em produção.',
        ],
      },
    },
    projects: {
      eyebrow: '02 / PROJETOS GITHUB',
      title: 'Construindo em público',
      description:
        'Espaço dedicado aos projetos open-source, CLIs e experimentos de engenharia que estou construindo no GitHub.',
      previewComment: '// preview futuro · sem screenshot',
      inProgress: 'Em construção',
      secondBrainDescription:
        'Hub central de skills de IA, padrões de engenharia e CLI via npx para replicar meu setup completo em qualquer máquina.',
      viewOnGithub: 'Ver no GitHub ↗',
      allRepos: 'Ver todos os repositórios em github.com/ldunhao ↗',
    },
    teaser: {
      eyebrow: '03 / DEV SETUP & TOOLKIT',
      title: 'Meu ambiente portátil de engenharia',
      description:
        'Skills de padrão de código e o fluxo multiagente orca-dev-flow-bots, organizados para importar rapidamente em qualquer máquina.',
      cta: 'Explorar Dev Setup →',
      terminalTitle: 'importar-ambiente.sh',
      checkSkills: '✓ skills (dev-flow & padrões de código)',
    },
    contact: {
      eyebrow: '04 / CONTATO',
      title: 'Vamos conversar?',
      description:
        'Sempre aberto a trocar ideias sobre arquitetura distribuída, cloud AWS, sistemas de IA e projetos open-source.',
      copyEmail: 'Copiar email',
    },
  },
  setup: {
    hero: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Dev Setup',
      title: 'Dev Setup & Toolkit',
      description:
        'Minhas skills de padrão de código e as configurações do orca-dev-flow-bots, organizadas para replicar meu ambiente em qualquer computador — com visualização imediata de arquivos e instalação futura via npx.',
      npxComment: '# instala bots + skills via second-brain',
      copyCommand: 'Copiar comando',
    },
    filters: {
      all: (n: number) => `Todos (${n})`,
      orca: (n: number) => `Orca Bots (${n})`,
      skill: (n: number) => `Skills (${n})`,
    },
    search: {
      placeholder: 'Buscar skill ou bot...',
    },
    empty: {
      message: (q: string) => `Nenhum item encontrado para “${q}”.`,
      clear: 'Limpar busca',
    },
    orca: {
      eyebrow: 'DESTAQUE · ORCA AGENT IDE',
      viewFile: 'Ver / Copiar arquivo',
      viewFileShort: 'Ver arquivo',
      copyNpx: 'Copiar npx',
    },
    pipeline: {
      orchestrator: 'alinhamento · gates',
      scout: 'fatos · path:line',
      planner: '≤3 rodadas · AC',
      coder: 'worktree · testes',
    },
    catalog: {
      heading: 'CATÁLOGO DE SKILLS',
      hint: 'Marque múltiplos itens para gerar um único comando npx',
      selected: 'Selecionado no bundle',
      viewFile: 'Ver / Copiar arquivo →',
      comingSoon: 'Em breve',
    },
    items: {
      'orca-dev-flow-bots': {
        name: 'orca-dev-flow-bots',
        description:
          'Fluxo multiagente de 6 bots que transforma ideias em código revisado e commitado em worktree dedicado, com 3 gates de aprovação humana e permissões isoladas por papel.',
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
          'Protocolo compartilhado dos 6 bots do Orca: gates de aprovação, worktrees, severidades e templates.',
        tags: ['Skill'],
      },
      'backend-patterns': {
        name: 'backend-patterns',
        description:
          'Convenções pessoais de arquitetura multi-tenant, mensageria assíncrona, testes e observabilidade backend.',
        tags: ['Padrão de Código'],
      },
    },
    bundle: {
      selected: 'selecionado(s)',
      clear: 'Limpar',
      copy: 'Copiar bundle',
    },
    drawer: {
      title: {
        'orca-dev-flow-bots': 'Orca Bots',
        'dev-flow': 'dev-flow',
      },
      fileCount: (n: number) => `${n} arquivos no pacote`,
      destination: 'Destino:',
      copyPath: 'Copiar path',
      copyContent: 'Copiar conteúdo do arquivo',
      github: 'GitHub ↗',
    },
    footer: {
      backHome: '← Voltar para Home',
    },
  },
  a11y: {
    language: 'Selecionar idioma',
    githubProfile: 'Perfil do GitHub de Lucas Dunhão',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    menuTitle: 'Navegação',
    close: 'Fechar',
    breadcrumb: 'Navegação estrutural',
    bundleRegion: 'Bundle selecionado',
    search: 'Buscar no catálogo de setup',
    selectForBundle: (name: string) => `Selecionar ${name} para o bundle`,
    packageFiles: 'Arquivos do pacote',
  },
}

export type Dictionary = typeof pt
