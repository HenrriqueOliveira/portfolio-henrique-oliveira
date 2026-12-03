import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Github,
  Layers,
  Move3d,
  Sparkles,
} from 'lucide-react';
import { getProjects } from '../../data/projects';
import type { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useLanguage } from '../../i18n/LanguageContext';
import { getUiCopy } from '../../i18n/translations';
import { trackEvent } from '../../lib/analytics';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectVisualPreview } from './ProjectVisualPreview';

gsap.registerPlugin(ScrollTrigger);

export type ProjectModalInitialTab = 'overview' | 'exploded' | '360' | 'demo';

interface ProjectsGallerySectionProps {
  caps: DeviceCapabilities;
  isModalOpen: boolean;
  focusedProjectId?: string | null;
  onSelectProject: (project: ProjectItem, initialTab?: ProjectModalInitialTab) => void;
}

export function ProjectsGallerySection({
  caps,
  isModalOpen,
  focusedProjectId,
  onSelectProject,
}: ProjectsGallerySectionProps) {
  const { lang } = useLanguage();
  const projects = getProjects(lang);
  const t = getUiCopy(lang).projects;

  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const dragStartX = useRef<number | null>(null);
  const isDragging = useRef(false);

  const total = projects.length;
  const activeProject = projects[activeIndex] ?? projects[0];

  const goPrev = useCallback(
    () => setActiveIndex((prev) => (prev - 1 + total) % total),
    [total]
  );
  const goNext = useCallback(
    () => setActiveIndex((prev) => (prev + 1) % total),
    [total]
  );

  // Sincroniza o slide ativo quando um projeto é aberto via deep-link (#projeto=...)
  useEffect(() => {
    if (!focusedProjectId) return;
    const idx = projects.findIndex((p) => p.id === focusedProjectId);
    if (idx !== -1) setActiveIndex(idx);
  }, [focusedProjectId, projects]);

  // Revelação sincronizada com scroll (GSAP ScrollTrigger)
  useEffect(() => {
    if (!sectionRef.current || caps.prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.projects-header-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [caps.prefersReducedMotion]);

  // Navegação por teclado — pausada automaticamente quando o modal está aberto ou digitando em formulários
  useEffect(() => {
    if (isModalOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goPrev, goNext, isModalOpen]);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (caps.isTouchDevice || caps.prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseTilt({ x: nx, y: ny });
  };

  // Arrastar (Mouse + Toque no Mobile)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    isDragging.current = false;
  };

  const handlePointerMoveDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    if (Math.abs(e.clientX - dragStartX.current) > 12) {
      isDragging.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta > 52) goPrev();
    else if (delta < -52) goNext();
  };

  // Calcula posição circular relativa (-1 esquerda, 0 centro, +1 direita, etc.)
  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="projetos"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-x-clip py-20 sm:py-28 bg-[#08090D]"
    >
      {/* Fundo sutil de iluminação metálica */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px divider-chrome"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[#66A8FF]/[0.07] blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="projects-header-reveal inline-flex items-center gap-2 rounded-full border border-[#B8BEC8]/20 bg-[#17191F]/80 px-3.5 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#66A8FF]" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#E5E7EB] uppercase">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="projects-header-reveal font-display text-3xl font-bold sm:text-5xl text-chrome">
              {t.title}
            </h2>

            <p className="projects-header-reveal text-sm sm:text-base leading-relaxed text-[#B8BEC8]">
              {t.descriptionBefore}
              <span className="text-[#F8FAFC]">Exploded View</span>
              {t.descriptionMiddle}
              <span className="text-[#F8FAFC]">360°</span>
              {t.descriptionAfter}
            </p>
          </div>

          {/* Controles de Navegação do Carrossel */}
          <div className="projects-header-reveal flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.2em] text-[#777F8C]">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.prevAria}
              className="btn-chrome-secondary inline-flex h-11 w-11 items-center justify-center rounded-xl cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={t.nextAria}
              className="btn-chrome-secondary inline-flex h-11 w-11 items-center justify-center rounded-xl cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* PALCO DO CARROSSEL 3D */}
        <div
          onPointerMove={(e) => {
            handleStagePointerMove(e);
            handlePointerMoveDrag(e);
          }}
          onPointerLeave={() => setMouseTilt({ x: 0, y: 0 })}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="perspective-stage relative mt-10 sm:mt-12 h-[505px] sm:h-[585px] w-full select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          <div
            className="preserve-3d relative flex h-full w-full items-center justify-center transition-transform duration-300 ease-out"
            style={{
              transform: caps.prefersReducedMotion
                ? 'none'
                : `rotateX(${-mouseTilt.y * 4.5}deg) rotateY(${mouseTilt.x * 6}deg)`,
            }}
          >
            {projects.map((project, idx) => {
              const offset = getRelativeOffset(idx);
              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);
              const isBackOrbital = absOffset >= 2;

              const translateX = isBackOrbital
                ? 0
                : offset * (caps.isSmallScreen ? 265 : 395);
              const translateZ = isCenter ? 75 : isBackOrbital ? -340 : -155;
              const rotateY = isBackOrbital ? 0 : offset * -24;
              const scale = isCenter ? 1 : isBackOrbital ? 0.72 : 0.85;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.6 : absOffset === 2 ? 0.12 : 0;

              return (
                <article
                  key={project.id}
                  onClick={() => {
                    if (isDragging.current || isBackOrbital) return;
                    if (!isCenter) {
                      setActiveIndex(idx);
                    } else {
                      onSelectProject(project, 'overview');
                    }
                  }}
                  style={{
                    transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex: 20 - absOffset * 5,
                  }}
                  className={`absolute flex flex-col w-[min(88vw,340px)] sm:w-[450px] lg:w-[520px] h-[485px] sm:h-[550px] overflow-hidden rounded-2xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isBackOrbital ? 'pointer-events-none' : ''
                  } ${
                    isCenter
                      ? 'surface-chrome border-[#E5E7EB]/35 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95),0_0_45px_-16px_rgba(102,168,255,0.32)] cursor-pointer'
                      : 'surface-chrome border-[#B8BEC8]/14 cursor-pointer hover:opacity-90'
                  }`}
                >
                  {/* Faixa metálica superior */}
                  <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#B8BEC8]/14 px-4 sm:px-5 py-2.5 sm:py-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#66A8FF] uppercase truncate">
                      {project.category}
                    </span>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                        project.liveUrl
                          ? 'border-[#66A8FF]/45 bg-[#66A8FF]/12 text-[#66A8FF]'
                          : 'border-[#B8BEC8]/20 bg-[#08090D]/70 text-[#B8BEC8]'
                      }`}
                    >
                      {t.statusLabels[project.status]}
                    </span>
                  </div>

                  {/* Preview real da página do projeto dentro do quadrado */}
                  <div className="relative h-52 sm:h-64 shrink-0 w-full overflow-hidden border-b border-[#B8BEC8]/14">
                    <ProjectVisualPreview project={project} showLiveIframe={isCenter} />
                    {isCenter && (
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0d0f15]/75 to-transparent" />
                    )}
                  </div>

                  {/* Corpo do Card */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md border border-[#B8BEC8]/20 bg-[#08090D]/75 px-2 py-0.5 font-mono text-[9px] text-[#E5E7EB]">
                          {t.explodedBadge}
                        </span>
                        <span className="rounded-md border border-[#66A8FF]/30 bg-[#66A8FF]/10 px-2 py-0.5 font-mono text-[9px] text-[#66A8FF]">
                          {t.ready360Badge}
                        </span>
                      </div>

                      <div>
                        <h3 className="truncate font-display text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                          {project.name}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-xs sm:text-sm leading-relaxed text-[#B8BEC8]">
                          {project.shortDescription}
                        </p>
                      </div>

                      {/* Chips de Tecnologias */}
                      <div className="flex flex-wrap gap-1.5 overflow-hidden max-h-[28px]">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#B8BEC8]/16 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#E5E7EB]"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="rounded-md border border-[#B8BEC8]/12 px-2 py-1 font-mono text-[10px] text-[#777F8C]">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Ações diretas */}
                    <div
                      className={`flex items-center gap-2 pt-3 transition-opacity duration-300 ${
                        isCenter ? 'opacity-100' : 'opacity-40 pointer-events-none'
                      }`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        tabIndex={isCenter ? 0 : -1}
                        onClick={() => onSelectProject(project, 'overview')}
                        className="btn-chrome-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{t.detailsBtn}</span>
                      </button>
                      <button
                        type="button"
                        tabIndex={isCenter ? 0 : -1}
                        onClick={() => onSelectProject(project, 'exploded')}
                        title={t.layersTitle}
                        className="btn-chrome-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-[11px] font-mono uppercase cursor-pointer"
                      >
                        <Layers className="h-3.5 w-3.5 text-[#66A8FF]" />
                        <span className="hidden sm:inline">{t.layersBtn}</span>
                      </button>
                      <button
                        type="button"
                        tabIndex={isCenter ? 0 : -1}
                        onClick={() => onSelectProject(project, '360')}
                        title={t.view360Title}
                        className="btn-chrome-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-[11px] font-mono uppercase cursor-pointer"
                      >
                        <Move3d className="h-3.5 w-3.5 text-[#66A8FF]" />
                        <span>360°</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Barra Inferior de Indicadores + Ações Rápidas */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#B8BEC8]/14 bg-[#11131a]/80 px-5 py-4 sm:flex-row">
          <div className="flex items-center gap-2">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${t.selectAriaPrefix} ${proj.name}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-10 bg-gradient-to-r from-[#E5E7EB] to-[#66A8FF]'
                    : 'w-2.5 bg-[#777F8C]/40 hover:bg-[#B8BEC8]/70'
                }`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => onSelectProject(activeProject, 'demo')}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#66A8FF] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{t.liveDemoBtn}</span>
            </button>
            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('project_github_click', { project: activeProject.id })
                }
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#B8BEC8] hover:text-[#F8FAFC] transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
