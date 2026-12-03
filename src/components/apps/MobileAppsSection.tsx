import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  Github,
  Layers,
  Move3d,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { getMobileApps, type MobileAppItem } from '../../data/mobileApps';
import type { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useLanguage } from '../../i18n/LanguageContext';
import { trackEvent } from '../../lib/analytics';
import type { ProjectItem } from '../../types/portfolio';
import type { ProjectModalInitialTab } from '../projects/ProjectsGallerySection';
import { IPhone18Mockup } from './IPhone18Mockup';

gsap.registerPlugin(ScrollTrigger);

interface MobileAppsSectionProps {
  caps: DeviceCapabilities;
  onSelectApp: (app: ProjectItem, initialTab?: ProjectModalInitialTab) => void;
}

export function MobileAppsSection({
  caps,
  onSelectApp,
}: MobileAppsSectionProps) {
  const { lang } = useLanguage();
  const apps = getMobileApps(lang);
  const sectionRef = useRef<HTMLElement>(null);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [interactiveLive, setInteractiveLive] = useState(true);

  const activeApp: MobileAppItem = apps[selectedIndex] ?? apps[0];

  useEffect(() => {
    if (!sectionRef.current || caps.prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.mobile-app-reveal', {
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

  const isPt = lang === 'pt';

  return (
    <section
      id="aplicativos"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28 bg-[#08090D]"
    >
      <div aria-hidden="true" className="divider-chrome absolute inset-x-0 top-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-[#66A8FF]/[0.07] blur-[125px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 space-y-10 sm:space-y-12">
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3.5">
            <div className="mobile-app-reveal inline-flex items-center gap-2 rounded-full border border-[#B8BEC8]/20 bg-[#17191F]/80 px-3.5 py-1.5">
              <Smartphone className="h-3.5 w-3.5 text-[#66A8FF]" />
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-[#E5E7EB] uppercase">
                {isPt
                  ? 'Vitrine Mobile · iPhone 18 Pro'
                  : 'Mobile Showcase · iPhone 18 Pro'}
              </span>
            </div>

            <h2 className="mobile-app-reveal font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-chrome">
              {isPt ? 'Aplicativos no Celular' : 'Mobile Apps Showcase'}
            </h2>

            <p className="mobile-app-reveal text-sm sm:text-base leading-relaxed text-[#B8BEC8]">
              {isPt
                ? 'Veja e teste como cada aplicativo funciona diretamente na tela de um iPhone 18 Pro — pronto para receber seus apps PWA, React Native ou Flutter.'
                : 'Preview and interact with each mobile app directly inside an iPhone 18 Pro — structured to showcase PWA, React Native, or Flutter apps.'}
            </p>
          </div>

          {/* Seletor de Aplicativos */}
          <div className="mobile-app-reveal flex flex-wrap items-center gap-2">
            {apps.map((app, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'border-[#66A8FF]/60 bg-gradient-to-r from-[#232938] to-[#161a24] text-[#F8FAFC] shadow-[0_0_24px_-10px_rgba(102,168,255,0.6)]'
                      : 'border-[#B8BEC8]/18 bg-[#11131a]/80 text-[#B8BEC8] hover:border-[#B8BEC8]/40 hover:text-white'
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#66A8FF]">
                    0{idx + 1}
                  </span>
                  <span>{app.name.split('—')[0].trim()}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Palco Principal: iPhone 18 Pro à esquerda + Detalhes do App à direita */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Coluna do iPhone 18 Pro */}
          <div className="mobile-app-reveal lg:col-span-5 flex flex-col items-center space-y-4">
            {/* Alternador Interativo Ao Vivo vs Captura HD */}
            <div className="inline-flex rounded-xl border border-[#B8BEC8]/18 bg-[#10121a] p-1">
              <button
                type="button"
                onClick={() => setInteractiveLive(true)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                  interactiveLive
                    ? 'bg-[#66A8FF]/18 text-[#F8FAFC] border border-[#66A8FF]/45'
                    : 'text-[#B8BEC8] hover:text-white border border-transparent'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>{isPt ? 'Interagir no iPhone' : 'Interactive App'}</span>
              </button>
              <button
                type="button"
                onClick={() => setInteractiveLive(false)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                  !interactiveLive
                    ? 'bg-[#66A8FF]/18 text-[#F8FAFC] border border-[#66A8FF]/45'
                    : 'text-[#B8BEC8] hover:text-white border border-transparent'
                }`}
              >
                <Sparkles className="h-3 w-3 text-[#66A8FF]" />
                <span>{isPt ? 'Modo Tilt 3D' : '3D Tilt View'}</span>
              </button>
            </div>

            <IPhone18Mockup
              app={activeApp}
              interactiveLive={interactiveLive}
              reducedMotion={caps.prefersReducedMotion}
            />
          </div>

          {/* Coluna de Informações & Ações do App */}
          <div className="mobile-app-reveal lg:col-span-7 space-y-5">
            <div className="surface-chrome rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#66A8FF]/35 bg-[#66A8FF]/10 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#66A8FF] uppercase">
                    <Smartphone className="h-3 w-3" />
                    {activeApp.platformLabel}
                  </span>
                  <span className="rounded-full border border-[#B8BEC8]/20 bg-[#0b0d13] px-2.5 py-1 font-mono text-[10px] text-[#B8BEC8]">
                    {activeApp.screenBadge}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                  {activeApp.name}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[#B8BEC8]">
                  {activeApp.description}
                </p>

                <p className="font-mono text-[11px] text-[#66A8FF]">
                  {activeApp.installNote}
                </p>
              </div>

              <div className="divider-chrome" />

              {/* Principais recursos mobile */}
              <div className="space-y-3">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#777F8C] uppercase">
                  {isPt ? 'Destaques no Smartphone' : 'Mobile Highlights'}
                </p>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeApp.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-[#B8BEC8]/12 bg-[#0d0f16]/90 p-3 text-xs sm:text-sm text-[#E5E7EB]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#66A8FF]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack do App */}
              <div className="flex flex-wrap gap-2">
                {activeApp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#B8BEC8]/20 bg-[#17191F] px-3 py-1 font-mono text-[11px] text-[#E5E7EB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Ações: Detalhes, Camadas, iPhone 18 360°, Abrir App & GitHub */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectApp(activeApp, 'overview')}
                  className="btn-chrome-primary inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  <span>{isPt ? 'Detalhes do App' : 'App Details'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectApp(activeApp, '360')}
                  className="btn-chrome-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-mono uppercase cursor-pointer"
                >
                  <Move3d className="h-4 w-4 text-[#66A8FF]" />
                  <span>{isPt ? 'iPhone 360°' : '360° iPhone'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectApp(activeApp, 'exploded')}
                  className="btn-chrome-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-mono uppercase cursor-pointer"
                >
                  <Layers className="h-4 w-4 text-[#66A8FF]" />
                  <span>{isPt ? 'Camadas' : 'Layers'}</span>
                </button>

                {activeApp.liveUrl && (
                  <a
                    href={activeApp.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('mobile_app_open', { app: activeApp.id })
                    }
                    className="btn-chrome-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-mono uppercase"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#66A8FF]" />
                    <span>{isPt ? 'Abrir' : 'Open'}</span>
                  </a>
                )}

                {activeApp.githubUrl && (
                  <a
                    href={activeApp.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('mobile_app_github', { app: activeApp.id })
                    }
                    className="btn-chrome-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-mono uppercase"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
