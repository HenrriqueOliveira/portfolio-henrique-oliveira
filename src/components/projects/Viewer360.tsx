import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Box,
  Move3d,
  RotateCcw,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { getUiCopy } from '../../i18n/translations';
import type { ProjectItem } from '../../types/portfolio';

interface Viewer360Props {
  project: ProjectItem;
  webglSupported: boolean;
  maxDpr: number;
}

function ThreeOrbitControls({
  autoRotate,
  zoomDistance,
  resetSignal,
}: {
  autoRotate: boolean;
  zoomDistance: number;
  resetSignal: number;
}) {
  const { camera, gl } = useThree();
  const controlsRef = useRef<OrbitControls | null>(null);

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 8.5;
    controls.maxPolarAngle = Math.PI * 0.85;
    controls.minPolarAngle = Math.PI * 0.12;
    controlsRef.current = controls;

    return () => {
      controls.dispose();
      controlsRef.current = null;
    };
  }, [camera, gl]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
      controlsRef.current.autoRotateSpeed = 1.65;
    }
  }, [autoRotate]);

  useEffect(() => {
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    camera.position.copy(dir.multiplyScalar(-zoomDistance));
    controlsRef.current?.update();
  }, [zoomDistance, camera]);

  useEffect(() => {
    if (resetSignal === 0) return;
    camera.position.set(0, 1.15, 4.7);
    camera.lookAt(0, 0, 0);
    controlsRef.current?.reset();
  }, [resetSignal, camera]);

  useFrame(() => {
    controlsRef.current?.update();
  });

  return null;
}

function DynamicGltfModel({ url }: { url: string }) {
  const [sceneObj, setSceneObj] = useState<THREE.Group | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);

    import('three/examples/jsm/loaders/GLTFLoader.js')
      .then(({ GLTFLoader }) => {
        const loader = new GLTFLoader();
        loader.load(
          url,
          (gltf) => {
            if (cancelled) return;
            const root = gltf.scene;
            const box = new THREE.Box3().setFromObject(root);
            const size = new THREE.Vector3();
            const center = new THREE.Vector3();
            box.getSize(size);
            box.getCenter(center);
            const maxAxis = Math.max(size.x, size.y, size.z) || 1;
            const scale = 2.6 / maxAxis;
            root.scale.setScalar(scale);
            root.position.sub(center.multiplyScalar(scale));
            setSceneObj(root);
          },
          undefined,
          () => {
            if (!cancelled) setError('Load error');
          }
        );
      })
      .catch(() => {
        if (!cancelled) setError('Loader error');
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  if (error || !sceneObj) return null;
  return <primitive object={sceneObj} />;
}

/**
 * Carrega a captura REAL do projeto em alta definição como textura WebGL (sRGB + anisotropy).
 */
function useProjectRealTexture(imageUrl: string | null) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    if (!imageUrl) {
      setTexture(null);
      return;
    }

    let disposed = false;
    let loadedTex: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      imageUrl,
      (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        loadedTex = tex;
        setTexture(tex);
      },
      undefined,
      () => {
        if (!disposed) setTexture(null);
      }
    );

    return () => {
      disposed = true;
      if (loadedTex) loadedTex.dispose();
    };
  }, [imageUrl]);

  return texture;
}

/**
 * Textura de fallback com identidade visual do projeto enquanto a textura principal carrega.
 */
function useFallbackLabelTexture(project: ProjectItem) {
  const tex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#0c0f17';
      ctx.fillRect(0, 0, 512, 320);
      ctx.fillStyle = '#66a8ff';
      ctx.font = '600 14px monospace';
      ctx.fillText(project.category.toUpperCase(), 24, 42);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 22px sans-serif';
      ctx.fillText(project.name.slice(0, 32), 24, 92);
    }
    const created = new THREE.CanvasTexture(canvas);
    created.colorSpace = THREE.SRGBColorSpace;
    return created;
  }, [project.category, project.name]);

  useEffect(() => {
    return () => tex.dispose();
  }, [tex]);

  return tex;
}

/**
 * NOTEBOOK 3D SILVER FUTURISTIC — Exibe a PÁGINA REAL do projeto na tela em 360°!
 * Também exibe uma placa holográfica translúcida na traseira com a identidade do projeto
 * para que girar 360° por trás também revele o projeto em destaque.
 */
