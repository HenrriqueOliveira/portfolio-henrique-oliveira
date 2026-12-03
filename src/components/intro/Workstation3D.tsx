import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface WorkstationSceneProps {
  exploded: boolean;
  entering: boolean;
  scrollProgress: number;
  cursor: { x: number; y: number };
  particleCount: number;
  reducedMotion: boolean;
}

/**
 * Gera uma textura procedural nítida da tela de desenvolvimento (executa apenas 1 vez).
 * Zero custo por frame e zero requisições externas.
 */
function createScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Fundo grafite escuro
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 640);
    bgGrad.addColorStop(0, '#0a0c12');
    bgGrad.addColorStop(0.55, '#12151e');
    bgGrad.addColorStop(1, '#090b10');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 640);

    // Brilho sutil azul tecnológico no topo direito
    const radial = ctx.createRadialGradient(820, 110, 10, 820, 110, 360);
    radial.addColorStop(0, 'rgba(102, 168, 255, 0.22)');
    radial.addColorStop(1, 'rgba(102, 168, 255, 0)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, 1024, 640);

    // Barra superior do editor
    ctx.fillStyle = '#171a22';
    ctx.fillRect(0, 0, 1024, 46);
    ctx.strokeStyle = 'rgba(184, 190, 200, 0.16)';
    ctx.beginPath();
    ctx.moveTo(0, 46);
    ctx.lineTo(1024, 46);
    ctx.stroke();

    // Controles minimalistas da janela
    ['#777F8C', '#B8BEC8', '#66A8FF'].forEach((color, idx) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(28 + idx * 22, 23, 5.5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#B8BEC8';
    ctx.font = '600 15px monospace';
    ctx.fillText('portfolio / henrique-oliveira.tsx', 112, 28);

    ctx.fillStyle = '#66A8FF';
    ctx.font = '500 13px monospace';
    ctx.fillText('SILVER FUTURISTIC ENGINE · 3D READY', 715, 28);

    // Sidebar de arquivos
    ctx.fillStyle = 'rgba(23, 25, 31, 0.72)';
    ctx.fillRect(0, 46, 210, 594);
    ctx.strokeStyle = 'rgba(184, 190, 200, 0.1)';
    ctx.beginPath();
    ctx.moveTo(210, 46);
    ctx.lineTo(210, 640);
    ctx.stroke();

    const files = [
      'src/',
      '  components/',
      '    Workstation3D.tsx',
      '    ProjectsCarousel.tsx',
      '    ExplodedView.tsx',
      '    Viewer360.tsx',
      '  data/',
      '    profile.ts',
      '    projects.ts',
      '  styles/',
      '    silver-theme.css',
    ];
    files.forEach((f, i) => {
      ctx.fillStyle = f.includes('Workstation3D')
        ? '#66A8FF'
        : f.endsWith('/')
          ? '#E5E7EB'
          : '#777F8C';
      ctx.font = f.includes('Workstation3D') ? '600 14px monospace' : '400 13px monospace';
      ctx.fillText(f, 22, 86 + i * 32);
    });

    // Área de código
    const codeLines: { text: string; color: string }[] = [
      { text: 'const developer = {', color: '#E5E7EB' },
      { text: '  name: "Henrique Oliveira",', color: '#66A8FF' },
      { text: '  role: "Full Stack Web Developer",', color: '#B8BEC8' },
      { text: '  stack: ["React", "Next.js", "TypeScript", "Node.js"],', color: '#E5E7EB' },
      { text: '  craft: ["3D", "360°", "Exploded View", "Performance"],', color: '#66A8FF' },
      { text: '};', color: '#E5E7EB' },
      { text: '', color: '#777F8C' },
      { text: 'export function buildExperience() {', color: '#F8FAFC' },
      { text: '  return renderSilverArchitecture(developer);', color: '#B8BEC8' },
      { text: '}', color: '#F8FAFC' },
    ];

    codeLines.forEach((line, idx) => {
      ctx.fillStyle = '#4A5160';
      ctx.font = '400 13px monospace';
      ctx.fillText(String(idx + 1).padStart(2, '0'), 234, 96 + idx * 34);
      ctx.fillStyle = line.color;
      ctx.font = '500 15px monospace';
      ctx.fillText(line.text, 272, 96 + idx * 34);
    });

    // Painel inferior de arquitetura/build
    ctx.fillStyle = 'rgba(23, 25, 31, 0.85)';
    ctx.fillRect(236, 466, 756, 144);
    ctx.strokeStyle = 'rgba(184, 190, 200, 0.2)';
    ctx.strokeRect(236, 466, 756, 144);

    ctx.fillStyle = '#E5E7EB';
    ctx.font = '600 14px monospace';
    ctx.fillText('SYSTEM ARCHITECTURE · RUNTIME METRICS', 260, 498);

    // Barras metálicas sutis
    const bars = [
      { label: 'UI LAYER', w: 280, x: 260 },
      { label: 'WEBGL 3D', w: 210, x: 580 },
      { label: 'API REST', w: 250, x: 260, row: 1 },
      { label: 'FULL STACK', w: 290, x: 580, row: 1 },
    ];
    bars.forEach((b) => {
      const y = b.row ? 560 : 526;
      ctx.fillStyle = '#777F8C';
      ctx.font = '500 12px monospace';
      ctx.fillText(b.label, b.x, y);
      ctx.fillStyle = 'rgba(184, 190, 200, 0.14)';
      ctx.fillRect(b.x, y + 8, 290, 8);
      const grad = ctx.createLinearGradient(b.x, 0, b.x + b.w, 0);
      grad.addColorStop(0, '#B8BEC8');
      grad.addColorStop(1, '#66A8FF');
      ctx.fillStyle = grad;
      ctx.fillRect(b.x, y + 8, b.w, 8);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Cria environment map metálico procedural via PMREM para reflexos realistas em cromo/prata
 * sem baixar arquivos HDR externos.
 */
function StudioMetallicEnv() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#090b10');

    // Painéis luminosos de estúdio (softboxes metálicos)
    const lightPanels: {
      pos: [number, number, number];
      rot: [number, number, number];
      scale: [number, number, number];
      color: string;
    }[] = [
      { pos: [0, 8, 4], rot: [Math.PI / 2.2, 0, 0], scale: [14, 4, 1], color: '#f8fafc' },
      { pos: [-9, 3, 2], rot: [0, Math.PI / 2.4, 0], scale: [8, 5, 1], color: '#b8bec8' },
      { pos: [9, 2, -2], rot: [0, -Math.PI / 2.3, 0], scale: [8, 4, 1], color: '#66a8ff' },
      { pos: [0, -6, 6], rot: [-Math.PI / 2.6, 0, 0], scale: [12, 3, 1], color: '#394150' },
    ];

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    lightPanels.forEach((p) => {
      const geo = new THREE.PlaneGeometry(1, 1);
      const mat = new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide });
      geometries.push(geo);
      materials.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...p.pos);
      mesh.rotation.set(...p.rot);
      mesh.scale.set(...p.scale);
      envScene.add(mesh);
    });

    const renderTarget = pmrem.fromScene(envScene, 0.04);
    scene.environment = renderTarget.texture;

    return () => {
      scene.environment = null;
      renderTarget.dispose();
      pmrem.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    };
  }, [gl, scene]);

  return null;
}

