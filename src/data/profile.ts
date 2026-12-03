import type { Language } from '../i18n/LanguageContext';
import type { ProfileData } from '../types/portfolio';

/**
 * Dados reais extraídos exclusivamente do currículo de
 * Luiz Henrique Silva Horta de Oliveira.
 * Nenhuma experiência, certificação, nível de domínio ou link foi inventado.
 */
export const PROFILE: ProfileData = {
  fullName: 'Luiz Henrique Silva Horta de Oliveira',
  displayName: 'HENRIQUE OLIVEIRA',
  roleTitle: 'DESENVOLVEDOR WEB FULL STACK',
  academicBadge: 'Estudante de Análise e Desenvolvimento de Sistemas',
  tagline: 'Transformando ideias em experiências digitais.',
  location: 'Rio de Janeiro, RJ',
  phone: '+55 (21) 98318-9510',
  email: 'henriqueoliveira312@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/henrique-oliveira-041483207/',
  linkedinDisplay: 'linkedin.com/in/henrique-oliveira-041483207',
  githubDisplay: 'github.com/HenrriqueOliveira',
  githubUrl: 'https://github.com/HenrriqueOliveira',
  avatarUrl: '/profile/henrique-oliveira.jpg',
  resumePdfUrl: '/curriculo-henrique-oliveira.pdf',
  summary:
    'Estudante de Análise e Desenvolvimento de Sistemas com foco em Desenvolvimento Web Full Stack (React, Next.js, TypeScript e JavaScript). Profissional com forte disciplina, capacidade de organização e foco em resolução de problemas, desenvolvidos ao longo de 8 anos de experiência no Exército Brasileiro e em rotinas logísticas.',
  objective:
    'Em busca de oportunidade de Estágio ou posição Júnior na área de Tecnologia, aplicando rigor operacional e domínio técnico na construção de produtos digitais modernos.',
  differentials: [
    'Forte disciplina operacional',
    'Trabalho em equipe e liderança',
    'Foco em resolução de problemas',
    'Rigor e precisão na entrega',
  ],
  experience: [
    {
      role: 'Auxiliar de Expedição',
      company: 'Inplasse',
      period: 'Set/2021 – Mai/2024',
      highlights: [
        'Responsável pela montagem, conferência rigorosa de notas fiscais e despacho de pedidos, assegurando pontualidade e acurácia nas entregas.',
        'Organização e controle de estoque, garantindo alinhamento entre inventário físico e sistema logístico.',
      ],
    },
    {
      role: 'Soldado',
      company: 'Exército Brasileiro',
      period: 'Fev/2013 – Fev/2021',
      highlights: [
        'Inspeção de entrada de materiais no almoxarifado, verificação de conformidade de notas fiscais e gestão de documentos de empenho.',
        'Atuação sob rigorosa disciplina, trabalho em equipe, liderança operacional e cumprimento de metas e prazos sob pressão.',
      ],
    },
  ],
  education: [
    {
      degree: 'Graduação Tecnológica em Análise e Desenvolvimento de Sistemas',
      institution: 'Universidade Veiga de Almeida — Nilópolis, RJ',
      period: 'Fev/2026 (Cursando)',
    },
  ],
  courses: [
    {
      title: 'Web Full Stack Completo (HTML, CSS, JS, TS, React e Next.js)',
      provider: 'Udemy',
    },
    {
      title: 'Curso Web Moderno Completo com JavaScript + Projetos',
      provider: 'Udemy',
    },
    {
      title: 'Desenvolvimento Web com Inteligência Artificial',
      provider: 'Udemy',
    },
    {
      title: 'Desenvolvimento Web',
      provider: 'FAETEC Marechal Hermes, RJ',
      period: 'Jul/2023 – Dez/2023',
    },
  ],
  skillCategories: [
    {
      id: 'frontend',
      title: 'Front-end & Interfaces',
      subtitle: 'Estruturação semântica, estilização responsiva e aplicações SPA/SSR',
      items: [
        { name: 'HTML', detail: 'HTML5 Semântico', featured: true },
        { name: 'CSS', detail: 'CSS3 & Layouts Responsivos', featured: true },
        { name: 'JavaScript', detail: 'ESNext, DOM & Ajax', featured: true },
        { name: 'TypeScript', detail: 'Tipagem Estática' },
        { name: 'React', detail: 'Componentes & Estado', featured: true },
        { name: 'Next.js', detail: 'SSR, SEO & Performance' },
        { name: 'Vue.js / Vuetify', detail: 'Ecossistema Vue' },
        { name: 'Tailwind CSS', detail: 'Design Systems Utilitários' },
        { name: 'Bootstrap', detail: 'Grid & Componentes UI', featured: true },
        { name: 'jQuery / Gulp / Webpack', detail: 'Build & Automação' },
      ],
    },
    {
      id: 'backend',
      title: 'Back-end, Dados & Cloud',
      subtitle: 'APIs, bancos relacionais/NoSQL e infraestrutura de aplicações',
      items: [
        { name: 'Node.js / Express.js', detail: 'APIs & Serviços Web' },
        { name: 'MySQL', detail: 'Banco de Dados Relacional' },
        { name: 'MongoDB', detail: 'Banco de Dados NoSQL' },
        { name: 'Firebase / Firestore', detail: 'Auth & Dados em Tempo Real' },
        { name: 'Electron.js & AWS', detail: 'Desktop & Nuvem' },
      ],
    },
    {
      id: 'tools',
      title: 'Versionamento & Engenharia',
      subtitle: 'Fluxo colaborativo, integração de APIs e organização ágil',
      items: [
        { name: 'Git', detail: 'Controle de Versão', featured: true },
        { name: 'GitHub', detail: 'Repositórios & Colaboração', featured: true },
        { name: 'VS Code', detail: 'Ambiente de Desenvolvimento' },
        { name: 'APIs REST', detail: 'Consumo & Integração' },
        { name: 'Metodologias Ágeis', detail: 'Entregas Iterativas' },
      ],
    },
  ],
};