function ProjectWebShowcase3D({ project }: { project: ProjectItem }) {
  const realTex = useProjectRealTexture(
    project.pagePreviewImage || project.mainImage
  );
  const fallbackTex = useFallbackLabelTexture(project);
  const activeTex = realTex || fallbackTex;

  return (
    <group position={[0, -0.42, 0]}>
      {/* Base metálica alumínio escovado */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.0, 0.09, 1.98]} />
        <meshStandardMaterial color="#cfd5df" metalness={0.88} roughness={0.22} />
      </mesh>
      {/* Deck teclado */}
      <mesh position={[0, 0.055, -0.1]}>
        <boxGeometry args={[2.68, 0.02, 1.12]} />
        <meshStandardMaterial color="#151821" metalness={0.55} roughness={0.45} />
      </mesh>
      {/* Trackpad */}
      <mesh position={[0, 0.052, 0.64]}>
        <boxGeometry args={[0.92, 0.012, 0.48]} />
        <meshStandardMaterial color="#9aa3b2" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Display principal com a PÁGINA REAL DO PROJETO */}
      <group position={[0, 0.06, -0.92]} rotation={[-0.16, 0, 0]}>
        {/* Moldura metálica da tampa */}
        <mesh position={[0, 0.98, -0.045]}>
          <boxGeometry args={[3.0, 1.92, 0.065]} />
          <meshStandardMaterial color="#d4dae4" metalness={0.9} roughness={0.18} />
        </mesh>
        {/* Borda preta OLED */}
        <mesh position={[0, 0.98, -0.008]}>
          <planeGeometry args={[2.86, 1.78]} />
          <meshStandardMaterial color="#07080c" roughness={0.35} />
        </mesh>
        {/* Tela frontal mostrando o PROJETO REAL em alta definição */}
        <mesh position={[0, 0.98, 0.002]}>
          <planeGeometry args={[2.76, 1.72]} />
          <meshBasicMaterial map={activeTex} toneMapped={false} />
        </mesh>

        {/* Placa traseira holográfica (visível ao orbitar 180° por trás!) */}
        <mesh position={[0, 0.98, -0.082]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[2.25, 1.4]} />
          <meshBasicMaterial
            map={activeTex}
            transparent
            opacity={0.78}
            toneMapped={false}
          />
        </mesh>
        {/* Moldura azul tech na tampa traseira */}
        <mesh position={[0, 0.98, -0.08]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[2.34, 1.48]} />
          <meshStandardMaterial
            color="#66a8ff"
            emissive="#66a8ff"
            emissiveIntensity={0.35}
            transparent
            opacity={0.32}
          />
        </mesh>
      </group>

      {/* Anéis orbitais 360° de estúdio */}
      <mesh position={[0, -0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.88, 1.95, 72]} />
        <meshBasicMaterial
          color="#66a8ff"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -0.23, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.22, 2.25, 72]} />
        <meshBasicMaterial
          color="#b8bec8"
          transparent
          opacity={0.14}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * IPHONE 18 PRO TITANIUM 3D — Para projetos Mobile/App no Visualizador 360°!
 * Exibe a tela REAL do aplicativo na frente e o bloco triplo de câmeras Titanium atrás.
 */
