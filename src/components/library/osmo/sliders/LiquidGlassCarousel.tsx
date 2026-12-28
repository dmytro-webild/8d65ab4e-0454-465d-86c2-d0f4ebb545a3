"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import * as THREE from "three";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { useKitMotion } from "@/components/kit/kitMotion";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface LiquidGlassItem {
  image: string;
  title: string;
  subtitle?: string;
  alt?: string;
  href?: string;
}

export interface LiquidGlassCarouselProps {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  items?: LiquidGlassItem[];
  wheel?: "horizontal" | "all" | "off";
  lensColor?: string;
  prevLabel?: string;
  nextLabel?: string;
  className?: string;
}

const defaultItems: LiquidGlassItem[] = [
  {
    image: "https://img.b2bpic.net/free-photo/luxurious-modern-villa-nestled-mountain-gorge_23-2152008244.jpg",
    title: "Real Estate",
    subtitle: "Property showcases & booking portals",
    alt: "Luxurious modern villa nestled in a mountain gorge",
  },
  {
    image: "https://img.b2bpic.net/free-photo/glass-facade-office-building_1127-2077.jpg",
    title: "Architecture & Engineering",
    subtitle: "Portfolio platforms & client reviews",
    alt: "Glass facade of an office building",
  },
  {
    image: "https://img.b2bpic.net/free-photo/blurred-restaurant-with-round-shape_1203-1056.jpg",
    title: "Corporate Businesses",
    subtitle: "Enterprise portals & digital systems",
    alt: "Blurred restaurant with round shape",
  },
  {
    image: "https://img.b2bpic.net/free-photo/modern-minimalist-office_23-2151780730.jpg",
    title: "Consulting",
    subtitle: "Credible presence & client scheduling",
    alt: "Modern and minimalist office",
  },
  {
    image: "https://img.b2bpic.net/free-photo/modern-therapy-room-with-armchairs-green-lamps-creating-soft-lighting_482257-125372.jpg",
    title: "Law Firms",
    subtitle: "Authoritative design & inquiry flows",
    alt: "Modern therapy room with armchairs and green lamps creating soft lighting",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3O479PwAKCuEZNArBASw1gFojtp/uploaded-1798459999535-wvgued6z.png",
    title: "Restaurants",
    subtitle: "Smart QR menus & direct ordering",
    alt: "Grilled spiced chicken and rice platter with hummus, flatbread, and warm lantern lighting on a dark wooden table",
  },
  {
    image: "https://img.b2bpic.net/free-photo/elegant-coffee-concept_23-2148093902.jpg",
    title: "Cafés & Bakeries",
    subtitle: "Interactive menus & pickup orders",
    alt: "Elegant coffee concept",
  },
  {
    image: "https://img.b2bpic.net/free-photo/rack-clothes-store_23-2148929538.jpg",
    title: "Fashion & Retail",
    subtitle: "Bilingual e-commerce & inventory sync",
    alt: "Rack of clothes in store",
  },
];

