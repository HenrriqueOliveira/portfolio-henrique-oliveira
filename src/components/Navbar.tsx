import { useEffect, useState } from 'react';
import { Cpu, Download, Globe, Menu, Sparkles, X, Zap } from 'lucide-react';
import { getProfile, getResumeFilename } from '../data/profile';
import { useLanguage } from '../i18n/LanguageContext';
import { getUiCopy } from '../i18n/translations';
import { trackEvent } from '../lib/analytics';

interface NavbarProps {
  visible: boolean;
  performanceMode: boolean;
  onTogglePerformanceMode: () => void;
  onReplayIntro: () => void;
}

const SECTION_IDS = ['projetos', 'aplicativos', 'sobre', 'tecnologias', 'contato'] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function Navbar({
  visible,
  performanceMode,
  onTogglePerformanceMode,
  onReplayIntro,
}: NavbarProps) {
  const { lang, toggleLang } = useLanguage();
  const profile = getProfile(lang);
  const t = getUiCopy(lang);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('projetos');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      // Barra sutil de progresso de rolagem
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(Math.max((y / docHeight) * 100, 0), 100) : 0;
      setScrollProgress(pct);

      // ScrollSpy: detecta seção atual
      const probeY = y + window.innerHeight * 0.34;
      let current: SectionId = 'projetos';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* Barra sutil metálica de progresso de rolagem no topo */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-[#08090D]/60"
      >
        <div
          className="h-full bg-gradient-to-r from-[#B8BEC8] via-[#F8FAFC] to-[#66A8FF] shadow-[0_0_12px_rgba(102,168,255,0.75)] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label={t.navbar.navLabel}
            className={`flex items-center justify-between gap-2 rounded-2xl px-3.5 sm:px-5 py-2.5 transition-all duration-500 ${
              scrolled
                ? 'surface-chrome'
                : 'bg-[#08090D]/65 border border-[#B8BEC8]/12 backdrop-blur-md'
            }`}
          >
            {/* Brand Signature + Badge de Disponibilidade */}
            <div className="flex items-center gap-3 min-w-0">
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  onReplayIntro();
                }}
                className="group flex items-center gap-2.5 focus:outline-none shrink-0"
              >
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#B8BEC8]/30 bg-gradient-to-br from-[#232732] via-[#12141B] to-[#08090D] shadow-inner">
                  <span className="font-display text-sm font-bold tracking-wider text-chrome">
                    HO
                  </span>
                  <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#66A8FF] shadow-[0_0_8px_#66A8FF]" />
                </div>
                <div className="hidden xl:block leading-tight">
                  <p className="font-display text-xs font-semibold tracking-[0.2em] text-[#F8FAFC] group-hover:text-white transition-colors">
                    {profile.displayName}
                  </p>
                  <p className="text-[10px] tracking-[0.16em] text-[#777F8C] uppercase">
                    {t.navbar.roleSubtitle}
                  </p>
                </div>
              </a>

              {/* Selo discreto de disponibilidade */}
              <a
                href="#contato"
                className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-mono tracking-wide text-emerald-300 hover:border-emerald-400/50 transition-colors"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>{t.availabilityShort}</span>
              </a>
            </div>

            {/* Desktop Links com ScrollSpy */}
            <div className="hidden md:flex items-center gap-1">
              {SECTION_IDS.map((id) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-lg px-3 py-2 text-xs font-medium tracking-[0.11em] uppercase transition-all ${
                      isActive
                        ? 'bg-white/[0.06] text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(248,250,252,0.12)]'
                        : 'text-[#B8BEC8] hover:text-[#F8FAFC] hover:bg-white/[0.03]'
                    }`}
                  >
                    {t.navbar.links[id]}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#E5E7EB] to-[#66A8FF]"
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Atalho rápido de Currículo (PDF) */}
              <a
                href={profile.resumePdfUrl}
                download={getResumeFilename(lang)}
                title={t.navbar.cvTitle}
                onClick={() => trackEvent('cv_download', { location: 'navbar' })}
                className="btn-chrome-primary hidden sm:inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t.navbar.cvLabel}</span>
              </a>

              {/* Alternador PT-BR / EN */}
              <button
                type="button"
                onClick={toggleLang}
                title={t.navbar.switchLangTitle}
                aria-label={t.navbar.switchLangTitle}
                className="inline-flex items-center gap-1 rounded-lg border border-[#B8BEC8]/20 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] uppercase text-[#E5E7EB] hover:border-[#66A8FF]/55 hover:text-white transition-all cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5 text-[#66A8FF]" />
                <span>{lang === 'pt' ? 'PT' : 'EN'}</span>
              </button>

              {/* Modo 3D / Modo Leve */}
              <button
                type="button"
                onClick={onTogglePerformanceMode}
                title={
                  performanceMode ? t.navbar.lightModeTitle : t.navbar.mode3dTitle
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-mono tracking-wide transition-all cursor-pointer ${
                  performanceMode
                    ? 'border-[#66A8FF]/45 bg-[#66A8FF]/10 text-[#66A8FF]'
                    : 'border-[#B8BEC8]/20 bg-white/[0.03] text-[#B8BEC8] hover:border-[#E5E7EB]/40 hover:text-[#F8FAFC]'
                }`}
              >
                {performanceMode ? (
                  <>
                    <Zap className="h-3.5 w-3.5" />
                    <span className="hidden xl:inline">{t.navbar.lightMode}</span>
                  </>
                ) : (
                  <>
                    <Cpu className="h-3.5 w-3.5" />
                    <span className="hidden xl:inline">{t.navbar.mode3d}</span>
                  </>
                )}
              </button>

              {/* Replay Intro 3D */}
              <button
                type="button"
                onClick={onReplayIntro}
                className="hidden lg:inline-flex items-center gap-1.5 rounded-lg border border-[#B8BEC8]/20 bg-white/[0.03] px-2.5 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase text-[#E5E7EB] hover:border-[#66A8FF]/50 hover:text-white transition-all cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#66A8FF]" />
                <span>{t.navbar.intro3d}</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={t.navbar.toggleMenu}
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#B8BEC8]/20 text-[#E5E7EB] cursor-pointer"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="mt-2 rounded-2xl surface-chrome p-4 md:hidden space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[10px] font-mono text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{t.availabilityBadge}</span>
              </div>

              <div className="flex flex-col gap-1">
                {SECTION_IDS.map((id) => {
                  const isActive = activeSection === id;
                  return (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                        isActive
                          ? 'bg-[#66A8FF]/12 text-[#F8FAFC] border border-[#66A8FF]/35'
                          : 'text-[#E5E7EB] hover:bg-white/[0.05]'
                      }`}
                    >
                      {t.navbar.links[id]}
                    </a>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={profile.resumePdfUrl}
                  download={getResumeFilename(lang)}
                  onClick={() => {
                    setMobileOpen(false);
                    trackEvent('cv_download', { location: 'navbar_mobile' });
                  }}
                  className="btn-chrome-primary flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.navbar.cvLabel}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReplayIntro();
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#B8BEC8]/20 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#66A8FF] cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{t.navbar.intro3d}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
