import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDownRight,
  Download,
  Globe,
  Layers,
  Move3d,
  Sparkles,
} from 'lucide-react';
import { getProfile, getResumeFilename } from '../../data/profile';
import type { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useInViewport } from '../../hooks/useInViewport';
import { useLanguage } from '../../i18n/LanguageContext';
import { getUiCopy } from '../../i18n/translations';
import { trackEvent } from '../../lib/analytics';

const Workstation3D = lazy(() =>
  import('./Workstation3D').then((m) => ({ default: m.Workstation3D }))
);

interface CinematicIntroProps {
  caps: DeviceCapabilities;
  performanceMode: boolean;
  onExplore: () => void;
}

/**
 * Fallback leve em CSS 3D caso o usuário ative o Modo Leve ou o navegador não suporte WebGL.
 */
function FallbackSilverWorkstation({
  exploded,
  cursor,
  explodedNote,
}: {
  exploded: boolean;
  cursor: { x: number; y: number };
  explodedNote: string;
}) {
  return (
    <div className="perspective-stage flex h-full w-full items-center justify-center px-4">
      <div
        className="preserve-3d relative w-full max-w-md transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${10 - cursor.y * 8}deg) rotateY(${-14 + cursor.x * 12}deg)`,
        }}
      >
        {/* Camada traseira */}
        <div
          className="surface-chrome rounded-2xl p-5 transition-transform duration-700"
          style={{
            transform: exploded ? 'translateZ(-42px) translateY(16px)' : 'translateZ(0px)',
          }}
        >
          <div className="flex items-center justify-between border-b border-[#B8BEC8]/15 pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#777F8C]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#B8BEC8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#66A8FF]" />
            </div>
            <span className="font-mono text-[10px] tracking-widest text-[#777F8C]">
              WORKSTATION · CSS 3D
            </span>
          </div>

          <div className="mt-4 space-y-2 font-mono text-xs text-[#B8BEC8]">
            <p className="text-[#E5E7EB]">
              <span className="text-[#66A8FF]">const</span> engineer ={' '}
              <span className="text-[#F8FAFC]">&quot;Henrique Oliveira&quot;</span>;
            </p>
            <p className="text-[#777F8C]">
              // React · Next.js · TypeScript · Node.js
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {['UI LAYER', 'API REST', '3D ENGINE'].map((label) => (
                <div
                  key={label}
                  className="rounded-lg border border-[#B8BEC8]/15 bg-[#08090D]/70 p-2.5 text-center text-[10px] text-[#E5E7EB]"
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Camada holográfica flutuante */}
        <div
          className="pointer-events-none absolute -right-4 -top-5 w-44 rounded-xl border border-[#66A8FF]/35 bg-[#17191F]/80 p-3 backdrop-blur-md transition-transform duration-700"
          style={{
            transform: exploded ? 'translateZ(68px) translateY(-18px)' : 'translateZ(26px)',
          }}
        >
          <p className="font-mono text-[10px] text-[#66A8FF]">EXPLODED VIEW</p>
          <p className="mt-1 text-[11px] text-[#E5E7EB]">{explodedNote}</p>
        </div>
      </div>
    </div>
  );
}