const vertexShader = `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragmentShader = `
  #define PI 3.14159265
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2  uCenter;
  uniform float uSizeX;
  uniform float uSizeY;
  uniform float uAspect;
  uniform float uZoom;
  uniform float uDispersion;
  uniform float uGlow;
  uniform float uWhiteGlow;
  uniform float uNovaSize;
  uniform float uBlueRing;
  uniform float uRingRadius;
  uniform float uRingWidth;
  uniform float uShimmer;
  uniform float uShimmerFreq;
  uniform float uShimmerSpeed;
  uniform float uShimmerDepth;
  uniform float uTime;
  uniform float uRimStart;
  uniform float uRimTangential;
  uniform float uRimFreq1;
  uniform float uRimFreq2;
  uniform vec3  uBlueColor;
  uniform float uRimLine;
  uniform float uRimLinePos;
  uniform float uRimLineWidth;
  uniform float uVignette;
  uniform float uVignetteSize;
  uniform float uRotation;
  uniform int   uSamples;
  uniform float uInner;
  const int MAX_SAMPLES = 16;
  vec3 scene(vec2 at) { return texture2D(uTex, vec2((at.x - 0.5) * uInner + 0.5, at.y)).rgb; }
  vec3 discLens(vec2 center, float aspectCorrect, out float outA) {
    vec2 p = (vUv - center);
    p.x *= aspectCorrect;
    float ca = cos(uRotation), sa = sin(uRotation);
    p = mat2(ca, -sa, sa, ca) * p;
    vec2 halfSize = vec2(uSizeX, uSizeY);
    float dist = length(p / halfSize);
    outA = 0.0;
    float maskND = dist;
    if (maskND > 1.0) return vec3(0.0);
    float shapeND = clamp(maskND, 0.0, 1.0);
    float nd = clamp(dist, 0.0, 1.0);
    vec2  offset = vUv - center;
    vec2  radialDir = normalize(offset + 1e-6);
    vec2  tangentDir = vec2(-radialDir.y, radialDir.x);
    float angle = atan(p.y, p.x);
    float pull = uZoom * 0.28 * (nd * nd);
    float rimStrength = smoothstep(uRimStart, 1.0, nd);
    float fluidWave = sin(angle * uRimFreq1) * 0.55 + sin(angle * uRimFreq2) * 0.25;
    float rScreen = (uSizeX + uSizeY) * 0.5;
    vec2  rimOff = tangentDir * fluidWave * rimStrength * rScreen * uRimTangential;
    vec2 baseUV = center + offset * (1.0 - pull) + rimOff;
    float rimMask = smoothstep(0.55, 1.0, nd);
    vec2  dispDir = offset * uDispersion * 0.004 * rimMask;
    int N = uSamples;
    if (N < 2) N = 2;
    if (N > MAX_SAMPLES) N = MAX_SAMPLES;
    vec3 col = vec3(0.0);
    vec3 caW = vec3(0.0);
    for (int i = 0; i < MAX_SAMPLES; i++) {
      if (i >= N) break;
      float t = float(i) / float(N - 1);
      vec2 sUV = baseUV + dispDir * (t - 0.5);
      vec3 s = scene(sUV);
      vec3 w = vec3(
        exp(-pow((t - 0.00) / 0.38, 2.0)),
        exp(-pow((t - 0.50) / 0.38, 2.0)),
        exp(-pow((t - 1.00) / 0.38, 2.0))
      );
      col += s * w;
      caW += w;
    }
    col /= max(caW, vec3(0.001));
    col *= mix(0.94, 1.0, smoothstep(0.0, 0.38, shapeND));
    float r2 = shapeND * shapeND * 0.25;
    float gs = max(uNovaSize * uGlow * 0.003, 0.004);
    float nova = exp(-r2 / gs) + exp(-r2 / (gs * 7.0)) * 0.18;
    nova *= uWhiteGlow * (uGlow / 17.0) * 1.15;
    col += vec3(nova);
    float dC = shapeND * 0.5;
    float tR = clamp(uRingRadius, 0.1, 0.49);
    float rW = max(uRingWidth, 0.003);
    float ring = exp(-pow((dC - tR) / rW, 2.0));
    ring *= uBlueRing * (uGlow / 17.0) * 1.8;
    if (uShimmer > 0.5) ring *= sin(angle * uShimmerFreq + uTime * uShimmerSpeed) * uShimmerDepth + (1.0 - uShimmerDepth);
    float ringAura = exp(-pow((dC - tR) / (rW * 6.0), 2.0)) * 0.28 * uBlueRing * (uGlow / 17.0);
    col += uBlueColor * (ring + ringAura);
    col += vec3(exp(-pow((dC - uRimLinePos) / max(uRimLineWidth, 0.0001), 2.0)) * uRimLine);
    outA = smoothstep(1.0, 0.93, maskND);
    return col;
  }
  void main(){
    vec3 base = scene(vUv);
    vec3 outc = base;
    float a = 0.0;
    vec3 c = discLens(uCenter, uAspect, a);
    outc = mix(outc, c, a);
    if (uVignette > 0.001) {
      vec2 vc = vUv - 0.5;
      vc.x *= uAspect;
      float d = length(vc) / max(uVignetteSize, 0.0001);
      float vig = 1.0 - uVignette * smoothstep(0.5, 1.0, d);
      outc *= clamp(vig, 0.0, 1.0);
    }
    gl_FragColor = vec4(outc, 1.0);
    #include <colorspace_fragment>
  }
