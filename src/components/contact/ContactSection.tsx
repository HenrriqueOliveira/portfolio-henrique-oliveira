import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { getProfile, getResumeFilename, getWhatsAppUrl } from '../../data/profile';
import type { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useLanguage } from '../../i18n/LanguageContext';
import { getUiCopy } from '../../i18n/translations';
import { trackEvent } from '../../lib/analytics';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  caps: DeviceCapabilities;
}

type FormStatus = 'idle' | 'sending' | 'error' | 'sent_direct' | 'sent_fallback';

export function ContactSection({ caps }: ContactSectionProps) {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const t = getUiCopy(lang).contact;

  const sectionRef = useRef<HTMLElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botField: '',
  });
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!sectionRef.current || caps.prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 30,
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      trackEvent('email_copy');
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback silencioso caso clipboard seja bloqueado
    }
  };

  const buildMailtoHref = () => {
    const { name, email, subject, message } = formState;
    const mailSubject = encodeURIComponent(
      subject.trim() || `${t.defaultSubjectPrefix}${name.trim() || 'Recrutador'}`
    );
    const mailBody = encodeURIComponent(
      `Olá Henrique,\n\nNome: ${name.trim()}\nE-mail: ${email.trim()}\n\nMensagem:\n${message.trim()}`
    );
    return `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formStatus === 'sending') return;

    const { name, email, subject, message, botField } = formState;
    if (botField.trim()) return; // Honeypot anti-spam

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormStatus('error');
      setErrorMessage(t.errRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setFormStatus('error');
      setErrorMessage(t.errEmail);
      return;
    }

    setFormStatus('sending');
    setErrorMessage('');

    const resolvedSubject =
      subject.trim() || `${t.defaultSubjectPrefix}${name.trim()}`;

    try {
      const web3formsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as
        | string
        | undefined;

      let response: Response;
      if (web3formsKey) {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: name.trim(),
            email: email.trim(),
            subject: resolvedSubject,
            message: message.trim(),
            from_name: 'Portfólio Henrique Oliveira',
          }),
        });
      } else {
        response = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              _subject: resolvedSubject,
              message: message.trim(),
              _template: 'table',
              _captcha: 'false',
            }),
          }
        );
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setFormStatus('sent_direct');
      setFormState({ name: '', email: '', subject: '', message: '', botField: '' });
      trackEvent('contact_form_submit', { method: web3formsKey ? 'web3forms' : 'formsubmit' });
    } catch {
      // Fallback automático para mailto: caso esteja offline ou bloqueado por firewall/rede
      window.location.href = buildMailtoHref();
      setFormStatus('sent_fallback');
      trackEvent('contact_form_submit', { method: 'mailto_fallback' });
    }
  };

  const whatsappHref = getWhatsAppUrl(t.whatsappPrefill);

  return (
    <section
      id="contato"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32 bg-[#08090D]"
    >
      <div aria-hidden="true" className="divider-chrome absolute inset-x-0 top-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 h-80 w-[620px] -translate-x-1/2 rounded-full bg-[#66A8FF]/[0.07] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        {/* Cabeçalho */}
        <div className="max-w-2xl space-y-4">
          <div className="contact-reveal inline-flex items-center gap-2 rounded-full border border-[#B8BEC8]/20 bg-[#17191F]/80 px-3.5 py-1.5">
            <Mail className="h-3.5 w-3.5 text-[#66A8FF]" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#E5E7EB] uppercase">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="contact-reveal font-display text-3xl font-bold sm:text-5xl text-chrome">
            {t.title}
          </h2>

          <p className="contact-reveal text-sm sm:text-base leading-relaxed text-[#B8BEC8]">
            {t.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Coluna Esquerda: Canais Diretos */}
          <div className="contact-reveal lg:col-span-5 space-y-4">
            {/* WhatsApp Direto em Destaque */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'contact_card' })}
              className="surface-chrome surface-chrome-hover group flex items-center justify-between rounded-2xl border border-emerald-400/25 p-5 hover:border-emerald-400/55"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/12">
                  <MessageCircle className="h-5 w-5 text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-emerald-300 uppercase">
                    {t.whatsappLabel}
                  </p>
                  <p className="truncate text-sm font-medium text-[#F8FAFC]">
                    {profile.phone}
                  </p>
                  <p className="truncate text-[11px] text-[#777F8C]">
                    {t.whatsappSub}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-emerald-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* LinkedIn */}
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('linkedin_click', { location: 'contact' })}
              className="surface-chrome surface-chrome-hover group flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B8BEC8]/22 bg-[#17191F]">
                  <Linkedin className="h-5 w-5 text-[#66A8FF]" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#777F8C] uppercase">
                    LinkedIn
                  </p>
                  <p className="truncate text-sm font-medium text-[#F8FAFC]">
                    {profile.linkedinDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B8BEC8] group-hover:text-[#66A8FF] transition-colors" />
            </a>

            {/* GitHub */}
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('github_profile_click', { location: 'contact' })}
                className="surface-chrome surface-chrome-hover group flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B8BEC8]/22 bg-[#17191F]">
                    <Github className="h-5 w-5 text-[#E5E7EB]" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#777F8C] uppercase">
                      GitHub
                    </p>
                    <p className="truncate text-sm font-medium text-[#F8FAFC]">
                      {profile.githubDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B8BEC8] group-hover:text-[#66A8FF] transition-colors" />
              </a>
            )}

            {/* E-mail com botão copiar */}
            <div className="surface-chrome flex items-center justify-between gap-3 rounded-2xl p-5">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B8BEC8]/22 bg-[#17191F]">
                  <Mail className="h-5 w-5 text-[#66A8FF]" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#777F8C] uppercase">
                    {t.directEmailLabel}
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="block truncate text-sm font-medium text-[#F8FAFC] hover:text-[#66A8FF] transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                title={t.copyTitle}
                className="btn-chrome-secondary inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-mono cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#66A8FF]" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.copy}</span>
                  </>
                )}
              </button>
            </div>

            {/* Telefone & Localização */}
            <div className="rounded-2xl border border-[#B8BEC8]/14 bg-[#0f1118] p-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#B8BEC8]">
              <span className="inline-flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#66A8FF]" />
                {profile.phone}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#66A8FF]" />
                {profile.location}
              </span>
            </div>

            {/* Botões Diretos: WhatsApp + Baixar Currículo */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'contact_cta' })}
                className="btn-chrome-primary flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-xs font-semibold tracking-[0.14em] uppercase"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.whatsappBtn}</span>
              </a>

              <a
                href={profile.resumePdfUrl}
                download={getResumeFilename(lang)}
                onClick={() => trackEvent('cv_download', { location: 'contact' })}
                className="btn-chrome-secondary flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-xs font-semibold tracking-[0.14em] uppercase"
              >
                <Download className="h-4 w-4 text-[#66A8FF]" />
                <span>{t.downloadCvBtn}</span>
              </a>
            </div>
          </div>

          {/* Coluna Direita: Formulário com Envio Direto + Fallback */}
          <div className="contact-reveal surface-chrome lg:col-span-7 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="mb-6 space-y-1.5">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#66A8FF] uppercase">
                  {t.formEyebrow}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                  {t.formTitle}
                </h3>
                <p className="text-xs text-[#777F8C]">{t.formNote}</p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Campo honeypot oculto contra bots */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.botField}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, botField: e.target.value }))
                  }
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#B8BEC8]"
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-xl border border-[#B8BEC8]/20 bg-[#0b0d13] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#777F8C] focus:border-[#66A8FF] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#B8BEC8]"
                    >
                      {t.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder={t.emailPlaceholder}
                      className="w-full rounded-xl border border-[#B8BEC8]/20 bg-[#0b0d13] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#777F8C] focus:border-[#66A8FF] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#B8BEC8]"
                  >
                    {t.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, subject: e.target.value }))
                    }
                    placeholder={t.subjectPlaceholder}
                    className="w-full rounded-xl border border-[#B8BEC8]/20 bg-[#0b0d13] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#777F8C] focus:border-[#66A8FF] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#B8BEC8]"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder={t.messagePlaceholder}
                    className="w-full resize-none rounded-xl border border-[#B8BEC8]/20 bg-[#0b0d13] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#777F8C] focus:border-[#66A8FF] focus:outline-none transition-colors"
                  />
                </div>

                {formStatus === 'error' && (
                  <p className="rounded-xl border border-red-400/35 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">
                    {errorMessage}
                  </p>
                )}

                {formStatus === 'sent_direct' && (
                  <p className="rounded-xl border border-emerald-400/40 bg-emerald-500/12 px-4 py-3 text-xs text-emerald-100">
                    {t.sentDirectSuccess}{' '}
                    <span className="font-mono text-emerald-300">{profile.email}</span>.
                  </p>
                )}

                {formStatus === 'sent_fallback' && (
                  <p className="rounded-xl border border-[#66A8FF]/40 bg-[#66A8FF]/12 px-4 py-3 text-xs text-[#E5E7EB]">
                    {t.sentFallbackSuccess}{' '}
                    <span className="font-mono text-[#66A8FF]">{profile.email}</span>.
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="btn-chrome-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer disabled:opacity-65"
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>{t.sending}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>{t.submitBtn}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={buildMailtoHref()}
                    className="font-mono text-[11px] text-[#777F8C] hover:text-[#66A8FF] underline underline-offset-4 transition-colors"
                  >
                    {t.openMailtoInstead}
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
