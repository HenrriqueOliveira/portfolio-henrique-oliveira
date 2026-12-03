export type ProjectStatus = 'Publicado' | 'Demo Ao Vivo' | 'Em evolução' | 'Projeto Local';

export type ProjectPreviewVariant = 'dashboard' | 'landing' | 'runflow' | 'custom';

export interface ExplodedLayerSpec {
  id: string;
  label: string;
  category:
    | 'Navegador'
    | 'Cabeçalho'
    | 'Menu'
    | 'Seções'
    | 'Cards'
    | 'Componentes'
    | 'Elementos de interface';
  summary: string;
  techNote: string;
  zIndexOffset: number;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  objective: string;
  problemSolved: string;
  solution: string;
  contribution: string;
  features: string[];
  technologies: string[];
  /** Caminho de imagem em /public/projects/... ou URL externa. Quando null, exibe preview arquitetural. */
  mainImage: string | null;
  /** Captura real da página completa (1280×800 ou 390×844) usada na vitrine, Exploded View e 360°. */
  pagePreviewImage?: string;
  /** Tipo de dispositivo para renderização no Viewer 360° e badges ('web' = notebook 3D, 'mobile' = iPhone 18 3D). */
  deviceType?: 'web' | 'mobile';
  /** Enquadramento da imagem principal e da galeria ('cover' para fotos/telas cheias, 'contain' para produtos recortados). */
  imageFit?: 'cover' | 'contain';
  /** Galeria de capturas reais do projeto. */
  gallery: {
    src: string;
    caption: string;
  }[];
  /** URL publicada para botão VISITAR PROJETO e iframe (quando permitido pelo servidor). */
  liveUrl: string | null;
  /** Permite tentar incorporação em iframe quando liveUrl estiver preenchido. */
  allowIframe?: boolean;
  /** URL do repositório no GitHub para botão VER CÓDIGO NO GITHUB. */
  githubUrl: string | null;
  /** Caminho opcional para modelo 3D real (.glb ou .gltf) em /public/models/... */
  model3dUrl?: string | null;
  /** Sequência opcional de imagens reais capturadas em diferentes ângulos (ex.: 12 a 36 frames). */
  images360?: string[];
  status: ProjectStatus;
  previewVariant: ProjectPreviewVariant;
  explodedLayers: ExplodedLayerSpec[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface CourseItem {
  title: string;
  provider: string;
  period?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail?: string;
    featured?: boolean;
  }[];
}

export interface ProfileData {
  fullName: string;
  displayName: string;
  roleTitle: string;
  academicBadge: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  linkedinUrl: string;
  linkedinDisplay: string;
  githubDisplay: string;
  /** URL real do perfil no GitHub */
  githubUrl: string | null;
  /** Foto profissional em /public/profile/... */
  avatarUrl: string;
  /** Caminho do currículo em PDF em /public/... */
  resumePdfUrl: string;
  summary: string;
  objective: string;
  differentials: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  courses: CourseItem[];
  skillCategories: SkillCategory[];
}
