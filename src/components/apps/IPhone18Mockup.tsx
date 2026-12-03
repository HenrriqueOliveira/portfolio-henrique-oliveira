import { useEffect, useRef, useState } from 'react';
import { Wifi } from 'lucide-react';
import type { MobileAppItem } from '../../data/mobileApps';

interface IPhone18MockupProps {
  app: MobileAppItem;
  interactiveLive: boolean;
  reducedMotion?: boolean;
}

const PHONE_VIEWPORT_W = 390;

/**
 * MOCKUP REALISTA DO IPHONE 18 PRO TITANIUM
 * Chassi em titânio escovado prateado, botões laterais (Action, Volume, Power/Camera),
 * Dynamic Island compacta iPhone 18, barra de status iOS e tela OLED rodando o APP REAL ao vivo.
 */
export function IPhone18Mockup({
  app,
  interactiveLive,
  reducedMotion = false,
}: IPhone18MockupProps) {
  const screenRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.72);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    setIframeLoaded(false);
  }, [app.id, interactiveLive]);

  useEffect(() => {
    if (!screenRef.current) return;
    const update = () => {
      if (!screenRef.current) return;
      const w = screenRef.current.clientWidth;
      if (w > 0) setScale(w / PHONE_VIEWPORT_W);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(screenRef.current);
    return () => ro.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch' || interactiveLive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 14 });
  };

  const canEmbed = Boolean(interactiveLive && app.liveUrl && app.allowIframe !== false);

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="perspective-stage relative mx-auto flex flex-col items-center justify-center py-2"
    >
      {/* Halo de estúdio atrás do iPhone 18 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#66A8FF]/14 blur-[95px]"
      />

      {/* Corpo do iPhone 18 Pro Titanium */}
      <div
        style={{
          transform: reducedMotion
            ? 'none'
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="preserve-3d relative w-[276px] sm:w-[316px] transition-transform duration-300 ease-out"
      >
        {/* Botões laterais esquerdos (Action + Volume Up/Down) */}
        <span
          aria-hidden="true"
          className="absolute -left-[4px] top-[104px] h-7 w-[4px] rounded-l-sm bg-gradient-to-b from-[#f8fafc] via-[#9aa3b2] to-[#525a68] shadow-sm"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[4px] top-[148px] h-12 w-[4px] rounded-l-sm bg-gradient-to-b from-[#f8fafc] via-[#9aa3b2] to-[#525a68] shadow-sm"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[4px] top-[208px] h-12 w-[4px] rounded-l-sm bg-gradient-to-b from-[#f8fafc] via-[#9aa3b2] to-[#525a68] shadow-sm"
        />

        {/* Botões laterais direitos (Power + Camera Control iPhone 18) */}
        <span
          aria-hidden="true"
          className="absolute -right-[4px] top-[168px] h-16 w-[4px] rounded-r-sm bg-gradient-to-b from-[#f8fafc] via-[#9aa3b2] to-[#525a68] shadow-sm"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[4px] top-[340px] h-11 w-[4px] rounded-r-sm bg-gradient-to-b from-[#66A8FF]/80 via-[#cfd5df] to-[#525a68] shadow-sm"
        />

        {/* Moldura Externa Natural Titanium */}
        <div
          className="relative rounded-[48px] sm:rounded-[54px] p-[3.5px] shadow-[0_35px_90px_-18px_rgba(0,0,0,0.95),0_0_50px_-18px_rgba(102,168,255,0.35)]"
          style={{
            background:
              'linear-gradient(145deg, #f8fafc 0%, #9aa3b2 26%, #4c5361 50%, #e5e7eb 76%, #777f8c 100%)',
          }}
        >
          {/* Bezel interno preto ultra-fino OLED */}
          <div className="relative overflow-hidden rounded-[45px] sm:rounded-[51px] bg-[#040508] p-[8px] sm:p-[9px]">
            {/* Tela OLED Edge-to-Edge (proporção 19.5:9) */}
            <div className="relative flex aspect-[9/19.5] w-full flex-col overflow-hidden rounded-[37px] sm:rounded-[43px] bg-[#08090D]">
              {/* Barra de Status iOS + Dynamic Island compacta iPhone 18 */}
              <div className="relative z-30 flex shrink-0 items-center justify-between bg-[#08090D]/92 px-5 pb-2 pt-2.5 text-[10px] font-semibold text-[#F8FAFC] backdrop-blur-md">
                <span className="font-mono tracking-tight">9:41</span>

                {/* Dynamic Island compacta */}
                <div className="flex h-[20px] w-[76px] sm:w-[86px] items-center justify-end rounded-full bg-black px-2 ring-1 ring-white/10">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#1d2b4f] via-[#0c1428] to-[#04060a] ring-1 ring-[#66A8FF]/35" />
                </div>

                <div className="flex items-center gap-1.5 text-[#F8FAFC]">
                  <span className="font-mono text-[9px] font-bold">5G</span>
                  <Wifi className="h-3 w-3" />
                  <div className="flex items-center gap-[1px]">
                    <div className="flex h-[10px] w-[18px] items-center rounded-[3px] border border-white/60 p-[1.5px]">
                      <div className="h-full w-[82%] rounded-[1px] bg-emerald-400" />
                    </div>
                    <span className="h-[4px] w-[1.5px] rounded-r-full bg-white/60" />
                  </div>
                </div>
              </div>

              {/* Área de Renderização do Aplicativo Real */}
              <div
                ref={screenRef}
                className="relative flex-1 w-full overflow-hidden bg-[#08090D]"
              >
                {/* Captura mobile HD (instantânea + usada quando modo captura está ativo) */}
                {(app.pagePreviewImage || app.mainImage) && (
                  <img
                    src={app.pagePreviewImage || app.mainImage || ''}
                    alt={`Tela do aplicativo ${app.name}`}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                      canEmbed && iframeLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
                    }`}
                  />
                )}

                {/* Aplicativo REAL rodando interativamente dentro do iPhone 18 */}
                {canEmbed && app.liveUrl && (
                  <div className="absolute inset-0 overflow-hidden">
                    <iframe
                      src={app.liveUrl}
                      title={`${app.name} — iPhone 18 Preview`}
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      referrerPolicy="no-referrer"
                      onLoad={() => setIframeLoaded(true)}
                      style={{
                        width: `${PHONE_VIEWPORT_W}px`,
                        height: `${Math.round(
                          (screenRef.current?.clientHeight || 560) / scale
                        )}px`,
                        transform: `scale(${scale})`,
                        transformOrigin: 'top left',
                      }}
                      className={`border-0 transition-opacity duration-500 ${
                        iframeLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>
                )}

                {/* Reflexo sutil de vidro na borda superior */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.07]"
                />
              </div>

              {/* Home Indicator iOS */}
              <div className="relative z-30 flex shrink-0 items-center justify-center bg-[#08090D]/90 py-2 backdrop-blur-md">
                <span className="h-1 w-28 rounded-full bg-[#F8FAFC]/75" />
              </div>
            </div>
          </div>
        </div>

        {/* Pedestal / Etiqueta discreta do hardware */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#66A8FF] shadow-[0_0_8px_#66A8FF]" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#B8BEC8] uppercase">
            iPhone 18 Pro · Titanium Showcase
          </span>
        </div>
      </div>
    </div>
  );
}
