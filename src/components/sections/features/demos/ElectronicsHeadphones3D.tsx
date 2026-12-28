import { useEffect, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { loadHeadphones, studioLight, type Headphones } from "@/components/kit/headphoneModel";
import { canUseWebGL, createRenderer, releaseRenderer } from "@/components/kit/webgl";
import Media from "@/components/kit/Media";
import type { FinishOption } from "./electronicsData";

type ElectronicsHeadphones3DProps = {
  finish: FinishOption;
  scrollProgressRef: MutableRefObject<number>;
  reducedMotion: boolean;
  fallbackAlt: string;
  className?: string;
};

const FALLBACK_IMAGE = "https://img.b2bpic.net/free-photo/still-life-wireless-cyberpunk-headphones_23-2151072204.jpg";

function finishToRgb9(finish: FinishOption): number[] {
  const s = new THREE.Color(finish.shellHex);
  const c = new THREE.Color(finish.cushionHex);
  const b = new THREE.Color(finish.bandHex);
  return [s.r, s.g, s.b, c.r, c.g, c.b, b.r, b.g, b.b];
}

function samplePose(progress: number): { ry: number; rx: number; zOffset: number; yOffset: number } {
  const t = Math.max(0, Math.min(1, progress));
  // Smooth continuous full showcase turn across 4 editorial chapters
  const ry = -0.58 + t * (Math.PI * 1.62);
  const rx = 0.08 + Math.sin(t * Math.PI * 2) * 0.12;
  const zOffset = -Math.sin(t * Math.PI) * 0.42;
  const yOffset = Math.sin(t * Math.PI * 1.5) * 0.04;
  return { ry, rx, zOffset, yOffset };
}

export default function ElectronicsHeadphones3D({
  finish,
  scrollProgressRef,
  reducedMotion,
  fallbackAlt,
  className = "",
}: ElectronicsHeadphones3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const targetRgbRef = useRef<number[]>(finishToRgb9(finish));
  const currentRgbRef = useRef<number[]>(finishToRgb9(finish));
  const reducedRef = useRef(reducedMotion);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(() =>
    canUseWebGL() ? "loading" : "fallback",
  );

  useEffect(() => {
    targetRgbRef.current = finishToRgb9(finish);
  }, [finish]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !canUseWebGL()) {
      setStatus("fallback");
      return;
    }

    const renderer = createRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    if (!renderer) {
      setStatus("fallback");
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.className = "absolute inset-0 block h-full w-full";
    renderer.domElement.style.pointerEvents = "none";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTex = studioLight(renderer);
    scene.environment = envTex;
    scene.environmentIntensity = 1.05;

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
    const pivot = new THREE.Group();
    scene.add(pivot);

    // Subtle soft studio lights to complement the PMREM softbox reflections
    const keyLight = new THREE.DirectionalLight(0xf6f8ff, 1.35);
    keyLight.position.set(3.2, 4.4, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcddbff, 0.9);
    rimLight.position.set(-4.2, 2.2, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.HemisphereLight(0xdce3ee, 0x101318, 0.5);
    scene.add(fillLight);

    let headphones: Headphones | null = null;
    let baseDist = 3.8;
    let cancelled = false;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let smoothProgress = scrollProgressRef.current;
    let inView = true;

    const resize = () => {
      const w = Math.max(host.clientWidth, 1);
      const h = Math.max(host.clientHeight, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (headphones) {
        const maxDim = Math.max(headphones.size.x, headphones.size.y, headphones.size.z);
        const halfFov = THREE.MathUtils.degToRad(camera.fov * 0.5);
        const fitH = (headphones.size.y * 0.62) / Math.tan(halfFov);
        const fitW = (headphones.size.x * 0.66) / (Math.tan(halfFov) * Math.max(camera.aspect, 0.65));
        baseDist = Math.max(fitH, fitW, maxDim * 1.9);
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const intersection =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry?.isIntersecting ?? true;
            },
            { rootMargin: "200px 0px" },
          )
        : null;
    intersection?.observe(host);

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current.tx = Math.max(-1, Math.min(1, nx));
      pointerRef.current.ty = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      pointerRef.current.tx = 0;
      pointerRef.current.ty = 0;
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave, { passive: true });

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (document.hidden || !inView) {
        lastTime = now;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const lerpSpeed = reducedRef.current ? 1 : Math.min(1, dt * 6.5);
      const colorLerp = reducedRef.current ? 1 : Math.min(1, dt * 8);

      smoothProgress += (scrollProgressRef.current - smoothProgress) * lerpSpeed;
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * Math.min(1, dt * 4);
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * Math.min(1, dt * 4);

      const pose = samplePose(smoothProgress);
      const parallaxY = reducedRef.current ? 0 : pointerRef.current.x * 0.14;
      const parallaxX = reducedRef.current ? 0 : pointerRef.current.y * 0.06;
      const floatY = reducedRef.current ? 0 : Math.sin(elapsed * 1.15) * 0.022;

      pivot.rotation.y = pose.ry + parallaxY;
      pivot.rotation.x = pose.rx + parallaxX;
      pivot.position.y = pose.yOffset + floatY;

      camera.position.set(0, 0.04, baseDist + pose.zOffset);
      camera.lookAt(0, 0, 0);

      if (headphones) {
        const cur = currentRgbRef.current;
        const tgt = targetRgbRef.current;
        let changed = false;
        for (let i = 0; i < 9; i += 1) {
          const next = cur[i] + (tgt[i] - cur[i]) * colorLerp;
          if (Math.abs(next - cur[i]) > 0.0004) changed = true;
          cur[i] = next;
        }
        if (changed) {
          headphones.tint(cur);
        }
      }

      renderer.render(scene, camera);
    };

    loadHeadphones()
      .then((loaded) => {
        if (cancelled) {
          loaded.dispose();
          return;
        }
        headphones = loaded;
        // Normalise scale so the headphones sit consistently inside the studio frame
        const maxSide = Math.max(loaded.size.x, loaded.size.y, loaded.size.z, 0.001);
        const norm = 1.65 / maxSide;
        loaded.root.scale.setScalar(norm);
        loaded.size.multiplyScalar(norm);
        loaded.tint(currentRgbRef.current);
        pivot.add(loaded.root);
        resize();
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) {
          renderer.domElement.style.display = "none";
          setStatus("fallback");
        }
      });

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      intersection?.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      if (headphones) {
        pivot.remove(headphones.root);
        headphones.dispose();
      }
      envTex.dispose();
      releaseRenderer(renderer);
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={hostRef}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
    >
      {/* Ambient studio halo reactive to the selected anodised finish */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${finish.glowRgba} 0%, rgba(18, 22, 28, 0.25) 38%, transparent 70%)`,
        }}
      />

      {/* Subtle studio floor reflection shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] left-1/2 h-8 w-[58%] -translate-x-1/2 rounded-full blur-2xl"
        style={{
          background: `radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, ${finish.glowRgba} 45%, transparent 75%)`,
          opacity: 0.72,
        }}
      />

      {/* Thin architectural concentric reticle ring behind the product */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-[72%] max-h-[26rem] max-w-[26rem] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-[52%] max-h-[19rem] max-w-[19rem] rounded-full border border-dashed border-white/[0.05]"
      />

      {/* Subtle studio loading indicator */}
      {status === "loading" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        >
          <span
            className="size-10 animate-spin rounded-full border-2 border-white/15"
            style={{ borderTopColor: finish.accentHex }}
          />
        </div>
      )}

      {/* Graceful photo fallback if WebGL or remote GLB fails */}
      {status === "fallback" && (
        <div className="absolute inset-0 z-10 flex items-center justify-center p-8">
          <Media
            src={FALLBACK_IMAGE}
            alt={fallbackAlt}
            className="max-h-full max-w-full rounded-2xl object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.85)]"
          />
        </div>
      )}
    </div>
  );
}
