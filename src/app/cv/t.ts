// The CV, on screen and on paper. Facts come from the CV of December 2026 in
// his CV vault, without its numbers, the phone, the internal tools or the
// product and partner names (his rules); the vault keeps those.
export default {
  meta: {
    description: {
      en: "Luan Fabri’s CV: engineer at Loopscape since 2023, working across the stack with React, Next.js, TypeScript, Node.js and Rust, and maker of open-source apps that need only a code or a link. Download it as a PDF or print it.",
      pt: "Currículo do Luan Fabri: engenheiro na Loopscape desde 2023, trabalhando no stack inteiro com React, Next.js, TypeScript, Node.js e Rust, e criador de apps open source que só precisam de um código ou de um link. Baixe em PDF ou imprima.",
    },
  },
  title: { en: "CV", pt: "Currículo" },
  // the line under the name, the words a recruiter searches for
  role: {
    en: "Full-stack engineer | React, Next.js, TypeScript, Node.js, Rust",
    pt: "Desenvolvedor full-stack | React, Next.js, TypeScript, Node.js, Rust",
  },
  place: { en: "Jaú, SP, Brazil", pt: "Jaú, SP, Brasil" },
  email: { en: "Email", pt: "E-mail" },
  summary: {
    en: "Engineer at Loopscape since 2023, working across the stack of a SaaS for veterinary clinics: React, Next.js and TypeScript on the client; Node.js, PostgreSQL, MongoDB and Rust on the server.",
    pt: "Na Loopscape desde 2023, trabalho em toda a stack de um SaaS para clínicas veterinárias: React, Next.js e TypeScript no front-end; Node.js, PostgreSQL, MongoDB e Rust no back-end.",
  },
  summaryMore: {
    en: "Much of the work removes bottlenecks for other teams: data migration, production monitoring, document generation and build times. Led the first front-end team of a sister company’s SaaS. Outside work, built and runs axopromo, a deals app with its own crawlers, plus open-source peer-to-peer apps in Rust that need only a code or a link.",
    pt: "Boa parte do trabalho tira gargalos de outras áreas: migração de dados, monitoramento de produção, geração de documentos e tempo de build. Liderei o primeiro time de front-end do SaaS de uma empresa irmã. Fora do trabalho, criei e mantenho o axopromo, um app de promoções com crawlers próprios, além de apps open source peer-to-peer em Rust que só precisam de um código ou de um link.",
  },
  download: { en: "Download PDF", pt: "Baixar PDF" },
  // what the downloaded file is called
  file: { en: "Luan Fabri - CV.pdf", pt: "Luan Fabri - Currículo.pdf" },
  print: { en: "Print", pt: "Imprimir" },
  present: { en: "present", pt: "atual" },
  timeline: {
    en: "Timeline of roles and study, up to today",
    pt: "Linha do tempo de cargos e estudo, até hoje",
  },
  // in page order; the contents list follows it
  sections: {
    experience: { en: "Experience", pt: "Experiência" },
    projects: { en: "Projects", pt: "Projetos" },
    skills: { en: "Skills", pt: "Habilidades" },
    education: { en: "Education", pt: "Formação" },
    languages: { en: "Languages", pt: "Idiomas" },
  },
  // each role with its own work, b1 onward
  roles: {
    mid: {
      track: { en: "mid-level", pt: "pleno" },
      title: {
        en: "Mid-level front-end developer",
        pt: "Desenvolvedor front-end pleno",
      },
      b1: {
        en: "Rewrote the PDF generation service from Fastify to Rust, with Typst embedded as the layout engine and the same payload: a single binary that renders one document per core.",
        pt: "Reescrevi o serviço de geração de PDF de Fastify para Rust, com o Typst embutido como motor de layout e o mesmo payload: um binário único que renderiza um documento por núcleo.",
      },
      b2: {
        en: "Built internal tools for data migration and production monitoring, replacing slow processes that fell to other teams. Designed the core of the migration tool and guided the junior developer who built most of its interface.",
        pt: "Construí ferramentas internas de migração de dados e de monitoramento de produção, que substituíram processos lentos que ficavam com outras áreas. Projetei o núcleo da ferramenta de migração e orientei o desenvolvedor júnior que construiu a maior parte da interface.",
      },
      b3: {
        en: "Trained a small machine learning model (PyTorch) to flag anomalies in production traffic, so production bugs reach the team before customers call support.",
        pt: "Treinei um modelo pequeno de machine learning (PyTorch) para identificar anomalias no tráfego de produção, e os bugs de produção chegam ao time antes de o cliente ligar para o suporte.",
      },
      b4: {
        en: "Integrated payment terminals, WhatsApp document sending and digital prescription signing into the product, and launched a public site that validates digital prescriptions.",
        pt: "Integrei terminais de pagamento, o envio de documentos por WhatsApp e a assinatura digital de receitas ao produto, e lancei um site público que valida receitas digitais.",
      },
      b5: {
        en: "Built an interactive product tour system, later packaged as a React library: tours are written as plain-language steps (“Click New client”) and find each element on the live screen with no ids in the code, so anyone on the team can publish one without a developer.",
        pt: "Criei um sistema de tours interativos, depois empacotado como biblioteca React: o tour é escrito em passos de linguagem natural (“Clique em Novo Cliente”) e localiza cada elemento na tela real, sem ids no código, então qualquer pessoa do time publica um tour sem depender de um desenvolvedor.",
      },
      b6: {
        en: "Cut the main app’s build time and added error tracking with Sentry.",
        pt: "Reduzi o tempo de build da aplicação principal e adicionei rastreamento de erros com Sentry.",
      },
      b7: {
        en: "Church management SaaS of a sister company (May–Nov 2025): built the multi-tenant management dashboard and PWA from scratch (Next.js, Tailwind CSS, shadcn/ui), led its first front-end team and helped hire its developers.",
        pt: "SaaS de gestão de igrejas de uma empresa irmã (mai–nov 2025): construí do zero o painel de gestão e o app PWA, ambos multi-tenant (Next.js, Tailwind CSS, shadcn/ui), liderei o primeiro time de front-end e participei da contratação dos desenvolvedores.",
      },
    },
    junior: {
      track: { en: "junior", pt: "júnior" },
      title: {
        en: "Junior front-end developer",
        pt: "Desenvolvedor front-end júnior",
      },
      b1: {
        en: "Migrated the main app from React 16 in JavaScript to TypeScript and Vite.",
        pt: "Migrei a aplicação principal de React 16 em JavaScript para TypeScript e Vite.",
      },
      b2: {
        en: "Rebuilt the sales website, blog and knowledge base in Next.js for performance and SEO, campaign landing pages included.",
        pt: "Reconstruí o site de vendas, o blog e a base de conhecimento em Next.js com foco em performance e SEO, incluindo as landing pages de campanha.",
      },
      b3: {
        en: "Wrote the first PDF microservice, in Fastify, for the AdonisJS back end.",
        pt: "Escrevi o primeiro microsserviço de PDF, em Fastify, para o back-end em AdonisJS.",
      },
    },
    intern: {
      track: { en: "intern", pt: "estágio" },
      title: { en: "Front-end intern", pt: "Estagiário de front-end" },
      b1: {
        en: "Built the development team’s internal task manager in React and Firebase.",
        pt: "Construí o gerenciador de tarefas interno do time de desenvolvimento em React e Firebase.",
      },
    },
  },
  projects: {
    axopromo: {
      en: "the day’s supermarket deals in Jaú in one feed, each discount checked against that product’s own price history. Python crawlers on a daily Railway cron, Next.js on Vercel, PostgreSQL with Drizzle ORM.",
      pt: "as promoções do dia nos mercados de Jaú num feed só, cada desconto comparado com o histórico de preço do próprio produto. Crawlers em Python num cron diário no Railway, Next.js na Vercel, PostgreSQL com Drizzle ORM.",
    },
    wrapped: {
      en: "anyone’s year on GitHub played as a story built from their own contribution squares, with a poster of each screen and a video of the year made in the browser. Next.js, GitHub GraphQL API, GitHub OAuth (Better Auth), three.js and Rapier physics, video encoded in a Web Worker, in English and Portuguese.",
      pt: "o ano de qualquer pessoa no GitHub contado como uma história feita dos próprios quadradinhos de contribuição, com um pôster de cada tela e um vídeo do ano feitos no navegador. Next.js, API GraphQL do GitHub, login com GitHub OAuth (Better Auth), three.js e física com Rapier, vídeo codificado num Web Worker, em português e inglês.",
    },
    deskline: {
      en: "remote desktop with no server to run, in Rust (egui, iroh). Connects with a code and an accept prompt, with file transfer, sound, chat, up to 4K at 240\u00a0fps with GPU encoding, screen reader support and a Windows service for the sign-in screen. Made to replace AnyDesk when helping family and friends.",
      pt: "acesso remoto sem servidor para rodar, em Rust (egui, iroh). Conecta com um código e um pedido de aceite, com transferência de arquivos, som, chat, até 4K a 240\u00a0fps com encode na GPU, suporte a leitor de tela e um serviço do Windows para a tela de login. Criado para substituir o AnyDesk ao ajudar família e amigos.",
    },
    sightline: {
      en: "screen sharing as a link, live in the browser with sound. React and WebRTC, with peers meeting over public Nostr relays: a static site with no server in the middle.",
      pt: "compartilhamento de tela por link, ao vivo no navegador e com som. React e WebRTC, com os peers se encontrando por relays públicos do Nostr: um site estático, sem servidor no meio.",
    },
    slideline: {
      en: "any deck full screen in the browser (.pptx, PDF, Markdown, HTML, images), as an installable PWA that works offline, with the phone as the remote over WebRTC through a QR code.",
      pt: "qualquer apresentação em tela cheia no navegador (.pptx, PDF, Markdown, HTML, imagens), num PWA instalável que funciona offline, com o celular de passador por WebRTC a partir de um QR code.",
    },
    hostline: {
      en: "localhost shared as a link. A Rust CLI, also on npm, prints a link and a QR code; a service worker in the visitor’s browser loads the port from the host’s machine over a WebRTC data channel, hot reload included.",
      pt: "o localhost compartilhado por link. Uma CLI em Rust, também no npm, gera um link e um QR code; um service worker no navegador de quem abre carrega a porta da máquina de quem compartilha por um data channel WebRTC, com hot reload.",
    },
    partyline: {
      en: "a party game show in the terminal, in Rust (ratatui, iroh), joined by invite code over the LAN or the internet.",
      pt: "game show no terminal para jogar com os amigos, em Rust (ratatui, iroh), com entrada por código de convite na rede local ou pela internet.",
    },
    echo: {
      en: "notes on real PostgreSQL compiled to WebAssembly in the browser, that pick out deadlines, tasks and recurring words from each line.",
      pt: "notas com PostgreSQL de verdade compilado para WebAssembly no navegador, que acham prazos, tarefas e palavras recorrentes em cada linha.",
    },
    betterIntl: {
      en: "typed, file-based i18n for Next.js, used by this site in English and Portuguese.",
      pt: "i18n tipado e baseado em arquivos para Next.js, usado por este site em inglês e português.",
    },
  },
  skills: {
    languages: { en: "Languages", pt: "Linguagens" },
    languagesList: {
      en: "TypeScript, JavaScript, Rust, Python, SQL",
      pt: "TypeScript, JavaScript, Rust, Python, SQL",
    },
    front: { en: "Front end", pt: "Front-end" },
    frontList: {
      en: "React, Next.js, Vite, Tailwind CSS, shadcn/ui, Base UI, PWAs, accessibility",
      pt: "React, Next.js, Vite, Tailwind CSS, shadcn/ui, Base UI, PWA, acessibilidade",
    },
    back: { en: "Back end", pt: "Back-end" },
    backList: {
      en: "Node.js, AdonisJS, Fastify, REST APIs, GraphQL, OAuth",
      pt: "Node.js, AdonisJS, Fastify, APIs REST, GraphQL, OAuth",
    },
    data: { en: "Data", pt: "Dados" },
    dataList: {
      en: "PostgreSQL, MongoDB, Drizzle ORM",
      pt: "PostgreSQL, MongoDB, Drizzle ORM",
    },
    infra: { en: "Infrastructure", pt: "Infraestrutura" },
    infraList: {
      en: "Docker, Vercel, Railway, GitHub Actions (CI/CD), Sentry",
      pt: "Docker, Vercel, Railway, GitHub Actions (CI/CD), Sentry",
    },
    web: { en: "Web platform", pt: "Plataforma web" },
    webList: {
      en: "WebRTC, WebGL (three.js), Web Workers, Service Workers, WebAssembly",
      pt: "WebRTC, WebGL (three.js), Web Workers, Service Workers, WebAssembly",
    },
    native: { en: "Native and networking", pt: "Nativo e redes" },
    nativeList: {
      en: "Rust (egui, ratatui), peer-to-peer (iroh, Nostr), Typst",
      pt: "Rust (egui, ratatui), peer-to-peer (iroh, Nostr), Typst",
    },
    ai: { en: "AI", pt: "IA" },
    aiList: {
      en: "model training (PyTorch), AI-assisted development (Claude Code, Cursor)",
      pt: "treino de modelos (PyTorch), desenvolvimento assistido por IA (Claude Code, Cursor)",
    },
    practices: { en: "Practices", pt: "Práticas" },
    practicesList: {
      en: "automated tests (Bun), multi-tenant architecture, observability, performance, Git",
      pt: "testes automatizados (Bun), arquitetura multi-tenant, observabilidade, performance, Git",
    },
  },
  education: {
    track: { en: "fatec", pt: "fatec" },
    title: {
      en: "Technologist degree in Internet Systems (3-year undergraduate program)",
      pt: "Tecnólogo em Sistemas para Internet",
    },
    school: {
      en: "Fatec Jahu (Jahu College of Technology)",
      pt: "Fatec Jahu (Faculdade de Tecnologia de Jahu)",
    },
  },
  languages: {
    en: "Portuguese (native), English (professional working proficiency)",
    pt: "Português (nativo), inglês (profissional)",
  },
};
