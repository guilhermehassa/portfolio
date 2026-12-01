export type Locale = "pt-BR" | "en";

export interface TechItem {
  name: string;
  icon?: string;
}

export interface TechGroup {
  title: string;
  items: TechItem[];
}

export interface Project {
  name: string;
  url: string;
  description: string;
  image: string;
  /** Versoes responsivas da imagem (atributo srcset), quando existirem. */
  imageSrcSet?: string;
  imageAlt: string;
  /** Kept for fidelity with the original data shape; not read by any component. */
  imageMode?: "background";
  tags: string[];
}

/** Card de pratica (titulo + explicacao) usado nas secoes de IA e de entrega. */
export interface PracticeItem {
  title: string;
  text: string;
}

export interface OwnProjectHighlight {
  title: string;
  text: string;
}

export interface OwnProjectStat {
  value: string;
  label: string;
}

export interface ExternalLink {
  label: string;
  url: string;
}

/** Produto autoral: sem repositorio (codigo privado), so link, logo e resumo. */
export interface OwnProject {
  name: string;
  url: string;
  /** Dominio exibido no CTA, sem protocolo. */
  urlLabel: string;
  logo: string;
  logoAlt: string;
  /** Linha curta acima da tagline (natureza do produto, forma de construcao). */
  meta: string;
  tagline: string;
  summary: string;
  stack: string[];
  highlightsTitle: string;
  highlights: OwnProjectHighlight[];
  stats: OwnProjectStat[];
  /** Links secundarios exibidos ao lado do CTA principal. */
  secondaryLinks?: ExternalLink[];
}

/** Projeto autoral em bloco curto: nome, descricao e links. */
export interface ShortProject {
  name: string;
  description: string;
  links: ExternalLink[];
}

export interface LocaleContent {
  langCode: string;
  pageTitle: string;
  pageDescription: string;
  brand: string;
  role: string;
  heroTitle: string;
  /** Traz o marcador {years}, trocado pelo tempo de experiencia (lib/experience.ts). */
  heroText: string;
  ctaPrimary: string;
  ctaSecondary: string;
  portraitAlt: string;
  sectionTechTitle: string;
  sectionTechText: string;
  techGroups: TechGroup[];
  sectionAiTitle: string;
  sectionAiText: string;
  aiPractices: PracticeItem[];
  sectionDeliveryTitle: string;
  sectionDeliveryText: string;
  deliveryPipelineLabel: string;
  deliveryPipeline: string[];
  deliveryPractices: PracticeItem[];
  deliveryProfileLabel: string;
  /** Itens podem trazer o marcador {years}, trocado pelo tempo de experiencia. */
  deliveryProfile: string[];
  sectionProjectsTitle: string;
  sectionProjectsText: string;
  projectsCarouselHint: string;
  projectsPrevLabel: string;
  projectsNextLabel: string;
  projectsPrevShort: string;
  projectsNextShort: string;
  projectsPauseLabel: string;
  projectsResumeLabel: string;
  projectsPauseShort: string;
  projectsResumeShort: string;
  projectsCarouselLabel: string;
  projectVisitLabel: string;
  projects: Project[];
  sectionOwnProjectsTitle: string;
  sectionOwnProjectsText: string;
  ownProjectVisitLabel: string;
  ownProjects: OwnProject[];
  shortProjects: ShortProject[];
  sectionContactTitle: string;
  sectionContactText: string;
  channelsLabel: string;
  languageLabel: string;
  themeLabel: string;
  themeLightLabel: string;
  themeDarkLabel: string;
  themeLightShort: string;
  themeDarkShort: string;
  languagePt: string;
  languageEn: string;
  formNameLabel: string;
  formNamePlaceholder: string;
  formEmailLabel: string;
  formEmailPlaceholder: string;
  formPhoneLabel: string;
  formPhonePlaceholder: string;
  formSubjectLabel: string;
  formSubmit: string;
  formSending: string;
  subjectOptions: Record<string, string>;
  formSuccess: string;
  formError: string;
  formTransportError: string;
  formLocalProtocolError: string;
  /** Fallback: build sem NEXT_PUBLIC_CONTACT_ENDPOINT, sem Worker para chamar. */
  formStubNotice: string;
  formValidationName: string;
  formValidationEmail: string;
  formValidationPhone: string;
  formValidationSubject: string;
  footerText: string;
}

/** Imagem de projeto em WebP, nas larguras de 680 e 1360 px. */
function projectImage(slug: string): Pick<Project, "image" | "imageSrcSet"> {
  const base = `/images/projects/${slug}`;
  return {
    image: `${base}-1360.webp`,
    imageSrcSet: `${base}-680.webp 680w, ${base}-1360.webp 1360w`,
  };
}