export const PROFILE_EN: ProfileData = {
  ...PROFILE,
  resumePdfUrl: '/curriculo-henrique-oliveira-en.pdf',
  roleTitle: 'FULL STACK WEB DEVELOPER',
  academicBadge: 'Systems Analysis & Development Student',
  tagline: 'Turning ideas into polished digital experiences.',
  location: 'Rio de Janeiro, Brazil',
  summary:
    'Systems Analysis and Development student focused on Full Stack Web Development (React, Next.js, TypeScript, and JavaScript). Professional with strong operational discipline, organization, and problem-solving focus honed over 8 years in the Brazilian Army and logistics operations.',
  objective:
    'Seeking an Internship or Junior Developer opportunity in Tech, combining operational rigor and technical craft to build modern digital products.',
  differentials: [
    'Strong operational discipline',
    'Teamwork & leadership under pressure',
    'Structured problem-solving mindset',
    'Precision & reliability in delivery',
  ],
  experience: [
    {
      role: 'Shipping & Dispatch Assistant',
      company: 'Inplasse',
      period: 'Sep/2021 – May/2024',
      highlights: [
        'Responsible for order assembly, strict invoice verification, and dispatch workflows, ensuring on-time and accurate deliveries.',
        'Inventory organization and reconciliation, keeping physical stock aligned with the logistics system.',
      ],
    },
    {
      role: 'Soldier',
      company: 'Brazilian Army',
      period: 'Feb/2013 – Feb/2021',
      highlights: [
        'Inbound warehouse material inspection, invoice compliance checks, and procurement documentation management.',
        'Operated under strict discipline, teamwork, operational leadership, and tight deadlines under pressure.',
      ],
    },
  ],
  education: [
    {
      degree: 'Associate Degree in Systems Analysis and Development',
      institution: 'Universidade Veiga de Almeida — Nilópolis, RJ',
      period: 'Feb/2026 (In Progress)',
    },
  ],
  courses: [
    {
      title: 'Complete Full Stack Web Development (HTML, CSS, JS, TS, React & Next.js)',
      provider: 'Udemy',
    },
    {
      title: 'Modern Web Development with JavaScript + Projects',
      provider: 'Udemy',
    },
    {
      title: 'Web Development with Artificial Intelligence',
      provider: 'Udemy',
    },
    {
      title: 'Web Development',
      provider: 'FAETEC Marechal Hermes, RJ',
      period: 'Jul/2023 – Dec/2023',
    },
  ],
  skillCategories: [
    {
      id: 'frontend',
      title: 'Front-end & Interfaces',
      subtitle: 'Semantic markup, responsive design systems, and SPA/SSR applications',
      items: [
        { name: 'HTML', detail: 'Semantic HTML5', featured: true },
        { name: 'CSS', detail: 'CSS3 & Responsive Layouts', featured: true },
        { name: 'JavaScript', detail: 'ESNext, DOM & Ajax', featured: true },
        { name: 'TypeScript', detail: 'Static Typing' },
        { name: 'React', detail: 'Components & State', featured: true },
        { name: 'Next.js', detail: 'SSR, SEO & Performance' },
        { name: 'Vue.js / Vuetify', detail: 'Vue Ecosystem' },
        { name: 'Tailwind CSS', detail: 'Utility Design Systems' },
        { name: 'Bootstrap', detail: 'Grid & UI Components', featured: true },
        { name: 'jQuery / Gulp / Webpack', detail: 'Build & Automation' },
      ],
    },
    {
      id: 'backend',
      title: 'Back-end, Data & Cloud',
      subtitle: 'APIs, relational/NoSQL databases, and cloud application services',
      items: [
        { name: 'Node.js / Express.js', detail: 'APIs & Web Services' },
        { name: 'MySQL', detail: 'Relational Database' },
        { name: 'MongoDB', detail: 'NoSQL Database' },
        { name: 'Firebase / Firestore', detail: 'Auth & Real-Time Data' },
        { name: 'Electron.js & AWS', detail: 'Desktop & Cloud' },
      ],
    },
    {
      id: 'tools',
      title: 'Versioning & Engineering',
      subtitle: 'Collaborative Git workflows, REST API integration, and agile delivery',
      items: [
        { name: 'Git', detail: 'Version Control', featured: true },
        { name: 'GitHub', detail: 'Repositories & Collaboration', featured: true },
        { name: 'VS Code', detail: 'Development Environment' },
        { name: 'REST APIs', detail: 'Consumption & Integration' },
        { name: 'Agile Methodologies', detail: 'Iterative Delivery' },
      ],
    },
  ],
};

export function getProfile(lang: Language): ProfileData {
  return lang === 'en' ? PROFILE_EN : PROFILE;
}

export function getWhatsAppUrl(message: string): string {
  const digits = PROFILE.phone.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getResumeFilename(lang: Language): string {
  return lang === 'en'
    ? 'Resume-Luiz-Henrique-Oliveira-EN.pdf'
    : 'Curriculo-Luiz-Henrique-Oliveira.pdf';
}
