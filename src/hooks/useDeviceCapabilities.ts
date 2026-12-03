import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  prefersReducedMotion: boolean;
  isTouchDevice: boolean;
  isSmallScreen: boolean;
  isLowMemory: boolean;
  webglSupported: boolean;
  /** Limite seguro de partículas para preservar RAM/GPU em máquinas de 8 GB ou mobile */
  particleCount: number;
  /** Pixel ratio máximo para WebGL sem travamentos */
  maxDpr: number;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'default' }) ||
      canvas.getContext('webgl', { powerPreference: 'default' });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>(() => {
    const isClient = typeof window !== 'undefined';
    const isSmall = isClient ? window.innerWidth < 768 : false;
    const isTouch = isClient
      ? 'ontouchstart' in window || navigator.maxTouchPoints > 0
      : false;
    const reduced = isClient
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;
    const deviceMem =
      isClient && 'deviceMemory' in navigator
        ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
        : 8;
    const isLowMemory = deviceMem <= 4;
    const webglSupported = detectWebGL();

    return {
      prefersReducedMotion: reduced,
      isTouchDevice: isTouch,
      isSmallScreen: isSmall,
      isLowMemory,
      webglSupported,
      particleCount: reduced ? 0 : isSmall || isLowMemory ? 36 : 95,
      maxDpr: isSmall || isLowMemory ? 1.25 : 1.5,
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleUpdate = () => {
      const isSmall = window.innerWidth < 768;
      const reduced = motionQuery.matches;
      setCaps((prev) => ({
        ...prev,
        prefersReducedMotion: reduced,
        isSmallScreen: isSmall,
        particleCount: reduced ? 0 : isSmall || prev.isLowMemory ? 36 : 95,
        maxDpr: isSmall || prev.isLowMemory ? 1.25 : 1.5,
      }));
    };

    motionQuery.addEventListener('change', handleUpdate);
    window.addEventListener('resize', handleUpdate, { passive: true });
    return () => {
      motionQuery.removeEventListener('change', handleUpdate);
      window.removeEventListener('resize', handleUpdate);
    };
  }, []);

  return caps;
}