`;

const toColor = (css: string, fallback: string) => {
  const c = document.createElement("canvas");
  c.width = 1;
  c.height = 1;
  const ctx = c.getContext("2d");
  if (!ctx) return new THREE.Color(fallback);
  ctx.fillStyle = fallback;
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
};

const backgroundOf = (element: HTMLElement) => {
  let node: HTMLElement | null = element;
  while (node && node !== document.documentElement) {
    const color = getComputedStyle(node).backgroundColor;
    if (color && color !== "transparent" && color !== "rgba(0, 0, 0, 0)") return color;
    node = node.parentElement;
  }
  return "#060b08";
};

const roundCanvasImage = (image: HTMLImageElement, targetHeight: number) => {
  const height = image.naturalHeight || image.height;
  const width = image.naturalWidth || image.width;
  if (!height || !width) return image;
  const outH = Math.min(height, Math.max(320, Math.round(targetHeight)));
  const outW = Math.max(1, Math.round(width * (outH / height)));
  const scaled = document.createElement("canvas");
  scaled.width = outW;
  scaled.height = outH;
  const ctx = scaled.getContext("2d");
  if (!ctx) return image;
  const radius = Math.round(Math.min(outW, outH) * 0.045);
  ctx.clearRect(0, 0, outW, outH);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, outW, outH, radius);
  ctx.clip();
  ctx.drawImage(image, 0, 0, outW, outH);
  ctx.restore();
  return scaled;
};

const LiquidGlassCarousel = ({
  label = "Industries",
  title = "Built for ambitious brands.",
  mutedTitle = "ambitious brands.",
  description = "Slide through the liquid glass gallery to see how tailored digital platforms adapt to every sector.",
  items = defaultItems,
  wheel = "horizontal",
  lensColor,
  prevLabel = "Previous slide",
  nextLabel = "Next slide",
  className,
}: LiquidGlassCarouselProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const goRef = useRef<(step: number) => void>(() => {});
  const jumpRef = useRef<(index: number) => void>(() => {});
  const [canvasOn, setCanvasOn] = useState(false);
  const [active, setActive] = useState(0);
  const [textureFailed, setTextureFailed] = useState(false);
  const reduce = Boolean(useReducedMotion());
  const { ease, base } = useKitMotion();

  useEffect(() => {
    const wrapper = stageRef.current;
    const mount = canvasRef.current;
    if (!wrapper || !mount || !items.length || textureFailed) return;

    const sideRoom = 0.25;
    const panelHeight = 0.72;
    const panelGap = 36;
    const lensWidth = 1;
    const lensHeight = 0.66;
    const lensRotation = 90;
    const lensWidthNarrow = 1;
    const lensHeightNarrow = 0.74;
    const lensRotationNarrow = 90;
    const textureDetail = 1.6;
    const panelWidthMax = 0.8;
    const narrowBreakpoint = 768;
    const repeats = 4;
    const followEase = 0.09;
    const wheelSpeed = 1.4;
    const dragSpeed = 1.6;
    const touchSpeed = 1;
    const touchEase = 0.22;
    const friction = 0.865;
    const snapIdle = 120;
    const snapEase = 0.05;
    const shrinkMax = 60;
    const shrinkAttack = 0.25;
    const shrinkDecay = 0.06;
    const clickSlop = 6;
    const touchClickSlop = 12;
    const flickIdle = 90;

    const setup = () => {
      const total = items.length;
      let W = Math.max(1, mount.clientWidth);
      let H = Math.max(1, mount.clientHeight);
      let narrow = W < narrowBreakpoint;
      let panelH = 0;
      const renderer = createRenderer({ antialias: true, alpha: false, canvas: mount });
      if (!renderer) return undefined;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(W, H, false);
      renderer.setClearColor(toColor(backgroundOf(wrapper), "#060b08"), 1);
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -100, 100);
      camera.position.z = 10;
      const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
      const sources: { tex: THREE.Texture | null; aspect: number }[] = items.map(() => ({ tex: null, aspect: 1.5 }));
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin("anonymous");
      let disposed = false;
      let loadedCount = 0;
      let errorCount = 0;

      const measurePanel = () => {
        let widest = 1.35;
        for (let i = 0; i < sources.length; i++) widest = Math.max(widest, sources[i].aspect);
        panelH = Math.min(H * panelHeight, (W * panelWidthMax) / widest);
      };
      measurePanel();

      const slotWidth = (index: number) => sources[index].aspect * panelH + panelGap;
      let offsets: number[] = [];
      let totalWidth = 0;
      const recomputeTotal = () => {
        offsets = [];
        let acc = 0;
        for (let i = 0; i < sources.length; i++) {
          offsets.push(acc);
          acc += slotWidth(i);
        }
        totalWidth = acc;
      };
      recomputeTotal();
      const slotCenter = (index: number) => offsets[index] + slotWidth(index) / 2 - panelGap / 2;
      const centerForIndex = (index: number) => {
        const loop = Math.floor(index / total);
        const s = ((index % total) + total) % total;
        return slotCenter(s) + loop * totalWidth;
      };
      const nearestIndex = (value: number) => {
        if (!totalWidth) return 0;
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < total; i++) {
          const center = slotCenter(i);
          const k = Math.round((value - center) / totalWidth);
          const dist = Math.abs(center + k * totalWidth - value);
          if (dist < bestDist) {
            bestDist = dist;
            best = i + k * total;
          }
        }
        return best;
      };
      const sourceIndex = (value: number) => ((nearestIndex(value) % total) + total) % total;

      let scroll = centerForIndex(0);
      let target = scroll;
      let userInteracted = false;
      let velocity = 0;
      let prevScroll = 0;
      let scrollEnergy = 0;
      let lastInput = performance.now();
      let snapped = false;
      let lastCenter = -1;

      items.forEach((item, i) => {
        loader.load(
          item.image,
          (tex) => {
            if (disposed) {
              tex.dispose();
              return;
            }
            const img = tex.image as HTMLImageElement;
            if (!img.naturalWidth || !img.naturalHeight) return;
            sources[i].aspect = Math.min(1.85, Math.max(0.85, img.naturalWidth / img.naturalHeight));
            measurePanel();
            const cap = panelH * Math.min(window.devicePixelRatio || 1, 2) * textureDetail;
            tex.image = roundCanvasImage(img, cap) as HTMLImageElement;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.generateMipmaps = true;
            tex.anisotropy = maxAnisotropy;
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.needsUpdate = true;
            sources[i].tex = tex;
            loadedCount += 1;
            recomputeTotal();
            if (!userInteracted) {
              scroll = centerForIndex(0);
              target = scroll;
            }
          },
          undefined,
          () => {
            if (disposed) return;
            errorCount += 1;
            if (loadedCount === 0 && errorCount >= Math.min(items.length, 3)) {
              setTextureFailed(true);
            }
          },
        );
      });

      const panelGeometry = new THREE.PlaneGeometry(1, 1);
      const pool: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; srcIndex: number; bound: boolean }[] = [];
      for (let r = 0; r < repeats; r++) {
        for (let i = 0; i < total; i++) {
          const mat = new THREE.MeshBasicMaterial({ color: 0xe9ebe4, transparent: true });
          const mesh = new THREE.Mesh(panelGeometry, mat);
          mesh.visible = false;
          scene.add(mesh);
          pool.push({ mesh, mat, srcIndex: i, bound: false });
        }
      }

      const dpr = renderer.getPixelRatio() || 1;
      const bufferW = () => Math.max(1, Math.round(W * dpr));
      const bufferH = () => Math.max(1, Math.round(H * dpr));
      const wideW = () => bufferW() + 2 * Math.ceil(bufferW() * sideRoom);
      const rt = new THREE.WebGLRenderTarget(wideW(), bufferH());
      const widenCamera = () => {
        const reach = (W / 2) * (wideW() / bufferW());
        camera.left = -reach;
        camera.right = reach;
        camera.top = H / 2;
        camera.bottom = -H / 2;
        camera.updateProjectionMatrix();
      };
      widenCamera();
      const lensScene = new THREE.Scene();
      const lensCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const ringColor = lensColor ?? (getComputedStyle(wrapper).getPropertyValue("--color-secondary").trim() || "#c5f4a4");
      const lensUniforms = {
        uTex: { value: rt.texture },
        uInner: { value: bufferW() / wideW() },
        uCenter: { value: new THREE.Vector2(0.5, 0.5) },
        uSizeX: { value: (narrow ? lensWidthNarrow : lensWidth) * (W / H) },
        uSizeY: { value: (narrow ? lensHeightNarrow : lensHeight) * (W / H) },
        uRotation: { value: ((narrow ? lensRotationNarrow : lensRotation) * Math.PI) / 180 },
        uAspect: { value: W / H },
        uZoom: { value: 0.34 },
        uDispersion: { value: 9 },
        uGlow: { value: 4.5 },
        uWhiteGlow: { value: 0.12 },
        uNovaSize: { value: 12 },
        uBlueRing: { value: 0.9 },
        uRingRadius: { value: 0.49 },
        uRingWidth: { value: 0.011 },
        uShimmer: { value: 1 },
        uShimmerFreq: { value: 10 },
        uShimmerSpeed: { value: 2.8 },
        uShimmerDepth: { value: 0.14 },
        uTime: { value: 0 },
        uRimStart: { value: 0.58 },
        uRimTangential: { value: 0.28 },
        uRimFreq1: { value: 2 },
        uRimFreq2: { value: 1 },
        uBlueColor: { value: toColor(ringColor, "#c5f4a4") },
        uRimLine: { value: 0.85 },
        uRimLinePos: { value: 0.488 },
        uRimLineWidth: { value: 0.003 },
        uVignette: { value: 0 },
        uVignetteSize: { value: 0.3 },
        uSamples: { value: 16 },
      };
      const lensMat = new THREE.ShaderMaterial({ uniforms: lensUniforms, vertexShader, fragmentShader });
      const lensQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), lensMat);
      lensScene.add(lensQuad);

      const applyLook = () => {
        renderer.setClearColor(toColor(backgroundOf(wrapper), "#060b08"), 1);
        const current = sourceIndex(scroll);
        measurePanel();
        recomputeTotal();
        scroll = centerForIndex(current);
        target = scroll;
        lensUniforms.uAspect.value = W / H;
        lensUniforms.uSizeX.value = (narrow ? lensWidthNarrow : lensWidth) * (W / H);
        lensUniforms.uSizeY.value = (narrow ? lensHeightNarrow : lensHeight) * (W / H);
        lensUniforms.uRotation.value = ((narrow ? lensRotationNarrow : lensRotation) * Math.PI) / 180;
      };

      type PanelRect = { left: number; right: number; top: number; bottom: number; poolIdx: number; srcIndex: number; centerX: number };
      let panelRects: PanelRect[] = [];
      let centeredPanel: { srcIndex: number; poolIdx: number } | null = null;
      const layout = (nowSec: number) => {
        panelRects = [];
        centeredPanel = null;
        let centeredDist = Infinity;
        const half = W * (0.5 + sideRoom);
        pool.forEach((p, poolIdx) => {
          const rep = Math.floor(poolIdx / total);
          const i = p.srcIndex;
          const src = sources[i];
          let x = slotCenter(i) - scroll;
          x = ((x % totalWidth) + totalWidth) % totalWidth;
          x += (rep - Math.floor(repeats / 2)) * totalWidth;
          if (x > half + totalWidth) x -= totalWidth * repeats;
          const centerX = x;
          if (Math.abs(centerX) > half + slotWidth(i)) {
            p.mesh.visible = false;
            return;
          }
          const shrink = 1 - 0.16 * scrollEnergy;
          const h = panelH * shrink;
          const w = src.aspect * panelH * shrink;
          if (src.tex && !p.bound) {
            p.mat.map = src.tex;
            p.mat.color.set(0xffffff);
            p.mat.needsUpdate = true;
            p.bound = true;
          }
          // Smooth continuous floating motion on every photo panel
          const floatY = Math.sin(nowSec * 1.15 + i * 0.9) * (panelH * 0.032);
          const floatTilt = Math.sin(nowSec * 0.72 + i * 1.25) * 0.009;
          p.mesh.visible = true;
          p.mesh.position.set(centerX, floatY, 0);
          p.mesh.rotation.z = floatTilt;
          p.mesh.scale.set(w, h, 1);
          const sx = centerX + W / 2;
          const sy = H / 2 - floatY;
          panelRects.push({ left: sx - w / 2, right: sx + w / 2, top: sy - h / 2, bottom: sy + h / 2, poolIdx, srcIndex: i, centerX });
          if (Math.abs(centerX) < centeredDist) {
            centeredDist = Math.abs(centerX);
            centeredPanel = { srcIndex: i, poolIdx };
          }
        });
      };

      const el = mount;
      el.style.touchAction = wheel === "all" ? "none" : "pan-y";
      const rectOf = (px: number, py: number) => {
        const bounds = el.getBoundingClientRect();
        const x = px - bounds.left;
        const y = py - bounds.top;
        for (let i = 0; i < panelRects.length; i++) {
          const r = panelRects[i];
          if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return r;
        }
        return null;
      };

      let dragging = false;
      let dragPointerId: number | null = null;
      let dragLastX = 0;
      let dragDist = 0;
      let dragVel = 0;
      let dragMoveT = 0;
      let suppressClick = false;
      let dragPointerType = "mouse";
      let lastPointerX = NaN;
      let lastPointerY = NaN;
      let pointerInside = false;
      let lastPointerType = "mouse";
      const setHover = (on: boolean) => {
        el.style.cursor = dragging ? "grabbing" : on ? "grab" : "";
      };
      const refreshHover = () => {
        if (!pointerInside || lastPointerType !== "mouse") return;
        if (!Number.isFinite(lastPointerX)) return;
        setHover(rectOf(lastPointerX, lastPointerY) !== null);
      };
      const onWheel = (e: WheelEvent) => {
        if (wheel === "off") return;
        const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
        if (wheel === "horizontal" && !sideways) return;
        e.preventDefault();
        userInteracted = true;
        target += (sideways ? e.deltaX : e.deltaY) * wheelSpeed;
        lastInput = performance.now();
        snapped = false;
      };
      const onPointerDown = (e: PointerEvent) => {
        suppressClick = false;
        if (dragging) return;
        if (e.button !== 0 && e.pointerType === "mouse") return;
        dragging = true;
        dragPointerId = e.pointerId;
        dragPointerType = e.pointerType || "mouse";
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          dragPointerId = e.pointerId;
        }
        dragLastX = e.clientX;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        dragDist = 0;
        dragVel = 0;
        dragMoveT = performance.now();
        setHover(false);
        velocity = 0;
        userInteracted = true;
        snapped = false;
        lastInput = dragMoveT;
      };
      const onPointerMove = (e: PointerEvent) => {
        if (dragging && e.pointerId === dragPointerId) {
          const sens = dragPointerType === "mouse" ? dragSpeed : touchSpeed;
          const dx = e.clientX - dragLastX;
          dragLastX = e.clientX;
          dragDist += Math.abs(dx);
          target -= dx * sens;
          dragVel = dragVel * 0.6 + -dx * sens * 0.4;
          dragMoveT = performance.now();
          lastInput = dragMoveT;
          snapped = false;
        }
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        lastPointerType = e.pointerType || "mouse";
        pointerInside = true;
        if (e.pointerType !== "mouse") return;
        setHover(rectOf(e.clientX, e.clientY) !== null);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (!dragging) return;
        if (dragPointerId !== null && e.pointerId !== dragPointerId) return;
        dragging = false;
        if (dragPointerId !== null) {
          if (el.hasPointerCapture(dragPointerId)) el.releasePointerCapture(dragPointerId);
          dragPointerId = null;
        }
        velocity = performance.now() - dragMoveT > flickIdle ? 0 : dragVel;
        dragVel = 0;
        lastInput = performance.now();
        snapped = false;
        suppressClick = dragDist > (dragPointerType === "mouse" ? clickSlop : touchClickSlop);
        if (dragPointerType === "mouse") setHover(rectOf(lastPointerX, lastPointerY) !== null);
        else setHover(false);
      };
      const onEnter = (e: PointerEvent) => {
        pointerInside = true;
        lastPointerType = e.pointerType || "mouse";
      };
      const onLeave = () => {
        pointerInside = false;
        setHover(false);
      };
      const followLink = (srcIndex: number, e: MouseEvent) => {
        const node = itemRefs.current[srcIndex];
        if (!(node instanceof HTMLAnchorElement) || !node.href) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || node.target === "_blank") {
          window.open(node.href, node.target || "_blank", "noopener");
          return;
        }
        node.click();
      };
      const onClick = (e: MouseEvent) => {
        if (suppressClick) {
          suppressClick = false;
          return;
        }
        const hit = rectOf(e.clientX, e.clientY);
        if (!hit) return;
        if (centeredPanel && hit.poolIdx === centeredPanel.poolIdx) {
          followLink(hit.srcIndex, e);
          return;
        }
        userInteracted = true;
        velocity = 0;
        target = centerForIndex(nearestIndex(scroll + hit.centerX));
        snapped = true;
        setHover(false);
      };

      goRef.current = (step) => {
        userInteracted = true;
        velocity = 0;
        target = centerForIndex(nearestIndex(target) + step);
        snapped = true;
      };

      jumpRef.current = (index) => {
        userInteracted = true;
        velocity = 0;
        const curr = nearestIndex(target);
        const mod = ((curr % total) + total) % total;
        let diff = index - mod;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        target = centerForIndex(curr + diff);
        snapped = true;
      };

      el.addEventListener("wheel", onWheel, { passive: false });
      el.addEventListener("pointerdown", onPointerDown);
      el.addEventListener("pointermove", onPointerMove);
      el.addEventListener("pointerup", onPointerUp);
      el.addEventListener("pointercancel", onPointerUp);
      el.addEventListener("pointerenter", onEnter);
      el.addEventListener("pointerleave", onLeave);
      el.addEventListener("click", onClick);

      let raf = 0;
      let visible = true;
      const tick = () => {
        const nowMs = performance.now();
        const nowSec = nowMs * 0.001;
        if (!dragging) {
          target += velocity;
          velocity *= friction;
          if (Math.abs(velocity) < 0.05) velocity = 0;
          if (!snapped && nowMs - lastInput > snapIdle) {
            target = centerForIndex(nearestIndex(scroll));
            snapped = true;
          }
        }
        const follow = dragging && dragPointerType !== "mouse" ? touchEase : snapped ? snapEase : followEase;
        scroll += (target - scroll) * follow;
        const ci = sourceIndex(scroll);
        if (ci !== lastCenter) {
          lastCenter = ci;
          setActive(ci);
        }
        const rawSpeed = scroll - prevScroll;
        prevScroll = scroll;
        const norm = Math.min(1, Math.abs(rawSpeed) / Math.max(1, shrinkMax));
        const k = norm > scrollEnergy ? shrinkAttack : shrinkDecay;
        scrollEnergy += (norm - scrollEnergy) * k;
        layout(nowSec);
        refreshHover();
        lensUniforms.uTime.value = nowSec;
        renderer.setRenderTarget(rt);
        renderer.render(scene, camera);
        renderer.setRenderTarget(null);
        renderer.render(lensScene, lensCam);
        raf = visible ? requestAnimationFrame(tick) : 0;
      };

      const viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) tick();
      });
      viewObserver.observe(mount);

      const onResize = () => {
        const nextW = mount.clientWidth;
        const nextH = mount.clientHeight;
        if (!nextW || !nextH) return;
        W = nextW;
        H = nextH;
        renderer.setSize(W, H, false);
        widenCamera();
        rt.setSize(wideW(), bufferH());
        lensUniforms.uInner.value = bufferW() / wideW();
        narrow = W < narrowBreakpoint;
        applyLook();
      };
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(mount);
      setCanvasOn(true);
      tick();

      return () => {
        disposed = true;
        cancelAnimationFrame(raf);
        resizeObserver.disconnect();
        viewObserver.disconnect();
        el.removeEventListener("wheel", onWheel);
        el.removeEventListener("pointerdown", onPointerDown);
        el.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerup", onPointerUp);
        el.removeEventListener("pointercancel", onPointerUp);
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("click", onClick);
        el.style.cursor = "";
        releaseRenderer(renderer);
        rt.dispose();
        lensQuad.geometry.dispose();
        lensMat.dispose();
        panelGeometry.dispose();
        pool.forEach((p) => p.mat.dispose());
        sources.forEach((s) => s.tex?.dispose());
        setCanvasOn(false);
      };
    };

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => setup());
    return () => mm.revert();
  }, [items, wheel, lensColor, textureFailed]);

  const current = items[active] ?? items[0];

  const handleStep = (step: number) => {
    if (canvasOn) {
      goRef.current(step);
    } else {
      setActive((prev) => (prev + step + items.length) % items.length);
    }
  };

  const handleJump = (index: number) => {
    if (canvasOn) {
      jumpRef.current(index);
    } else {
      setActive(index);
    }
  };

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section
      ref={sectionRef}
      aria-label={label || title}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") handleStep(-1);
        if (e.key === "ArrowRight") handleStep(1);
      }}
      className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            {label && (
              <motion.div {...rise(0)} className="liquid-glass inline-flex items-center rounded-full px-3.5 py-1.5 text-[length:var(--text-small)] font-semibold text-secondary">
                <p>{label}</p>
              </motion.div>
            )}
            <MutedAccentTitle text={title} muted={mutedTitle} as="h2" className="mt-5 max-w-[18ch] text-[length:var(--text-h1)]" />
          </div>
          {description && (
            <div className="min-w-0">
              <motion.p {...rise(0.12)} className="text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
                {description}
              </motion.p>
            </div>
          )}
        </div>
      </div>

      {/* Full-bleed floating Liquid Glass Carousel stage */}
      <div
        ref={stageRef}
        className="relative mt-[clamp(2rem,4vw,3.5rem)] h-[clamp(24rem,56svh,38rem)] w-full overflow-hidden bg-background"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn(
            "absolute inset-0 block size-full select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]",
            (!canvasOn || textureFailed) && "invisible pointer-events-none",
          )}
        />

        {/* Crisp DOM fallback & accessibility items (floating card when WebGL is off or image CORS fails) */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center px-[var(--gutter)]",
            canvasOn && !textureFailed && "sr-only pointer-events-none",
          )}
        >
          {current && (!canvasOn || textureFailed) && (
            <motion.div
              key={`fallback-${active}`}
              initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={
                reduce
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 1, scale: 1, y: [0, -10, 0], rotate: [-0.4, 0.4, -0.4] }
              }
              transition={
                reduce
                  ? { duration: 0.3 }
                  : {
                      opacity: { duration: 0.45, ease },
                      scale: { duration: 0.45, ease },
                      y: { duration: 5.4, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 6.4, repeat: Infinity, ease: "easeInOut" },
                    }
              }
              className="relative h-[86%] w-full max-w-[60rem] overflow-hidden rounded-[var(--radius-card)] border border-white/60 shadow-[0_28px_60px_-20px_rgba(20,40,32,0.38)]"
            >
              <img
                src={current.image}
                alt={current.alt ?? current.title}
                draggable={false}
                className="size-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-deep/55 via-deep/15 to-transparent"
              />
            </motion.div>
          )}
          <div className="sr-only">
            {items.map((item, i) => (
              <div
                key={`${item.title}-${i}`}
                ref={(node) => {
                  itemRefs.current[i] = node;
                }}
              >
                <p>{item.title}</p>
                {item.subtitle && <p>{item.subtitle}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Left-side floating liquid glass industry word badge in front of each assigned photo */}
        {current && (
          <div
            aria-live="polite"
            className="pointer-events-none absolute bottom-3 left-3 z-20 flex items-end pr-3 sm:inset-y-0 sm:bottom-auto sm:left-[max(1rem,calc(50%-min(44vw,26rem)))] sm:items-center sm:pr-4"
          >
            <motion.div
              animate={
                reduce
                  ? undefined
                  : {
                      y: [0, -11, 0],
                      x: [0, 5, 0],
                      rotate: [-0.55, 0.55, -0.55],
                    }
              }
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="relative will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active}-${current.title}`}
                  initial={reduce ? false : { opacity: 0, x: -18, y: 10, scale: 0.94, filter: "blur(8px)" }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: 16, y: -8, scale: 0.95, filter: "blur(8px)" }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="liquid-glass-dark relative max-w-[min(14rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/30 px-3.5 py-2.5 text-start text-white shadow-[0_24px_56px_-14px_rgba(8,18,14,0.62),inset_0_1px_1px_rgba(255,255,255,0.42)] sm:max-w-[clamp(15rem,24vw,22rem)] sm:rounded-[1.5rem] sm:px-6 sm:py-5"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/18 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-8 -top-8 size-24 rounded-full bg-secondary/22 blur-2xl"
                  />
                  <div className="relative z-10 flex items-center gap-2 sm:gap-2.5">
                    <span className="size-1.5 shrink-0 rounded-full bg-secondary shadow-[0_0_10px_rgba(197,244,164,0.9)] sm:size-2" aria-hidden="true" />
                    <p dir="ltr" className="text-[11px] font-semibold tabular-nums text-secondary sm:text-[length:var(--text-label)]">
                      {`${String(active + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`}
                    </p>
                  </div>
                  <h3 className="relative z-10 mt-1 text-[1rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-white [overflow-wrap:anywhere] sm:mt-2.5 sm:text-[clamp(1.25rem,1.9vw,1.75rem)]">
                    {current.title}
                  </h3>
                  {current.subtitle && (
                    <p className="relative z-10 mt-0.5 text-[11px] leading-[1.35] text-white/80 sm:mt-1.5 sm:text-[length:var(--text-small)] sm:leading-[1.45]">
                      {current.subtitle}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </div>

      {/* Magnetic navigation controls & dots */}
      <div className="mx-auto mt-6 flex w-[var(--container)] flex-wrap items-center justify-center gap-4 sm:gap-6">
        <ButtonMagnetic
          type="button"
          ariaLabel={prevLabel}
          onClick={() => handleStep(-1)}
          className="liquid-glass inline-flex size-12 items-center justify-center rounded-full text-foreground transition-colors hover:border-secondary/50 hover:text-secondary"
        >
          <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className="size-4 -scale-x-100 rtl:scale-x-100">
            <path d="M2 9h13M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </ButtonMagnetic>

        <div className="liquid-glass flex items-center gap-2 rounded-full px-4 py-2.5">
          {items.map((item, index) => {
            const isActive = index === active;
            return (
              <button
                key={`${item.title}-dot-${index}`}
                type="button"
                aria-label={`${index + 1}: ${item.title}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => handleJump(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 cursor-pointer",
                  isActive ? "w-7 bg-secondary" : "w-2 bg-foreground/25 hover:bg-foreground/55",
                )}
              />
            );
          })}
        </div>

        <ButtonMagnetic
          type="button"
          ariaLabel={nextLabel}
          onClick={() => handleStep(1)}
          className="inline-flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_24px_-8px_rgba(197,244,164,0.45)] transition-opacity hover:opacity-90"
        >
          <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className="size-4 rtl:-scale-x-100">
            <path d="M2 9h13M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </ButtonMagnetic>
      </div>
    </section>
  );
};

export default LiquidGlassCarousel;
