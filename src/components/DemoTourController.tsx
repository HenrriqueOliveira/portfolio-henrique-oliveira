import { useCallback, useEffect, useRef, useState } from 'react';
import { Film, Play, Square, Volume2, VolumeX } from 'lucide-react';

interface CursorState {
  visible: boolean;
  x: number;
  y: number;
  clicking: boolean;
  label: string;
}

const sleep = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms));

/**
 * Cria uma trilha sonora ambiente eletrônica futurista via Web Audio API
 * para ser mixada diretamente na gravação ao vivo do navegador.
 */
function createAmbientAudioStream(): {
  stream: MediaStream;
  stop: () => void;
} | null {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const dest = ctx.createMediaStreamDestination();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 1.8);
    master.connect(dest);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, ctx.currentTime);
    filter.connect(master);

    const chords = [
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [130.81, 196.0, 246.94, 329.63],
      [196.0, 246.94, 293.66, 392.0],
    ];
    const oscs: OscillatorNode[] = [];
    chords[0].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      const g = ctx.createGain();
      g.gain.setValueAtTime(idx === 0 ? 0.35 : 0.16, ctx.currentTime);
      osc.connect(g);
      g.connect(filter);
      osc.start();
      oscs.push(osc);
    });

    let step = 0;
    const timer = window.setInterval(() => {
      step = (step + 1) % chords.length;
      const now = ctx.currentTime;
      chords[step].forEach((freq, idx) => {
        oscs[idx]?.frequency.exponentialRampToValueAtTime(freq, now + 0.9);
      });
    }, 4500);

    return {
      stream: dest.stream,
      stop: () => {
        window.clearInterval(timer);
        try {
          master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
        } catch {
          // ignore
        }
        window.setTimeout(() => {
          oscs.forEach((o) => {
            try {
              o.stop();
            } catch {
              // ignore
            }
          });
          ctx.close().catch(() => {});
        }, 700);
      },
    };
  } catch {
    return null;
  }
}

/**
 * CONTROLADOR DE DEMONSTRAÇÃO INTERATIVA AO VIVO (?demo=1)
 * Move um cursor futurista pelo portfólio real em 60fps, interage com todos os recursos
 * (3D Intro, Exploded View, Carrossel 3D, Modal Detalhes, 7 Camadas, 360°, iPhone 18 Pro)
 * e permite gravar a própria aba diretamente em vídeo pronto para LinkedIn, Instagram e WhatsApp.
 */
