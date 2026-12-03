import type { Language } from '../i18n/LanguageContext';
import type { ProjectItem } from '../types/portfolio';

export interface MobileAppItem extends ProjectItem {
  platformLabel: string;
  installNote: string;
  screenBadge: string;
}

/**
 * REGISTRO CENTRAL DE APLICATIVOS MOBILE — VITRINE IPHONE 18 PRO
 *
 * Para adicionar um novo aplicativo mobile no futuro:
 * 1. Adicione um objeto neste array (com `deviceType: 'mobile'`).
 * 2. Informe `liveUrl` (para rodar interativamente dentro do iPhone 18) e/ou
 *    `pagePreviewImage` (captura 390×844 em `/public/projects/previews/`).
 */
export const MOBILE_APPS: MobileAppItem[] = [
  {
    id: 'app-runflow-mobile',
    name: 'RUNFLOW Mobile — App de Corrida & GPS',
    category: 'App Mobile · PWA · Firebase',
    platformLabel: 'iOS · Android · PWA Instalável',
    installNote: 'Experiência mobile nativa instalável na tela inicial (PWA + Offline)',
    screenBadge: 'GPS · TELEMETRIA AO VIVO',
    shortDescription:
      'Aplicativo mobile de corrida com rastreamento GPS em tempo real, importação/exportação GPX, planos de treino, segmentos e controle de quilometragem de tênis.',
    description:
      'Versão mobile-first do ecossistema RUNFLOW (Lumina Health), projetada para corredores acompanharem ritmo, rotas GPS ao vivo, metas semanais, feed de atividades e equipamentos diretamente no smartphone, com modo escuro/claro e funcionamento offline.',
    objective:
      'Oferecer no celular a mesma fluidez de um aplicativo esportivo nativo, com navegação por barra inferior, controles de corrida ao vivo e sincronização em nuvem.',
    problemSolved:
      'Permitir que corredores registrem treinos ao ar livre no celular mesmo com sinal instável, mantendo métricas, rotas GPX e desgaste de tênis sincronizados.',
    solution:
      'Interface responsiva touch-first em React 19 + TypeScript + Tailwind CSS, Service Worker PWA, sincronização em tempo real via Firebase/Firestore e mapas ao vivo com Google Maps.',
    contribution:
      'Arquitetura mobile-first, navegação por abas inferiores, telemetria GPS/GPX, suporte PWA instalável e integração com Firestore.',
    features: [
      'Interface touch-first otimizada para uso com uma mão durante treinos',
      'Rastreamento GPS ao vivo, rotas vetoriais e importação/exportação GPX',
      'Armário de tênis (Gear), planos de treino e geração de card para Stories',
      'Instalável como app (PWA) com detecção de status offline e tema Claro/Escuro',
    ],
    technologies: ['React 19', 'TypeScript', 'PWA', 'Firebase', 'Google Maps', 'Tailwind CSS'],
    mainImage: '/projects/previews/runflow-mobile.webp',
    pagePreviewImage: '/projects/previews/runflow-mobile.webp',
    deviceType: 'mobile',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/runflow-mobile.webp',
        caption: 'RUNFLOW Mobile — Tela Principal no iPhone 18',
      },
      {
        src: '/projects/runflow/screen_520cdd70.webp',
        caption: 'Dashboard & Métricas de Performance',
      },
      {
        src: '/projects/runflow/screen_05147f7d.webp',
        caption: 'Feed de Atividades & Progresso',
      },
      {
        src: '/projects/runflow/screen_6f861767.webp',
        caption: 'Rotas GPS & Segmentos',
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
        id: 'app-run-shell',
        label: 'Shell Mobile PWA (iOS/Android)',
        category: 'Navegador',
        summary: 'Container mobile com safe-area, manifesto instalável e cache offline.',
        techNote: 'PWA Manifest · Service Worker',
        zIndexOffset: 0,
      },
      {
        id: 'app-run-header',
        label: 'Status & Barra Superior',
        category: 'Cabeçalho',
        summary: 'Cabeçalho compacto com indicador de sincronização Firestore e troca de tema.',
        techNote: 'Mobile Top Bar · Theme Switch',
        zIndexOffset: 1,
      },
      {
        id: 'app-run-nav',
        label: 'Tab Bar Inferior',
        category: 'Menu',
        summary: 'Navegação rápida por polegar entre Início, Feed, Correr, Treinos e Perfil.',
        techNote: 'Touch Navigation · Bottom Tabs',
        zIndexOffset: 2,
      },
      {
        id: 'app-run-map',
        label: 'Tela de Mapa GPS & Ritmo',
        category: 'Seções',
        summary: 'Exibição de rota ao vivo, pace médio e distância em destaque na tela OLED.',
        techNote: 'LiveGpsMap · Real-time Telemetry',
        zIndexOffset: 3,
      },
      {
        id: 'app-run-cards',
        label: 'Cards de Corrida & Tênis',
        category: 'Cards',
        summary: 'Resumo visual de treinos recentes, segmentos e quilometragem de calçados.',
        techNote: 'Activity Cards · Gear Tracker',
        zIndexOffset: 4,
      },
      {
        id: 'app-run-modals',
        label: 'Fluxos GPX & Compartilhamento',
        category: 'Componentes',
        summary: 'Modais mobile para registrar corrida, importar GPX e gerar card compartilhável.',
        techNote: 'GPX Parser · Share Card',
        zIndexOffset: 5,
      },
      {
        id: 'app-run-cta',
        label: 'Botões de Ação & Badges Offline',
        category: 'Elementos de interface',
        summary: 'Botão principal de iniciar corrida, alertas offline e botão de instalação PWA.',
        techNote: 'Touch Targets 44px+ · UX Mobile',
        zIndexOffset: 6,
      },
    ],
  },
  {
    id: 'app-espaco-pets-mobile',
    name: 'Espaço Pets — App de Agendamento',
    category: 'App Mobile · React · Supabase',
    platformLabel: 'Mobile Web App · iOS & Android',
    installNote: 'Jornada completa de agendamento, pagamento e confirmação no celular',
    screenBadge: 'SPA PET · AGENDAMENTO ONLINE',
    shortDescription:
      'Experiência mobile completa para tutores agendarem spa botânico, banho & tosa orgânico e daycare monitorado direto pelo celular, com pagamento e protocolo.',
    description:
      'Aplicação mobile-friendly criada com React, Framer Motion e Supabase. Permite escolher serviços de bem-estar pet, selecionar data e horário, fazer login, finalizar pagamento e visualizar o protocolo de confirmação na palma da mão.',
    objective:
      'Tornar o agendamento de serviços pet rápido e prazeroso no celular, com transições fluidas e estética editorial acolhedora.',
    problemSolved:
      'Eliminar trocas demoradas de mensagens para marcar banho, tosa e daycare, centralizando tudo em um fluxo mobile guiado em etapas.',
    solution:
      'SPA responsiva em React com 7 telas conectadas via React Router, animações suaves de transição com Framer Motion e camada de dados integrada ao Supabase.',
    contribution:
      'Desenvolvimento completo das 7 telas responsivas, microinterações touch, fluxo de agendamento/pagamento e cliente Supabase.',
    features: [
      'Fluxo completo no celular: Serviços, Agendamento, Login, Pagamento e Confirmação',
      'Transições cinematográficas entre telas com Framer Motion',
      'Geração de protocolo de confirmação com resumo completo do pet e horário',
      'Integração pronta com Supabase para autenticação e persistência de reservas',
    ],
    technologies: ['React', 'Framer Motion', 'React Router', 'Supabase', 'Vite', 'CSS3'],
    mainImage: '/projects/previews/espaco-pets-mobile.webp',
    pagePreviewImage: '/projects/previews/espaco-pets-mobile.webp',
    deviceType: 'mobile',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/espaco-pets-mobile.webp',
        caption: 'Espaço Pets — Interface Mobile no iPhone 18',
      },
      {
        src: '/projects/espaco-pets/hero-wellness.webp',
        caption: 'Experiência Spa Botânico & Bem-Estar',
      },
      {
        src: '/projects/espaco-pets/grooming-organic.webp',
        caption: 'Banho & Tosa Signature',
      },
      {
        src: '/projects/espaco-pets/daycare-social.webp',
        caption: 'Daycare Social Monitorado',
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
        id: 'app-pets-shell',
        label: 'Viewport Mobile SPA',
        category: 'Navegador',
        summary: 'Estrutura responsiva adaptada à tela do iPhone com rolagem suave.',
        techNote: 'React Router DOM · Mobile Viewport',
        zIndexOffset: 0,
      },
      {
        id: 'app-pets-header',
        label: 'Barra Superior & Progresso',
        category: 'Cabeçalho',
        summary: 'Navbar compacta mobile com barra de progresso de leitura no topo.',
        techNote: 'ScrollProgressBar · Mobile Nav',
        zIndexOffset: 1,
      },
      {
        id: 'app-pets-menu',
        label: 'Menu Mobile de 7 Telas',
        category: 'Menu',
        summary: 'Acesso rápido para Início, Agendamento, Sobre Nós, Contato e Login.',
        techNote: 'Drawer Mobile · 7 Rotas',
        zIndexOffset: 2,
      },
      {
        id: 'app-pets-sections',
        label: 'Telas Animadas (AnimatePresence)',
        category: 'Seções',
        summary: 'Transições fluidas com opacidade e desfoque entre cada etapa da reserva.',
        techNote: 'Framer Motion · Fluid Transitions',
        zIndexOffset: 3,
      },
      {
        id: 'app-pets-cards',
        label: 'Cards de Serviços Pet',
        category: 'Cards',
        summary: 'Cartões táteis de spa botânico, banho orgânico e daycare monitorado.',
        techNote: 'Touch Cards · Editorial UI',
        zIndexOffset: 4,
      },
      {
        id: 'app-pets-booking',
        label: 'Módulo de Agendamento & Supabase',
        category: 'Componentes',
        summary: 'Seleção de porte do pet, data, horário, pagamento e protocolo.',
        techNote: 'Supabase JS · Booking Flow',
        zIndexOffset: 5,
      },
      {
        id: 'app-pets-cta',
        label: 'Botões de Reserva & Comprovante',
        category: 'Elementos de interface',
        summary: 'CTAs de agendamento imediato e comprovante pronto para impressão/envio.',
        techNote: 'Mobile UX · Microinterações',
        zIndexOffset: 6,
      },
    ],
  },
  {
    id: 'app-casa-ilimitada-mobile',
    name: 'Casa Ilimitada IBB — App Pastoral',
    category: 'App Mobile · PWA · Firebase',
    platformLabel: 'iOS · Android · PWA Instalável',
    installNote: 'App mobile de gestão de células, mapa territorial e copiloto IA no celular',
    screenBadge: 'GESTÃO DE CÉLULAS · PWA',
    shortDescription:
      'Aplicativo PWA mobile para líderes acompanharem as 13 Casas Pioneiras, registrarem reuniões ao vivo, consultarem o mapa territorial e gerarem convites direto no iPhone.',
    description:
      'Versão mobile instalável do Casa Ilimitada IBB, criada com React 19, TypeScript, Firebase/Firestore e Google Maps para que líderes e pastores gerenciem células, presença, trilha de discipulado e mural oficial na palma da mão.',
    objective:
      'Colocar toda a gestão de células e acompanhamento de pessoas no bolso dos líderes com interface mobile ágil e sincronização em nuvem.',
    problemSolved:
      'Permitir o lançamento de relatórios de reunião, convites e consultas territoriais durante os encontros presenciais pelo celular.',
    solution:
      'Interface mobile-first com navegação inferior em 5 abas (Dashboard, Casas, Pessoas, Mapa, Mais), Firebase/Firestore e Copiloto Pastoral com IA.',
    contribution:
      'Arquitetura mobile PWA, navegação por abas inferiores, modais de reunião ao vivo/discipulado e persistência Firestore.',
    features: [
      'Navegação mobile em 5 abas: Dashboard, Casas, Pessoas, Mapa e Mais',
      'Registro de Reunião ao Vivo, Cartão de Decisão e Convites compartilháveis',
      'Copiloto Pastoral com IA e acompanhamento das 13 Casas Pioneiras',
      'Instalável como PWA no celular com sincronização em nuvem Firebase',
    ],
    technologies: ['React 19', 'TypeScript', 'PWA', 'Firebase', 'Google Maps', 'Gemini AI'],
    mainImage: '/projects/previews/casa-ilimitada-mobile.webp',
    pagePreviewImage: '/projects/previews/casa-ilimitada-mobile.webp',
    deviceType: 'mobile',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/casa-ilimitada-mobile.webp',
        caption: 'Casa Ilimitada IBB — App Mobile no iPhone 18',
      },
      {
        src: '/projects/previews/casa-ilimitada-page.webp',
        caption: 'Casa Ilimitada IBB — Painel Desktop',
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
        id: 'app-casa-shell',
        label: 'Shell Mobile PWA',
        category: 'Navegador',
        summary: 'Container mobile instalável na tela inicial com suporte a temas Claro/Escuro.',
        techNote: 'Vite PWA · Mobile Viewport',
        zIndexOffset: 0,
      },
      {
        id: 'app-casa-header',
        label: 'Cabeçalho IBB & Emblema',
        category: 'Cabeçalho',
        summary: 'Identidade institucional Casa Ilimitada e indicadores rápidos de status.',
        techNote: 'Emblem SVG · Cloud Sync',
        zIndexOffset: 1,
      },
      {
        id: 'app-casa-nav',
        label: 'Barra Inferior de 5 Abas',
        category: 'Menu',
        summary: 'Troca rápida por polegar entre Dashboard, Casas, Pessoas, Mapa e Mais.',
        techNote: 'Bottom Tab Bar · Touch UX',
        zIndexOffset: 2,
      },
      {
        id: 'app-casa-sections',
        label: 'Painel Pastoral & Mapa',
        category: 'Seções',
        summary: 'Resumo das 13 Casas Pioneiras e mapa territorial otimizado para tela vertical.',
        techNote: 'DashboardTab · MapaTab',
        zIndexOffset: 3,
      },
      {
        id: 'app-casa-cards',
        label: 'Cards de Células & Mural',
        category: 'Cards',
        summary: 'Acompanhamento de grupos, avisos oficiais e status de discipulado.',
        techNote: 'OfficialMural · CasasTab',
        zIndexOffset: 4,
      },
      {
        id: 'app-casa-modals',
        label: 'Modais Ao Vivo & Copiloto IA',
        category: 'Componentes',
        summary: 'Reunião ao vivo, metas com IA, convites e trilha de discipulado.',
        techNote: 'PastoralAICopilot · Firestore',
        zIndexOffset: 5,
      },
      {
        id: 'app-casa-cta',
        label: 'Ações Rápidas & Convites',
        category: 'Elementos de interface',
        summary: 'Botões de registro rápido, convites e geração de comprovantes em PDF.',
        techNote: 'Touch Targets · jsPDF',
        zIndexOffset: 6,
      },
    ],
  },
  {
    id: 'app-atmosia-mobile',
    name: 'Atmosia Mobile — Clima & Alertas IA',
    category: 'App Mobile · Meteorologia · IA',
    platformLabel: 'iOS · Android · Mobile Companion',
    installNote: 'Interface mobile dedicada com geolocalização, previsão e alertas de risco',
    screenBadge: 'SENTINEL · CLIMA EM TEMPO REAL',
    shortDescription:
      'Aplicativo mobile de monitoramento climático em tempo real com previsão horária/semanal, índices atmosféricos, geolocalização e centro de alertas de riscos naturais com IA.',
    description:
      'Interface companion mobile do Atmosia Climate Sentinel, projetada especificamente para smartphones (`components/mobile`) com leitura rápida de temperatura, alertas de tempestade/risco e previsões detalhadas em qualquer lugar.',
    objective:
      'Oferecer no celular um sentinela climático rápido e intuitivo para consulta de previsões e alertas preventivos.',
    problemSolved:
      'Condensar dados meteorológicos complexos e alertas críticos em uma tela vertical de leitura imediata no smartphone.',
    solution:
      'Suite mobile dedicada em React 19 + TypeScript + Tailwind CSS, integrada à Geolocation API e inteligência climática preditiva via Gemini API.',
    contribution:
      'Desenvolvimento da interface mobile dedicada, cartões de telemetria atmosférica e centro de alertas climáticos.',
    features: [
      'Interface mobile dedicada com leitura instantânea de temperatura e condições',
      'Alertas de riscos naturais e recomendações preventivas com IA',
      'Previsão horária, semanal e índices (umidade, vento, UV e pressão)',
      'Detecção automática por geolocalização para o clima local',
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Geolocation API', 'Gemini AI'],
    mainImage: '/projects/previews/atmosia-mobile.webp',
    pagePreviewImage: '/projects/previews/atmosia-mobile.webp',
    deviceType: 'mobile',
    imageFit: 'cover',
    gallery: [
      {
        src: '/projects/previews/atmosia-mobile.webp',
        caption: 'Atmosia Mobile — Tela no iPhone 18 Pro',
      },
      {
        src: '/projects/previews/atmosia-page.webp',
        caption: 'Atmosia Sentinel — Console Desktop',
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
        id: 'app-atmosia-shell',
        label: 'Shell Mobile Atmosia',
        category: 'Navegador',
        summary: 'Layout vertical dedicado para consulta climática rápida no smartphone.',
        techNote: 'Mobile Suite · React 19',
        zIndexOffset: 0,
      },
      {
        id: 'app-atmosia-header',
        label: 'Status Sentinel & Cidade',
        category: 'Cabeçalho',
        summary: 'Cabeçalho compacto com localização ativa e indicador de monitoramento.',
        techNote: 'Geolocation Header',
        zIndexOffset: 1,
      },
      {
        id: 'app-atmosia-nav',
        label: 'Abas de Clima & Alertas',
        category: 'Menu',
        summary: 'Alternância rápida entre telemetria atual, previsão e alertas de risco.',
        techNote: 'Mobile Navigation',
        zIndexOffset: 2,
      },
      {
        id: 'app-atmosia-hero',
        label: 'Leitura Principal de Temperatura',
        category: 'Seções',
        summary: 'Destaque térmico, condição atmosférica atual e sensação térmica.',
        techNote: 'Hero Weather Display',
        zIndexOffset: 3,
      },
      {
        id: 'app-atmosia-cards',
        label: 'Cards de Vento, UV & Umidade',
        category: 'Cards',
        summary: 'Grade mobile compacta com métricas essenciais de telemetria atmosférica.',
        techNote: 'Atmospheric Metric Cards',
        zIndexOffset: 4,
      },
      {
        id: 'app-atmosia-ai',
        label: 'Centro de Alertas & IA',
        category: 'Componentes',
        summary: 'Avisos preventivos e análise inteligente de riscos naturais.',
        techNote: 'Gemini AI · Alert Engine',
        zIndexOffset: 5,
      },
      {
        id: 'app-atmosia-cta',
        label: 'Controles de Alerta & Local',
        category: 'Elementos de interface',
        summary: 'Botões de atualização de GPS, alertas visuais e troca de cidade.',
        techNote: 'High-Contrast Mobile UI',
        zIndexOffset: 6,
      },
    ],
  },
];

