import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  Briefcase,
  Compass,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Shield,
  Target,
} from 'lucide-react';
import { getProfile, getResumeFilename } from '../../data/profile';
import type { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useLanguage } from '../../i18n/LanguageContext';
import { getUiCopy } from '../../i18n/translations';
import { trackEvent } from '../../lib/analytics';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  caps: DeviceCapabilities;
}

export function AboutSection({ caps }: AboutSectionProps) {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const t = getUiCopy(lang).about;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || caps.prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-card-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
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
      id="sobre"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32 bg-[#08090D]"
    >
      <div aria-hidden="true" className="divider-chrome absolute inset-x-0 top-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-[#B8BEC8]/[0.05] blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        {/* Cabeçalho */}
        <div className="max-w-3xl space-y-4">
          <div className="about-card-reveal inline-flex items-center gap-2 rounded-full border border-[#B8BEC8]/20 bg-[#17191F]/80 px-3.5 py-1.5">
            <Compass className="h-3.5 w-3.5 text-[#66A8FF]" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#E5E7EB] uppercase">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="about-card-reveal font-display text-3xl font-bold sm:text-5xl text-chrome">
            {t.title}
          </h2>

          <p className="about-card-reveal text-sm sm:text-base text-[#B8BEC8] leading-relaxed">
            {profile.fullName} —{' '}
            <span className="inline-flex items-center gap-1 text-[#E5E7EB]">
              <MapPin className="h-3.5 w-3.5 text-[#66A8FF]" />
              {profile.location}
            </span>
          </p>
        </div>

        {/* Grade Principal */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card Apresentação Pessoal + Foto */}
          <div className="about-card-reveal surface-chrome surface-chrome-hover lg:col-span-7 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="relative mx-auto sm:mx-0 shrink-0">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-br from-[#F8FAFC]/45 via-[#66A8FF]/35 to-[#777F8C]/20 blur-[2px]"
                />
                <div className="relative h-32 w-32 sm:h-36 sm:w-36 overflow-hidden rounded-2xl border border-[#E5E7EB]/35 bg-[#12151e] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.9)]">
                  <img
                    src={profile.avatarUrl}
                    alt={`${t.photoAltPrefix} ${profile.fullName}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D]/45 via-transparent to-white/[0.06]"
                  />
                </div>
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#66A8FF]/45 bg-[#0b0e16]/95 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#66A8FF] uppercase shadow-md">
                  {t.badgePhoto}
                </span>
              </div>

              <div className="flex-1 space-y-3 text-center sm:text-left">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#66A8FF] uppercase">
                  {t.presentation}
                </span>
                <p className="text-sm sm:text-base leading-relaxed text-[#F8FAFC]/90 font-light">
                  {profile.summary}
                </p>
              </div>
            </div>

            <div className="divider-chrome" />

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#B8BEC8]">
                <Target className="h-4 w-4 text-[#66A8FF]" />
                <span>{t.objective}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#B8BEC8]">
                {profile.objective}
              </p>
            </div>

            {/* Ações */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={profile.resumePdfUrl}
                download={getResumeFilename(lang)}
                onClick={() => trackEvent('cv_download', { location: 'about' })}
                className="btn-chrome-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase"
              >
                <Download className="h-4 w-4" />
                <span>{t.downloadCv}</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('linkedin_click', { location: 'about' })}
                className="btn-chrome-secondary inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-medium tracking-[0.12em] uppercase"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#66A8FF]" />
                <span>LinkedIn</span>
              </a>

              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('github_profile_click', { location: 'about' })}
                  className="btn-chrome-secondary inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-medium tracking-[0.12em] uppercase"
                >
                  <Github className="h-3.5 w-3.5 text-[#E5E7EB]" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>

          {/* Card Diferenciais */}
          <div className="about-card-reveal surface-chrome surface-chrome-hover lg:col-span-5 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-[#66A8FF]" />
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#66A8FF] uppercase">
                  {t.differentials}
                </span>
              </div>

              <div className="space-y-3">
                {profile.differentials.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center gap-3.5 rounded-xl border border-[#B8BEC8]/14 bg-[#0d0f15]/80 px-4 py-3.5"
                  >
                    <span className="font-mono text-xs text-[#66A8FF]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[#E5E7EB]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="font-mono text-[11px] text-[#777F8C] leading-relaxed">
              {t.differentialsFootnote}
            </p>
          </div>
        </div>

        {/* Segunda Linha */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Trajetória Profissional */}
          <div className="about-card-reveal surface-chrome lg:col-span-6 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-4 w-4 text-[#66A8FF]" />
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {t.experience}
              </h3>
            </div>

            <div className="space-y-6">
              {profile.experience.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="relative pl-5 border-l border-[#B8BEC8]/25 space-y-2.5"
                >
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#66A8FF] bg-[#08090D]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                        {exp.role}
                      </h4>
                      <p className="text-xs font-medium text-[#66A8FF]">
                        {exp.company}
                      </p>
                    </div>
                    <span className="rounded-md border border-[#B8BEC8]/18 bg-[#0b0d13] px-2.5 py-1 font-mono text-[10px] text-[#B8BEC8]">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-xs sm:text-sm leading-relaxed text-[#B8BEC8]">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B8BEC8]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Formação Acadêmica & Cursos */}
          <div className="about-card-reveal surface-chrome lg:col-span-6 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-4 w-4 text-[#66A8FF]" />
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {t.education}
              </h3>
            </div>

            {profile.education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-[#66A8FF]/28 bg-gradient-to-br from-[#171c28]/80 to-[#0e1017]/90 p-5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#66A8FF] uppercase">
                    {t.higherEducation}
                  </span>
                  <span className="font-mono text-[10px] text-[#E5E7EB]">
                    {edu.period}
                  </span>
                </div>
                <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                  {edu.degree}
                </h4>
                <p className="text-xs sm:text-sm text-[#B8BEC8]">{edu.institution}</p>
              </div>
            ))}

            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#777F8C] uppercase">
                <Award className="h-3.5 w-3.5 text-[#B8BEC8]" />
                <span>{t.courses}</span>
              </div>

              <div className="space-y-2.5">
                {profile.courses.map((course) => (
                  <div
                    key={course.title}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-xl border border-[#B8BEC8]/14 bg-[#0d0f16] px-4 py-3"
                  >
                    <p className="text-xs sm:text-sm font-medium text-[#E5E7EB]">
                      {course.title}
                    </p>
                    <span className="shrink-0 font-mono text-[10px] text-[#777F8C]">
                      {course.provider}
                      {course.period ? ` · ${course.period}` : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