export function DemoTourController() {
  const [status, setStatus] = useState<'idle' | 'countdown' | 'running' | 'done'>('idle');
  const [countdown, setCountdown] = useState(3);
  const [withAudio, setWithAudio] = useState(true);
  const [recordingActive, setRecordingActive] = useState(false);
  const [downloadNote, setDownloadNote] = useState('');
  const [cursor, setCursor] = useState<CursorState>({
    visible: false,
    x: 0,
    y: 0,
    clicking: false,
    label: '',
  });

  const abortRef = useRef(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const displayStreamRef = useRef<MediaStream | null>(null);
  const ambientStopRef = useRef<(() => void) | null>(null);

  const stopRecordingIfActive = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (ambientStopRef.current) {
      ambientStopRef.current();
      ambientStopRef.current = null;
    }
    if (displayStreamRef.current) {
      displayStreamRef.current.getTracks().forEach((tr) => tr.stop());
      displayStreamRef.current = null;
    }
    setRecordingActive(false);
  }, []);

  useEffect(() => {
    return () => {
      abortRef.current = true;
      stopRecordingIfActive();
    };
  }, [stopRecordingIfActive]);

  const moveCursorTo = useCallback(async (x: number, y: number, label = '', durationMs = 750) => {
    if (abortRef.current) return;
    setCursor((prev) => ({ ...prev, visible: true, x, y, label }));
    await sleep(durationMs);
  }, []);

  const moveToAndClick = useCallback(
    async (el: Element | null, label = '', waitAfter = 1000) => {
      if (abortRef.current || !el) return false;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      setCursor({ visible: true, x: cx, y: cy, clicking: false, label });
      await sleep(720);
      if (abortRef.current) return false;

      setCursor({ visible: true, x: cx, y: cy, clicking: true, label });
      (el as HTMLElement).click();
      await sleep(240);
      setCursor((prev) => ({ ...prev, clicking: false }));
      await sleep(waitAfter);
      return true;
    },
    []
  );

  const findButtonByText = (textPart: string, root: ParentNode = document): HTMLElement | null => {
    const target = textPart.toLowerCase();
    const btns = Array.from(root.querySelectorAll('button, a'));
    return (
      (btns.find((b) => (b.textContent || '').toLowerCase().includes(target)) as HTMLElement) ??
      null
    );
  };

  const smoothScrollToSection = async (id: string, waitMs = 1200) => {
    if (abortRef.current) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    await sleep(waitMs);
  };

  const runChoreographedTour = useCallback(async () => {
    abortRef.current = false;
    setStatus('running');
    setDownloadNote('');

    try {
      // 1. HERO 3D — movimento sutil sobre a Workstation + Exploded View 3D
      window.scrollTo({ top: 0, behavior: 'smooth' });
      await sleep(700);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      await moveCursorTo(vw * 0.72, vh * 0.44, 'Intro 3D Interativa', 850);
      await moveCursorTo(vw * 0.62, vh * 0.56, 'Workstation WebGL', 800);

      const heroSection = document.getElementById('inicio');
      const heroExplodeBtn = heroSection ? findButtonByText('exploded view', heroSection) : null;
      await moveToAndClick(heroExplodeBtn, 'Exploded View 3D', 2000);
      await moveToAndClick(heroExplodeBtn, 'Reorganizar Camadas', 1100);

      // 2. GALERIA 3D DE PROJETOS — navegar pelos 8 projetos reais ao vivo
      const exploreBtn = heroSection ? findButtonByText('explorar', heroSection) : null;
      await moveToAndClick(exploreBtn, 'Explorar Portfólio', 1600);

      const projectsSection = document.getElementById('projetos');
      const nextBtn = projectsSection?.querySelector(
        'button[aria-label*="Próximo"], button[aria-label*="Next"]'
      );
      // Passa por alguns projetos reais no carrossel 3D
      for (let i = 0; i < 3; i++) {
        if (abortRef.current) break;
        await moveToAndClick(nextBtn ?? null, `Projeto 0${i + 2} / 08`, 1650);
      }

      // 3. MODAL DETALHES (Página ao Vivo -> Exploded View 7 Camadas -> 360° 3D)
      const detailsBtn = projectsSection ? findButtonByText('detalhes', projectsSection) : null;
      await moveToAndClick(detailsBtn, 'Abrir Detalhes (Ao Vivo)', 2500);

      const dialog = document.querySelector('[role="dialog"]');
      if (dialog && !abortRef.current) {
        // Aba Exploded View + Animar Ciclo das 7 camadas reais
        const explodedTab = findButtonByText('exploded view', dialog);
        await moveToAndClick(explodedTab, 'Exploded View · 7 Camadas', 1300);

        const playCycleBtn = findButtonByText('animar ciclo', dialog) || findButtonByText('play cycle', dialog);
        await moveToAndClick(playCycleBtn, 'Animando 7 Camadas Reais', 3200);

        // Aba Visualização 360° em WebGL
        const tab360 = findButtonByText('360', dialog);
        await moveToAndClick(tab360, 'Visualização 360° em WebGL', 3800);

        // Fecha o modal
        const closeBtn = dialog.querySelector('button[aria-label*="Fechar"], button[aria-label*="Close"]');
        await moveToAndClick(closeBtn ?? null, 'Fechar Modal', 900);
      }

      // 4. VITRINE MOBILE · IPHONE 18 PRO TITANIUM (4 Apps ao vivo + iPhone 360°)
      await smoothScrollToSection('aplicativos', 1500);
      const appsSection = document.getElementById('aplicativos');
      if (appsSection && !abortRef.current) {
        await moveCursorTo(vw * 0.36, vh * 0.56, 'iPhone 18 Pro · RUNFLOW', 1400);

        const app2 = findButtonByText('espaço pets', appsSection);
        await moveToAndClick(app2, 'iPhone 18 Pro · Espaço Pets', 2100);

        const app3 = findButtonByText('casa ilimitada', appsSection);
        await moveToAndClick(app3, 'iPhone 18 Pro · Casa Ilimitada', 2100);

        const app4 = findButtonByText('atmosia', appsSection);
        await moveToAndClick(app4, 'iPhone 18 Pro · Atmosia', 2100);

        // Abre o iPhone 18 Pro em 360° 3D!
        const iphone360Btn = findButtonByText('360', appsSection);
        await moveToAndClick(iphone360Btn, 'iPhone 18 Pro em 360° 3D', 3800);

        const appDialog = document.querySelector('[role="dialog"]');
        const closeAppModal = appDialog?.querySelector('button[aria-label*="Fechar"], button[aria-label*="Close"]');
        await moveToAndClick(closeAppModal ?? null, '', 850);
      }

      // 5. SOBRE MIM, TECNOLOGIAS E CONTATO
      await smoothScrollToSection('sobre', 2200);
      await moveCursorTo(vw * 0.48, vh * 0.52, 'Sobre Mim & Currículo PDF', 1300);

      await smoothScrollToSection('tecnologias', 1900);
      await moveCursorTo(vw * 0.3, vh * 0.58, 'Stack Full Stack', 900);
      await moveCursorTo(vw * 0.68, vh * 0.58, 'React · TS · Node · Firebase', 950);

      await smoothScrollToSection('contato', 2200);
      await moveCursorTo(vw * 0.32, vh * 0.52, 'WhatsApp & Formulário Direto', 1500);

      // Volta ao topo para encerramento cinematográfico
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCursor((prev) => ({ ...prev, visible: false }));
      await sleep(1600);
    } finally {
      setCursor((prev) => ({ ...prev, visible: false }));
      stopRecordingIfActive();
      setStatus('done');
    }
  }, [moveCursorTo, moveToAndClick, stopRecordingIfActive]);

  const startRecordedTour = async () => {
    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          frameRate: { ideal: 60, max: 60 },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
        // Dica para Chrome/Edge priorizar a própria aba atual
        ...({ preferCurrentTab: true } as Record<string, unknown>),
      });

      displayStreamRef.current = displayStream;

      const tracks: MediaStreamTrack[] = [...displayStream.getVideoTracks()];
      if (withAudio) {
        const ambient = createAmbientAudioStream();
        if (ambient) {
          ambientStopRef.current = ambient.stop;
          tracks.push(...ambient.stream.getAudioTracks());
        }
      }

      const combinedStream = new MediaStream(tracks);
      const mimeCandidates = [
        'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
        'video/mp4',
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm',
      ];
      const mimeType =
        mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';

      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(
        combinedStream,
        mimeType
          ? { mimeType, videoBitsPerSecond: 6_500_000 }
          : { videoBitsPerSecond: 6_500_000 }
      );
      recorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      recorder.onstop = () => {
        if (chunks.length === 0) return;
        const finalType = mimeType || 'video/webm';
        const ext = finalType.includes('mp4') ? 'mp4' : 'webm';
        const blob = new Blob(chunks, { type: finalType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `portfolio-henrique-oliveira-ao-vivo.${ext}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 5000);
        setDownloadNote(
          `Vídeo salvo automaticamente como portfolio-henrique-oliveira-ao-vivo.${ext}!`
        );
      };

      // Se o usuário encerrar o compartilhamento manualmente
      displayStream.getVideoTracks()[0].addEventListener('ended', () => {
        abortRef.current = true;
        stopRecordingIfActive();
      });

      setRecordingActive(true);
      recorder.start(250);
      await sleep(400);
      await runChoreographedTour();
    } catch {
      setRecordingActive(false);
      setStatus('idle');
    }
  };

  const startHandsFreeTour = async () => {
    setStatus('countdown');
    for (let c = 3; c >= 1; c--) {
      setCountdown(c);
      await sleep(1000);
    }
    await runChoreographedTour();
  };

  const handleAbort = () => {
    abortRef.current = true;
    stopRecordingIfActive();
    setCursor((prev) => ({ ...prev, visible: false }));
    setStatus('idle');
  };

  return (
    <>
      {/* Cursor Futurista Animado durante o Tour */}
      {cursor.visible && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
          }}
          className="pointer-events-none fixed left-0 top-0 z-[9999] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <div className="relative -translate-x-1/2 -translate-y-1/2">
            {cursor.clicking && (
              <span className="absolute -inset-4 animate-ping rounded-full bg-[#66A8FF]/55" />
            )}
            <span
              className={`block h-6 w-6 rounded-full border-2 border-white bg-[#66A8FF]/70 shadow-[0_0_24px_#66A8FF] transition-transform duration-150 ${
                cursor.clicking ? 'scale-75 bg-white' : 'scale-100'
              }`}
            />
            {cursor.label && (
              <span className="absolute left-7 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-[#66A8FF]/50 bg-[#08090D]/90 px-2.5 py-1 font-mono text-[11px] text-[#F8FAFC] shadow-xl backdrop-blur-md">
                {cursor.label}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Contagem regressiva discreta para OBS/SimpleScreenRecorder */}
      {status === 'countdown' && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#08090D]/70 backdrop-blur-sm">
          <div className="surface-chrome rounded-3xl px-12 py-8 text-center space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#66A8FF]">
              Iniciando Tour Automático em
            </p>
            <p className="font-display text-7xl font-bold text-chrome">{countdown}</p>
          </div>
        </div>
      )}

      {/* Botão flutuante discreto para parar (escondido fora do hover durante a gravação) */}
      {status === 'running' && (
        <button
          type="button"
          onClick={handleAbort}
          title="Parar Tour / Finalizar Gravação"
          className="fixed bottom-4 left-4 z-[9998] inline-flex items-center gap-1.5 rounded-xl border border-red-400/35 bg-[#08090D]/70 px-3 py-1.5 font-mono text-[10px] uppercase text-red-200 opacity-15 hover:opacity-100 transition-opacity cursor-pointer"
        >
          <Square className="h-3 w-3 fill-current" />
          <span>{recordingActive ? 'Parar Gravação' : 'Parar Tour'}</span>
        </button>
      )}

      {/* Painel Studio Demo — só aparece antes/depois do tour (100% oculto durante a gravação!) */}
      {(status === 'idle' || status === 'done') && (
        <div className="fixed bottom-5 left-1/2 z-[9998] w-[min(94vw,540px)] -translate-x-1/2">
          <div className="surface-chrome rounded-2xl border border-[#66A8FF]/40 p-4 sm:p-5 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.95)] space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Film className="h-4 w-4 text-[#66A8FF]" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F8FAFC]">
                  Modo Diretor · Gravação Ao Vivo (60fps)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setWithAudio((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#B8BEC8]/20 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#E5E7EB] cursor-pointer"
              >
                {withAudio ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-[#66A8FF]" />
                    <span>Trilha ON</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-[#777F8C]" />
                    <span>Sem Som</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs leading-relaxed text-[#B8BEC8]">
              O portfólio navega sozinho por todas as funções em tempo real (Intro 3D, Exploded
              View, 8 Projetos, 360°, 4 Apps no iPhone 18 Pro, Sobre e Contato) enquanto grava o
              vídeo automaticamente. Este painel desaparece durante a gravação.
            </p>

            {downloadNote && (
              <p className="rounded-xl border border-emerald-400/35 bg-emerald-500/12 px-3 py-2 font-mono text-[11px] text-emerald-200">
                {downloadNote}
              </p>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={startRecordedTour}
                className="btn-chrome-primary inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer"
              >
                <Film className="h-4 w-4" />
                <span>Gravar &amp; Iniciar Tour</span>
              </button>

              <button
                type="button"
                onClick={startHandsFreeTour}
                className="btn-chrome-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-mono uppercase cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 text-[#66A8FF]" />
                <span>Só Rodar (OBS)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
