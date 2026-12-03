import { useEffect, useRef, useState } from 'react';
import type { ProjectItem } from '../../types/portfolio';

interface ProjectVisualPreviewProps {
  project: ProjectItem;
  className?: string;
  /** Quando true e liveUrl existir, renderiza a página real do projeto em miniatura interativa/animada dentro do quadro */
  showLiveIframe?: boolean;
  /** Permite clicar e rolar dentro do iframe (usado no modal Detalhes) */
  interactive?: boolean;
  /** Oculta a barra superior de navegador (útil em layouts sem moldura) */
  hideBrowserBar?: boolean;
}

const DESKTOP_VIEWPORT_W = 1280;
const DESKTOP_VIEWPORT_H = 800;
const MOBILE_VIEWPORT_W = 390;
const MOBILE_VIEWPORT_H = 844;

/**
 * Renderiza a prévia visual real da página do projeto dentro de uma moldura
 * de navegador Silver Futuristic — combinando captura real instantânea (.webp)
 * com a página real ao vivo em iframe dimensionado proporcionalmente.
 */
export function ProjectVisualPreview({
  project,
  className = '',
  showLiveIframe = false,
  interactive = false,
  hideBrowserBar = false,
}: ProjectVisualPreviewProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.35);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const isMobilePreview = project.deviceType === 'mobile';
  const baseW = isMobilePreview ? MOBILE_VIEWPORT_W : DESKTOP_VIEWPORT_W;
  const baseH = isMobilePreview ? MOBILE_VIEWPORT_H : DESKTOP_VIEWPORT_H;

  useEffect(() => {
    setIframeLoaded(false);
  }, [project.id, showLiveIframe]);

  useEffect(() => {
    if (!showLiveIframe || !viewportRef.current) return;

    const updateScale = () => {
      if (!viewportRef.current) return;
      const w = viewportRef.current.clientWidth;
      if (w > 0) {
        setScale(w / baseW);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, [showLiveIframe, baseW]);

  const previewImg = project.pagePreviewImage || project.mainImage;
  const canEmbedLive = Boolean(
    showLiveIframe && project.liveUrl && project.allowIframe !== false
  );
  const displayPath = project.liveUrl
    ? project.liveUrl.replace(/^\/demos\//, '').replace(/\/index\.html$/, '')
    : project.id;

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden bg-[#0a0c12] ${className}`}
    >
      {/* Barra superior estilo navegador Silver Futuristic */}
      {!hideBrowserBar && (
        <div className="relative z-20 flex shrink-0 items-center justify-between gap-2 border-b border-[#B8BEC8]/14 bg-[#12151e]/95 px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
          </div>
          <div className="flex max-w-[68%] items-center gap-1.5 rounded-md border border-[#B8BEC8]/14 bg-[#08090D]/80 px-2.5 py-0.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
            <span className="truncate font-mono text-[9px] text-[#B8BEC8]">
              {displayPath}.app
            </span>
          </div>
          <span className="font-mono text-[8px] tracking-wider text-[#66A8FF] uppercase">
            {canEmbedLive && iframeLoaded ? 'LIVE' : 'VIEW'}
          </span>
        </div>
      )}

      {/* Viewport da Página Real */}
      <div
        ref={viewportRef}
        className="relative flex-1 w-full overflow-hidden bg-[#08090D]"
      >
        {/* Captura real da página em alta definição (carregamento instantâneo) */}
        {previewImg && (
          <img
            src={previewImg}
            alt={`Página do projeto ${project.name}`}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
              canEmbedLive && iframeLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          />
        )}

        {/* Página real rodando ao vivo dentro do quadrado */}
        {canEmbedLive && project.liveUrl && (
          <div
            className={`absolute inset-0 overflow-hidden ${
              interactive ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            {interactive ? (
              <iframe
                src={project.liveUrl}
                title={`Página ao vivo de ${project.name}`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                referrerPolicy="no-referrer"
                onLoad={() => setIframeLoaded(true)}
                className={`h-full w-full border-0 transition-opacity duration-500 ${
                  iframeLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ) : (
              <iframe
                src={project.liveUrl}
                title={`Prévia ao vivo de ${project.name}`}
                sandbox="allow-scripts allow-same-origin"
                referrerPolicy="no-referrer"
                tabIndex={-1}
                loading="lazy"
                onLoad={() => setIframeLoaded(true)}
                style={{
                  width: `${baseW}px`,
                  height: `${baseH}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
                className={`border-0 transition-opacity duration-500 ${
                  iframeLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
