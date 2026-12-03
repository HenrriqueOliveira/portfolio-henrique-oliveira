import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Globe,
  Images,
  Layers,
  Link2,
  MonitorPlay,
  Move3d,
  Sparkles,
  X,
} from 'lucide-react';
import type { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useLanguage } from '../../i18n/LanguageContext';
import { getUiCopy } from '../../i18n/translations';
import { trackEvent } from '../../lib/analytics';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectExplodedView } from './ProjectExplodedView';
import type { ProjectModalInitialTab } from './ProjectsGallerySection';
import { ProjectVisualPreview } from './ProjectVisualPreview';

const Viewer360 = lazy(() =>
  import('./Viewer360').then((m) => ({ default: m.Viewer360 }))
);

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  initialTab: ProjectModalInitialTab;
  caps: DeviceCapabilities;
  performanceMode: boolean;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  initialTab,
  caps,
  performanceMode,
  onClose,
}: ProjectDetailModalProps) {
  const { lang } = useLanguage();
  const pt = getUiCopy(lang).projects;
  const m = pt.modal;

  const modalRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<ProjectModalInitialTab>(initialTab);
  const [overviewMode, setOverviewMode] = useState<'live' | 'gallery'>('live');
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [iframeFallback, setIframeFallback] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
    setOverviewMode(project?.liveUrl && project.allowIframe !== false ? 'live' : 'gallery');
    setGalleryIndex(0);
    setIframeFallback(false);
    setCopiedLink(false);
  }, [project?.id, project?.liveUrl, project?.allowIframe, initialTab]);

  // Trava scroll do fundo e fecha com ESC
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    if (modalRef.current && !caps.prefersReducedMotion) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, y: 28, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out' }
      );
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, caps.prefersReducedMotion]);

  if (!project) return null;

  const canAttemptIframe = Boolean(
    project.liveUrl && project.allowIframe !== false && !iframeFallback
  );

  const handleCopyDeepLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#projeto=${encodeURIComponent(
      project.id
    )}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      trackEvent('project_link_copy', { project: project.id });
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      window.location.hash = `projeto=${encodeURIComponent(project.id)}`;
    }
  };

  const tabs: {
    id: ProjectModalInitialTab;
    label: string;
    icon: typeof Sparkles;
  }[] = [
    { id: 'overview', label: m.tabs.overview, icon: Sparkles },
    { id: 'exploded', label: m.tabs.exploded, icon: Layers },
    { id: '360', label: m.tabs['360'], icon: Move3d },
    { id: 'demo', label: m.tabs.demo, icon: MonitorPlay },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040508]/88 p-2 sm:p-5 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="surface-chrome relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-[#B8BEC8]/25"
      >
        {/* Cabeçalho do Modal */}
        <div className="flex items-start sm:items-center justify-between gap-3 border-b border-[#B8BEC8]/15 bg-[#0e1017]/95 px-4 py-3.5 sm:px-8 sm:py-4">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#66A8FF] uppercase">
                {project.category}
              </span>
              <span className="rounded-full border border-[#B8BEC8]/20 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#B8BEC8]">
                {pt.statusLabels[project.status]}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="font-display text-base sm:text-2xl font-bold text-chrome leading-snug line-clamp-2 sm:truncate"
            >
              {project.name}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleCopyDeepLink}
              title={m.copyLinkTitle}
              className={`btn-chrome-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-mono uppercase cursor-pointer ${
                copiedLink ? 'border-[#66A8FF]/65 text-[#66A8FF]' : ''
              }`}
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#66A8FF]" />
                  <span className="hidden sm:inline">{m.copiedLink}</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5 text-[#66A8FF]" />
                  <span className="hidden sm:inline">{m.copyLink}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={m.closeAria}
              className="btn-chrome-secondary inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Abas de Experiência (grid 2x2 limpo no mobile, flex em linha no desktop) */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 border-b border-[#B8BEC8]/12 bg-[#0b0d13] px-4 py-2.5 sm:px-8 sm:py-3">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center justify-center sm:justify-start gap-1.5 rounded-xl px-2.5 sm:px-3 py-2 text-[11px] sm:text-xs font-medium tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#262b38] to-[#1a1f2c] text-[#F8FAFC] border border-[#66A8FF]/55 shadow-[0_0_20px_-8px_rgba(102,168,255,0.45)]'
                      : 'border border-[#B8BEC8]/10 sm:border-transparent text-[#B8BEC8] hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-[#66A8FF]' : ''}`} />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Botões Externos */}
          <div className="flex flex-wrap items-center gap-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('project_demo_open', { project: project.id })
                }
                className="btn-chrome-primary inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{m.visitProject}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8BEC8]/15 bg-white/[0.02] px-3 py-2 font-mono text-[10px] uppercase text-[#777F8C]">
                <Globe className="h-3.5 w-3.5" />
                {m.pendingUrl}
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('project_github_click', { project: project.id })
                }
                className="btn-chrome-secondary inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{m.viewGithub}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8BEC8]/15 bg-white/[0.02] px-3 py-2 font-mono text-[10px] uppercase text-[#777F8C]">
                <Github className="h-3.5 w-3.5" />
                {m.pendingGithub}
              </span>
            )}
          </div>
        </div>

        {/* Conteúdo Rolável */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 sm:space-y-8">
          {/* ABA 1: VISÃO GERAL COMPLETA COM PÁGINA AO VIVO DENTRO DO QUADRADO */}
          {activeTab === 'overview' && (
            <div className="space-y-6 sm:space-y-8">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-3">
                  {/* Seletor Página ao Vivo vs Galeria */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex rounded-xl border border-[#B8BEC8]/16 bg-[#0d0f16] p-1">
                      {canAttemptIframe && (
                        <button
                          type="button"
                          onClick={() => setOverviewMode('live')}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                            overviewMode === 'live'
                              ? 'bg-[#66A8FF]/18 text-[#F8FAFC] border border-[#66A8FF]/45'
                              : 'text-[#B8BEC8] hover:text-white border border-transparent'
                          }`}
                        >
                          <MonitorPlay className="h-3.5 w-3.5 text-[#66A8FF]" />
                          <span>{lang === 'pt' ? 'Página ao Vivo' : 'Live Page'}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setOverviewMode('gallery')}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                          overviewMode === 'gallery'
                            ? 'bg-[#66A8FF]/18 text-[#F8FAFC] border border-[#66A8FF]/45'
                            : 'text-[#B8BEC8] hover:text-white border border-transparent'
                        }`}
                      >
                        <Images className="h-3.5 w-3.5 text-[#66A8FF]" />
                        <span>
                          {lang === 'pt' ? 'Galeria de Telas' : 'Screen Gallery'} (
                          {project.gallery.length})
                        </span>
                      </button>
                    </div>

                    {overviewMode === 'live' && project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#66A8FF] hover:underline"
                      >
                        <span>{m.openNewTab}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  {/* Quadrado de Visualização do Projeto */}
                  <div className="relative h-72 sm:h-[360px] w-full overflow-hidden rounded-2xl border border-[#B8BEC8]/22 bg-[#0b0d13] shadow-[0_20px_50px_-22px_rgba(0,0,0,0.9)]">
                    {overviewMode === 'live' && canAttemptIframe ? (
                      <ProjectVisualPreview
                        project={project}
                        showLiveIframe
                        interactive
                      />
                    ) : project.gallery.length > 0 ? (
                      <>
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#151822] via-[#0d0f16] to-[#08090d]">
                          <img
                            src={project.gallery[galleryIndex].src}
                            alt={project.gallery[galleryIndex].caption}
                            loading="lazy"
                            className={`h-full w-full transition-opacity duration-500 ${
                              galleryIndex === 0
                                ? 'object-cover object-top'
                                : project.imageFit === 'contain'
                                  ? 'object-contain p-4'
                                  : 'object-cover'
                            }`}
                          />
                        </div>
                        {project.gallery.length > 1 && (
                          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setGalleryIndex(
                                  (i) =>
                                    (i - 1 + project.gallery.length) %
                                    project.gallery.length
                                )
                              }
                              className="btn-chrome-secondary rounded-lg p-2 cursor-pointer"
                            >
                              <ChevronLeft className="h-4 w-4" />
                            </button>
                            <span className="truncate rounded-lg bg-[#08090D]/85 px-3 py-1 font-mono text-[10px] sm:text-[11px] text-[#E5E7EB]">
                              {project.gallery[galleryIndex].caption}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setGalleryIndex(
                                  (i) => (i + 1) % project.gallery.length
                                )
                              }
                              className="btn-chrome-secondary rounded-lg p-2 cursor-pointer"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      <ProjectVisualPreview project={project} />
                    )}
                  </div>
                </div>

                {/* Descrição + Tecnologias */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-2xl border border-[#B8BEC8]/15 bg-[#101219] p-5">
                  <div className="space-y-3">
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#66A8FF] uppercase">
                      {m.aboutProject}
                    </p>
                    <p className="text-sm leading-relaxed text-[#E5E7EB]/90">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#777F8C] uppercase">
                      {m.techUsed}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#B8BEC8]/20 bg-[#17191F] px-3 py-1 font-mono text-xs text-[#E5E7EB]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Blocos de Engenharia */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {[
                  { title: m.objective, text: project.objective },
                  { title: m.problemSolved, text: project.problemSolved },
                  { title: m.solution, text: project.solution },
                  { title: m.contribution, text: project.contribution },
                ].map((block) => (
                  <div
                    key={block.title}
                    className="rounded-2xl border border-[#B8BEC8]/14 bg-[#11131b] p-4 sm:p-5 space-y-2"
                  >
                    <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#66A8FF] uppercase">
                      {block.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#E5E7EB]/85">
                      {block.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Funcionalidades */}
              <div className="rounded-2xl border border-[#B8BEC8]/15 bg-[#10121a] p-4 sm:p-6">
                <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#B8BEC8] uppercase mb-4">
                  {m.mainFeatures}
                </h3>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#E5E7EB]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#66A8FF]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* ABA 2: EXPLODED VIEW COM O PROJETO REAL EM CAMADAS */}
          {activeTab === 'exploded' && (
            <ProjectExplodedView
              project={project}
              reducedMotion={caps.prefersReducedMotion}
            />
          )}

          {/* ABA 3: VISUALIZAÇÃO 360° COM O PROJETO REAL EM 3D */}
          {activeTab === '360' && (
            <Suspense
              fallback={
                <div className="flex h-80 items-center justify-center rounded-2xl border border-[#B8BEC8]/15 bg-[#0b0d13] font-mono text-xs text-[#B8BEC8]">
                  {m.loading3d}
                </div>
              }
            >
              <Viewer360
                project={project}
                webglSupported={caps.webglSupported && !performanceMode}
                maxDpr={caps.maxDpr}
              />
            </Suspense>
          )}

          {/* ABA 4: DEMONSTRAÇÃO REAL EM TELA AMPLA */}
          {activeTab === 'demo' && (
            <div className="space-y-4">
              {canAttemptIframe && project.liveUrl ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#B8BEC8]/15 bg-[#101219] px-4 py-2.5">
                    <span className="font-mono text-xs text-[#B8BEC8] truncate">
                      {project.liveUrl}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIframeFallback(true)}
                        className="font-mono text-[11px] text-[#777F8C] hover:text-[#E5E7EB] underline cursor-pointer"
                      >
                        {m.iframeFallbackBtn}
                      </button>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#66A8FF] hover:underline"
                      >
                        {m.openNewTab} <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <div className="h-[420px] sm:h-[500px] w-full overflow-hidden rounded-2xl border border-[#B8BEC8]/20 bg-[#08090D]">
                    <iframe
                      src={project.liveUrl}
                      title={`${m.liveViewHeading} — ${project.name}`}
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => setIframeFallback(true)}
                      className="h-full w-full border-0"
                    />
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#B8BEC8]/18 bg-[#0e1017] p-6 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-6 h-60 overflow-hidden rounded-xl border border-[#B8BEC8]/16">
                    <ProjectVisualPreview project={project} />
                  </div>
                  <div className="lg:col-span-6 space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#66A8FF]/30 bg-[#66A8FF]/10 px-3 py-1 font-mono text-[10px] uppercase text-[#66A8FF]">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>
                        {project.liveUrl
                          ? m.iframeBlockedBadge
                          : m.iframeReadyBadge}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                      {m.liveViewHeading}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#B8BEC8]">
                      {project.liveUrl ? m.iframeBlockedText : m.iframePendingText}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-chrome-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>{m.visitProject}</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-chrome-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase"
                        >
                          <Github className="h-4 w-4" />
                          <span>{m.viewGithub}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
