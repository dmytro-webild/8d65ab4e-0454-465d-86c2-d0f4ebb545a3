import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import ModelErrorBoundary from "@/components/kit/ModelErrorBoundary";
import { canUseWebGL } from "@/components/kit/webgl";

export type CanMotif = "matcha" | "guava" | "berry" | "citrus";

export interface CafeCanFlavour {
  id: string;
  brand: string;
  name: string;
  subtitle: string;
  volume: string;
  badge: string;
  kcal: string;
  sugar: string;
  motif: CanMotif;
  baseHex: string;
  gradientTop: string;
  gradientMid: string;
  gradientBottom: string;
  accentHex: string;
  popHex: string;
  inkHex: string;
  tabTint: string;
  glowRgba: string;
}

const CAN_RADIUS = 1.12;
const CAN_HEIGHT = 4.18;
const BODY_LO = 0.34;
const BODY_HI = 3.58;

const seededRandom = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

function buildCanProfile(r: number, h: number): THREE.Vector2[] {
  const raw: [number, number][] = [
    [0, 0.28],
    [r * 0.44, 0.25],
    [r * 0.6, 0.17],
    [r * 0.71, 0.06],
    [r * 0.75, 0.0],
    [r * 0.81, 0.03],
    [r * 0.91, 0.17],
    [r * 0.985, 0.29],
    [r, 0.38],
    [r, h - 0.62],
    [r * 0.985, h - 0.45],
    [r * 0.93, h - 0.29],
    [r * 0.855, h - 0.16],
    [r * 0.825, h - 0.075],
    [r * 0.855, h - 0.02],
    [r * 0.835, h],
    [r * 0.795, h - 0.015],
    [r * 0.785, h - 0.095],
    [r * 0.735, h - 0.145],
    [0, h - 0.145],
  ];
  return raw.map(([x, y]) => new THREE.Vector2(x, y));
}

function createPullTabGeometry(h: number): { tab: THREE.BufferGeometry; rivet: THREE.BufferGeometry; mouth: THREE.BufferGeometry } {
  const shape = new THREE.Shape();
  const w = 0.72;
  const d = 0.42;
  const cr = 0.19;
  shape.moveTo(-w / 2 + cr, -d / 2);
  shape.lineTo(w / 2 - cr, -d / 2);
  shape.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + cr);
  shape.lineTo(w / 2, d / 2 - cr);
  shape.quadraticCurveTo(w / 2, d / 2, w / 2 - cr, d / 2);
  shape.lineTo(-w / 2 + cr, d / 2);
  shape.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - cr);
  shape.lineTo(-w / 2, -d / 2 + cr);
  shape.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + cr, -d / 2);

  const hole = new THREE.Path();
  hole.absellipse(0.16, 0, 0.11, 0.115, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const extruded = new THREE.ExtrudeGeometry(shape, {
    depth: 0.026,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 16,
  });
  extruded.rotateX(-Math.PI / 2);
  extruded.translate(0.12, h - 0.09, 0);

  const ringPts = shape.getSpacedPoints(32).slice(0, -1).map((q) => new THREE.Vector3(q.x + 0.12, h - 0.068, -q.y));
  const curl = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ringPts, true), 48, 0.014, 8, true);

  const tabMerged = mergeGeometries([extruded.toNonIndexed(), curl.toNonIndexed()]);
  extruded.dispose();
  curl.dispose();
  if (!tabMerged) {
    throw new Error("Failed to merge pull-tab geometry");
  }

  const rivet = new THREE.CylinderGeometry(0.08, 0.095, 0.075, 20);
  rivet.translate(-0.02, h - 0.11, 0);

  const mouthShape = new THREE.Shape();
  const mw = 0.5;
  const md = 0.37;
  const mcr = 0.17;
  mouthShape.moveTo(-mw / 2 + mcr, -md / 2);
  mouthShape.lineTo(mw / 2 - mcr, -md / 2);
  mouthShape.quadraticCurveTo(mw / 2, -md / 2, mw / 2, -md / 2 + mcr);
  mouthShape.lineTo(mw / 2, md / 2 - mcr);
  mouthShape.quadraticCurveTo(mw / 2, md / 2, mw / 2 - mcr, md / 2);
  mouthShape.lineTo(-mw / 2 + mcr, md / 2);
  mouthShape.quadraticCurveTo(-mw / 2, md / 2, -mw / 2, md / 2 - mcr);
  mouthShape.lineTo(-mw / 2, -md / 2 + mcr);
  mouthShape.quadraticCurveTo(-mw / 2, -md / 2, -mw / 2 + mcr, -md / 2);

  const mouth = new THREE.ExtrudeGeometry(mouthShape, {
    depth: 0.012,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 2,
    curveSegments: 16,
  });
  mouth.rotateX(-Math.PI / 2);
  mouth.translate(-0.34, h - 0.145, 0);

  return { tab: tabMerged, rivet, mouth };
}