export const MOBILE_APPS_EN: MobileAppItem[] = [
  {
    ...MOBILE_APPS[0],
    name: 'RUNFLOW Mobile — Running & GPS App',
    category: 'Mobile App · PWA · Firebase',
    platformLabel: 'iOS · Android · Installable PWA',
    installNote: 'Native-like mobile experience installable on Home Screen (PWA + Offline)',
    screenBadge: 'GPS · LIVE TELEMETRY',
    shortDescription:
      'Mobile running app featuring real-time GPS tracking, GPX import/export, training plans, segments, and shoe mileage tracking.',
    description:
      'Mobile-first edition of the RUNFLOW (Lumina Health) ecosystem, crafted for athletes to monitor pace, live GPS routes, weekly goals, activity feed, and running gear right from their phone with Light/Dark themes and offline resilience.',
    objective:
      'Deliver native-app fluidity directly on mobile with thumb-friendly bottom navigation, live run controls, and real-time cloud sync.',
    problemSolved:
      'Let runners log outdoor workouts smoothly even under spotty mobile signal while keeping metrics, GPX tracks, and shoe mileage synced.',
    solution:
      'Touch-first React 19 + TypeScript + Tailwind CSS interface, PWA Service Worker, Firebase/Firestore real-time sync, and Google Maps live telemetry.',
    contribution:
      'Mobile-first architecture, bottom tab navigation, GPS/GPX telemetry, installable PWA support, and Firestore integration.',
    features: [
      'Thumb-friendly touch interface optimized for one-handed use during workouts',
      'Live GPS tracking, vector route maps, and GPX file import/export',
      'Shoe gear tracker, training plans, and social share-card generator',
      'Installable PWA with offline indicator and Light/Dark themes',
    ],
    gallery: [
      {
        src: '/projects/previews/runflow-mobile.webp',
        caption: 'RUNFLOW Mobile — Live Screen on iPhone 18',
      },
      {
        src: '/projects/runflow/screen_520cdd70.webp',
        caption: 'Dashboard & Performance Metrics',
      },
      {
        src: '/projects/runflow/screen_05147f7d.webp',
        caption: 'Activity Feed & Weekly Progress',
      },
      {
        src: '/projects/runflow/screen_6f861767.webp',
        caption: 'GPS Routes & Segments',
      },
    ],
  },
  {
    ...MOBILE_APPS[1],
    name: 'Espaço Pets — Booking Mobile App',
    category: 'Mobile App · React · Supabase',
    platformLabel: 'Mobile Web App · iOS & Android',
    installNote: 'End-to-end mobile booking, payment, and confirmation experience',
    screenBadge: 'PET SPA · ONLINE BOOKING',
    shortDescription:
      'Complete mobile experience for pet parents to book botanical spa sessions, organic grooming, and monitored daycare right from their phone.',
    description:
      'Mobile-optimized SPA built with React, Framer Motion, and Supabase. Enables pet owners to browse wellness services, pick dates and times, sign in, complete checkout, and view booking confirmation protocols seamlessly on mobile.',
    objective:
      'Make pet wellness booking fast and delightful on mobile with silky transitions and a warm editorial interface.',
    problemSolved:
      'Eliminate manual chat-based scheduling by guiding pet owners through a structured multi-step booking experience.',
    solution:
      'Responsive React SPA with 7 connected routes via React Router, fluid Framer Motion transitions, and Supabase data integration.',
    contribution:
      'Full implementation of all 7 responsive screens, touch micro-interactions, booking/payment flow, and Supabase integration.',
    features: [
      'Complete mobile journey: Services, Booking, Login, Payment, and Confirmation',
      'Smooth screen-to-screen transitions powered by Framer Motion',
      'Instant booking protocol confirmation with full pet & schedule summary',
      'Ready-to-scale Supabase integration for auth and reservation storage',
    ],
    gallery: [
      {
        src: '/projects/previews/espaco-pets-mobile.webp',
        caption: 'Espaço Pets — Mobile Interface on iPhone 18',
      },
      {
        src: '/projects/espaco-pets/hero-wellness.webp',
        caption: 'Botanical Spa & Pet Wellness',
      },
      {
        src: '/projects/espaco-pets/grooming-organic.webp',
        caption: 'Signature Organic Grooming',
      },
      {
        src: '/projects/espaco-pets/daycare-social.webp',
        caption: 'Monitored Social Daycare',
      },
    ],
  },
  {
    ...MOBILE_APPS[2],
    name: 'Casa Ilimitada IBB — Pastoral App',
    category: 'Mobile App · PWA · Firebase',
    platformLabel: 'iOS · Android · Installable PWA',
    installNote: 'Mobile cell-network management, territorial map, and AI Copilot on your phone',
    screenBadge: 'CELL NETWORK · PWA',
    shortDescription:
      'Installable mobile PWA empowering leaders to oversee 13 Pioneer Homes, log live meetings, explore the territorial map, and share invite cards right from an iPhone.',
    description:
      'Mobile-first edition of Casa Ilimitada IBB built with React 19, TypeScript, Firebase/Firestore, and Google Maps so pastors and leaders can manage cell groups, attendance, discipleship, and announcements on the go.',
    objective:
      'Put full cell-network oversight and people care into leaders’ hands with rapid mobile navigation and real-time cloud sync.',
    problemSolved:
      'Enable instant meeting logging, invite card sharing, and territorial lookups right during in-person group gatherings.',
    solution:
      'Mobile-first 5-tab bottom navigation (Dashboard, Homes, People, Map, More), Firebase/Firestore sync, and Gemini AI Pastoral Copilot.',
    contribution:
      'Mobile PWA architecture, bottom tab navigation, live meeting & discipleship modals, and Firestore integration.',
    features: [
      'Thumb-friendly 5-tab mobile navigation: Dashboard, Homes, People, Map, and More',
      'Live Meeting logging, Decision Cards, and shareable Invite Cards',
      'Pastoral AI Copilot and real-time overview of 13 Pioneer Homes',
      'Installable mobile PWA with Firebase cloud sync',
    ],
    gallery: [
      {
        src: '/projects/previews/casa-ilimitada-mobile.webp',
        caption: 'Casa Ilimitada IBB — Mobile App on iPhone 18',
      },
      {
        src: '/projects/previews/casa-ilimitada-page.webp',
        caption: 'Casa Ilimitada IBB — Desktop Dashboard',
      },
    ],
  },
  {
    ...MOBILE_APPS[3],
    name: 'Atmosia Mobile — Weather & AI Alerts',
    category: 'Mobile App · Meteorology · AI',
    platformLabel: 'iOS · Android · Mobile Companion',
    installNote: 'Dedicated mobile interface with geolocation, forecasts, and AI hazard alerts',
    screenBadge: 'SENTINEL · LIVE WEATHER',
    shortDescription:
      'Real-time mobile weather app with hourly/weekly forecasts, atmospheric metrics, geolocation, and an AI-powered natural hazard alert center.',
    description:
      'Mobile companion interface for Atmosia Climate Sentinel engineered specifically for smartphones, offering rapid temperature checks, storm/risk alerts, and atmospheric forecasts anywhere.',
    objective:
      'Deliver a fast, intuitive pocket climate sentinel for instant weather checks and preventive hazard alerts.',
    problemSolved:
      'Distill dense meteorological telemetry and severe alerts into a clean, glanceable vertical smartphone interface.',
    solution:
      'Dedicated mobile React 19 + TypeScript + Tailwind CSS suite integrated with browser Geolocation and Gemini AI climate insights.',
    contribution:
      'Full mobile companion UI, atmospheric telemetry cards, and natural hazard alert center.',
    features: [
      'Dedicated mobile UI with instant temperature and weather readability',
      'Natural hazard alerts and predictive safety guidance powered by AI',
      'Hourly & weekly forecasts plus humidity, wind, UV, and pressure metrics',
      'Automatic Geolocation detection for local climate monitoring',
    ],
    gallery: [
      {
        src: '/projects/previews/atmosia-mobile.webp',
        caption: 'Atmosia Mobile — Live Screen on iPhone 18 Pro',
      },
      {
        src: '/projects/previews/atmosia-page.webp',
        caption: 'Atmosia Sentinel — Desktop Console',
      },
    ],
  },
];

export function getMobileApps(lang: Language): MobileAppItem[] {
  return lang === 'en' ? MOBILE_APPS_EN : MOBILE_APPS;
}
