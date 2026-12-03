import type { Language } from '../i18n/LanguageContext';
import type { ProjectItem } from '../types/portfolio';

/**
 * REGISTRO CENTRAL E REUTILIZÁVEL DE PROJETOS REAIS — HENRIQUE OLIVEIRA
 *
 * Para cadastrar um novo projeto sem reconstruir a galeria:
 * 1. Adicione um novo objeto seguindo a interface ProjectItem.
 * 2. Coloque capturas otimizadas (.webp) em `/public/projects/` (ou demos em `/public/demos/`).
 * 3. Para visualização 360° real, informe `model3dUrl: '/models/seu-modelo.glb'`
 *    OU `images360: ['/projects/360/frame-01.webp', ...]`.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'projeto-apple',
    name: 'Lançamento Apple — Vitrine Interativa',
    category: 'Front-end · Vitrine Interativa',
    shortDescription:
      'Vitrine interativa de lançamentos Apple (Apple Watch Series 10, AirPods Max e Vision Pro) com carrossel animado, autoplay inteligente e estética futurista.',
    description:
      'Aplicação front-end de apresentação de produtos Apple com foco em impacto visual e interação fluida. Exibe Apple Watch Series 10, AirPods Max e Vision Pro em um carrossel dinâmico com círculos tecnológicos animados, indicadores numéricos e controle por setas com autoplay automático.',
    objective:
      'Criar uma página de lançamento sofisticada que destaque produtos tecnológicos com transições fluidas, leitura imediata e sensação de produto premium.',
    problemSolved:
      'Apresentar múltiplos lançamentos de hardware em uma única tela sem poluição visual, mantendo o foco total em um produto por vez com navegação intuitiva.',
    solution:
      'Construção em HTML5, CSS3 e JavaScript puro com manipulação de estado ativo dos slides, indicadores sincronizados (número + dots), reinício inteligente do temporizador de autoplay e tipografia futurista (Orbitron e Montserrat).',
    contribution:
      'Desenvolvimento completo da estrutura HTML semântica, estilização visual e animações em CSS3, além da lógica de carrossel, indicadores e temporizador em JavaScript.',
    features: [
      'Showcase interativo de Apple Watch Series 10, AirPods Max e Vision Pro',
      'Navegação manual por setas (anterior/próximo) sincronizada com indicadores numéricos e dots',
      'Autoplay automático a cada 3 segundos com reinício ao interagir',
      'Composição visual futurista com círculos tecnológicos animados e tipografia Orbitron',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Animações CSS', 'DOM'],
    mainImage: '/projects/previews/projeto-apple-page.webp',
    pagePreviewImage: '/projects/previews/projeto-apple-page.webp',
    deviceType: 'web',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/projeto-apple-page.webp',
        caption: 'Lançamento Apple — Página Principal ao Vivo',
      },
      {
        src: '/demos/projeto-apple/img/apple-watch-series-10.webp',
        caption: 'Apple Watch Series 10 — Novo Lançamento',
      },
      {
        src: '/demos/projeto-apple/img/airpods-max.webp',
        caption: 'AirPods Max — Som Premium',
      },
      {
        src: '/demos/projeto-apple/img/vision-pro.webp',
        caption: 'Apple Vision Pro — Alta Performance',
      },
    ],
    liveUrl: '/demos/projeto-apple/index.html',
    allowIframe: true,
    githubUrl: 'https://github.com/HenrriqueOliveira/Lan-amento-Apple',
    model3dUrl: null,
    images360: [],
    status: 'Demo Ao Vivo',
    previewVariant: 'custom',
    explodedLayers: [
      {
        id: 'apple-browser',
        label: 'Viewport Fullscreen',
        category: 'Navegador',
        summary: 'Container principal ocupando a tela inteira com foco visual contínuo no produto em exibição.',
        techNote: 'HTML5 · Viewport Dedicado',
        zIndexOffset: 0,
      },
      {
        id: 'apple-header',
        label: 'Cabeçalho Lançamento Apple',
        category: 'Cabeçalho',
        summary: 'Identidade de marca à esquerda combinada à barra de navegação limpa no topo.',
        techNote: 'Header Fixo · Tipografia Orbitron',
        zIndexOffset: 1,
      },
      {
        id: 'apple-menu',
        label: 'Menu Principal',
        category: 'Menu',
        summary: 'Links diretos para Home, Produtos e Contatos alinhados horizontalmente.',
        techNote: 'Nav Semântica · CSS Flexbox',
        zIndexOffset: 2,
      },
      {
        id: 'apple-sections',
        label: 'Palco Tech Circle',
        category: 'Seções',
        summary: 'Área central com círculos tecnológicos decorativos criando profundidade ao redor do hardware.',
        techNote: 'Camada Visual · CSS Positioning',
        zIndexOffset: 3,
      },
      {
        id: 'apple-cards',
        label: 'Slides de Produtos',
        category: 'Cards',
        summary: 'Cada item agrupa imagem em destaque, tag, nome do produto e especificações principais.',
        techNote: 'Classe .item.active · Transições',
        zIndexOffset: 4,
      },
      {
        id: 'apple-components',
        label: 'Motor de Carrossel & Autoplay',
        category: 'Componentes',
        summary: 'Script em JavaScript gerenciando índice circular, intervalo de 3s e sincronização visual.',
        techNote: 'Vanilla JS · setInterval',
        zIndexOffset: 5,
      },
      {
        id: 'apple-elements',
        label: 'Setas, Números e Dots',
        category: 'Elementos de interface',
        summary: 'Botões prev/next, contador numérico (01–03), pontos indicadores e CTA Saiba Mais.',
        techNote: 'Feedback Imediato · Controles',
        zIndexOffset: 6,
      },
    ],
  },
  {
    id: 'landing-page-food',
    name: 'Food — Landing Page Gastronômica',
    category: 'Landing Page · Delivery · UI',
    shortDescription:
      'Landing page completa de restaurante e delivery com cardápio de pratos especiais, depoimentos, opções de pagamento, modo escuro (Dark Mode) e animações de scroll.',
    description:
      'Página gastronômica responsiva desenvolvida para apresentar cardápio, avaliações de clientes e formas de pagamento com navegação fluida, alternância de tema claro/escuro (Dark Mode), menu mobile e animações progressivas na rolagem.',
    objective:
      'Oferecer uma vitrine digital convidativa para pedidos online, combinando apelo visual dos pratos, prova social e fluxo direto até o pagamento.',
    problemSolved:
      'Organizar cardápio, canais de contato, depoimentos e opções de pagamento em uma experiência responsiva rápida tanto no desktop quanto no celular.',
    solution:
      'Interface modular construída com HTML5, CSS3, JavaScript, jQuery, Font Awesome e ScrollReveal, incluindo ScrollSpy automático no menu, menu mobile colapsável, Dark Mode e IntersectionObserver para revelar os pratos.',
    contribution:
      'Desenvolvimento do layout completo, menu responsivo, integração de ScrollReveal e IntersectionObserver, implementação do Dark Mode e estruturação das seções de cardápio, depoimentos e pagamento.',
    features: [
      'Alternância de Dark Mode integrada diretamente no cabeçalho',
      'Cardápio interativo com 4 pratos (Especial, Tradicional, Executivo e Premium)',
      'Seção de depoimentos de clientes com classificação por estrelas e foto do chef',
      'Bloco de pagamento (Cartão, Pix e Dinheiro), menu mobile responsivo e ScrollSpy no menu',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'ScrollReveal', 'Font Awesome'],
    mainImage: '/projects/previews/landing-food-page.webp',
    pagePreviewImage: '/projects/previews/landing-food-page.webp',
    deviceType: 'web',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/landing-food-page.webp',
        caption: 'Food — Página Principal Completa',
      },
      {
        src: '/demos/landing-food/src/images/hero.png',
        caption: 'Banner Principal — O sabor que vai até você',
      },
      {
        src: '/demos/landing-food/src/images/dish.png',
        caption: 'Prato Especial — Cardápio',
      },
      {
        src: '/demos/landing-food/src/images/dish2.png',
        caption: 'Prato Tradicional — Cardápio',
      },
      {
        src: '/demos/landing-food/src/images/dish3.png',
        caption: 'Prato Executivo — Cardápio',
      },
      {
        src: '/demos/landing-food/src/images/dish4.png',
        caption: 'Prato Premium — Cardápio',
      },
      {
        src: '/demos/landing-food/src/images/chef.png',
        caption: 'Seção de Depoimentos & Chef',
      },
    ],
    liveUrl: '/demos/landing-food/index.html',
    allowIframe: true,
    githubUrl: 'https://github.com/HenrriqueOliveira/landing-page-food-theme-main',
    model3dUrl: null,
    images360: [],
    status: 'Demo Ao Vivo',
    previewVariant: 'landing',
    explodedLayers: [
      {
        id: 'food-browser',
        label: 'Documento Responsivo',
        category: 'Navegador',
        summary: 'Página single-page com rolagem suave entre seções e suporte dinâmico a tema claro/escuro.',
        techNote: 'HTML5 · Dark Mode Class',
        zIndexOffset: 0,
      },
      {
        id: 'food-header',
        label: 'Cabeçalho com Tema & CTA',
        category: 'Cabeçalho',
        summary: 'Logo food, botão Peça aqui e alternador de Dark Mode com sombra dinâmica ao rolar.',
        techNote: 'jQuery Scroll Shadow · Theme Toggle',
        zIndexOffset: 1,
      },
      {
        id: 'food-menu',
        label: 'Navegação Desktop & Mobile',
        category: 'Menu',
        summary: 'Links com destaque automático pela seção visível (ScrollSpy) e gaveta mobile expansível.',
        techNote: 'ScrollSpy · #mobile_menu',
        zIndexOffset: 2,
      },
      {
        id: 'food-sections',
        label: 'Seções Início, Cardápio, Avaliações e Pagamento',
        category: 'Seções',
        summary: 'Fluxo narrativo de conversão desde o banner principal até a finalização do pedido.',
        techNote: 'ScrollReveal · Fluxo Editorial',
        zIndexOffset: 3,
      },
      {
        id: 'food-cards',
        label: 'Cards de Pratos & Depoimentos',
        category: 'Cards',
        summary: 'Pratos animados via IntersectionObserver e cards de avaliação com estrelas.',
        techNote: 'IntersectionObserver · .dish.animate',
        zIndexOffset: 4,
      },
      {
        id: 'food-components',
        label: 'Painel de Pagamento & Rodapé Wave',
        category: 'Componentes',
        summary: 'Seleção de Cartão, Pix e Dinheiro acompanhada de rodapé ilustrado em SVG.',
        techNote: 'Payment Box · Wave SVG',
        zIndexOffset: 5,
      },
      {
        id: 'food-elements',
        label: 'Botões CTA, Telefone & Redes Sociais',
        category: 'Elementos de interface',
        summary: 'Botões de pedido, atalho telefônico clicável e links sociais com Font Awesome.',
        techNote: 'Font Awesome 6 · Microinterações',
        zIndexOffset: 6,
      },
    ],
  },
  {
    id: 'espaco-pets',
    name: 'Espaço Pets — Spa & Cuidado Premium',
    category: 'Full Stack · React · Supabase',
    shortDescription:
      'Plataforma web completa para spa botânico, banho & tosa signature, daycare monitorado e agendamento online para cães e gatos, com React, Framer Motion e Supabase.',
    description:
      'Aplicação SPA multi-páginas criada com React, Vite, React Router, Framer Motion e Supabase. Apresenta serviços de bem-estar pet com experiência editorial sofisticada, transições animadas entre rotas e fluxo completo de login, agendamento, pagamento e confirmação.',
    objective:
      'Digitalizar a jornada de clientes de um centro de bem-estar pet premium, integrando apresentação institucional, agendamento e autenticação em uma única interface fluida.',
    problemSolved:
      'Substituir agendamentos manuais e páginas estáticas por uma aplicação moderna com fluxo estruturado de agendamento, pagamento, confirmação e integração com banco/serviços Supabase.',
    solution:
      'Arquitetura React modular com 7 rotas gerenciadas pelo React Router DOM, transições cinematográficas de página usando Framer Motion (AnimatePresence), efeitos de barra de progresso/ambient background e cliente Supabase configurado.',
    contribution:
      'Desenvolvimento completo da aplicação React + Vite, criação das 7 páginas e componentes reutilizáveis, animações com Framer Motion e integração inicial com Supabase.',
    features: [
      '7 rotas completas: Home, Sobre Nós, Agendamento, Login, Pagamento, Confirmação e Contato',
      'Transições suaves entre páginas com Framer Motion (AnimatePresence)',
      'Integração com Supabase (@supabase/supabase-js) para camada de dados e autenticação',
      'Efeitos visuais dedicados: barra de progresso de leitura, fundo ambiente e botão voltar ao topo',
    ],
    technologies: ['React', 'Vite', 'React Router', 'Framer Motion', 'Supabase', 'CSS3'],
    mainImage: '/projects/previews/espaco-pets-page.webp',
    pagePreviewImage: '/projects/previews/espaco-pets-page.webp',
    deviceType: 'web',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/espaco-pets-page.webp',
        caption: 'Espaço Pets — Página Principal ao Vivo',
      },
      {
        src: '/projects/espaco-pets/hero-wellness.webp',
        caption: 'Hero — Bem-Estar, Spa Botânico & Cuidado Premium',
      },
      {
        src: '/projects/espaco-pets/grooming-organic.webp',
        caption: 'Banho & Tosa Signature Orgânico',
      },
      {
        src: '/projects/espaco-pets/daycare-social.webp',
        caption: 'Daycare Social Monitorado',
      },
      {
        src: '/projects/espaco-pets/founders.webp',
        caption: 'Página Sobre Nós & Equipe',
      },
    ],
    liveUrl: '/demos/espaco-pets/index.html',
    allowIframe: true,
    githubUrl: 'https://github.com/HenrriqueOliveira/Espa-o-Pets',
    model3dUrl: null,
    images360: [],
    status: 'Demo Ao Vivo',
    previewVariant: 'landing',
    explodedLayers: [
      {
        id: 'pets-browser',
        label: 'SPA React + Vite',
        category: 'Navegador',
        summary: 'Aplicação single-page com roteamento client-side via BrowserRouter e reset automático de scroll.',
        techNote: 'React 18 · React Router DOM 6',
        zIndexOffset: 0,
      },
      {
        id: 'pets-header',
        label: 'Navbar & Barra de Progresso',
        category: 'Cabeçalho',
        summary: 'Cabeçalho persistente acompanhado de ScrollProgressBar e identidade editorial.',
        techNote: 'Navbar.jsx · ScrollProgressBar',
        zIndexOffset: 1,
      },
      {
        id: 'pets-menu',
        label: 'Navegação de Fluxo Completo',
        category: 'Menu',
        summary: 'Acesso direto para Home, Sobre Nós, Agendamento, Contato e Login.',
        techNote: '7 Rotas Mapeadas',
        zIndexOffset: 2,
      },
      {
        id: 'pets-sections',
        label: 'Páginas Animadas (AnimatePresence)',
        category: 'Seções',
        summary: 'Troca de páginas com transição de opacidade, deslocamento vertical e desfoque suave.',
        techNote: 'Framer Motion · Page Transitions',
        zIndexOffset: 3,
      },
      {
        id: 'pets-cards',
        label: 'Cards de Serviços & Spa Botânico',
        category: 'Cards',
        summary: 'Apresentação fotográfica de banho orgânico, daycare social e cuidados veterinários.',
        techNote: 'Assets Dedicados · Editorial UI',
        zIndexOffset: 4,
      },
      {
        id: 'pets-components',
        label: 'Módulos de Agendamento, Login & Pagamento',
        category: 'Componentes',
        summary: 'Fluxo transacional conectado ao cliente Supabase (src/lib/supabase.js).',
        techNote: 'Supabase JS · Fluxo de Confirmação',
        zIndexOffset: 5,
      },
      {
        id: 'pets-elements',
        label: 'Efeitos & Controles de Navegação',
        category: 'Elementos de interface',
        summary: 'AmbientBackground, ScrollToTopButton, inputs estilizados e CTAs de agendamento.',
        techNote: 'Effects.jsx · UX Refinada',
        zIndexOffset: 6,
      },
    ],
  },
  {
    id: 'runflow-lumina-health',
    name: 'RUNFLOW (Lumina Health) — Corrida & Performance',
    category: 'Full Stack · PWA · Firebase',
    shortDescription:
      'Ecossistema completo de corrida e condicionamento físico com rastreamento GPS ao vivo, importação/exportação GPX, planos de treino, segmentos, armário de tênis e modo offline PWA.',
    description:
      'Aplicação web progressiva (PWA) para atletas acompanharem corridas, segmentos, mapas GPS ao vivo, clubes/eventos e equipamentos. Desenvolvida com React 19, TypeScript, Tailwind CSS, Motion, Firebase/Firestore e Google Maps API, com alternância entre modos Claro e Escuro.',
    objective:
      'Entregar uma plataforma atlética completa diretamente no navegador, instalável como PWA e preparada para sincronização em nuvem e uso offline.',
    problemSolved:
      'Reunir em um único aplicativo o rastreamento ao vivo via GPS, registro manual/GPX, planos de treino estruturados, feed social de atividades e controle de quilometragem de tênis.',
    solution:
      'Arquitetura React 19 + TypeScript + Vite com Firebase/Firestore para sincronização de dados, Google Maps para telemetria ao vivo, utilitários próprios de GPX e geração de card de compartilhamento, além de Service Worker PWA.',
    contribution:
      'Projeto presente no workspace atual (Lumina Health), reunindo arquitetura multi-view, persistência Firestore, utilitários GPX, componentes de celebração/detalhes e suporte PWA.',
    features: [
      'Rastreamento de corrida ao vivo com mapa GPS e importação/exportação de arquivos GPX',
      'Feed de atividades, edição de treinos, celebração de metas e gerador de card de compartilhamento',
      'Planos de treino, exploração de segmentos, clubes/eventos e armário de tênis (Gear)',
      'Suporte PWA instalável com indicador offline, sincronização Firestore e modos Claro/Escuro',
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Firebase / Firestore',
      'Google Maps API',
      'PWA',
    ],
    mainImage: '/projects/previews/runflow-page.webp',
    pagePreviewImage: '/projects/previews/runflow-page.webp',
    deviceType: 'web',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/runflow-page.webp',
        caption: 'RUNFLOW — Aplicação Principal ao Vivo',
      },
      {
        src: '/projects/runflow/screen_520cdd70.webp',
        caption: 'RUNFLOW — Dashboard & Experiência Principal',
      },
      {
        src: '/projects/runflow/screen_05147f7d.webp',
        caption: 'Módulo de Atividades & Performance',
      },
      {
        src: '/projects/runflow/screen_6f861767.webp',
        caption: 'Rotas, Segmentos & Telemetria',
      },
      {
        src: '/projects/runflow/screen_1209ee68.webp',
        caption: 'Visão de Treinos & Perfil Atlético',
      },
    ],
    liveUrl: '/demos/runflow/index.html',
    allowIframe: true,
    githubUrl: 'https://github.com/HenrriqueOliveira/Lumina-Health',
    model3dUrl: null,
    images360: [],
    status: 'Demo Ao Vivo',
    previewVariant: 'runflow',
    explodedLayers: [
      {
        id: 'run-browser',
        label: 'Shell PWA Instalável',
        category: 'Navegador',
        summary: 'Service Worker, manifesto web e detecção de conectividade online/offline para uso contínuo.',
        techNote: 'Vite PWA · Offline Ready',
        zIndexOffset: 0,
      },
      {
        id: 'run-header',
        label: 'Barra de Performance & Tema',
        category: 'Cabeçalho',
        summary: 'Acesso a notificações, status de sincronização Firestore e alternância Claro/Escuro.',
        techNote: 'Firestore Sync · Theme Switch',
        zIndexOffset: 1,
      },
      {
        id: 'run-menu',
        label: 'Navegação de Módulos Atléticos',
        category: 'Menu',
        summary: 'Alternância entre Dashboard, Feed, Corrida ao Vivo, Treinos, Segmentos, Clubes e Perfil/Gear.',
        techNote: 'Multi-View App Shell',
        zIndexOffset: 2,
      },
      {
        id: 'run-sections',
        label: 'Seções de Mapa GPS & Telemetria',
        category: 'Seções',
        summary: 'Visualização de rotas com Google Maps, mapas vetoriais SVG e métricas semanais.',
        techNote: 'LiveGpsMap · RouteMapSvg',
        zIndexOffset: 3,
      },
      {
        id: 'run-cards',
        label: 'Cards de Atividade & Tênis',
        category: 'Cards',
        summary: 'Cartões de corrida com ritmo, distância, quilometragem de calçados e compartilhamento.',
        techNote: 'shareCardGenerator · Gear',
        zIndexOffset: 4,
      },
      {
        id: 'run-components',
        label: 'Modais & Utilitários GPX',
        category: 'Componentes',
        summary: 'Registro manual de corrida, importação/exportação GPX, autenticação e celebração de marcos.',
        techNote: 'gpxImport / gpxExport · Firebase',
        zIndexOffset: 5,
      },
      {
        id: 'run-elements',
        label: 'Controles de Corrida & Badges PWA',
        category: 'Elementos de interface',
        summary: 'Controles de corrida ao vivo, indicador offline, botão de instalação PWA e alertas.',
        techNote: 'useOnlineStatus · usePWAInstall',
        zIndexOffset: 6,
      },
    ],
  },
  {
    id: 'encanto-festas',
    name: 'Encanto Festas — Eventos de Luxo',
    category: 'Full Stack · React · Stripe · Supabase',
    shortDescription:
      'Plataforma editorial de design de eventos de luxo com construtor interativo de experiências, galeria curada, checkout de consultoria via Stripe, Supabase e concierge com IA.',
    description:
      'Aplicação web sofisticada para design de eventos de alto padrão com estética editorial minimalista (Playfair Display e Montserrat), construtor interativo de eventos, modal de agendamento/checkout integrado ao Stripe e Supabase, além de widget de concierge inteligente.',
    objective:
      'Elevar a presença digital de uma marca de eventos de luxo, conduzindo visitantes da inspiração visual até o agendamento pago de consultoria personalizada.',
    problemSolved:
      'Transformar orçamentos manuais em uma experiência digital imersiva com personalização de evento, prova social, galeria curada e fluxo de consultoria online.',
    solution:
      'Arquitetura em React 19, TypeScript, Tailwind CSS e Motion com seções editoriais fluidas, construtor interativo (EventBuilderSection), modal de checkout Stripe, camada Supabase e assistente concierge via Gemini API.',
    contribution:
      'Desenvolvimento completo da interface editorial, construtor interativo de eventos, modal de consultoria/checkout, galeria e widget concierge.',
    features: [
      'Construtor interativo de eventos (Event Builder) para personalização sob medida',
      'Fluxo de agendamento de consultoria com integração Stripe e Supabase',
      'Widget de Concierge inteligente integrado à Gemini API',
      'Direção de arte editorial com Playfair Display, animações Motion e galeria curada',
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Motion', 'Stripe', 'Supabase', 'Gemini AI'],
    mainImage: '/projects/previews/encanto-festas-page.webp',
    pagePreviewImage: '/projects/previews/encanto-festas-page.webp',
    deviceType: 'web',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/encanto-festas-page.webp',
        caption: 'Encanto Festas — Experiência Editorial & Hero de Luxo',
      },
    ],
    liveUrl: '/demos/encanto-festas/index.html',
    allowIframe: true,
    githubUrl: null,
    model3dUrl: null,
    images360: [],
    status: 'Demo Ao Vivo',
    previewVariant: 'landing',
    explodedLayers: [
      {
        id: 'encanto-browser',
        label: 'Viewport Editorial SPA',
        category: 'Navegador',
        summary: 'Documento single-page com rolagem suave, paleta creme/dourada e tipografia serifada.',
        techNote: 'React 19 · Vite · Smooth Scroll',
        zIndexOffset: 0,
      },
      {
        id: 'encanto-header',
        label: 'Navbar Minimalista',
        category: 'Cabeçalho',
        summary: 'Identidade Encanto Festas combinada a atalhos discretos para experiências e consultoria.',
        techNote: 'Navbar.tsx · Glass Header',
        zIndexOffset: 1,
      },
      {
        id: 'encanto-menu',
        label: 'Navegação de Seções Curadas',
        category: 'Menu',
        summary: 'Acesso direto a Sobre, Experiências, Event Builder, Galeria e Depoimentos.',
        techNote: 'Anchor Navigation · Responsive',
        zIndexOffset: 2,
      },
      {
        id: 'encanto-sections',
        label: 'Hero, Sobre & Experiências',
        category: 'Seções',
        summary: 'Seções narrativas com animações suaves Motion apresentando a assinatura estética.',
        techNote: 'Motion · Editorial Storytelling',
        zIndexOffset: 3,
      },
      {
        id: 'encanto-cards',
        label: 'Galeria Curada & Depoimentos',
        category: 'Cards',
        summary: 'Composições fotográficas de eventos e relatos de clientes em grid responsivo.',
        techNote: 'GallerySection · Testimonials',
        zIndexOffset: 4,
      },
      {
        id: 'encanto-components',
        label: 'Event Builder & Checkout Stripe',
        category: 'Componentes',
        summary: 'Simulador interativo de evento e modal de checkout de consultoria conectado a Stripe/Supabase.',
        techNote: 'EventBuilder · ConsultationCheckout',
        zIndexOffset: 5,
      },
      {
        id: 'encanto-elements',
        label: 'Concierge IA & Microinterações',
        category: 'Elementos de interface',
        summary: 'Widget flutuante de concierge com IA, botões dourados e feedback visual.',
        techNote: 'ConciergeWidget · Gemini API',
        zIndexOffset: 6,
      },
    ],
  },
  {
    id: 'lilac-ecommerce',
    name: 'LILAC — E-commerce de Moda',
    category: 'Front-end · E-commerce · UI',
    shortDescription:
      'Vitrine de e-commerce de moda com catálogo dinâmico via JSON, filtros por categoria persistentes via URLSearchParams, busca instantânea e sacola salva em LocalStorage.',
    description:
      'Aplicação de e-commerce de moda contemporânea estruturada com arquitetura modular, vitrine alimentada por JSON, navegação por categorias sincronizada com a URL (deep-linking de filtros), busca em tempo real e gaveta de sacola persistida no navegador.',
    objective:
      'Criar uma loja virtual rápida, elegante e modular demonstrando domínio de manipulação de estado, filtros por URL e persistência no front-end.',
    problemSolved:
      'Entregar uma vitrine filtrável e compartilhável por URL sem necessidade de backend complexo, preservando os itens escolhidos na sacola entre visitas.',
    solution:
      'Catálogo JSON desacoplado (produtos, lançamentos e categorias), filtros via URLSearchParams, busca em tempo real e carrinho interativo com LocalStorage e design responsivo Mobile First.',
    contribution:
      'Desenvolvimento do layout editorial LILAC, catálogo JSON, sistema de filtros sincronizados na URL, carrinho lateral interativo e otimização de assets em WebP.',
    features: [
      'Vitrine dinâmica alimentada por arquivos JSON (Destaques, Lançamentos e Categorias)',
      'Filtros por categoria persistentes na URL (URLSearchParams) e busca instantânea',
      'Sacola lateral interativa com soma automática e persistência via LocalStorage',
      'Layout responsivo Mobile First com identidade minimalista roxo/lilás',
    ],
    technologies: ['JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'LocalStorage'],
    mainImage: '/projects/previews/lilac-page.webp',
    pagePreviewImage: '/projects/previews/lilac-page.webp',
    deviceType: 'web',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/lilac-page.webp',
        caption: 'LILAC — Vitrine de Moda & Coleção em Destaque',
      },
    ],
    liveUrl: '/demos/lilac/index.html',
    allowIframe: true,
    githubUrl: null,
    model3dUrl: null,
    images360: [],
    status: 'Demo Ao Vivo',
    previewVariant: 'landing',
    explodedLayers: [
      {
        id: 'lilac-browser',
        label: 'Vitrine E-commerce Responsiva',
        category: 'Navegador',
        summary: 'Página de loja virtual com URL amigável sincronizada com os filtros ativos.',
        techNote: 'URLSearchParams · Mobile First',
        zIndexOffset: 0,
      },
      {
        id: 'lilac-header',
        label: 'TopBar & Cabeçalho Sticky',
        category: 'Cabeçalho',
        summary: 'Faixa promocional, marca LILAC, campo de busca e contador dinâmico da sacola.',
        techNote: 'Sticky Header · Cart Badge',
        zIndexOffset: 1,
      },
      {
        id: 'lilac-menu',
        label: 'Filtros de Categoria',
        category: 'Menu',
        summary: 'Pílulas clicáveis para Todos, Óculos, Bolsas, Calçados e Roupas sincronizadas na URL.',
        techNote: 'Dynamic Filter Pills',
        zIndexOffset: 2,
      },
      {
        id: 'lilac-sections',
        label: 'Banner Coleção & Benefícios',
        category: 'Seções',
        summary: 'Hero fotográfico de moda seguido por faixa de vantagens (frete, parcelamento, segurança).',
        techNote: 'Hero Banner · Editorial Layout',
        zIndexOffset: 3,
      },
      {
        id: 'lilac-cards',
        label: 'Grid de Produtos & Categorias',
        category: 'Cards',
        summary: 'Cartões de produto com selo de desconto, avaliação por estrelas e preço promocional.',
        techNote: 'JSON Driven Catalog · WebP',
        zIndexOffset: 4,
      },
      {
        id: 'lilac-components',
        label: 'Gaveta da Sacola (LocalStorage)',
        category: 'Componentes',
        summary: 'Drawer lateral de carrinho com atualização em tempo real e persistência local.',
        techNote: 'LocalStorage Cart · Drawer UI',
        zIndexOffset: 5,
      },
      {
        id: 'lilac-elements',
        label: 'CTAs de Compra & Badges',
        category: 'Elementos de interface',
        summary: 'Botões Adicionar à Sacola, badges de desconto (-20%) e campo de busca.',
        techNote: 'Conversion UI · Microinterações',
        zIndexOffset: 6,
      },
    ],
  },
  {
    id: 'casa-ilimitada-ibb',
    name: 'Casa Ilimitada IBB — Gestão & Células',
    category: 'Full Stack · PWA · Firebase',
    shortDescription:
      'Plataforma completa de gestão pastoral e rede de células (13 Casas Pioneiras) com dashboard em tempo real, mapa territorial, trilha de discipulado, reuniões ao vivo e copiloto pastoral com IA.',
    description:
      'Aplicação Full Stack PWA desenvolvida com React 19, TypeScript, Tailwind CSS, Firebase/Firestore e Google Maps API para gerenciar uma rede de células e pequenos grupos, com controle de presença, mural oficial, cartões de convite, metas com IA e acesso por equipe.',
    objective:
      'Centralizar o acompanhamento pastoral, a saúde das 13 Casas Pioneiras e a expansão territorial em um sistema acessível no computador e instalável no celular.',
    problemSolved:
      'Substituir planilhas dispersas e relatórios manuais por um painel unificado em tempo real com mapa territorial, controle de pessoas, discipulado e relatórios automatizados.',
    solution:
      'Arquitetura React 19 + TypeScript + Vite PWA integrada ao Firebase/Firestore com regras de segurança dedicadas, Google Maps para visualização territorial, geração de cartões/PDFs (jsPDF) e copiloto pastoral com IA.',
    contribution:
      'Desenvolvimento completo das abas Dashboard, Casas, Pessoas, Mapa e Mais, modais operacionais (Reunião ao Vivo, Trilha de Discipulado, Convites, Copiloto IA) e arquitetura PWA/Firestore.',
    features: [
      'Dashboard pastoral em tempo real com acompanhamento das 13 Casas Pioneiras',
      'Mapa territorial interativo, gestão de pessoas e trilha de discipulado',
      'Modais de Reunião ao Vivo, Cartão de Decisão, Convites e Copiloto Pastoral com IA',
      'Suporte PWA instalável com sincronização Firebase/Firestore e temas Claro/Escuro',
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Firebase / Firestore', 'Google Maps', 'PWA', 'Gemini AI'],
    mainImage: '/projects/previews/casa-ilimitada-page.webp',
    pagePreviewImage: '/projects/previews/casa-ilimitada-page.webp',
    deviceType: 'web',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/casa-ilimitada-page.webp',
        caption: 'Casa Ilimitada IBB — Painel Principal & Gestão Pastoral',
      },
      {
        src: '/projects/previews/casa-ilimitada-mobile.webp',
        caption: 'Casa Ilimitada IBB — Experiência Mobile PWA',
      },
    ],
    liveUrl: '/demos/casa-ilimitada/index.html',
    allowIframe: true,
    githubUrl: null,
    model3dUrl: null,
    images360: [],
    status: 'Demo Ao Vivo',
    previewVariant: 'dashboard',
    explodedLayers: [
      {
        id: 'casa-browser',
        label: 'Aplicação PWA Instalável',
        category: 'Navegador',
        summary: 'Shell responsivo com manifesto web e temas Claro/Escuro para desktop e celular.',
        techNote: 'Vite PWA · React 19',
        zIndexOffset: 0,
      },
      {
        id: 'casa-header',
        label: 'Identidade IBB & Acesso Rápido',
        category: 'Cabeçalho',
        summary: 'Emblema Casa Ilimitada, status de nuvem e atalhos para ações pastorais.',
        techNote: 'Brand Emblem · Cloud Status',
        zIndexOffset: 1,
      },
      {
        id: 'casa-menu',
        label: 'Navegação em 5 Módulos',
        category: 'Menu',
        summary: 'Alternância imediata entre Dashboard, Casas, Pessoas, Mapa Territorial e Mais.',
        techNote: 'Multi-Tab Architecture',
        zIndexOffset: 2,
      },
      {
        id: 'casa-sections',
        label: 'Dashboard & Mapa Territorial',
        category: 'Seções',
        summary: 'Visão consolidada da rede de células, mural oficial e distribuição geográfica.',
        techNote: 'DashboardTab · MapaTab',
        zIndexOffset: 3,
      },
      {
        id: 'casa-cards',
        label: 'Cards das 13 Casas & Pessoas',
        category: 'Cards',
        summary: 'Indicadores de frequência, liderança, discipulado e convites compartilháveis.',
        techNote: 'CasasTab · PessoasTab',
        zIndexOffset: 4,
      },
      {
        id: 'casa-components',
        label: 'Modais Operacionais & Copiloto IA',
        category: 'Componentes',
        summary: 'Reunião ao Vivo, Trilha de Discipulado, Metas com IA e Copiloto Pastoral.',
        techNote: 'PastoralAICopilot · Firestore',
        zIndexOffset: 5,
      },
      {
        id: 'casa-elements',
        label: 'Ações Rápidas, Convites & PDF',
        category: 'Elementos de interface',
        summary: 'Exportação de relatórios, geração de cartões de convite e badges de equipe.',
        techNote: 'jsPDF · html2canvas · Auth',
        zIndexOffset: 6,
      },
    ],
  },
  {
    id: 'atmosia-climate-sentinel',
    name: 'Atmosia — Climate Sentinel (Clima & IA)',
    category: 'Full Stack · Meteorologia · IA',
    shortDescription:
      'Plataforma profissional de monitoramento meteorológico em tempo real, previsão climática avançada, alertas de riscos naturais e interface dedicada para desktop e mobile.',
    description:
      'Sistema de inteligência climática (Atmosia Sentinel) construído em React 19, TypeScript e Tailwind CSS, combinando monitoramento em tempo real, índices atmosféricos, previsão horária/semanal, análise preditiva com IA e modo dedicado para smartphone.',
    objective:
      'Entregar um painel meteorológico de alta densidade informacional com leitura imediata, visual futurista e centro de alertas para riscos climáticos.',
    problemSolved:
      'Reunir dados meteorológicos críticos, previsão estendida e alertas de segurança climática em uma interface clara que se adapta tanto a telas amplas quanto ao celular.',
    solution:
      'Arquitetura React 19 + TypeScript com layouts especializados para Desktop e Mobile (`components/desktop` e `components/mobile`), geolocalização e integração com IA preditiva (Gemini API).',
    contribution:
      'Desenvolvimento completo dos módulos Desktop e Mobile, painel de telemetria climática, centro de alertas e visualização de previsão.',
    features: [
      'Monitoramento meteorológico em tempo real com telemetria atmosférica detalhada',
      'Centro de alertas de riscos naturais e recomendações com IA preditiva',
      'Arquitetura dupla otimizada com interfaces dedicadas para Desktop e Mobile',
      'Suporte a geolocalização e visualização clara de previsões horárias e semanais',
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Geolocation API', 'Gemini AI'],
    mainImage: '/projects/previews/atmosia-page.webp',
    pagePreviewImage: '/projects/previews/atmosia-page.webp',
    deviceType: 'web',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/atmosia-page.webp',
        caption: 'Atmosia Sentinel — Painel Climático Desktop',
      },
      {
        src: '/projects/previews/atmosia-mobile.webp',
        caption: 'Atmosia — Interface Companion Mobile',
      },
    ],
    liveUrl: '/demos/atmosia/index.html',
    allowIframe: true,
    githubUrl: null,
    model3dUrl: null,
    images360: [],
    status: 'Demo Ao Vivo',
    previewVariant: 'dashboard',
    explodedLayers: [
      {
        id: 'atmosia-browser',
        label: 'Console Climático Responsivo',
        category: 'Navegador',
        summary: 'Shell adaptativo que alterna automaticamente entre estação Desktop e modo Mobile.',
        techNote: 'React 19 · Adaptive Layout',
        zIndexOffset: 0,
      },
      {
        id: 'atmosia-header',
        label: 'Barra Atmosia Sentinel & Localização',
        category: 'Cabeçalho',
        summary: 'Seletor de cidades, geolocalização e status em tempo real do monitoramento.',
        techNote: 'Geolocation · City Selector',
        zIndexOffset: 1,
      },
      {
        id: 'atmosia-menu',
        label: 'Navegação de Telemetria',
        category: 'Menu',
        summary: 'Acesso rápido às visões de clima atual, previsão estendida, radar e alertas.',
        techNote: 'Desktop & Mobile Nav',
        zIndexOffset: 2,
      },
      {
        id: 'atmosia-sections',
        label: 'Painel de Condições Atuais & Previsão',
        category: 'Seções',
        summary: 'Temperatura principal, sensação térmica, curvas horárias e tendência semanal.',
        techNote: 'Weather Telemetry Grid',
        zIndexOffset: 3,
      },
      {
        id: 'atmosia-cards',
        label: 'Cards de Índices Atmosféricos',
        category: 'Cards',
        summary: 'Umidade, vento, índice UV, visibilidade, pressão atmosférica e qualidade do ar.',
        techNote: 'Metric Cards · Glass UI',
        zIndexOffset: 4,
      },
      {
        id: 'atmosia-components',
        label: 'Motor de Alertas & IA Preditiva',
        category: 'Componentes',
        summary: 'Análise inteligente de riscos naturais e recomendações de segurança climática.',
        techNote: 'Gemini AI · Risk Alerts',
        zIndexOffset: 5,
      },
      {
        id: 'atmosia-elements',
        label: 'Badges de Risco & Controles Rápidos',
        category: 'Elementos de interface',
        summary: 'Indicadores visuais de severidade, botões de alerta e alternância de unidades.',
        techNote: 'High-Contrast Alert UI',
        zIndexOffset: 6,
      },
    ],
  },
];

export const PROJECTS_EN: ProjectItem[] = [
  {
    ...PROJECTS[0],
    name: 'Apple Launch — Interactive Showcase',
    category: 'Front-end · Interactive Showcase',
    shortDescription:
      'Interactive Apple product launch showcase (Apple Watch Series 10, AirPods Max, and Vision Pro) with animated carousel, smart autoplay, and futuristic aesthetic.',
    description:
      'Front-end product showcase focused on visual impact and fluid interaction. Presents Apple Watch Series 10, AirPods Max, and Vision Pro in a dynamic carousel with animated tech rings, numeric indicators, and arrow controls with smart autoplay.',
    objective:
      'Create a refined product launch experience that highlights hardware releases with smooth transitions, immediate clarity, and premium polish.',
    problemSolved:
      'Showcase multiple hardware launches on a single screen without clutter, keeping focus on one product at a time with intuitive navigation.',
    solution:
      'Built with semantic HTML5, CSS3, and Vanilla JavaScript managing active slide state, synchronized indicators (counter + dots), smart autoplay reset on interaction, and futuristic Orbitron & Montserrat typography.',
    contribution:
      'Full implementation of semantic HTML structure, CSS3 styling and animations, plus carousel logic, synchronized indicators, and autoplay timer in JavaScript.',
    features: [
      'Interactive showcase for Apple Watch Series 10, AirPods Max, and Vision Pro',
      'Manual arrow navigation (prev/next) synced with numeric counter and dot indicators',
      '3-second smart autoplay that resets automatically on user interaction',
      'Futuristic visual staging with animated concentric tech circles and Orbitron typography',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'CSS Animations', 'DOM'],
    gallery: [
      {
        src: '/projects/previews/projeto-apple-page.webp',
        caption: 'Apple Launch — Live Home Page',
      },
      {
        src: '/demos/projeto-apple/img/apple-watch-series-10.webp',
        caption: 'Apple Watch Series 10 — New Release',
      },
      {
        src: '/demos/projeto-apple/img/airpods-max.webp',
        caption: 'AirPods Max — Studio Audio',
      },
      {
        src: '/demos/projeto-apple/img/vision-pro.webp',
        caption: 'Apple Vision Pro — Spatial Computing',
      },
    ],
    explodedLayers: [
      {
        id: 'apple-browser',
        label: 'Fullscreen Viewport',
        category: 'Navegador',
        summary: 'Main viewport filling the screen to keep continuous visual focus on the active product.',
        techNote: 'HTML5 · Dedicated Viewport',
        zIndexOffset: 0,
      },
      {
        id: 'apple-header',
        label: 'Apple Launch Header',
        category: 'Cabeçalho',
        summary: 'Brand identity on the left paired with a clean top navigation bar.',
        techNote: 'Fixed Header · Orbitron Display',
        zIndexOffset: 1,
      },
      {
        id: 'apple-menu',
        label: 'Primary Navigation',
        category: 'Menu',
        summary: 'Direct links to Home, Products, and Contact aligned horizontally.',
        techNote: 'Semantic Nav · CSS Flexbox',
        zIndexOffset: 2,
      },
      {
        id: 'apple-sections',
        label: 'Tech Circle Stage',
        category: 'Seções',
        summary: 'Central area with decorative concentric tech rings creating depth behind the hardware.',
        techNote: 'Visual Layer · CSS Positioning',
        zIndexOffset: 3,
      },
      {
        id: 'apple-cards',
        label: 'Product Slides',
        category: 'Cards',
        summary: 'Each slide combines product photography, launch tag, title, and key specifications.',
        techNote: '.item.active Class · Transitions',
        zIndexOffset: 4,
      },
      {
        id: 'apple-components',
        label: 'Carousel & Autoplay Engine',
        category: 'Componentes',
        summary: 'JavaScript module controlling circular indexing, 3s autoplay interval, and visual sync.',
        techNote: 'Vanilla JS · setInterval',
        zIndexOffset: 5,
      },
      {
        id: 'apple-elements',
        label: 'Arrows, Counter & Dots',
        category: 'Elementos de interface',
        summary: 'Prev/next controls, numeric counter (01–03), indicator dots, and Learn More CTA.',
        techNote: 'Instant Feedback · Controls',
        zIndexOffset: 6,
      },
    ],
  },
  {
    ...PROJECTS[1],
    name: 'Food — Culinary Landing Page',
    category: 'Landing Page · Delivery · UI',
    shortDescription:
      'Complete restaurant & delivery landing page featuring curated dishes, customer testimonials, payment options, Dark Mode toggle, and scroll animations.',
    description:
      'Responsive culinary landing page crafted to present dishes, customer reviews, and payment methods with smooth navigation, Light/Dark Mode switching, mobile drawer menu, and progressive scroll reveal animations.',
    objective:
      'Deliver an appetizing digital storefront for online orders combining dish presentation, social proof, and a clear path to checkout.',
    problemSolved:
      'Organize menu items, contact channels, testimonials, and payment methods into a fast, responsive experience across desktop and mobile.',
    solution:
      'Modular interface built with HTML5, CSS3, JavaScript, jQuery, Font Awesome, and ScrollReveal, featuring automatic menu ScrollSpy, collapsible mobile drawer, Dark Mode, and IntersectionObserver dish animations.',
    contribution:
      'Full layout development, responsive navigation, ScrollReveal and IntersectionObserver integration, Dark Mode implementation, and menu/reviews/payment sections.',
    features: [
      'Integrated Light/Dark Mode switcher right in the top header',
      'Interactive menu showcasing 4 signature dishes (Special, Traditional, Executive, Premium)',
      'Customer testimonials section with star ratings and chef spotlight',
      'Payment methods panel (Card, Pix, Cash), responsive mobile menu, and ScrollSpy',
    ],
    gallery: [
      {
        src: '/projects/previews/landing-food-page.webp',
        caption: 'Food — Full Live Landing Page',
      },
      {
        src: '/demos/landing-food/src/images/hero.png',
        caption: 'Hero Banner — Flavor Delivered to You',
      },
      {
        src: '/demos/landing-food/src/images/dish.png',
        caption: 'Special Dish — Menu',
      },
      {
        src: '/demos/landing-food/src/images/dish2.png',
        caption: 'Traditional Dish — Menu',
      },
      {
        src: '/demos/landing-food/src/images/dish3.png',
        caption: 'Executive Dish — Menu',
      },
      {
        src: '/demos/landing-food/src/images/dish4.png',
        caption: 'Premium Dish — Menu',
      },
      {
        src: '/demos/landing-food/src/images/chef.png',
        caption: 'Testimonials & Chef Section',
      },
    ],
    explodedLayers: [
      {
        id: 'food-browser',
        label: 'Responsive Document',
        category: 'Navegador',
        summary: 'Single-page layout with smooth section scrolling and dynamic Light/Dark theme support.',
        techNote: 'HTML5 · Dark Mode Class',
        zIndexOffset: 0,
      },
      {
        id: 'food-header',
        label: 'Header with Theme & CTA',
        category: 'Cabeçalho',
        summary: 'Food logo, Order Now CTA, and Dark Mode toggle with dynamic scroll shadow.',
        techNote: 'jQuery Scroll Shadow · Theme Toggle',
        zIndexOffset: 1,
      },
      {
        id: 'food-menu',
        label: 'Desktop & Mobile Navigation',
        category: 'Menu',
        summary: 'Navigation links highlighted automatically via ScrollSpy plus expandable mobile drawer.',
        techNote: 'ScrollSpy · #mobile_menu',
        zIndexOffset: 2,
      },
      {
        id: 'food-sections',
        label: 'Hero, Menu, Reviews & Payment',
        category: 'Seções',
        summary: 'Conversion-focused narrative flow from hero banner down to payment options.',
        techNote: 'ScrollReveal · Editorial Flow',
        zIndexOffset: 3,
      },
      {
        id: 'food-cards',
        label: 'Dish & Testimonial Cards',
        category: 'Cards',
        summary: 'Dishes animated with IntersectionObserver alongside star-rated review cards.',
        techNote: 'IntersectionObserver · .dish.animate',
        zIndexOffset: 4,
      },
      {
        id: 'food-components',
        label: 'Payment Panel & SVG Wave Footer',
        category: 'Componentes',
        summary: 'Card, Pix, and Cash selection block paired with an illustrated SVG wave footer.',
        techNote: 'Payment Box · Wave SVG',
        zIndexOffset: 5,
      },
      {
        id: 'food-elements',
        label: 'CTAs, Phone & Social Links',
        category: 'Elementos de interface',
        summary: 'Order buttons, click-to-call shortcut, and Font Awesome social icon controls.',
        techNote: 'Font Awesome 6 · Micro-interactions',
        zIndexOffset: 6,
      },
    ],
  },
  {
    ...PROJECTS[2],
    name: 'Espaço Pets — Botanical Spa & Care',
    category: 'Full Stack · React · Supabase',
    shortDescription:
      'Complete web platform for a botanical pet spa, signature grooming, monitored daycare, and online booking for dogs and cats using React, Framer Motion, and Supabase.',
    description:
      'Multi-page React SPA built with Vite, React Router, Framer Motion, and Supabase. Presents premium pet wellness services with an editorial look, animated route transitions, and a full booking, login, payment, and confirmation flow.',
    objective:
      'Digitize the customer journey for a premium pet wellness center, uniting brand storytelling, booking, and authentication in one fluid app.',
    problemSolved:
      'Replace manual scheduling and static brochures with a structured web application featuring booking, payment, confirmation, and Supabase backend integration.',
    solution:
      'Modular React architecture with 7 routes managed via React Router DOM, cinematic page transitions using Framer Motion (AnimatePresence), reading progress/ambient effects, and Supabase client integration.',
    contribution:
      'Complete React + Vite application development, 7 pages and reusable components, Framer Motion transitions, and Supabase client setup.',
    features: [
      '7 complete routes: Home, About Us, Booking, Login, Payment, Confirmation, and Contact',
      'Smooth page transitions powered by Framer Motion (AnimatePresence)',
      'Supabase integration (@supabase/supabase-js) for data layer and authentication',
      'Dedicated UI polish: reading progress bar, ambient background, and back-to-top button',
    ],
    gallery: [
      {
        src: '/projects/previews/espaco-pets-page.webp',
        caption: 'Espaço Pets — Live Web Application',
      },
      {
        src: '/projects/espaco-pets/hero-wellness.webp',
        caption: 'Hero — Botanical Spa & Premium Pet Wellness',
      },
      {
        src: '/projects/espaco-pets/grooming-organic.webp',
        caption: 'Signature Organic Bath & Grooming',
      },
      {
        src: '/projects/espaco-pets/daycare-social.webp',
        caption: 'Monitored Social Daycare',
      },
      {
        src: '/projects/espaco-pets/founders.webp',
        caption: 'About Us & Founders Team',
      },
    ],
    explodedLayers: [
      {
        id: 'pets-browser',
        label: 'React + Vite SPA',
        category: 'Navegador',
        summary: 'Single-page application with client-side BrowserRouter navigation and automatic scroll reset.',
        techNote: 'React 18 · React Router DOM 6',
        zIndexOffset: 0,
      },
      {
        id: 'pets-header',
        label: 'Navbar & Progress Bar',
        category: 'Cabeçalho',
        summary: 'Persistent top navigation paired with ScrollProgressBar and editorial branding.',
        techNote: 'Navbar.jsx · ScrollProgressBar',
        zIndexOffset: 1,
      },
      {
        id: 'pets-menu',
        label: 'Full-Flow Navigation',
        category: 'Menu',
        summary: 'Direct access to Home, About Us, Booking, Contact, and Login flows.',
        techNote: '7 Mapped Routes',
        zIndexOffset: 2,
      },
      {
        id: 'pets-sections',
        label: 'Animated Pages (AnimatePresence)',
        category: 'Seções',
        summary: 'Route switching with smooth opacity, vertical shift, and subtle blur transitions.',
        techNote: 'Framer Motion · Page Transitions',
        zIndexOffset: 3,
      },
      {
        id: 'pets-cards',
        label: 'Service & Spa Cards',
        category: 'Cards',
        summary: 'Editorial photography cards highlighting organic grooming, social daycare, and care.',
        techNote: 'Custom Assets · Editorial UI',
        zIndexOffset: 4,
      },
      {
        id: 'pets-components',
        label: 'Booking, Login & Payment Modules',
        category: 'Componentes',
        summary: 'Transactional booking journey connected to the Supabase client (src/lib/supabase.js).',
        techNote: 'Supabase JS · Confirmation Flow',
        zIndexOffset: 5,
      },
      {
        id: 'pets-elements',
        label: 'Effects & Navigation Controls',
        category: 'Elementos de interface',
        summary: 'AmbientBackground, ScrollToTopButton, styled inputs, and booking CTAs.',
        techNote: 'Effects.jsx · Refined UX',
        zIndexOffset: 6,
      },
    ],
  },
  {
    ...PROJECTS[3],
    name: 'RUNFLOW (Lumina Health) — Running & Performance',
    category: 'Full Stack · PWA · Firebase',
    shortDescription:
      'Complete running and fitness ecosystem featuring live GPS tracking, GPX import/export, training plans, segments, shoe gear tracker, and offline-ready PWA mode.',
    description:
      'Installable Progressive Web App (PWA) for athletes to track runs, segments, live GPS maps, clubs/events, and gear mileage. Built with React 19, TypeScript, Tailwind CSS, Motion, Firebase/Firestore, and Google Maps API, including Light and Dark themes.',
    objective:
      'Deliver a full-featured athletic platform right in the browser, installable as a PWA and engineered for cloud sync and offline resilience.',
    problemSolved:
      'Unify live GPS tracking, manual/GPX workout logging, structured training plans, social activity feeds, and running shoe mileage tracking in one cohesive app.',
    solution:
      'React 19 + TypeScript + Vite architecture backed by Firebase/Firestore cloud sync, Google Maps live telemetry, custom GPX parsers, share-card generation, and a PWA Service Worker.',
    contribution:
      'Full-stack PWA project combining multi-view app architecture, Firestore persistence, GPX utilities, milestone celebration components, and offline PWA support.',
    features: [
      'Live run tracking with GPS map plus GPX file import and export',
      'Activity feed, workout editing, goal celebrations, and shareable run card generator',
      'Training plans, segment explorer, running clubs/events, and shoe mileage tracker (Gear)',
      'Installable PWA with offline indicator, Firestore real-time sync, and Light/Dark themes',
    ],
    gallery: [
      {
        src: '/projects/previews/runflow-page.webp',
        caption: 'RUNFLOW — Live Running PWA',
      },
      {
        src: '/projects/runflow/screen_520cdd70.webp',
        caption: 'RUNFLOW — Dashboard & Main Experience',
      },
      {
        src: '/projects/runflow/screen_05147f7d.webp',
        caption: 'Activities & Performance Module',
      },
      {
        src: '/projects/runflow/screen_6f861767.webp',
        caption: 'Routes, Segments & Telemetry',
      },
      {
        src: '/projects/runflow/screen_1209ee68.webp',
        caption: 'Training Plans & Athlete Profile',
      },
    ],
    explodedLayers: [
      {
        id: 'run-browser',
        label: 'Installable PWA Shell',
        category: 'Navegador',
        summary: 'Service Worker, web manifest, and online/offline connectivity detection for uninterrupted use.',
        techNote: 'Vite PWA · Offline Ready',
        zIndexOffset: 0,
      },
      {
        id: 'run-header',
        label: 'Performance & Theme Bar',
        category: 'Cabeçalho',
        summary: 'Quick access to notifications, Firestore sync status, and Light/Dark theme switching.',
        techNote: 'Firestore Sync · Theme Switch',
        zIndexOffset: 1,
      },
      {
        id: 'run-menu',
        label: 'Athletic Module Navigation',
        category: 'Menu',
        summary: 'Seamless switching across Dashboard, Feed, Live Run, Training, Segments, Clubs, and Gear.',
        techNote: 'Multi-View App Shell',
        zIndexOffset: 2,
      },
      {
        id: 'run-sections',
        label: 'GPS Map & Telemetry Views',
        category: 'Seções',
        summary: 'Interactive Google Maps route rendering, SVG vector route previews, and weekly analytics.',
        techNote: 'LiveGpsMap · RouteMapSvg',
        zIndexOffset: 3,
      },
      {
        id: 'run-cards',
        label: 'Activity & Shoe Gear Cards',
        category: 'Cards',
        summary: 'Run cards displaying pace, distance, shoe mileage wear, and social share cards.',
        techNote: 'shareCardGenerator · Gear',
        zIndexOffset: 4,
      },
      {
        id: 'run-components',
        label: 'Modals & GPX Utilities',
        category: 'Componentes',
        summary: 'Manual run logger, GPX import/export utilities, authentication, and milestone modals.',
        techNote: 'gpxImport / gpxExport · Firebase',
        zIndexOffset: 5,
      },
      {
        id: 'run-elements',
        label: 'Run Controls & PWA Badges',
        category: 'Elementos de interface',
        summary: 'Live run controls, offline status indicator, PWA install trigger, and status alerts.',
        techNote: 'useOnlineStatus · usePWAInstall',
        zIndexOffset: 6,
      },
    ],
  },
  {
    ...PROJECTS[4],
    name: 'Encanto Festas — Luxury Event Design',
    category: 'Full Stack · React · Stripe · Supabase',
    shortDescription:
      'Editorial luxury event design platform featuring an interactive Event Builder, curated gallery, Stripe & Supabase consultation checkout, and AI concierge widget.',
    description:
      'Refined web application for luxury event curation built with React 19, TypeScript, Tailwind CSS, and Motion. Combines editorial typography, an interactive Event Builder, Stripe/Supabase consultation checkout, and an AI-powered concierge assistant.',
    objective:
      'Elevate a luxury event brand online, guiding prospective clients from visual inspiration to booking paid bespoke consultations.',
    problemSolved:
      'Replace manual quote requests with an immersive digital showcase offering interactive event customization, curated galleries, and direct checkout.',
    solution:
      'React 19 + TypeScript + Motion architecture with editorial sections, interactive EventBuilderSection, Stripe consultation checkout modal, Supabase layer, and Gemini AI concierge widget.',
    contribution:
      'Full development of the editorial UI, interactive Event Builder, consultation checkout modal, curated gallery, and AI concierge widget.',
    features: [
      'Interactive Event Builder for bespoke luxury event customization',
      'Consultation booking & checkout flow integrated with Stripe and Supabase',
      'Floating AI Concierge widget powered by the Gemini API',
      'Editorial art direction with Playfair Display, Motion animations, and curated gallery',
    ],
    gallery: [
      {
        src: '/projects/previews/encanto-festas-page.webp',
        caption: 'Encanto Festas — Luxury Editorial Hero Experience',
      },
    ],
  },
  {
    ...PROJECTS[5],
    name: 'LILAC — Fashion E-commerce',
    category: 'Front-end · E-commerce · UI',
    shortDescription:
      'Modern fashion storefront powered by dynamic JSON catalogs, URLSearchParams persistent category filters, live search, and LocalStorage shopping bag.',
    description:
      'Contemporary fashion e-commerce storefront designed with modular architecture, JSON-driven product catalogs, shareable URL-synced category filters, real-time search, and a persistent shopping bag drawer.',
    objective:
      'Deliver a fast, elegant storefront demonstrating clean front-end state management, URL-driven filtering, and client-side persistence.',
    problemSolved:
      'Provide shareable filtered product views and persistent cart state without heavyweight backend dependencies.',
    solution:
      'Decoupled JSON catalogs (featured, launches, categories), URLSearchParams filter routing, instant search, LocalStorage cart drawer, and WebP-optimized product media.',
    contribution:
      'Complete editorial LILAC UI, JSON catalog structure, URL filter synchronization, interactive cart drawer, and WebP asset optimization.',
    features: [
      'Dynamic storefront powered by JSON catalogs (Featured, Launches, and Categories)',
      'URL-persisted category filters (URLSearchParams) and instant product search',
      'Interactive slide-over shopping bag with live totals and LocalStorage persistence',
      'Mobile-First responsive layout with minimalist lilac/violet brand direction',
    ],
    gallery: [
      {
        src: '/projects/previews/lilac-page.webp',
        caption: 'LILAC — Fashion Storefront & Featured Collection',
      },
    ],
  },
  {
    ...PROJECTS[6],
    name: 'Casa Ilimitada IBB — Cell Network & Pastoral Ops',
    category: 'Full Stack · PWA · Firebase',
    shortDescription:
      'Full-stack pastoral management & cell network platform (13 Pioneer Homes) with real-time dashboard, territorial map, discipleship trail, live meetings, and Pastoral AI Copilot.',
    description:
      'Installable Full Stack PWA built with React 19, TypeScript, Tailwind CSS, Firebase/Firestore, and Google Maps API to oversee a cell-group network with attendance tracking, official mural, invite cards, AI goals, and team permissions.',
    objective:
      'Unify pastoral oversight, tracking of 13 Pioneer Homes, and territorial outreach in a single responsive platform for desktop and mobile.',
    problemSolved:
      'Replace fragmented spreadsheets and manual reporting with a real-time cloud dashboard featuring territorial maps, people management, and automated insights.',
    solution:
      'React 19 + TypeScript + Vite PWA backed by Firebase/Firestore with custom security rules, Google Maps territorial view, jsPDF report/card generation, and a Gemini AI Pastoral Copilot.',
    contribution:
      'End-to-end development of Dashboard, Homes, People, Map, and More modules, operational modals (Live Meeting, Discipleship Trail, Invites, AI Copilot), and PWA/Firestore architecture.',
    features: [
      'Real-time pastoral dashboard tracking 13 Pioneer Homes and cell health',
      'Interactive territorial map, people directory, and discipleship trail',
      'Live Meeting, Decision Card, Invite Card, and Pastoral AI Copilot modals',
      'Installable PWA with Firebase/Firestore cloud sync and Light/Dark themes',
    ],
    gallery: [
      {
        src: '/projects/previews/casa-ilimitada-page.webp',
        caption: 'Casa Ilimitada IBB — Pastoral Management Dashboard',
      },
      {
        src: '/projects/previews/casa-ilimitada-mobile.webp',
        caption: 'Casa Ilimitada IBB — Mobile PWA Experience',
      },
    ],
  },
  {
    ...PROJECTS[7],
    name: 'Atmosia — Climate Sentinel (Weather & AI)',
    category: 'Full Stack · Meteorology · AI',
    shortDescription:
      'Real-time weather monitoring & climate intelligence platform with advanced forecasts, natural hazard alerts, AI insights, and dedicated desktop & mobile interfaces.',
    description:
      'Climate intelligence console (Atmosia Sentinel) engineered with React 19, TypeScript, and Tailwind CSS, uniting real-time telemetry, atmospheric metrics, hourly/weekly forecasts, predictive AI analysis, and a dedicated mobile companion view.',
    objective:
      'Provide a high-clarity meteorological dashboard with rapid hazard readability, futuristic styling, and cross-device responsiveness.',
    problemSolved:
      'Consolidate live weather telemetry, extended forecasts, and severe weather alerts into one clean interface adapted for both desktop stations and phones.',
    solution:
      'React 19 + TypeScript architecture featuring dedicated Desktop and Mobile component suites, browser Geolocation, and Gemini AI predictive climate analysis.',
    contribution:
      'Full development of Desktop and Mobile interfaces, atmospheric telemetry dashboard, risk alert center, and forecast visualizations.',
    features: [
      'Real-time weather monitoring with detailed atmospheric telemetry cards',
      'Natural hazard alert center and predictive safety guidance powered by AI',
      'Dual-optimized architecture with dedicated Desktop and Mobile component layouts',
      'Geolocation support and clear hourly & weekly forecast views',
    ],
    gallery: [
      {
        src: '/projects/previews/atmosia-page.webp',
        caption: 'Atmosia Sentinel — Desktop Climate Console',
      },
      {
        src: '/projects/previews/atmosia-mobile.webp',
        caption: 'Atmosia — Mobile Companion Interface',
      },
    ],
  },
];

export function getProjects(lang: Language): ProjectItem[] {
  return lang === 'en' ? PROJECTS_EN : PROJECTS;
}