function drawSparkle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r : r * 0.28;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawMotifPattern(ctx: CanvasRenderingContext2D, flavour: CafeCanFlavour, w: number, h: number) {
  ctx.save();

  // Playful organic waves across bottom & upper edge
  ctx.fillStyle = flavour.popHex;
  ctx.globalAlpha = 0.32;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 24) {
    const y = h * 0.68 + Math.sin((x / w) * Math.PI * 4) * h * 0.055 + Math.cos((x / w) * Math.PI * 8) * h * 0.018;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = flavour.accentHex;
  ctx.globalAlpha = 0.2;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 24) {
    const y = h * 0.8 + Math.sin((x / w) * Math.PI * 6 + 1.2) * h * 0.045;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Soft pastel floating orbs & bubbles
  const rand = seededRandom(flavour.id.length * 91 + flavour.motif.charCodeAt(0) * 17);
  for (let i = 0; i < 24; i++) {
    const cx = rand() * w;
    const cy = h * (0.14 + rand() * 0.72);
    const rr = 14 + rand() * 44;
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? flavour.popHex : "#ffffff";
    ctx.globalAlpha = 0.14 + rand() * 0.14;
    ctx.fill();
  }

  // Motif-specific playful botanicals
  const spots = [0.14, 0.36, 0.64, 0.86];
  spots.forEach((sx, idx) => {
    const cx = sx * w;
    const cy = h * (idx % 2 === 0 ? 0.28 : 0.72);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((idx % 2 === 0 ? 1 : -1) * 0.26);
    ctx.globalAlpha = 0.85;

    if (flavour.motif === "matcha") {
      // Botanical leaf pair + yuzu wheel
      ctx.fillStyle = flavour.accentHex;
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.ellipse(-28, -10, 44, 22, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(24, 14, 38, 18, 0.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.92;
      ctx.fillStyle = flavour.popHex;
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = flavour.inkHex;
      ctx.beginPath();
      ctx.arc(0, 0, 29, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = flavour.accentHex;
      for (let s = 0; s < 6; s++) {
        ctx.beginPath();
        const a0 = (s * Math.PI) / 3 + 0.1;
        const a1 = a0 + Math.PI / 3 - 0.2;
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 24, a0, a1);
        ctx.closePath();
        ctx.fill();
      }
    } else if (flavour.motif === "guava") {
      // Pink guava slice with playful seeds
      ctx.fillStyle = flavour.popHex;
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = flavour.inkHex;
      ctx.beginPath();
      ctx.arc(0, 0, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = flavour.accentHex;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff9f5";
      for (let s = 0; s < 8; s++) {
        const a = (s * Math.PI) / 4;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 14, Math.sin(a) * 14, 3.2, 5.2, a, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (flavour.motif === "berry") {
      // Cluster of calm lavender berries + tiny sprig
      const offsets: [number, number, number][] = [
        [-22, 6, 22],
        [20, 12, 20],
        [0, -16, 24],
      ];
      offsets.forEach(([ox, oy, rr]) => {
        ctx.fillStyle = flavour.accentHex;
        ctx.beginPath();
        ctx.arc(ox, oy, rr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = flavour.popHex;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.arc(ox - rr * 0.28, oy - rr * 0.28, rr * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.9;
      });
    } else {
      // Sunlit citrus slice
      ctx.fillStyle = flavour.accentHex;
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = flavour.inkHex;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = flavour.popHex;
      for (let s = 0; s < 8; s++) {
        ctx.beginPath();
        const a0 = (s * Math.PI) / 4 + 0.08;
        const a1 = a0 + Math.PI / 4 - 0.16;
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 29, a0, a1);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  });

  // Playful crisp sparkles
  ctx.globalAlpha = 0.9;
  drawSparkle(ctx, w * 0.22, h * 0.24, 18, "#ffffff");
  drawSparkle(ctx, w * 0.78, h * 0.22, 16, "#ffffff");
  drawSparkle(ctx, w * 0.43, h * 0.75, 13, flavour.inkHex);
  drawSparkle(ctx, w * 0.57, h * 0.23, 14, flavour.popHex);
  ctx.restore();
}

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function paintCanTextures(flavour: CafeCanFlavour): { map: THREE.CanvasTexture; metalMap: THREE.CanvasTexture; roughMap: THREE.CanvasTexture } {
  const W = 2048;
  const H = 1024;
  const yOf = (y: number) => H - (y / CAN_HEIGHT) * H;
  const topY = yOf(BODY_HI);
  const botY = yOf(BODY_LO);
  const labelH = botY - topY;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // Metallic brushed aluminium for exposed rim/neck/base
  ctx.fillStyle = "#d9dde2";
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, topY, W, labelH);
  ctx.clip();
  ctx.translate(0, topY);

  // Vivid-calm vertical botanical gradient
  const grad = ctx.createLinearGradient(0, 0, W * 0.25, labelH);
  grad.addColorStop(0, flavour.gradientTop);
  grad.addColorStop(0.52, flavour.gradientMid);
  grad.addColorStop(1, flavour.gradientBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, labelH);

  // Subtle horizontal wrap highlight
  const sheen = ctx.createLinearGradient(0, 0, W, 0);
  sheen.addColorStop(0, "rgba(255,255,255,0.12)");
  sheen.addColorStop(0.25, "rgba(255,255,255,0)");
  sheen.addColorStop(0.5, "rgba(255,255,255,0.12)");
  sheen.addColorStop(0.75, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(255,255,255,0.12)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, labelH);

  drawMotifPattern(ctx, flavour, W, labelH);

  // Front Panel Typography (centered at u = 0.25 and u = 0.75? Put main front at u = 0.5, back at u = 0 / 1)
  const frontX = W * 0.5;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Top playful pill badge
  const pillW = 290;
  const pillH = 54;
  drawRoundedRect(ctx, frontX - pillW / 2, labelH * 0.14 - pillH / 2, pillW, pillH, 27);
  ctx.fillStyle = flavour.accentHex;
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = '800 24px "Manrope", system-ui, sans-serif';
  ctx.fillText(flavour.badge.toUpperCase(), frontX, labelH * 0.14 + 1);

  // Big Brand Name
  ctx.fillStyle = flavour.inkHex;
  ctx.font = '800 148px "Manrope", system-ui, sans-serif';
  ctx.fillText(flavour.brand.toUpperCase(), frontX, labelH * 0.37);

  // Flavour Name Ribbon
  ctx.fillStyle = flavour.popHex;
  drawRoundedRect(ctx, frontX - 280, labelH * 0.515 - 40, 560, 80, 40);
  ctx.fill();
  ctx.fillStyle = flavour.accentHex;
  ctx.font = '800 42px "Manrope", system-ui, sans-serif';
  ctx.fillText(flavour.name, frontX, labelH * 0.515 + 2);

  // Subtitle on high-contrast frosted pill
  ctx.font = '700 28px "Manrope", system-ui, sans-serif';
  const subW = Math.max(360, ctx.measureText(flavour.subtitle).width + 56);
  const subH = 54;
  drawRoundedRect(ctx, frontX - subW / 2, labelH * 0.65 - subH / 2, subW, subH, 27);
  ctx.fillStyle = "rgba(255,255,255,0.84)";
  ctx.fill();
  ctx.fillStyle = flavour.accentHex;
  ctx.fillText(flavour.subtitle, frontX, labelH * 0.65 + 1);

  // Bottom Nutrition Chips on Front
  const chipSpecs = [flavour.kcal, flavour.sugar, flavour.volume];
  const chipGap = 152;
  chipSpecs.forEach((label, idx) => {
    const cx = frontX + (idx - 1) * chipGap;
    const cy = labelH * 0.84;
    drawRoundedRect(ctx, cx - 68, cy - 24, 136, 48, 24);
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.fill();
    ctx.strokeStyle = flavour.accentHex;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = flavour.accentHex;
    ctx.font = '800 22px "Manrope", system-ui, sans-serif';
    ctx.fillText(label, cx, cy + 1);
  });

  // Back Panel (splits cleanly at seam x = 0 / x = W)
  [0, W].forEach((bx) => {
    drawRoundedRect(ctx, bx - 165, labelH * 0.24, 330, labelH * 0.5, 28);
    ctx.fillStyle = "rgba(255,255,255,0.86)";
    ctx.fill();
    ctx.strokeStyle = flavour.accentHex;
    ctx.globalAlpha = 0.24;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = flavour.accentHex;
    ctx.font = '800 32px "Manrope", system-ui, sans-serif';
    ctx.fillText("COLD BREWED", bx, labelH * 0.34);
    ctx.font = '700 24px "Manrope", system-ui, sans-serif';
    ctx.fillText("Sparkling Botanical", bx, labelH * 0.42);
    ctx.fillText(flavour.kcal + " · " + flavour.sugar, bx, labelH * 0.49);

    // Crisp Barcode Strip
    drawRoundedRect(ctx, bx - 105, labelH * 0.56, 210, 96, 12);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    const barRand = seededRandom(42);
    ctx.fillStyle = "#18211c";
    for (let x = bx - 88; x < bx + 86; x += 6) {
      const bw = barRand() > 0.5 ? 4 : 2;
      ctx.fillRect(x, labelH * 0.585, bw, 56);
    }
  });

  // Subtle top & bottom shadow vignettes
  const edgeShade = ctx.createLinearGradient(0, 0, 0, labelH);
  edgeShade.addColorStop(0, "rgba(0,0,0,0.12)");
  edgeShade.addColorStop(0.08, "rgba(0,0,0,0)");
  edgeShade.addColorStop(0.92, "rgba(0,0,0,0)");
  edgeShade.addColorStop(1, "rgba(0,0,0,0.14)");
  ctx.fillStyle = edgeShade;
  ctx.fillRect(0, 0, W, labelH);

  ctx.restore();

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  // Metalness map: raw aluminium rims (high metalness) vs silky satin printed label (medium-low metalness)
  const metalCanvas = document.createElement("canvas");
  metalCanvas.width = 16;
  metalCanvas.height = H;
  const mc = metalCanvas.getContext("2d")!;
  mc.fillStyle = "#f2f2f2";
  mc.fillRect(0, 0, 16, H);
  mc.fillStyle = "#525252";
  mc.fillRect(0, topY, 16, labelH);
  const metalMap = new THREE.CanvasTexture(metalCanvas);

  // Roughness map: shiny aluminium rims vs crisp satin-gloss label
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = 16;
  roughCanvas.height = H;
  const rc = roughCanvas.getContext("2d")!;
  rc.fillStyle = "#363636";
  rc.fillRect(0, 0, 16, H);
  rc.fillStyle = "#545454";
  rc.fillRect(0, topY, 16, labelH);
  const roughMap = new THREE.CanvasTexture(roughCanvas);

  return { map, metalMap, roughMap };
}

function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={[0.72, 0.72, 0.75]} />
      <Lightformer form="rect" intensity={2.4} position={[0, 6, 1]} rotation-x={Math.PI / 2} scale={[9, 3, 1]} />
      <Lightformer form="rect" intensity={2.8} position={[-6, 0.5, 2]} rotation-y={Math.PI / 2} scale={[2, 9, 1]} />
      <Lightformer form="rect" intensity={2.6} position={[6, 0.5, 2]} rotation-y={-Math.PI / 2} scale={[2, 9, 1]} />
      <Lightformer form="rect" intensity={1.3} position={[0, 2.5, 8]} scale={[8, 1.4, 1]} />
      <Lightformer form="rect" intensity={0.9} position={[0, -2.5, 8]} scale={[8, 0.8, 1]} />
      <Lightformer form="rect" intensity={2.1} position={[-3, 2, -6]} scale={[2.5, 7, 1]} />
      <Lightformer form="rect" color={0xffffff} intensity={1.6} position={[4, -1, -6]} scale={[2.5, 5, 1]} />
      <Lightformer form="rect" color={0x3a3a40} intensity={0.8} position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[12, 6, 1]} />
    </Environment>
  );
}

interface CanMeshProps {
  flavour: CafeCanFlavour;
  reduce: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  spinKey: number;
}

function CanModel({ flavour, reduce, pointerRef, spinKey }: CanMeshProps) {
  const rootRef = useRef<THREE.Group>(null);
  const dropInstRef = useRef<THREE.InstancedMesh>(null);
  const spinBurstRef = useRef(0);
  const popScaleRef = useRef(1);
  const prevKeyRef = useRef(spinKey);

  // Static high-detail geometries (built once)
  const geometries = useMemo(() => {
    const body = new THREE.LatheGeometry(buildCanProfile(CAN_RADIUS, CAN_HEIGHT), 96);
    const pos = body.attributes.position;
    const uv = body.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setY(i, pos.getY(i) / CAN_HEIGHT);
    }
    uv.needsUpdate = true;
    const { tab, rivet, mouth } = createPullTabGeometry(CAN_HEIGHT);
    const dropGeo = new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2);
    return { body, tab, rivet, mouth, dropGeo };
  }, []);

  useEffect(() => {
    return () => {
      geometries.body.dispose();
      geometries.tab.dispose();
      geometries.rivet.dispose();
      geometries.mouth.dispose();
      geometries.dropGeo.dispose();
    };
  }, [geometries]);

  // Dynamic painted flavour textures (disposed when flavour switches)
  const textures = useMemo(() => paintCanTextures(flavour), [flavour]);
  useEffect(() => {
    return () => {
      textures.map.dispose();
      textures.metalMap.dispose();
      textures.roughMap.dispose();
    };
  }, [textures]);

  const materials = useMemo(() => {
    const bodyMat = new THREE.MeshPhysicalMaterial({
      name: "print",
      map: textures.map,
      metalnessMap: textures.metalMap,
      roughnessMap: textures.roughMap,
      metalness: 1,
      roughness: 1,
      clearcoat: 0.75,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.15,
    });
    const aluminiumMat = new THREE.MeshStandardMaterial({
      name: "aluminium",
      color: "#dfe3e8",
      metalness: 0.96,
      roughness: 0.22,
    });
    const tabMat = new THREE.MeshStandardMaterial({
      name: "aluminium-tab",
      color: flavour.tabTint,
      metalness: 0.92,
      roughness: 0.2,
    });
    const dropletMat = new THREE.MeshPhysicalMaterial({
      name: "water",
      color: "#ffffff",
      roughness: 0.04,
      metalness: 0.05,
      transparent: true,
      opacity: 0.42,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      envMapIntensity: 1.8,
      depthWrite: false,
    });
    return { bodyMat, aluminiumMat, tabMat, dropletMat };
  }, [textures, flavour.tabTint]);

  useEffect(() => {
    return () => {
      materials.bodyMat.dispose();
      materials.aluminiumMat.dispose();
      materials.tabMat.dispose();
      materials.dropletMat.dispose();
    };
  }, [materials]);

  // Populate condensation droplet matrices once
  const dropCount = 135;
  useEffect(() => {
    const mesh = dropInstRef.current;
    if (!mesh) return;
    const rand = seededRandom(77);
    const dummy = new THREE.Object3D();
    const up = new THREE.Vector3(0, 1, 0);
    const normal = new THREE.Vector3();
    for (let i = 0; i < dropCount; i++) {
      const a = rand() * Math.PI * 2;
      const y = BODY_LO + 0.22 + rand() * (BODY_HI - BODY_LO - 0.44);
      const r = 0.016 + Math.pow(rand(), 2.2) * 0.042;
      normal.set(Math.cos(a), 0, Math.sin(a));
      dummy.position.set(normal.x * (CAN_RADIUS + 0.002), y, normal.z * (CAN_RADIUS + 0.002));
      dummy.quaternion.setFromUnitVectors(up, normal);
      dummy.scale.set(r, r * 0.52, r * (1.05 + rand() * 0.35));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [geometries]);

  useEffect(() => {
    if (prevKeyRef.current !== spinKey) {
      prevKeyRef.current = spinKey;
      if (!reduce) {
        spinBurstRef.current = Math.PI * 2;
        popScaleRef.current = 0.86;
      }
    }
  }, [spinKey, reduce]);

  useFrame((state, delta) => {
    const g = rootRef.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (spinBurstRef.current > 0.001) {
      spinBurstRef.current = THREE.MathUtils.lerp(spinBurstRef.current, 0, 1 - Math.exp(-5.4 * dt));
    }
    popScaleRef.current = THREE.MathUtils.lerp(popScaleRef.current, 1, 1 - Math.exp(-8 * dt));

    const floatY = reduce ? 0 : Math.sin(t * 1.45) * 0.14;
    const gentleYaw = reduce ? Math.PI : Math.PI + Math.sin(t * 0.55) * 0.34;
    const tiltX = reduce ? 0.08 : 0.08 + pointerRef.current.y * 0.16 + Math.cos(t * 1.1) * 0.03;
    const tiltZ = reduce ? -0.1 : -0.1 - pointerRef.current.x * 0.12 + Math.sin(t * 0.9) * 0.04;

    g.position.set(0, floatY - CAN_HEIGHT * 0.5, 0);
    g.rotation.set(tiltX, gentleYaw + spinBurstRef.current + pointerRef.current.x * 0.42, tiltZ);
    g.scale.setScalar(popScaleRef.current);
  });

  return (
    <group ref={rootRef} name="cafe-can">
      <mesh name="body" geometry={geometries.body} material={materials.bodyMat} />
      <mesh name="tab" geometry={geometries.tab} material={materials.tabMat} />
      <mesh name="rivet" geometry={geometries.rivet} material={materials.aluminiumMat} />
      <mesh name="mouth" geometry={geometries.mouth} material={materials.aluminiumMat} />
      <instancedMesh
        ref={dropInstRef}
        args={[geometries.dropGeo, materials.dropletMat, dropCount]}
        name="condensation-drops"
      />
    </group>
  );
}

function CanFallback({ flavour }: { flavour: CafeCanFlavour }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        className="relative flex h-[19rem] w-[10.5rem] flex-col items-center justify-between overflow-hidden rounded-[2rem] border-4 border-white/80 p-5 text-center shadow-[0_28px_60px_-20px_rgba(20,40,32,0.35)]"
        style={{
          background: `linear-gradient(160deg, ${flavour.gradientTop}, ${flavour.gradientMid} 52%, ${flavour.gradientBottom})`,
          color: flavour.inkHex,
        }}
      >
        <div className="h-3 w-full rounded-full bg-white/55" />
        <div>
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white"
            style={{ backgroundColor: flavour.accentHex }}
          >
            {flavour.badge}
          </span>
          <p className="mt-3 text-3xl font-extrabold tracking-tight">{flavour.brand}</p>
          <p
            className="mt-2 rounded-full px-3 py-1 text-xs font-extrabold"
            style={{ backgroundColor: flavour.popHex, color: flavour.accentHex }}
          >
            {flavour.name}
          </p>
        </div>
        <div
          className="flex w-full items-center justify-between rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-extrabold"
          style={{ color: flavour.accentHex }}
        >
          <span>{flavour.kcal}</span>
          <span>{flavour.volume}</span>
        </div>
      </div>
    </div>
  );
}

export interface CafeCan3DProps {
  flavour: CafeCanFlavour;
  spinKey: number;
  reduce: boolean;
  className?: string;
}

export default function CafeCan3D({ flavour, spinKey, reduce, className = "" }: CafeCan3DProps) {
  const [failed, setFailed] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const webglOk = canUseWebGL() && !failed;

  if (!webglOk) {
    return (
      <div className={`relative ${className}`}>
        <CanFallback flavour={flavour} />
      </div>
    );
  }

  return (
    <div
      className={`relative select-none ${className}`}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        pointerRef.current.x = nx * 1.4;
        pointerRef.current.y = ny * 1.1;
      }}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
    >
      <ModelErrorBoundary fallback={<CanFallback flavour={flavour} />} onError={() => setFailed(true)}>
        <Canvas
          frameloop={reduce ? "demand" : "always"}
          dpr={[1, 2]}
          camera={{ position: [0, 0.08, 9.8], fov: 35, near: 0.1, far: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.06;
            gl.outputColorSpace = THREE.SRGBColorSpace;
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <StudioEnvironment />
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} color="#fffcf5" />
          <directionalLight position={[-4, 2, -4]} intensity={0.75} color={flavour.popHex} />
          <CanModel flavour={flavour} reduce={reduce} pointerRef={pointerRef} spinKey={spinKey} />
        </Canvas>
      </ModelErrorBoundary>
    </div>
  );
}
