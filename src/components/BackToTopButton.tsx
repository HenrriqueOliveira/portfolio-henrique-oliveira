import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface BackToTopButtonProps {
  hidden?: boolean;
  reducedMotion?: boolean;
}

/**
 * Botão flutuante discreto Silver Futuristic para retornar ao topo,
 * especialmente útil no celular após navegar pelas 6 seções do portfólio.
 */
export function BackToTopButton({
  hidden = false,
  reducedMotion = false,
}: BackToTopButtonProps) {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible || hidden) return null;

  const label = lang === 'pt' ? 'Voltar ao topo' : 'Back to top';

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: reducedMotion ? 'auto' : 'smooth',
        })
      }
      aria-label={label}
      title={label}
      className="surface-chrome fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#B8BEC8]/30 text-[#E5E7EB] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.9),0_0_20px_-8px_rgba(102,168,255,0.4)] hover:border-[#66A8FF]/70 hover:text-[#66A8FF] hover:-translate-y-0.5 transition-all cursor-pointer"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
