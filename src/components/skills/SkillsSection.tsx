import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Database, GitBranch, Layers } from 'lucide-react';
import { getProfile } from '../../data/profile';
import type { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useLanguage } from '../../i18n/LanguageContext';
import { getUiCopy } from '../../i18n/translations';
import type { SkillCategory } from '../../types/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface SkillsSectionProps {
  caps: DeviceCapabilities;
}

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Database,
  tools: GitBranch,
};

function MetallicSkillCard({
  category,
  caps,
}: {
  category: SkillCategory;
  caps: DeviceCapabilities;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = CATEGORY_ICONS[category.id] ?? Layers;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (caps.isTouchDevice || caps.prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 8 });
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="skill-card-reveal perspective-stage h-full"
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="surface-chrome surface-chrome-hover preserve-3d flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7 transition-transform duration-300 ease-out"
      >
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5">
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {category.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#777F8C]">
                {category.subtitle}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B8BEC8]/25 bg-gradient-to-br from-[#252a36] to-[#10121a]">
              <Icon className="h-4 w-4 text-[#66A8FF]" />
            </div>
          </div>

          <div className="divider-chrome" />

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {category.items.map((skill) => (
              <div
                key={skill.name}
                className={`group flex flex-col justify-center rounded-xl border px-3.5 py-3 transition-all duration-300 ${
                  skill.featured
                    ? 'border-[#B8BEC8]/28 bg-gradient-to-br from-[#1d212c]/90 to-[#11131b]/95 hover:border-[#66A8FF]/55'
                    : 'border-[#B8BEC8]/14 bg-[#0d0f16]/85 hover:border-[#B8BEC8]/32'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-medium text-[#F8FAFC] group-hover:text-white">
                    {skill.name}
                  </span>
                  {skill.featured && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#66A8FF] shadow-[0_0_8px_#66A8FF]" />
                  )}
                </div>
                {skill.detail && (
                  <span className="mt-0.5 font-mono text-[10px] text-[#777F8C] group-hover:text-[#B8BEC8] transition-colors">
                    {skill.detail}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SkillsSection({ caps }: SkillsSectionProps) {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const t = getUiCopy(lang).skills;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || caps.prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.skill-card-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [caps.prefersReducedMotion]);

  return (
    <section
      id="tecnologias"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32 bg-[#08090D]"
    >
      <div aria-hidden="true" className="divider-chrome absolute inset-x-0 top-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-[#66A8FF]/[0.06] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B8BEC8]/20 bg-[#17191F]/80 px-3.5 py-1.5">
            <Layers className="h-3.5 w-3.5 text-[#66A8FF]" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#E5E7EB] uppercase">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="font-display text-3xl font-bold sm:text-5xl text-chrome">
            {t.title}
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-[#B8BEC8]">
            {t.description}
          </p>
        </div>

        {/* Faixa de Destaques Essenciais */}
        <div className="flex flex-wrap items-center gap-2.5">
          {['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap', 'Git', 'GitHub'].map(
            (coreTech) => (
              <span
                key={coreTech}
                className="rounded-xl border border-[#B8BEC8]/25 bg-gradient-to-b from-[#1e222d] to-[#12141b] px-4 py-2 font-mono text-xs font-medium tracking-wider text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(248,250,252,0.14)]"
              >
                {coreTech}
              </span>
            )
          )}
        </div>

        {/* Cards Tridimensionais por Categoria */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {profile.skillCategories.map((category) => (
            <MetallicSkillCard key={category.id} category={category} caps={caps} />
          ))}
        </div>
      </div>
    </section>
  );
}
