import { useEffect, useState } from 'react';
import { Layers, Play, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { getUiCopy } from '../../i18n/translations';
import type { ExplodedLayerSpec, ProjectItem } from '../../types/portfolio';

interface ProjectExplodedViewProps {
  project: ProjectItem;
  reducedMotion?: boolean;
}

/**
 * Mapeia cada categoria de camada para o recorte visual correspondente da página real do projeto.
 * Assim o projeto aparece de verdade dentro das 7 camadas tridimensionais.
 */
const LAYER_CROP_STYLES: Record<
  ExplodedLayerSpec['category'],
  { bgPos: string; bgSize: string; overlayOpacity: string; maskClass: string }
> = {
  Navegador: {
    bgPos: 'center top',
    bgSize: 'cover',
    overlayOpacity: 'bg-[#08090D]/55',
    maskClass: 'inset-0',
  },
  Cabeçalho: {
    bgPos: 'center 0%',
    bgSize: '115% auto',
    overlayOpacity: 'bg-gradient-to-b from-[#08090D]/20 via-transparent to-[#08090D]/75',
    maskClass: 'inset-x-0 top-0 h-[42%]',
  },
  Menu: {
    bgPos: 'center 10%',
    bgSize: '120% auto',
    overlayOpacity: 'bg-gradient-to-r from-[#08090D]/40 via-transparent to-[#08090D]/45',
    maskClass: 'inset-x-2 top-[16%] h-[36%]',
  },
  Seções: {
    bgPos: 'center 38%',
    bgSize: 'cover',
    overlayOpacity: 'bg-[#08090D]/18',
    maskClass: 'inset-0',
  },
  Cards: {
    bgPos: 'center 68%',
    bgSize: '112% auto',
    overlayOpacity: 'bg-[#08090D]/22',
    maskClass: 'inset-0',
  },
  Componentes: {
    bgPos: 'center 52%',
    bgSize: '125% auto',
    overlayOpacity: 'bg-gradient-to-tr from-[#08090D]/55 via-transparent to-[#66A8FF]/12',
    maskClass: 'inset-0',
  },
  'Elementos de interface': {
    bgPos: 'center 85%',
    bgSize: '130% auto',
    overlayOpacity: 'bg-gradient-to-t from-[#08090D]/70 via-[#08090D]/20 to-transparent',
    maskClass: 'inset-0',
  },
};

export function ProjectExplodedView({
  project,
  reducedMotion = false,
}: ProjectExplodedViewProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang).projects.exploded;

  const [explodeFactor, setExplodeFactor] = useState(0.72);
  const [selectedLayerId, setSelectedLayerId] = useState<string>(
    project.explodedLayers[0]?.id ?? ''
  );
  const [tilt, setTilt] = useState({ rx: 44, rz: -24 });
  const [isCycling, setIsCycling] = useState(false);

  const previewImg = project.pagePreviewImage || project.mainImage;
  const isMobileProject = project.deviceType === 'mobile';

  useEffect(() => {
    setSelectedLayerId(project.explodedLayers[3]?.id ?? project.explodedLayers[0]?.id ?? '');
  }, [project.id, project.explodedLayers]);

  const activeLayer: ExplodedLayerSpec | undefined =
    project.explodedLayers.find((l) => l.id === selectedLayerId) ??
    project.explodedLayers[0];

  const runExplodeCycle = () => {
    if (isCycling) return;
    setIsCycling(true);
    setExplodeFactor(0);
    window.setTimeout(() => setExplodeFactor(1), 300);
    window.setTimeout(() => setExplodeFactor(0.12), 1950);
    window.setTimeout(() => {
      setExplodeFactor(0.72);
      setIsCycling(false);
    }, 3000);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: 44 - ny * 16,
      rz: -24 + nx * 24,
    });
  };

  const resetView = () => {
    setTilt({ rx: 44, rz: -24 });
    setExplodeFactor(0.72);
  };

  const activeCrop = activeLayer ? LAYER_CROP_STYLES[activeLayer.category] : null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Palco 3D das Camadas Reais do Projeto */}
      <div className="lg:col-span-7 flex flex-col rounded-2xl border border-[#B8BEC8]/18 bg-[#0b0d13] p-3.5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B8BEC8]/12 pb-3.5">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 shrink-0 text-[#66A8FF]" />
            <span className="font-mono text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.14em] text-[#E5E7EB] uppercase">
              {t.headerPrefix} · {project.explodedLayers.length} {t.layersUnit}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={runExplodeCycle}
              disabled={isCycling}
              className="btn-chrome-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-mono uppercase cursor-pointer disabled:opacity-50"
            >
              <Play className="h-3 w-3 text-[#66A8FF]" />
              {isCycling ? t.animating : t.animateCycle}
            </button>
            <button
              type="button"
              onClick={resetView}
              title={t.resetTitle}
              className="btn-chrome-secondary inline-flex items-center justify-center rounded-lg p-1.5 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Palco Isométrico 3D com a imagem REAL do projeto fatiada nas 7 camadas */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt({ rx: 44, rz: -24 })}
          className="perspective-stage relative flex h-[340px] sm:h-[440px] w-full items-center justify-center overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#66A8FF]/14 blur-3xl"
          />

          <div
            className={`preserve-3d relative transition-transform duration-300 ease-out ${
              isMobileProject
                ? 'h-52 w-32 sm:h-64 sm:w-40'
                : 'h-36 w-56 sm:h-52 sm:w-84'
            }`}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateZ(${tilt.rz}deg) translateZ(-16px)`,
            }}
          >
            {project.explodedLayers.map((layer, index) => {
              const isSelected = layer.id === activeLayer?.id;
              const spacing = explodeFactor * 32;
              const zOffset = (index - 3) * spacing;
              const catLabel = t.categories[layer.category];
              const crop = LAYER_CROP_STYLES[layer.category];

              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayerId(layer.id)}
                  style={{
                    transform: `translateZ(${zOffset}px) ${
                      isSelected ? 'scale(1.045)' : 'scale(1)'
                    }`,
                  }}
                  className={`group absolute inset-0 overflow-hidden rounded-xl border text-left transition-all duration-700 cursor-pointer ${
                    isSelected
                      ? 'border-[#66A8FF] shadow-[0_0_32px_rgba(102,168,255,0.45),0_18px_36px_rgba(0,0,0,0.85)]'
                      : 'border-[#B8BEC8]/30 shadow-[0_14px_28px_rgba(0,0,0,0.65)] hover:border-[#E5E7EB]/65'
                  }`}
                >
                  {/* Imagem REAL do projeto renderizada dentro da camada */}
                  {previewImg && (
                    <div
                      aria-hidden="true"
                      style={{
                        backgroundImage: `url(${previewImg})`,
                        backgroundPosition: crop.bgPos,
                        backgroundSize: crop.bgSize,
                        backgroundRepeat: 'no-repeat',
                      }}
                      className={`absolute ${crop.maskClass} transition-transform duration-500 ${
                        isSelected ? 'brightness-110 saturate-110' : 'brightness-90 opacity-85'
                      }`}
                    />
                  )}

                  {/* Acabamento de vidro + contraste de leitura */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 ${crop.overlayOpacity}`}
                  />

                  {/* Barra de navegador real na Camada 1 */}
                  {layer.category === 'Navegador' && (
                    <div className="relative z-10 flex items-center gap-1 border-b border-white/15 bg-[#0d1018]/90 px-2.5 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
                      <span className="ml-1.5 truncate font-mono text-[8px] text-[#B8BEC8]">
                        {project.id}.app
                      </span>
                    </div>
                  )}

                  {/* Etiqueta da camada flutuante sem tapar o visual do projeto */}
                  <div className="relative z-10 flex h-full flex-col justify-between p-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="rounded-md border border-[#66A8FF]/45 bg-[#08090D]/82 px-2 py-0.5 font-mono text-[8px] sm:text-[9px] tracking-[0.14em] uppercase text-[#66A8FF] backdrop-blur-md">
                        0{index + 1} · {catLabel}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected
                            ? 'bg-[#66A8FF] shadow-[0_0_10px_#66A8FF]'
                            : 'bg-[#E5E7EB]/60'
                        }`}
                      />
                    </div>

                    <div className="rounded-lg border border-white/12 bg-[#08090D]/78 px-2.5 py-1 backdrop-blur-md">
                      <p className="truncate font-display text-[10px] sm:text-xs font-semibold text-[#F8FAFC]">
                        {layer.label}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Controle de Separação Manual */}
        <div className="mt-2 flex items-center gap-3 sm:gap-4 border-t border-[#B8BEC8]/12 pt-4">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#B8BEC8]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#66A8FF]" />
            <span>{t.separation}</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(explodeFactor * 100)}
            onChange={(e) => setExplodeFactor(Number(e.target.value) / 100)}
            aria-label={t.separationAria}
            className="flex-1 accent-[#66A8FF] cursor-pointer"
          />
          <span className="w-10 text-right font-mono text-xs text-[#E5E7EB]">
            {Math.round(explodeFactor * 100)}%
          </span>
        </div>
      </div>

      {/* Painel de Inspeção das Camadas + Prévia Real da Camada Selecionada */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <div className="surface-chrome rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#66A8FF] uppercase">
              {t.selectedLayer}
            </p>
            {activeLayer && (
              <span className="rounded-md border border-[#B8BEC8]/20 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#B8BEC8]">
                {t.categories[activeLayer.category]}
              </span>
            )}
          </div>

          {/* Miniatura real da região destacada do projeto */}
          {previewImg && activeCrop && (
            <div className="relative h-28 w-full overflow-hidden rounded-xl border border-[#66A8FF]/30 bg-[#08090D]">
              <div
                style={{
                  backgroundImage: `url(${previewImg})`,
                  backgroundPosition: activeCrop.bgPos,
                  backgroundSize: 'cover',
                }}
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D]/70 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2.5 rounded bg-[#08090D]/80 px-2 py-0.5 font-mono text-[9px] text-[#E5E7EB]">
                {project.name}
              </span>
            </div>
          )}

          {activeLayer && (
            <div className="space-y-2.5">
              <h4 className="font-display text-base sm:text-lg font-semibold text-[#F8FAFC]">
                {activeLayer.label}
              </h4>
              <p className="text-xs sm:text-sm leading-relaxed text-[#E5E7EB]/85">
                {activeLayer.summary}
              </p>
              <div className="rounded-lg border border-[#66A8FF]/25 bg-[#66A8FF]/8 px-3 py-2 font-mono text-[11px] sm:text-xs text-[#66A8FF]">
                {activeLayer.techNote}
              </div>
            </div>
          )}
        </div>

        {/* Lista clicável das 7 camadas */}
        <div className="rounded-2xl border border-[#B8BEC8]/15 bg-[#0e1017] p-2.5 sm:p-3 space-y-1">
          {project.explodedLayers.map((layer, index) => {
            const active = layer.id === activeLayer?.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedLayerId(layer.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-all cursor-pointer ${
                  active
                    ? 'border border-[#66A8FF]/45 bg-[#171c28] text-[#F8FAFC]'
                    : 'border border-transparent text-[#B8BEC8] hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-[10px] text-[#66A8FF]">
                    0{index + 1}
                  </span>
                  <span className="truncate text-xs font-medium">
                    {t.categories[layer.category]}
                  </span>
                </div>
                <span className="truncate pl-2 font-mono text-[10px] text-[#777F8C]">
                  {layer.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