function SilverParticles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 3.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 4.5;
      arr[i * 3] = Math.cos(theta) * radius;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * radius - 1.2;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.035;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.04;
  });

  if (count <= 0) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#B8BEC8"
        size={0.032}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function MetallicWorkstationRig({
  exploded,
  entering,
  scrollProgress,
  cursor,
  reducedMotion,
}: Omit<WorkstationSceneProps, 'particleCount'>) {
  const rootRef = useRef<THREE.Group>(null);
  const baseLayerRef = useRef<THREE.Group>(null);
  const keyboardLayerRef = useRef<THREE.Group>(null);
  const screenAssemblyRef = useRef<THREE.Group>(null);
  const hudLayer1Ref = useRef<THREE.Group>(null);
  const hudLayer2Ref = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const explodeAmount = useRef(0);
  const enterProgress = useRef(0);

  const { camera } = useThree();
  const screenTexture = useMemo(() => createScreenTexture(), []);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  // Materiais metálicos compartilhados (baixo consumo de memória)
  const materials = useMemo(
    () => ({
      chromeSilver: new THREE.MeshStandardMaterial({
        color: '#cfd5df',
        metalness: 0.92,
        roughness: 0.2,
      }),
      brushedAluminum: new THREE.MeshStandardMaterial({
        color: '#9aa3b2',
        metalness: 0.88,
        roughness: 0.28,
      }),
      darkGraphite: new THREE.MeshStandardMaterial({
        color: '#17191f',
        metalness: 0.65,
        roughness: 0.42,
      }),
      keycapMat: new THREE.MeshStandardMaterial({
        color: '#20242e',
        metalness: 0.45,
        roughness: 0.5,
      }),
      accentEdge: new THREE.MeshStandardMaterial({
        color: '#66a8ff',
        emissive: '#66a8ff',
        emissiveIntensity: 0.65,
        metalness: 0.5,
        roughness: 0.2,
      }),
      glassHud: new THREE.MeshPhysicalMaterial({
        color: '#e5e7eb',
        metalness: 0.15,
        roughness: 0.12,
        transparent: true,
        opacity: 0.18,
        transmission: 0.2,
      }),
      hudBorder: new THREE.MeshStandardMaterial({
        color: '#b8bec8',
        emissive: '#66a8ff',
        emissiveIntensity: 0.22,
        metalness: 0.85,
        roughness: 0.25,
      }),
    }),
    []
  );

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  // Teclas simplificadas em linhas para manter draw calls ultraleves
  const keyRows = useMemo(() => [-0.58, -0.38, -0.18, 0.02, 0.22], []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Alvo de Exploded View: botão Explodir OU progresso de scroll na intro
    const targetExplode = exploded ? 1 : Math.min(scrollProgress * 1.4, 0.85);
    explodeAmount.current = THREE.MathUtils.lerp(explodeAmount.current, targetExplode, dt * 4.5);

    const targetEnter = entering ? 1 : 0;
    enterProgress.current = THREE.MathUtils.lerp(enterProgress.current, targetEnter, dt * 3.2);

    const ex = explodeAmount.current;
    const en = enterProgress.current;

    // Movimento de câmera cinematográfico (scroll + entrada ao clicar Explorar)
    const camZ = THREE.MathUtils.lerp(5.8 - scrollProgress * 1.1, 2.25, en);
    const camY = THREE.MathUtils.lerp(1.25 - scrollProgress * 0.25, 0.72, en);
    const camX = reducedMotion ? 0 : cursor.x * 0.45 * (1 - en);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, dt * 4);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY + (reducedMotion ? 0 : -cursor.y * 0.2), dt * 4);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, dt * 4);
    camera.lookAt(0, 0.18, 0);

    // Flutuação natural + rotação em perspectiva acompanhando cursor
    if (rootRef.current) {
      const floatY = reducedMotion ? 0 : Math.sin(t * 1.25) * 0.08;
      rootRef.current.position.y = -0.32 + floatY;

      const targetRotY = (reducedMotion ? -0.22 : -0.24 + Math.sin(t * 0.45) * 0.08 + cursor.x * 0.32) * (1 - en);
      const targetRotX = (reducedMotion ? 0.12 : 0.14 + cursor.y * 0.16) * (1 - en);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, dt * 4.2);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, dt * 4.2);
    }

    // Desmontagem em camadas (Exploded View real em 3D)
    if (baseLayerRef.current) {
      baseLayerRef.current.position.y = THREE.MathUtils.lerp(baseLayerRef.current.position.y, -ex * 0.42, dt * 6);
    }
    if (keyboardLayerRef.current) {
      keyboardLayerRef.current.position.y = THREE.MathUtils.lerp(keyboardLayerRef.current.position.y, 0.06 + ex * 0.18, dt * 6);
    }
    if (screenAssemblyRef.current) {
      screenAssemblyRef.current.position.z = THREE.MathUtils.lerp(screenAssemblyRef.current.position.z, -0.92 - ex * 0.36, dt * 6);
      screenAssemblyRef.current.position.y = THREE.MathUtils.lerp(screenAssemblyRef.current.position.y, 0.08 + ex * 0.24, dt * 6);
    }
    if (hudLayer1Ref.current) {
      hudLayer1Ref.current.position.z = THREE.MathUtils.lerp(hudLayer1Ref.current.position.z, 0.16 + ex * 0.72, dt * 6);
      hudLayer1Ref.current.position.y = THREE.MathUtils.lerp(hudLayer1Ref.current.position.y, 1.02 + ex * 0.22, dt * 6);
    }
    if (hudLayer2Ref.current) {
      hudLayer2Ref.current.position.z = THREE.MathUtils.lerp(hudLayer2Ref.current.position.z, 0.32 + ex * 1.15, dt * 6);
      hudLayer2Ref.current.position.x = THREE.MathUtils.lerp(hudLayer2Ref.current.position.x, 0.65 + ex * 0.35, dt * 6);
    }
    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z = t * 0.18;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Halo orbital metálico sutil sob o notebook */}
      <mesh ref={ringRef} position={[0, -0.45, -0.15]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.95, 2.0, 64]} />
        <meshBasicMaterial color="#66a8ff" transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>

      {/* CAMADA 1: Chassis Unibody de Alumínio Prata */}
      <group ref={baseLayerRef}>
        <mesh position={[0, 0, 0]} material={materials.chromeSilver}>
          <boxGeometry args={[2.95, 0.1, 1.98]} />
        </mesh>
        {/* Friso frontal cromado azul tecnológico */}
        <mesh position={[0, 0.01, 0.995]} material={materials.accentEdge}>
          <boxGeometry args={[0.72, 0.022, 0.015]} />
        </mesh>
        {/* Placa interna inferior (visível no Exploded View) */}
        <mesh position={[0, -0.055, 0]} material={materials.darkGraphite}>
          <boxGeometry args={[2.75, 0.02, 1.78]} />
        </mesh>
      </group>

      {/* CAMADA 2: Deck do Teclado & Trackpad de Precisão */}
      <group ref={keyboardLayerRef} position={[0, 0.06, 0]}>
        <mesh position={[0, 0, -0.12]} material={materials.darkGraphite}>
          <boxGeometry args={[2.62, 0.024, 1.12]} />
        </mesh>
        {keyRows.map((z, idx) => (
          <mesh key={idx} position={[0, 0.02, z]} material={materials.keycapMat}>
            <boxGeometry args={[2.46, 0.018, 0.13]} />
          </mesh>
        ))}
        {/* Trackpad de vidro escovado */}
        <mesh position={[0, 0.015, 0.65]} material={materials.brushedAluminum}>
          <boxGeometry args={[0.92, 0.012, 0.5]} />
        </mesh>
      </group>

      {/* CAMADA 3 & 4: Dobradiça Usinada + Display Metálico + Tela de Código */}
      <group ref={screenAssemblyRef} position={[0, 0.08, -0.92]} rotation={[-0.22, 0, 0]}>
        {/* Dobradiça cilíndrica */}
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.darkGraphite}>
          <cylinderGeometry args={[0.045, 0.045, 2.25, 20]} />
        </mesh>
        {/* Tampa traseira metálica prata */}
        <mesh position={[0, 0.98, -0.045]} material={materials.chromeSilver}>
          <boxGeometry args={[2.95, 1.92, 0.065]} />
        </mesh>
        {/* Moldura frontal grafite */}
        <mesh position={[0, 0.98, -0.008]} material={materials.darkGraphite}>
          <boxGeometry args={[2.86, 1.84, 0.016]} />
        </mesh>
        {/* Tela com interface de código */}
        <mesh position={[0, 0.98, 0.004]}>
          <planeGeometry args={[2.72, 1.68]} />
          <meshStandardMaterial
            map={screenTexture}
            emissive="#ffffff"
            emissiveMap={screenTexture}
            emissiveIntensity={0.42}
            roughness={0.18}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* CAMADA 5A: Painel Holográfico de Interface (Flutua no Exploded View) */}
      <group ref={hudLayer1Ref} position={[-0.45, 1.02, 0.16]} rotation={[-0.22, 0, 0]}>
        <mesh material={materials.glassHud}>
          <boxGeometry args={[1.45, 0.72, 0.016]} />
        </mesh>
        <mesh position={[0, 0.36, 0.01]} material={materials.hudBorder}>
          <boxGeometry args={[1.45, 0.015, 0.01]} />
        </mesh>
        <mesh position={[-0.36, 0.06, 0.012]} material={materials.accentEdge}>
          <boxGeometry args={[0.52, 0.04, 0.008]} />
        </mesh>
        <mesh position={[-0.2, -0.12, 0.012]} material={materials.brushedAluminum}>
          <boxGeometry args={[0.84, 0.03, 0.008]} />
        </mesh>
      </group>

      {/* CAMADA 5B: Card Flutuante de Componentes UI */}
      <group ref={hudLayer2Ref} position={[0.65, 0.78, 0.32]} rotation={[-0.22, 0, 0]}>
        <mesh material={materials.glassHud}>
          <boxGeometry args={[0.96, 0.54, 0.016]} />
        </mesh>
        <mesh position={[0, 0.27, 0.01]} material={materials.accentEdge}>
          <boxGeometry args={[0.96, 0.016, 0.01]} />
        </mesh>
        <mesh position={[0, -0.02, 0.012]} material={materials.chromeSilver}>
          <boxGeometry args={[0.68, 0.032, 0.008]} />
        </mesh>
      </group>
    </group>
  );
}

export interface Workstation3DProps {
  exploded: boolean;
  entering: boolean;
  scrollProgress: number;
  cursor: { x: number; y: number };
  particleCount: number;
  maxDpr: number;
  reducedMotion: boolean;
  active: boolean;
}

export function Workstation3D({
  exploded,
  entering,
  scrollProgress,
  cursor,
  particleCount,
  maxDpr,
  reducedMotion,
  active,
}: Workstation3DProps) {
  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, maxDpr]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 1.25, 5.8], fov: 36, near: 0.1, far: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'default',
      }}
    >
      <StudioMetallicEnv />
      <ambientLight intensity={0.42} color="#dce3ef" />
      <directionalLight position={[5, 7, 5]} intensity={1.7} color="#f8fafc" />
      <directionalLight position={[-6, 3, -3]} intensity={0.95} color="#66a8ff" />
      <pointLight position={[0, 1.5, 3.2]} intensity={0.8} color="#e5e7eb" distance={9} />

      <MetallicWorkstationRig
        exploded={exploded}
        entering={entering}
        scrollProgress={scrollProgress}
        cursor={cursor}
        reducedMotion={reducedMotion}
      />
      <SilverParticles count={particleCount} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