export function CinematicIntro({
  caps,
  performanceMode,
  onExplore,
}: CinematicIntroProps) {
  const { lang, toggleLang } = useLanguage();
  const profile = getProfile(lang);
  const t = getUiCopy(lang);

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInViewport = useInViewport(sectionRef, '200px');

  const [exploded, setExploded] = useState(false);
  const [entering, setEntering] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const use3D = caps.webglSupported && !performanceMode;

  // Revelação progressiva cinematográfica da tipografia via GSAP
  useEffect(() => {
    if (!contentRef.current || caps.prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.intro-reveal',
        { y: 28, opacity: 0, filter: 'blur(6px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.95,
          stagger: 0.13,
          ease: 'power3.out',
          clearProps: 'filter',
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [caps.prefersReducedMotion]);

  // Sincronização sutil da câmera e camadas 3D com o scroll
  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const height = sectionRef.current.offsetHeight || window.innerHeight;
      const progress = Math.min(Math.max(window.scrollY / height, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (caps.isTouchDevice || caps.prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setCursor({ x, y });
  };

  const handleExploreClick = () => {
    if (entering) return;
    setEntering(true);

    if (caps.prefersReducedMotion) {
      onExplore();
      setEntering(false);
      return;
    }

    // Transição cinematográfica: zoom da câmera 3D + revelação suave do conteúdo principal
    window.setTimeout(() => {
      onExplore();
      window.setTimeout(() => setEntering(false), 650);
    }, 520);
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#08090D] bg-silver-grid"
    >
      {/* Iluminação cinematográfica radial de estúdio */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 68% 42%, rgba(102, 168, 255, 0.12) 0%, rgba(184, 190, 200, 0.05) 32%, rgba(8, 9, 13, 0.94) 72%)',
        }}
      />

      {/* Barra superior discreta da Intro com Disponibilidade + Idioma + CV */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 pt-5 sm:px-8 sm:pt-6">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#66A8FF] shadow-[0_0_10px_#66A8FF]" />
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.24em] text-[#B8BEC8] uppercase">
              {t.intro.eyebrow}
            </span>
          </div>

          <a
            href="#contato"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] tracking-wide text-emerald-300 hover:border-emerald-400/50 transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{t.availabilityBadge}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden lg:inline font-mono text-[11px] tracking-[0.2em] text-[#777F8C] uppercase">
            {profile.location}
          </span>
          <a
            href={profile.resumePdfUrl}
            download={getResumeFilename(lang)}
            onClick={() => trackEvent('cv_download', { location: 'hero_topbar' })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#B8BEC8]/20 bg-[#17191F]/80 px-2.5 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase text-[#E5E7EB] hover:border-[#66A8FF]/55 hover:text-white transition-all"
          >
            <Download className="h-3.5 w-3.5 text-[#66A8FF]" />
            <span>{t.intro.downloadCv}</span>
          </a>
          <button
            type="button"
            onClick={toggleLang}
            title={t.navbar.switchLangTitle}
            aria-label={t.navbar.switchLangTitle}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#B8BEC8]/20 bg-[#17191F]/80 px-2.5 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase text-[#E5E7EB] hover:border-[#66A8FF]/55 hover:text-white transition-all cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-[#66A8FF]" />
            <span>{lang === 'pt' ? 'PT' : 'EN'}</span>
          </button>
        </div>
      </div>

      {/* Palco Principal: Tipografia Editorial + Objeto 3D Central */}
      <div
        ref={contentRef}
        className={`relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-5 sm:gap-8 px-4 py-6 sm:px-8 lg:grid-cols-12 lg:py-0 transition-all duration-700 ${
          entering ? 'scale-[1.03] opacity-60' : 'scale-100 opacity-100'
        }`}
      >
        {/* Coluna Editorial */}
        <div className="order-2 lg:order-1 lg:col-span-6 space-y-5 sm:space-y-6 text-left">
          <div className="intro-reveal flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B8BEC8]/20 bg-[#17191F]/80 px-3 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#66A8FF]" />
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#E5E7EB] uppercase">
                {profile.roleTitle}
              </span>
            </div>
            <a
              href="#contato"
              className="sm:hidden inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>{t.availabilityShort}</span>
            </a>
          </div>

          <div className="intro-reveal space-y-2.5 sm:space-y-3">
            <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl text-chrome">
              {profile.displayName}
            </h1>
            <p className="font-mono text-[11px] sm:text-sm tracking-[0.16em] sm:tracking-[0.22em] text-[#B8BEC8] uppercase">
              {profile.academicBadge}
            </p>
          </div>

          <p className="intro-reveal max-w-xl text-sm sm:text-lg leading-relaxed text-[#E5E7EB]/85 font-light">
            &ldquo;{profile.tagline}&rdquo;
          </p>

          {/* Ações Principais */}
          <div className="intro-reveal flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleExploreClick}
              className="btn-chrome-primary inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase cursor-pointer"
            >
              <span>{t.intro.exploreCta}</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setExploded((prev) => !prev)}
              className={`btn-chrome-secondary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase cursor-pointer ${
                exploded ? 'border-[#66A8FF]/70 text-[#66A8FF]' : ''
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>{exploded ? t.intro.explodedClose : t.intro.explodedOpen}</span>
            </button>
          </div>

          {/* Indicadores técnicos discretos */}
          <div className="intro-reveal flex flex-wrap items-center gap-3 sm:gap-5 pt-2 text-[10px] sm:text-[11px] font-mono text-[#777F8C]">
            <span className="inline-flex items-center gap-1.5">
              <Move3d className="h-3.5 w-3.5 text-[#66A8FF]" />
              {use3D ? t.intro.webglActive : t.intro.css3dActive}
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{t.intro.cursorHint}</span>
          </div>
        </div>

        {/* Coluna 3D: Workstation Metálica Interativa */}
        <div className="order-1 lg:order-2 lg:col-span-6 relative h-[270px] sm:h-[420px] lg:h-[560px] w-full">
          {/* Anel sutil de estúdio */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full border border-[#B8BEC8]/[0.07]"
          />

          {use3D ? (
            <Suspense
              fallback={
                <FallbackSilverWorkstation
                  exploded={exploded}
                  cursor={cursor}
                  explodedNote={t.intro.fallbackExplodedNote}
                />
              }
            >
              <Workstation3D
                exploded={exploded}
                entering={entering}
                scrollProgress={scrollProgress}
                cursor={cursor}
                particleCount={caps.particleCount}
                maxDpr={caps.maxDpr}
                reducedMotion={caps.prefersReducedMotion}
                active={isInViewport}
              />
            </Suspense>
          ) : (
            <FallbackSilverWorkstation
              exploded={exploded}
              cursor={cursor}
              explodedNote={t.intro.fallbackExplodedNote}
            />
          )}

          {/* Badge de status do Exploded View */}
          <div className="pointer-events-none absolute bottom-3 right-3 rounded-lg border border-[#B8BEC8]/15 bg-[#08090D]/75 px-3 py-1.5 backdrop-blur-md">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#B8BEC8] uppercase">
              {exploded ? t.intro.layersExpanded : t.intro.structureAssembled}
            </span>
          </div>
        </div>
      </div>

      {/* Rodapé da Intro com dica de scroll */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pb-6 sm:px-8">
        <div className="divider-chrome flex-1 mr-6" />
        <button
          type="button"
          onClick={handleExploreClick}
          className="font-mono text-[10px] tracking-[0.22em] text-[#777F8C] hover:text-[#E5E7EB] uppercase transition-colors cursor-pointer"
        >
          {t.intro.scrollPrompt}
        </button>
      </div>
    </section>
  );
}