/** Itens da stack, iguais nos dois idiomas; so os titulos dos grupos mudam. */
const TECH_ITEMS = {
  core: [
    { name: "HTML5", icon: "html5" },
    { name: "CSS3", icon: "css3" },
    { name: "Sass", icon: "sass" },
    { name: "JavaScript", icon: "javascript" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Tailwind CSS", icon: "tailwindcss" },
    { name: "styled-components", icon: "styledcomponents" },
    { name: "PHP", icon: "php" },
  ],
  frameworks: [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextdotjs" },
    { name: "Bootstrap", icon: "bootstrap" },
    { name: "Laravel", icon: "laravel" },
    { name: "WordPress", icon: "wordpress" },
  ],
  backend: [
    { name: "Node.js", icon: "nodedotjs" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MySQL", icon: "mysql" },
    { name: "Prisma", icon: "prisma" },
  ],
  componentsAndTesting: [
    { name: "Storybook", icon: "storybook" },
    { name: "Zustand" },
    { name: "TanStack Query", icon: "reactquery" },
    { name: "Vitest", icon: "vitest" },
    { name: "React Testing Library", icon: "testinglibrary" },
  ],
  content: [
    { name: "WooCommerce", icon: "woocommerce" },
    { name: "ACF" },
    { name: "CF7" },
    { name: "WPML" },
    { name: "Yoast SEO" },
    { name: "CPTs" },
  ],
  integrations: [
    { name: "REST APIs" },
    { name: "GraphQL", icon: "graphql" },
    { name: "Webhooks" },
    { name: "HubSpot", icon: "hubspot" },
    { name: "RD Station" },
    { name: "GTM", icon: "googletagmanager" },
  ],
  tools: [
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "github" },
    { name: "GitHub Actions", icon: "githubactions" },
    { name: "Docker", icon: "docker" },
    { name: "Figma", icon: "figma" },
    { name: "Vercel", icon: "vercel" },
    { name: "Azure", icon: "microsoftazure" },
  ],
} satisfies Record<string, TechItem[]>;

const LANDING_KIT_URLS = {
  code: "https://github.com/guilhermehassa/landing-kit",
  demo: "https://landing-kit-orcin.vercel.app/",
  storybook: "https://landing-kit-orcin.vercel.app/storybook/",
};

const AGENDARIUM_CASE_URL = "https://github.com/guilhermehassa/agendarium-case";

export const PORTFOLIO_CONTENT: Record<Locale, LocaleContent> = {
  "pt-BR": {
    langCode: "pt-BR",
    pageTitle: "Guilherme Hassã - Desenvolvedor Front-end Pleno",
    pageDescription:
      "Portfolio de Guilherme Hassã, Desenvolvedor Front-end Pleno (React, TypeScript e Next.js): projetos para clientes, o SaaS autoral Agendarium, stack e contato.",
    brand: "Guilherme Hassã",
    role: "Desenvolvedor Front-end Pleno",
    heroTitle: "Desenvolvedor Front-end Pleno · React, TypeScript e Next.js",
    heroText:
      "Sou desenvolvedor front-end, com {years} anos como desenvolvedor web (desde 2022). Trabalho com React, TypeScript e Next.js no front-end e, quando o projeto pede, com Node.js, PHP/Laravel e SQL no back-end. Meu diferencial é entender de conversão, tracking e integrações de marketing.",
    ctaPrimary: "Entre em contato",
    ctaSecondary: "Projetos Relevantes",
    portraitAlt: "Foto profissional de Guilherme Hassã",
    sectionTechTitle: "Tecnologias e Ferramentas",
    sectionTechText:
      "Tecnologias e ferramentas que usei em projetos reais.",
    techGroups: [
      { title: "Base", items: TECH_ITEMS.core },
      { title: "Frameworks e CMS", items: TECH_ITEMS.frameworks },
      { title: "Back-end e dados", items: TECH_ITEMS.backend },
      { title: "Componentes, estado e testes", items: TECH_ITEMS.componentsAndTesting },
      { title: "E-commerce e conteúdo", items: TECH_ITEMS.content },
      { title: "Integrações e workflow", items: TECH_ITEMS.integrations },
      { title: "Ferramentas", items: TECH_ITEMS.tools },
    ],
    sectionAiTitle: "Desenvolvimento assistido por IA",
    sectionAiText:
      "Uso Claude Code, Cursor, GitHub Copilot, Codex e Google Antigravity como parte do processo de engenharia, não como gerador de código avulso: agentes de IA (subagents, skills, MCP), documentação como contexto e revisão crítica do código gerado antes do merge.",
    aiPractices: [
      {
        title: "Agentes especializados por domínio",
        text: "Subagents com escopo e ferramentas próprios, versionados no repositório junto do código. O agente entra na tarefa já com o contexto certo, em vez de redescobrir o projeto a cada sessão.",
      },
      {
        title: "Skills e comandos versionados",
        text: "Fluxos recorrentes — revisão, release, checagem de acessibilidade — viram skills e slash commands no repositório. Mudar o procedimento é um pull request, não um prompt perdido no histórico.",
      },
      {
        title: "MCP ligando o assistente às ferramentas",
        text: "Servidores MCP dão acesso controlado a navegador, banco, documentação e serviços externos. A resposta vira leitura do estado real do sistema, com as permissões que eu defino.",
      },
      {
        title: "Documentação como contexto",
        text: "CLAUDE.md, ADRs e docs por funcionalidade vivem no repositório e são o que o assistente lê antes de escrever código. Onde doc e código divergem, o código vence e a doc é corrigida.",
      },
      {
        title: "Portão de qualidade humano",
        text: "Todo output passa por checagem de tipos, lint, testes e revisão minha antes do merge. A IA acelera a escrita; arquitetura e decisão de produto continuam humanas.",
      },
      {
        title: "Contexto enxuto, resultado previsível",
        text: "Tarefas fatiadas, escopo fechado por branch e prompts apontando para arquivos específicos. É o que separa “o agente resolveu” de “o agente reescreveu meio projeto”.",
      },
    ],
    sectionDeliveryTitle: "Engenharia, CI/CD e Deploy",
    sectionDeliveryText:
      "Como o código sai da minha máquina e chega em produção: pipeline automatizado, portão de qualidade antes da publicação e infraestrutura sob controle.",
    deliveryPipelineLabel: "Do commit à produção",
    deliveryPipeline: [
      "Commit e PR",
      "Lint e tipos",
      "Testes",
      "Build",
      "Deploy automatizado",
      "Produção",
    ],
    deliveryPractices: [
      {
        title: "Pipeline em GitHub Actions",
        text: "Push na branch principal dispara sempre o mesmo fluxo: dependências travadas por lockfile, lint, checagem de tipos, testes e build. Falhou uma etapa, nada é publicado.",
      },
      {
        title: "Deploy automatizado e repetível",
        text: "Publicação por SSH em VPS própria ou por imagem em container registry, com um deploy por vez e guarda-corpos que abortam antes de tocar em produção quando o artefato não confere.",
      },
      {
        title: "Migrations versionadas",
        text: "O banco evolui por migration versionada, aplicada no deploy antes de os containers subirem. Alteração manual em produção não faz parte do processo.",
      },
      {
        title: "Infraestrutura sob controle",
        text: "Docker Compose no desenvolvimento, Caddy como reverse proxy com TLS automático, secrets fora do repositório e variáveis injetadas em tempo de build ou execução.",
      },
      {
        title: "Testes e tipos como rede de segurança",
        text: "TypeScript estrito e suíte automatizada rodando no CI a cada push.",
      },
      {
        title: "Git com escopo fechado",
        text: "Branch derivada da principal, escopo fechado por entrega, revisão antes do merge e nenhum segredo versionado. Histórico legível é o que permite reverter rápido.",
      },
    ],
    deliveryProfileLabel: "Para contratação",
    deliveryProfile: [
      "{years} anos como desenvolvedor web (desde 2022)",
      "Do discovery ao deploy",
      "Inglês intermediário: leitura e escrita técnica",
      "Agile / Scrum",
      "Projeto multilíngue para marca global (MED-EL)",
    ],
    sectionProjectsTitle: "Projetos Relevantes",
    sectionProjectsText: "Projetos relevantes em que atuei durante minha carreira.",
    projectsCarouselHint: "",
    projectsPrevLabel: "Projeto anterior",
    projectsNextLabel: "Próximo projeto",
    projectsPrevShort: "Anterior",
    projectsNextShort: "Próximo",
    projectsPauseLabel: "Pausar a troca automática de projetos",
    projectsResumeLabel: "Retomar a troca automática de projetos",
    projectsPauseShort: "Pausar",
    projectsResumeShort: "Retomar",
    projectsCarouselLabel: "Carrossel de projetos relevantes",
    projectVisitLabel: "Ver projeto",
    projects: [
      {
        name: "Pátio Batel",
        url: "https://patiobatel.com.br",
        description: "Redesign da homepage em WordPress, com Foundation e PHP.",
        ...projectImage("patio-batel"),
        imageAlt: "Preview do projeto Pátio Batel",
        imageMode: "background",
        tags: ["Coopers Digital Production", "WordPress", "PHP", "Foundation", "UX"],
      },
      {
        name: "Paraná Banco Investimentos",
        url: "https://paranabancoinvestimentos.com.br",
        description:
          "Front-end em Next.js e React (styled-components, SASS) consumindo WordPress headless via GraphQL, com GTM e CRM.",
        ...projectImage("parana-investimentos"),
        imageAlt: "Preview do projeto Paraná Banco Investimentos",
        imageMode: "background",
        tags: ["Coopers Digital Production", "Next.js", "GraphQL", "WordPress headless", "GTM", "CRM"],
      },
      {
        name: "HearBetter (MED-EL)",
        url: "https://hearbetter.medel.com",
        description:
          "Plataforma em 4 idiomas para marca global de saúde auditiva, com WordPress, ACF, WPML e APIs em PHP.",
        ...projectImage("hearbetter"),
        imageAlt: "Preview do projeto HearBetter (MED-EL)",
        imageMode: "background",
        tags: ["Coopers Digital Production", "WordPress", "WPML", "ACF", "API"],
      },
      {
        name: "ThorBikes",
        url: "https://thorbikes.com.br",
        description:
          "Projeto freelance (abr–dez/2024): catálogo com mais de 1.000 produtos integrado ao ERP Tiny via API (PHP), com Foundation e SASS.",
        ...projectImage("thorbikes"),
        imageAlt: "Preview do projeto ThorBikes",
        imageMode: "background",
        tags: ["Freelance", "ERP Tiny", "API", "PHP", "SASS"],
      },
      {
        name: "Roca Cerâmica",
        url: "https://www.rocaceramica.com.br",
        description: "Evolução contínua do site WordPress, com SEO técnico e manutenção.",
        ...projectImage("roca-ceramica"),
        imageAlt: "Preview do projeto Roca Cerâmica",
        imageMode: "background",
        tags: ["Coopers Digital Production", "WordPress", "SEO", "Front-end", "Manutenção"],
      },
      {
        name: "Dashboard Cademí",
        url: "",
        description:
          "Reconstrução da plataforma educacional, com mais de 1 milhão de usuários, em time de 5 devs, entregue em 4 meses. Criei e mantive a biblioteca de componentes e otimizei a performance de carregamento.",
        image: "/images/projects/cademi-dashboard.svg",
        imageAlt: "Preview do projeto Dashboard Cademí",
        tags: ["Laravel", "Blade", "jQuery", "Bootstrap"],
      },
    ],
    sectionOwnProjectsTitle: "Projetos Autorais",
    sectionOwnProjectsText:
      "Projetos próprios, construídos do zero.",
    ownProjectVisitLabel: "Acessar",
    ownProjects: [
      {
        name: "Agendarium",
        url: "https://agendarium.net",
        urlLabel: "agendarium.net",
        logo: "/images/projects/agendarium-logo-horizontal.svg",
        logoAlt: "Logo do Agendarium",
        meta: "SaaS multi-tenant · Construído sozinho entre jun e out/2026 · No ar e apto a receber clientes",
        tagline:
          "Agendamento online com horário marcado para prestadores de serviço no Brasil.",
        summary:
          "Um único núcleo de produto atende múltiplas verticais por configuração — não por código. Cada estabelecimento tem uma Vitrine pública sob URL própria, onde o cliente escolhe serviço, profissional e horário sem precisar ligar ou mandar mensagem; o gestor administra agenda, equipe, serviços, produtos, planos de cliente e cobrança por um painel próprio. Sobre isso há uma camada de plataforma: assinatura por níveis, ciclo de vida de conta integrado ao gateway de pagamento e um console interno de operação e suporte.",
        stack: [
          "Next.js 15",
          "React 19",
          "TypeScript",
          "Tailwind v4",
          "PostgreSQL 16",
          "Prisma 6",
          "Auth.js v5",
          "pg-boss",
          "Zod 4",
          "Vitest",
          "Docker",
          "GitHub Actions",
          "Caddy",
          "VPS própria",
        ],
        highlightsTitle: "Destaques técnicos",
        highlights: [
          {
            title: "Integridade de agenda garantida no banco",
            text: "O anti-double-booking é uma constraint EXCLUDE USING gist do PostgreSQL sobre o intervalo do atendimento. Duas requisições concorrentes para o mesmo horário não dependem de o código lembrar de checar: o banco recusa.",
          },
          {
            title: "Disponibilidade calculada, não persistida",
            text: "Os horários livres são computados sob demanda a partir das janelas do profissional, aplicando exceções, buffer, antecedência mínima e horizonte máximo. Sem tabela de slots para desincronizar; datas em UTC, exibição em America/Sao_Paulo.",
          },
          {
            title: "Modelo revisado quando não aguentou",
            text: "A unidade de reserva deixou de ser o agendamento e passou a ser a Comanda: um container que agrega N agendamentos, produtos e cobrança numa visita só. Cancelar um item no meio do bloco sobe os seguintes na mesma transação.",
          },
          {
            title: "Notificações no padrão outbox",
            text: "Todo e-mail nasce como linha em tabela, gravada após o commit da regra de negócio — falha de e-mail nunca derruba um agendamento. Um worker separado despacha em lote com retry e backoff, com idempotência por chave única no banco.",
          },
          {
            title: "Ciclo de conta como máquina de estados",
            text: "Seis estados, cada transição disparada por evento — webhook, job ou ação de operador. A regra de leitura aplica o corte da suspensão como segunda camada, independente do job. O que cada estado libera é calculado por uma única função pura, usada pelas rotas públicas e pelo painel.",
          },
          {
            title: "Cobrança sem superfície PCI",
            text: "O cadastro não coleta nem tokeniza cartão: checkout hospedado do gateway para cartão, fatura hospedada para PIX. Nenhum dos dois muda o estado da conta — quem ativa é o webhook de pagamento, validado por token e idempotente.",
          },
        ],
        stats: [
          { value: "139 mil", label: "linhas de TypeScript" },
          { value: "59", label: "modelos de dados" },
          { value: "117", label: "páginas e route handlers" },
          { value: "697", label: "testes automatizados" },
        ],
        secondaryLinks: [{ label: "Case técnico no GitHub (sem código)", url: AGENDARIUM_CASE_URL }],
      },
    ],
    shortProjects: [
      {
        name: "landing-kit",
        description:
          "Biblioteca de componentes React acessíveis para landing pages, com Storybook, testes (Vitest e React Testing Library), Zustand, Zod e TanStack Query.",
        links: [
          { label: "Código no GitHub", url: LANDING_KIT_URLS.code },
          { label: "Demonstração", url: LANDING_KIT_URLS.demo },
          { label: "Storybook", url: LANDING_KIT_URLS.storybook },
        ],
      },
    ],
    sectionContactTitle: "Contato",
    sectionContactText:
      "Fale sobre seu projeto, necessidade de reforço no time ou oportunidade de contratação. Respondo em até 24h úteis.",
    channelsLabel: "Canais diretos",
    languageLabel: "Idioma",
    themeLabel: "Tema",
    themeLightLabel: "Modo claro",
    themeDarkLabel: "Modo escuro",
    themeLightShort: "Claro",
    themeDarkShort: "Escuro",
    languagePt: "PT-BR",
    languageEn: "EN",
    formNameLabel: "Nome",
    formNamePlaceholder: "Seu nome completo",
    formEmailLabel: "E-mail",
    formEmailPlaceholder: "voce@empresa.com",
    formPhoneLabel: "Telefone",
    formPhonePlaceholder: "(11) 99999-9999",
    formSubjectLabel: "Assunto",
    formSubmit: "Enviar contato",
    formSending: "Enviando...",
    subjectOptions: {
      "custom-project": "Projeto sob medida",
      freelance: "Freelance sob demanda",
      hiring: "Contratação para time",
    },
    formSuccess: "Mensagem enviada com sucesso. Retorno em breve pelo contato@hassa.dev.br.",
    formError:
      "Nao foi possivel enviar agora. Tente novamente em instantes ou use contato@hassa.dev.br.",
    formTransportError:
      "Erro de conexao ao enviar. Se estiver em visualizacao local, use um servidor HTTP ou teste no dominio publicado.",
    formLocalProtocolError:
      "Envio indisponivel em arquivo local (file://). Acesse via http://localhost ou no dominio publicado para enviar o formulario.",
    formStubNotice:
      "Formulário validado. O envio automático ainda não está ativo nesta versão — escreva para contato@hassa.dev.br.",
    formValidationName: "Informe seu nome completo.",
    formValidationEmail: "Informe um e-mail valido para retorno.",
    formValidationPhone: "Informe um telefone valido com DDD.",
    formValidationSubject: "Selecione um assunto para a mensagem.",
    footerText: "Guilherme Hassã - Desenvolvedor Front-end Pleno",
  },
  en: {
    langCode: "en",
    pageTitle: "Guilherme Hassã - Mid-level Front-end Developer",
    pageDescription:
      "Portfolio of Guilherme Hassã, Mid-level Front-end Developer (React, TypeScript and Next.js): client projects, the Agendarium SaaS, tech stack and contact.",
    brand: "Guilherme Hassã",
    role: "Mid-level Front-end Developer",
    heroTitle: "Mid-level Front-end Developer · React, TypeScript and Next.js",
    heroText:
      "I'm a front-end developer with {years} years of experience as a web developer (since 2022). I work with React, TypeScript and Next.js on the front end and, when the project calls for it, with Node.js, PHP/Laravel and SQL on the back end. What sets me apart: I understand conversion, tracking and marketing integrations.",
    ctaPrimary: "Get in touch",
    ctaSecondary: "Relevant Projects",
    portraitAlt: "Professional portrait of Guilherme Hassã",
    sectionTechTitle: "Technologies and Tools",
    sectionTechText:
      "Technologies and tools I have used in real projects.",
    techGroups: [
      { title: "Core", items: TECH_ITEMS.core },
      { title: "Frameworks and CMS", items: TECH_ITEMS.frameworks },
      { title: "Back end and data", items: TECH_ITEMS.backend },
      { title: "Components, state and testing", items: TECH_ITEMS.componentsAndTesting },
      { title: "E-commerce and content", items: TECH_ITEMS.content },
      { title: "Integrations and workflow", items: TECH_ITEMS.integrations },
      { title: "Tools", items: TECH_ITEMS.tools },
    ],
    sectionAiTitle: "AI-Assisted Development",
    sectionAiText:
      "I use Claude Code, Cursor, GitHub Copilot, Codex and Google Antigravity as part of the engineering process, not as a loose code generator: AI agents (subagents, skills, MCP), documentation as context and critical review of generated code before merging.",
    aiPractices: [
      {
        title: "Domain-specialized agents",
        text: "Subagents with their own scope and tools, versioned in the repository alongside the code. The agent starts a task already holding the right context instead of rediscovering the project every session.",
      },
      {
        title: "Versioned skills and commands",
        text: "Recurring flows — review, release, accessibility checks — become skills and slash commands in the repository. Changing the procedure is a pull request, not a prompt lost in someone's history.",
      },
      {
        title: "MCP wiring the assistant to real tools",
        text: "MCP servers grant controlled access to the browser, the database, documentation and external services. Answers become readings of real system state, under permissions I define.",
      },
      {
        title: "Documentation as context",
        text: "CLAUDE.md, ADRs and per-feature docs live in the repository and are what the assistant reads before writing code. Where docs and code disagree, the code wins and the docs get fixed.",
      },
      {
        title: "Human quality gate",
        text: "Every output goes through typecheck, lint, tests and my own review before the merge. AI speeds up the writing; architecture and product decisions stay human.",
      },
      {
        title: "Tight context, predictable output",
        text: "Sliced tasks, scope closed per branch and prompts pointing at specific files. That's what separates “the agent solved it” from “the agent rewrote half the project”.",
      },
    ],
    sectionDeliveryTitle: "Engineering, CI/CD and Deploy",
    sectionDeliveryText:
      "How code leaves my machine and reaches production: automated pipeline, a quality gate before publishing and infrastructure under control.",
    deliveryPipelineLabel: "From commit to production",
    deliveryPipeline: ["Commit and PR", "Lint and types", "Tests", "Build", "Automated deploy", "Production"],
    deliveryPractices: [
      {
        title: "GitHub Actions pipeline",
        text: "A push to the main branch always triggers the same flow: lockfile-pinned dependencies, lint, typecheck, tests and build. If one step fails, nothing ships.",
      },
      {
        title: "Automated, repeatable deploy",
        text: "Publishing over SSH to a self-hosted VPS or as an image in a container registry, one deploy at a time, with guardrails that abort before touching production when the artifact doesn't check out.",
      },
      {
        title: "Versioned migrations",
        text: "The database evolves through versioned migrations applied during deploy, before containers come up. Manual changes in production are not part of the process.",
      },
      {
        title: "Infrastructure under control",
        text: "Docker Compose in development, Caddy as a reverse proxy with automatic TLS, secrets kept out of the repository and variables injected at build or run time.",
      },
      {
        title: "Tests and types as a safety net",
        text: "Strict TypeScript and an automated suite running in CI on every push.",
      },
      {
        title: "Git with closed scope",
        text: "Branch off the main line, scope closed per delivery, review before merge and no secrets in version control. A readable history is what makes a fast rollback possible.",
      },
    ],
    deliveryProfileLabel: "For hiring",
    deliveryProfile: [
      "{years} years of experience as a web developer (since 2022)",
      "From discovery to deploy",
      "Intermediate English: technical reading and writing",
      "Agile / Scrum",
      "Multilingual project for a global brand (MED-EL)",
    ],
    sectionProjectsTitle: "Relevant Projects",
    sectionProjectsText: "Relevant projects I worked on throughout my career.",
    projectsCarouselHint: "",
    projectsPrevLabel: "Previous project",
    projectsNextLabel: "Next project",
    projectsPrevShort: "Previous",
    projectsNextShort: "Next",
    projectsPauseLabel: "Pause automatic project rotation",
    projectsResumeLabel: "Resume automatic project rotation",
    projectsPauseShort: "Pause",
    projectsResumeShort: "Resume",
    projectsCarouselLabel: "Relevant projects carousel",
    projectVisitLabel: "Visit project",
    projects: [
      {
        name: "Pátio Batel",
        url: "https://patiobatel.com.br",
        description: "Homepage redesign built with WordPress, Foundation and PHP.",
        ...projectImage("patio-batel"),
        imageAlt: "Preview of Pátio Batel project",
        imageMode: "background",
        tags: ["Coopers Digital Production", "WordPress", "PHP", "Foundation", "UX"],
      },
      {
        name: "Paraná Banco Investimentos",
        url: "https://paranabancoinvestimentos.com.br",
        description:
          "Next.js and React front end (styled-components, SASS) consuming headless WordPress via GraphQL, with GTM and CRM.",
        ...projectImage("parana-investimentos"),
        imageAlt: "Preview of Paraná Banco Investimentos project",
        imageMode: "background",
        tags: ["Coopers Digital Production", "Next.js", "GraphQL", "Headless WordPress", "GTM", "CRM"],
      },
      {
        name: "HearBetter (MED-EL)",
        url: "https://hearbetter.medel.com",
        description:
          "Platform in 4 languages for a global hearing health brand, with WordPress, ACF, WPML and PHP APIs.",
        ...projectImage("hearbetter"),
        imageAlt: "Preview of HearBetter (MED-EL) project",
        imageMode: "background",
        tags: ["Coopers Digital Production", "WordPress", "WPML", "ACF", "API"],
      },
      {
        name: "ThorBikes",
        url: "https://thorbikes.com.br",
        description:
          "Freelance project (Apr–Dec 2024): catalog with more than 1,000 products integrated with Tiny ERP via API (PHP), with Foundation and SASS.",
        ...projectImage("thorbikes"),
        imageAlt: "Preview of ThorBikes project",
        imageMode: "background",
        tags: ["Freelance", "Tiny ERP", "API", "PHP", "SASS"],
      },
      {
        name: "Roca Cerâmica",
        url: "https://www.rocaceramica.com.br",
        description: "Ongoing evolution of the WordPress site, with technical SEO and maintenance.",
        ...projectImage("roca-ceramica"),
        imageAlt: "Preview of Roca Cerâmica project",
        imageMode: "background",
        tags: ["Coopers Digital Production", "WordPress", "SEO", "Front-end", "Maintenance"],
      },
      {
        name: "Cademí Dashboard",
        url: "",
        description:
          "Rebuild of an educational platform with more than 1 million users, in a team of 5 developers, delivered in 4 months. I created and maintained the component library and optimized loading performance.",
        image: "/images/projects/cademi-dashboard.svg",
        imageAlt: "Preview of Cademí Dashboard project",
        tags: ["Laravel", "Blade", "jQuery", "Bootstrap"],
      },
    ],
    sectionOwnProjectsTitle: "Personal Projects",
    sectionOwnProjectsText: "Projects of my own, built from scratch.",
    ownProjectVisitLabel: "Open",
    ownProjects: [
      {
        name: "Agendarium",
        url: "https://agendarium.net",
        urlLabel: "agendarium.net",
        logo: "/images/projects/agendarium-logo-horizontal.svg",
        logoAlt: "Agendarium logo",
        meta: "Multi-tenant SaaS · Built on my own between Jun and Oct 2026 · Live and ready for customers",
        tagline: "Online appointment scheduling for Brazilian SMB service providers.",
        summary:
          "A single product core serves multiple verticals through configuration — not through code. Each business gets a public booking page under its own URL, where customers pick a service, a professional and a time slot without calling or messaging; the owner runs schedule, staff, services, products, customer plans and billing from a dedicated dashboard. On top of it sits a platform layer: tiered subscriptions, account lifecycle wired to the payment gateway and an internal operations and support console.",
        stack: [
          "Next.js 15",
          "React 19",
          "TypeScript",
          "Tailwind v4",
          "PostgreSQL 16",
          "Prisma 6",
          "Auth.js v5",
          "pg-boss",
          "Zod 4",
          "Vitest",
          "Docker",
          "GitHub Actions",
          "Caddy",
          "Self-hosted VPS",
        ],
        highlightsTitle: "Technical highlights",
        highlights: [
          {
            title: "Schedule integrity enforced by the database",
            text: "Double-booking is prevented by a PostgreSQL EXCLUDE USING gist constraint over the appointment range. Two concurrent requests for the same slot don't rely on the code remembering to check: the database refuses.",
          },
          {
            title: "Availability computed, never persisted",
            text: "Free slots are computed on demand from each professional's availability windows, applying exceptions, buffers, minimum notice and booking horizon. No slot table to drift; dates stored in UTC, rendered in America/Sao_Paulo.",
          },
          {
            title: "Domain remodeled when the model gave out",
            text: "The unit of booking is no longer the appointment but the Ticket: a container aggregating N appointments, products and billing into a single visit. Cancelling an item mid-block pulls the following ones up in the same transaction.",
          },
          {
            title: "Transactional outbox for notifications",
            text: "Every email starts as a table row written after the business rule commits — a mail failure never takes down a booking. A separate worker dispatches in batches with retry and backoff, idempotent through a unique key in the database.",
          },
          {
            title: "Account lifecycle as a state machine",
            text: "Six states, each transition triggered by an event — webhook, job or operator action. The read rule applies the suspension cutoff as a second layer, independent of the job. What each state allows is computed by a single pure function, used by the public routes and the dashboard.",
          },
          {
            title: "Billing with no PCI surface",
            text: "Signup neither collects nor tokenizes cards: hosted checkout for credit card, hosted invoice for PIX. Neither one flips the account state — activation comes from the payment webhook, token-validated and idempotent.",
          },
        ],
        stats: [
          { value: "139k", label: "lines of TypeScript" },
          { value: "59", label: "data models" },
          { value: "117", label: "pages and route handlers" },
          { value: "697", label: "automated tests" },
        ],
        secondaryLinks: [{ label: "Technical case study on GitHub (no code)", url: AGENDARIUM_CASE_URL }],
      },
    ],
    shortProjects: [
      {
        name: "landing-kit",
        description:
          "Accessible React component library for landing pages, with Storybook, tests (Vitest and React Testing Library), Zustand, Zod and TanStack Query.",
        links: [
          { label: "Code on GitHub", url: LANDING_KIT_URLS.code },
          { label: "Demo", url: LANDING_KIT_URLS.demo },
          { label: "Storybook", url: LANDING_KIT_URLS.storybook },
        ],
      },
    ],
    sectionContactTitle: "Contact",
    sectionContactText:
      "Tell me about your project, team reinforcement needs or hiring opportunity. I respond within 24 business hours.",
    channelsLabel: "Direct channels",
    languageLabel: "Language",
    themeLabel: "Theme",
    themeLightLabel: "Light mode",
    themeDarkLabel: "Dark mode",
    themeLightShort: "Light",
    themeDarkShort: "Dark",
    languagePt: "PT-BR",
    languageEn: "EN",
    formNameLabel: "Name",
    formNamePlaceholder: "Your full name",
    formEmailLabel: "Email",
    formEmailPlaceholder: "you@company.com",
    formPhoneLabel: "Phone",
    formPhonePlaceholder: "+55 11 99999-9999",
    formSubjectLabel: "Reason",
    formSubmit: "Send contact",
    formSending: "Sending...",
    subjectOptions: {
      "custom-project": "Custom project",
      freelance: "Freelance on demand",
      hiring: "Hiring for a team",
    },
    formSuccess: "Message sent successfully. I will get back soon.",
    formError: "Unable to send now. Please try again shortly or email contato@hassa.dev.br.",
    formTransportError:
      "Connection error while sending. If you are in local preview, use an HTTP server or test on the published domain.",
    formLocalProtocolError:
      "Sending is unavailable in local file mode (file://). Open via http://localhost or the published domain to submit the form.",
    formStubNotice:
      "Form validated. Automatic sending isn't live in this build yet — please email contato@hassa.dev.br.",
    formValidationName: "Please provide your full name.",
    formValidationEmail: "Please provide a valid email address.",
    formValidationPhone: "Please provide a valid phone number with area code.",
    formValidationSubject: "Please select a subject for your message.",
    footerText: "Guilherme Hassã - Mid-level Front-end Developer",
  },
};
