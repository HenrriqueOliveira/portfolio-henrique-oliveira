import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AboutSection } from './components/about/AboutSection';
import { MobileAppsSection } from './components/apps/MobileAppsSection';
import { BackToTopButton } from './components/BackToTopButton';

const DemoTourController = lazy(() =>
  import('./components/DemoTourController').then((m) => ({
    default: m.DemoTourController,
  }))
);
import { ContactSection } from './components/contact/ContactSection';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { Navbar } from './components/Navbar';
import { ProjectDetailModal } from './components/projects/ProjectDetailModal';
import {
  ProjectsGallerySection,
  type ProjectModalInitialTab,
} from './components/projects/ProjectsGallerySection';
import { SkillsSection } from './components/skills/SkillsSection';
import { getMobileApps, MOBILE_APPS } from './data/mobileApps';
import { getProfile } from './data/profile';
import { getProjects, PROJECTS } from './data/projects';
import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { getUiCopy } from './i18n/translations';
import { trackEvent } from './lib/analytics';
import type { ProjectItem } from './types/portfolio';

function parseProjectHash(hash: string): string | null {
  const match = hash.match(/^#projeto=([^&]+)/i);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

function PortfolioShell() {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const projects = getProjects(lang);
  const mobileApps = getMobileApps(lang);
  const t = getUiCopy(lang);

  const caps = useDeviceCapabilities();
  const [performanceMode, setPerformanceMode] = useState(
    () => caps.prefersReducedMotion || caps.isLowMemory
  );
  const [navbarVisible, setNavbarVisible] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [modalInitialTab, setModalInitialTab] =
    useState<ProjectModalInitialTab>('overview');
  const [isDemoMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('demo') === '1';
  });

  const allItems = useMemo(
    () => [...projects, ...mobileApps],
    [projects, mobileApps]
  );

  const selectedProject = useMemo(
    () => allItems.find((p) => p.id === selectedProjectId) ?? null,
    [allItems, selectedProjectId]
  );

  // Exibe a navbar flutuante automaticamente assim que o visitante avança além da intro
  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(window.innerHeight * 0.72, 420);
      setNavbarVisible(window.scrollY >= threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Deep-linking: abre automaticamente um projeto Web ou App Mobile se a URL tiver #projeto=<id>
  useEffect(() => {
    const syncFromHash = () => {
      const hashId = parseProjectHash(window.location.hash);
      if (!hashId) return;
      const match = [...PROJECTS, ...MOBILE_APPS].find((p) => p.id === hashId);
      if (match) {
        setNavbarVisible(true);
        setModalInitialTab('overview');
        setSelectedProjectId(match.id);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleExplorePortfolio = useCallback(() => {
    setNavbarVisible(true);
    const target = document.getElementById('projetos');
    if (target) {
      target.scrollIntoView({
        behavior: caps.prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [caps.prefersReducedMotion]);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: caps.prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [caps.prefersReducedMotion]);

  const handleSelectProject = useCallback(
    (project: ProjectItem, initialTab: ProjectModalInitialTab = 'overview') => {
      setModalInitialTab(initialTab);
      setSelectedProjectId(project.id);
      trackEvent('project_open', { project: project.id, tab: initialTab });
      try {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}#projeto=${encodeURIComponent(
            project.id
          )}`
        );
      } catch {
        // Ignore history errors in sandboxed contexts
      }
    },
    []
  );

  const handleCloseProjectModal = useCallback(() => {
    setSelectedProjectId(null);
    if (parseProjectHash(window.location.hash)) {
      try {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}#projetos`
        );
      } catch {
        // Ignore history errors
      }
    }
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#08090D] text-[#F8FAFC]">
      <Navbar
        visible={navbarVisible}
        performanceMode={performanceMode}
        onTogglePerformanceMode={() => setPerformanceMode((prev) => !prev)}
        onReplayIntro={handleReplayIntro}
      />

      <main>
        {/* 1. Intro Cinematográfica Fullscreen 3D */}
        <CinematicIntro
          caps={caps}
          performanceMode={performanceMode}
          onExplore={handleExplorePortfolio}
        />

        {/* 2. Galeria de Projetos Web 3D — Principal Destaque */}
        <ProjectsGallerySection
          caps={caps}
          isModalOpen={Boolean(selectedProject)}
          focusedProjectId={selectedProjectId}
          onSelectProject={handleSelectProject}
        />

        {/* 3. Vitrine de Aplicativos Mobile no iPhone 18 Pro */}
        <MobileAppsSection
          caps={caps}
          onSelectApp={handleSelectProject}
        />

        {/* 4. Sobre Mim */}
        <AboutSection caps={caps} />

        {/* 5. Tecnologias e Habilidades */}
        <SkillsSection caps={caps} />

        {/* 6. Contato Profissional */}
        <ContactSection caps={caps} />
      </main>

      {/* Rodapé Minimalista Silver Futuristic */}
      <footer className="relative bg-[#08090D] py-10">
        <div aria-hidden="true" className="divider-chrome absolute inset-x-0 top-0" />
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <div className="text-center sm:text-left">
            <p className="font-display text-xs font-semibold tracking-[0.22em] text-[#E5E7EB] uppercase">
              {profile.fullName}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#777F8C]">
              {profile.roleTitle} · {profile.location}
            </p>
          </div>
          <p className="font-mono text-[11px] text-[#777F8C] text-center sm:text-right">
            {t.footer.tagline}
          </p>
        </div>
      </footer>

      {/* Modal Cinematográfico de Detalhes (Web & Apps Mobile) */}
      <ProjectDetailModal
        project={selectedProject}
        initialTab={modalInitialTab}
        caps={caps}
        performanceMode={performanceMode}
        onClose={handleCloseProjectModal}
      />

      {/* Botão flutuante discreto Voltar ao Topo */}
      <BackToTopButton
        hidden={Boolean(selectedProject)}
        reducedMotion={caps.prefersReducedMotion}
      />

      {/* Modo Diretor de Gravação ao Vivo (ativo somente com ?demo=1 na URL) */}
      {isDemoMode && (
        <Suspense fallback={null}>
          <DemoTourController />
        </Suspense>
      )}

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}

export default App;