function ProjectIPhone18Showcase3D({ project }: { project: ProjectItem }) {
  const realTex = useProjectRealTexture(
    project.pagePreviewImage || project.mainImage
  );
  const fallbackTex = useFallbackLabelTexture(project);
  const activeTex = realTex || fallbackTex;

  return (
    <group position={[0, 0, 0]}>
      {/* Chassi Titanium escovado */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.48, 3.04, 0.16]} />
        <meshStandardMaterial color="#cfd5df" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Borda frontal preta OLED */}
      <mesh position={[0, 0, 0.082]}>
        <planeGeometry args={[1.38, 2.94]} />
        <meshStandardMaterial color="#06070a" roughness={0.25} />
      </mesh>

      {/* Tela OLED exibindo o APP REAL */}
      <mesh position={[0, 0, 0.086]}>
        <planeGeometry args={[1.32, 2.86]} />
        <meshBasicMaterial map={activeTex} toneMapped={false} />
      </mesh>

      {/* Dynamic Island compacta iPhone 18 */}
      <mesh position={[0, 1.32, 0.09]}>
        <boxGeometry args={[0.32, 0.065, 0.008]} />
        <meshBasicMaterial color="#040508" />
      </mesh>

      {/* Botões laterais Titanium */}
      <mesh position={[0.755, 0.25, 0]}>
        <boxGeometry args={[0.03, 0.36, 0.05]} />
        <meshStandardMaterial color="#e5e7eb" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.755, 0.52, 0]}>
        <boxGeometry args={[0.03, 0.22, 0.05]} />
        <meshStandardMaterial color="#e5e7eb" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.755, 0.18, 0]}>
        <boxGeometry args={[0.03, 0.22, 0.05]} />
        <meshStandardMaterial color="#e5e7eb" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Traseira Titanium + Ilha de Câmeras Pro (visível ao girar 180°) */}
      <mesh position={[0, 0, -0.082]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.4, 2.96]} />
        <meshStandardMaterial color="#1b1f29" metalness={0.78} roughness={0.28} />
      </mesh>

      {/* Módulo de Câmeras iPhone 18 Pro */}
      <group position={[0.26, 0.94, -0.105]}>
        <mesh>
          <boxGeometry args={[0.62, 0.66, 0.05]} />
          <meshStandardMaterial color="#2a303e" metalness={0.85} roughness={0.22} />
        </mesh>
        {[
          [-0.14, 0.15],
          [-0.14, -0.15],
          [0.14, 0],
        ].map(([lx, ly], idx) => (
          <group key={idx} position={[lx, ly, -0.03]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.04, 28]} />
              <meshStandardMaterial color="#9aa3b2" metalness={0.95} roughness={0.12} />
            </mesh>
            <mesh position={[0, 0, -0.021]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.075, 0.075, 0.01, 24]} />
              <meshStandardMaterial
                color="#0c1528"
                emissive="#66a8ff"
                emissiveIntensity={0.22}
                metalness={0.9}
                roughness={0.08}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Anel orbital 360° */}
      <mesh position={[0, -1.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.18, 1.24, 64]} />
        <meshBasicMaterial
          color="#66a8ff"
          transparent
          opacity={0.32}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function ImageSequence360({
  frames,
  real360Prefix,
  zoomOutAria,
  zoomInAria,
}: {
  frames: string[];
  real360Prefix: string;
  zoomOutAria: string;
  zoomInAria: string;
}) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const dragStartX = useRef<number | null>(null);
  const startFrame = useRef(0);

  const angle = Math.round((frameIndex / frames.length) * 360);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    startFrame.current = frameIndex;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    const deltaFrames = Math.round(dx / 12);
    const next =
      (((startFrame.current + deltaFrames) % frames.length) + frames.length) %
      frames.length;
    setFrameIndex(next);
  };

  const onPointerUp = () => {
    dragStartX.current = null;
  };

  return (
    <div className="space-y-3">
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative flex h-[360px] sm:h-[420px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#B8BEC8]/18 bg-[#090b10] cursor-grab active:cursor-grabbing touch-none select-none"
      >
        <img
          src={frames[frameIndex]}
          alt={`${angle}°`}
          draggable={false}
          style={{ transform: `scale(${zoom})` }}
          className="max-h-full max-w-full object-contain transition-transform duration-200"
        />
        <div className="pointer-events-none absolute left-4 top-4 rounded-lg border border-[#B8BEC8]/20 bg-[#08090D]/80 px-3 py-1 font-mono text-[11px] text-[#66A8FF]">
          {real360Prefix} · {angle}° ({frameIndex + 1}/{frames.length})
        </div>
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.2).toFixed(1))))}
            aria-label={zoomOutAria}
            className="btn-chrome-secondary rounded-lg p-2 cursor-pointer"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.2).toFixed(1))))}
            aria-label={zoomInAria}
            className="btn-chrome-secondary rounded-lg p-2 cursor-pointer"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function Viewer360({ project, webglSupported, maxDpr }: Viewer360Props) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang).projects.viewer360;

  const [localGlbUrl, setLocalGlbUrl] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomDistance, setZoomDistance] = useState(4.7);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    return () => {
      if (localGlbUrl) URL.revokeObjectURL(localGlbUrl);
    };
  }, [localGlbUrl]);

  const activeGltfUrl = localGlbUrl || project.model3dUrl || null;
  const hasRealSequence = Boolean(project.images360 && project.images360.length >= 4);
  const isMobileDevice = project.deviceType === 'mobile';

  const handleLocalModelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localGlbUrl) URL.revokeObjectURL(localGlbUrl);
    const objectUrl = URL.createObjectURL(file);
    setLocalGlbUrl(objectUrl);
  };

  if (hasRealSequence && !activeGltfUrl && project.images360) {
    return (
      <ImageSequence360
        frames={project.images360}
        real360Prefix={t.real360Prefix}
        zoomOutAria={t.zoomOutAria}
        zoomInAria={t.zoomInAria}
      />
    );
  }

  return (
    <div className="space-y-3">
      {/* Palco 3D Real (WebGL Three.js + OrbitControls) exibindo o PROJETO REAL em 360° */}
      <div className="relative h-[370px] sm:h-[460px] w-full overflow-hidden rounded-2xl border border-[#B8BEC8]/20 bg-gradient-to-b from-[#0d111b] via-[#090b10] to-[#06070a]">
        {webglSupported ? (
          <Canvas
            dpr={[1, maxDpr]}
            camera={{ position: [0, 1.15, 4.7], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
          >
            <ambientLight intensity={0.75} color="#dce3ef" />
            <directionalLight position={[5, 6, 5]} intensity={1.7} color="#f8fafc" />
            <directionalLight position={[-5, 3, -4]} intensity={1.05} color="#66a8ff" />
            <pointLight position={[0, -2, 3]} intensity={0.55} color="#b8bec8" />

            <Suspense fallback={null}>
              {activeGltfUrl ? (
                <DynamicGltfModel url={activeGltfUrl} />
              ) : isMobileDevice ? (
                <ProjectIPhone18Showcase3D project={project} />
              ) : (
                <ProjectWebShowcase3D project={project} />
              )}
            </Suspense>

            <ThreeOrbitControls
              autoRotate={autoRotate}
              zoomDistance={zoomDistance}
              resetSignal={resetSignal}
            />
          </Canvas>
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center text-sm text-[#B8BEC8]">
            <Box className="mb-3 h-8 w-8 text-[#66A8FF]" />
            <p>{t.webglUnavailable}</p>
          </div>
        )}

        {/* Badge superior esquerdo com nome do projeto em 360° */}
        <div className="pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4 flex items-center gap-2 rounded-lg border border-[#B8BEC8]/22 bg-[#08090D]/82 px-3 py-1.5 backdrop-blur-md">
          <Move3d className="h-3.5 w-3.5 text-[#66A8FF]" />
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#E5E7EB] uppercase">
            {activeGltfUrl
              ? t.modeGlb
              : isMobileDevice
                ? 'iPhone 18 Pro · 360° Showcase'
                : `${project.name.split('—')[0].trim()} · 360° 3D`}
          </span>
        </div>

        {/* Upload opcional de GLB/GLTF no canto superior direito */}
        <label className="btn-chrome-secondary absolute right-3 top-3 sm:right-4 sm:top-4 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-mono uppercase cursor-pointer">
          <Upload className="h-3 w-3 text-[#66A8FF]" />
          <span className="hidden sm:inline">{t.testGlb}</span>
          <input
            type="file"
            accept=".glb,.gltf"
            onChange={handleLocalModelUpload}
            className="hidden"
          />
        </label>

        {/* Controles interativos 360° (rotação, zoom, reset) */}
        <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 flex flex-wrap items-center justify-between gap-2">
          <span className="hidden sm:inline-block rounded-lg border border-[#B8BEC8]/15 bg-[#08090D]/78 px-3 py-1.5 font-mono text-[10px] text-[#9aa3b2] backdrop-blur-md">
            {t.dragHint}
          </span>

          <div className="flex items-center gap-1.5 ml-auto">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[10px] uppercase transition-colors cursor-pointer ${
                autoRotate
                  ? 'border-[#66A8FF]/55 bg-[#66A8FF]/15 text-[#66A8FF]'
                  : 'border-[#B8BEC8]/20 bg-[#08090D]/80 text-[#B8BEC8]'
              }`}
            >
              {t.autoRotate} {autoRotate ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => setZoomDistance((d) => Math.max(2.6, d - 0.65))}
              aria-label={t.zoomInAria}
              className="btn-chrome-secondary rounded-lg p-2 cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomDistance((d) => Math.min(7.8, d + 0.65))}
              aria-label={t.zoomOutAria}
              className="btn-chrome-secondary rounded-lg p-2 cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoomDistance(4.7);
                setResetSignal((n) => n + 1);
              }}
              aria-label={t.resetCamAria}
              className="btn-chrome-secondary rounded-lg p-2 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
