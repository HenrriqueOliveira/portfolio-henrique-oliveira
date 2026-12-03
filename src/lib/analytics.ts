import { track } from '@vercel/analytics';

type EventPayload = Record<string, string | number | boolean>;

/**
 * Rastreamento leve de eventos-chave do portfólio (cliques no CV, WhatsApp,
 * abertura de projetos, cópia de links e envio de formulário).
 * Funciona automaticamente no deploy da Vercel e fica silencioso em ambiente local.
 */
export function trackEvent(name: string, payload?: EventPayload): void {
  if (typeof window === 'undefined') return;
  try {
    track(name, payload);
  } catch {
    // Fallback silencioso quando fora da Vercel ou bloqueado por ad-blockers
  }
}
