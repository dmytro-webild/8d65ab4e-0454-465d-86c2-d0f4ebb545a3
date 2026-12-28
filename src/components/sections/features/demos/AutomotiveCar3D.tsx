import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import { localModelSrc } from "@/components/kit/localModelSrc";
import { canUseWebGL, createRenderer, releaseRenderer } from "@/components/kit/webgl";

type Vec = [number, number, number];

export type CarPaintOption = {
  id: string;
  color: string;
  metalness: number;
  roughness: number;
  carbon?: boolean;
};

export type Car3DSpec = {
  id: string;
  name: string;
  code: string;
  src: string;
  fallbackSrc: string;
  length: number;
  turn?: number;
  paintMaterial: string;
  wheels: string;
  tail?: string;
  defaultPaint: CarPaintOption;
  accentHex: string;
  topSpeed: number;
  downforce: number;
  engine: Vec;
  cockpit: Vec;
  fallbackImage: string;
  fallbackAlt: string;
};

export type CarCameraPoseId =
  | "hero"
  | "stats"
  | "aero1"
  | "aero2"
  | "aero3"
  | "part0"
  | "part1"
  | "part2"
  | "paint"
  | "versus";

type PoseConfig = {
  pos: Vec;
  tgt: Vec;
  fov: number;
  floor: number;
  aero: number;
  sweep: number;
  wind: number;
  part: number;
  spin: number;
};

const POSES: Record<CarCameraPoseId, PoseConfig> = {
  hero: { pos: [6.5, 1.32, 5.4], tgt: [0, 0.44, 0], fov: 30, floor: 1, aero: 0, sweep: 3, wind: 0, part: -1, spin: 0 },
  stats: { pos: [7.4, 0.72, 1.2], tgt: [0, 0.52, 0], fov: 28, floor: 1, aero: 0, sweep: 3, wind: 0, part: -1, spin: 0 },
  aero1: { pos: [4.2, 3.6, 5.8], tgt: [-0.35, 0.36, 0], fov: 31, floor: 0.75, aero: 1, sweep: 0.85, wind: 0.48, part: -1, spin: 0 },
  aero2: { pos: [1.4, 5.2, 4.9], tgt: [-0.3, 0.3, 0], fov: 32, floor: 0.7, aero: 1, sweep: -0.25, wind: 0.76, part: -1, spin: 0 },
  aero3: { pos: [-5.1, 2.75, 4.6], tgt: [-0.2, 0.42, 0], fov: 31, floor: 0.7, aero: 1, sweep: -2.4, wind: 1, part: -1, spin: 0 },
  part0: { pos: [3.35, 0.58, 2.85], tgt: [1.22, 0.38, 0.72], fov: 26, floor: 1, aero: 0, sweep: 3, wind: 0, part: 0, spin: 0 },
  part1: { pos: [-5.25, 1.78, 2.35], tgt: [-1.15, 0.72, 0], fov: 28, floor: 1, aero: 0, sweep: 3, wind: 0, part: 1, spin: 0 },
  part2: { pos: [2.1, 2.45, 2.2], tgt: [0.1, 0.82, 0.08], fov: 33, floor: 0.9, aero: 0, sweep: 3, wind: 0, part: 2, spin: 0 },
  paint: { pos: [5.4, 1.65, 5.8], tgt: [0, 0.44, 0], fov: 30, floor: 1, aero: 0, sweep: 3, wind: 0, part: -1, spin: 1 },
  versus: { pos: [0.8, 1.55, 8.2], tgt: [0, 0.52, 0], fov: 28, floor: 1, aero: 0, sweep: 3, wind: 0, part: -1, spin: 0 },
};

const WHEEL_R = 0.35;
const HM = { w: 256, h: 96, x: 3.6, z: 1.4 };
const TAIL_DARK = new THREE.Color(0x2a0306);
const TAIL_LIT = new THREE.Color(0xff1a24);

type Uniform<T> = { value: T };
type CarbonUniforms = {
  carbon: Uniform<number>;
  inv: Uniform<THREE.Matrix4>;
  sweepAmt: Uniform<number>;
  sweepX: Uniform<number>;
  bandMax: Uniform<number>;
};

type LoadedCar = {
  spec: Car3DSpec;
  holder: THREE.Group;
  wheels: THREE.Group[];
  paints: THREE.MeshPhysicalMaterial[];
  uniforms: CarbonUniforms[];
  overlay: THREE.Mesh[];
  tail: { mats: THREE.MeshStandardMaterial[]; glow: THREE.Sprite | null };
  tailOn: number;
  spin: number;
  lastX: number;
  usedFallback: boolean;
};

const createRadialTexture = (rgb: string, stops: [number, number][]) => {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  stops.forEach(([at, a]) => r.addColorStop(at, `rgba(${rgb},${a})`));
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
};

const MIRROR_VERT = `uniform mat4 textureMatrix; varying vec4 vR; varying vec2 vUv;
void main() { vUv = uv; vR = textureMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const MIRROR_FRAG = `uniform sampler2D tDiffuse; uniform float uOpacity; varying vec4 vR; varying vec2 vUv;
void main() {
  vec4 r = texture2DProj(tDiffuse, vR);
  float fade = 1.0 - smoothstep(.06, .42, length((vUv - .5) * vec2(1.0, 1.55)));
  gl_FragColor = vec4(r.rgb, r.a * fade * .32 * uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const LINE_VERT = `attribute float aU; attribute float aSeed; varying float vU; varying float vSeed;
void main() { vU = aU; vSeed = aSeed; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const LINE_FRAG = `uniform float uFlow; uniform float uLevel; uniform vec3 uColor; varying float vU; varying float vSeed;
void main() {
  float p = fract(vU * 5.0 + uFlow + vSeed);
  float pulse = smoothstep(.0, .05, p) * (1.0 - smoothstep(.05, .3, p));
  float edge = smoothstep(0.0, .1, vU) * (1.0 - smoothstep(.85, 1.0, vU));
  float a = (.22 + pulse * .9) * uLevel * edge * .85;
  gl_FragColor = vec4(mix(uColor, vec3(.02), pulse), a);
}`;

const HEIGHT_VERT = `varying float vY; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`;
const HEIGHT_FRAG = `varying float vY; void main() { gl_FragColor = vec4(clamp(vY / 2.0, 0.0, 1.0), 0.0, 0.0, 1.0); }`;

const PRESSURE_VERT = `varying vec3 vN; varying vec3 vW;
void main() { vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;

const PRESSURE_FRAG = `uniform float uAmount; uniform float uSweep; uniform float uBandMax; uniform vec3 uRed; varying vec3 vN; varying vec3 vW;
vec3 ramp(float t) {
  vec3 c = mix(vec3(.12, .13, .15), vec3(.8, .81, .83), smoothstep(.28, .56, t));
  return mix(c, uRed, smoothstep(.6, .92, t));
}
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  float p = clamp(.5 + n.x * .55 - max(n.y, 0.) * .32 * smoothstep(.15, 1.2, vW.y), 0., 1.);
  float shown = smoothstep(uSweep - .05, uSweep + .05, vW.x) * (1. - smoothstep(uBandMax - .05, uBandMax + .05, vW.x));
  float edge = (1. - smoothstep(0., .08, abs(vW.x - uSweep))) * step(.01, uAmount);
  float a = uAmount * shown * .88 * smoothstep(.54, .86, p);
  gl_FragColor = vec4(mix(ramp(p), uRed, edge * .55), max(a, edge * .68 * uAmount));
}`;

const CARBON_COMMON = `#include <common>
uniform float uCarbon, uSweepAmt, uSweepX, uBandMax; varying vec3 vCPos; varying vec3 vCNrm; varying float vCWorldX;
vec2 cfWeave(vec2 q) {
  vec2 p = q * 34.0, c = floor(p), f = fract(p);
  bool across = mod(c.x + c.y, 4.0) < 2.0;
  float t = across ? f.y : f.x, along = across ? f.x : f.y;
  float shade = (0.5 + 0.5 * sin(t * 3.14159)) * (0.9 + 0.1 * sin(along * 70.0));
  float aa = clamp(1.0 - length(fwidth(p)) * 1.1, 0.0, 1.0);
  return vec2(mix(0.55, shade, aa), mix(0.32, across ? 0.2 : 0.42, aa));
}`;

const CARBON_COLOR = `#include <color_fragment>
float cfAmt = max(uCarbon, uSweepAmt * smoothstep(uSweepX - .06, uSweepX + .06, vCWorldX) * (1. - smoothstep(uBandMax - .06, uBandMax + .06, vCWorldX)));
vec2 cfV = vec2(0.0);
if (cfAmt > 0.001) {
  vec3 cfN = abs(normalize(vCNrm)); cfN /= (cfN.x + cfN.y + cfN.z);
  cfV = cfWeave(vCPos.yz) * cfN.x + cfWeave(vCPos.xz) * cfN.y + cfWeave(vCPos.xy) * cfN.z;
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.003, 0.0034, 0.004), vec3(0.042, 0.044, 0.048), cfV.x * cfV.x), cfAmt);
}`;

const addCarbonShader = (mat: THREE.MeshPhysicalMaterial): CarbonUniforms => {
  const u: CarbonUniforms = {
    carbon: { value: 0 },
    inv: { value: new THREE.Matrix4() },
    sweepAmt: { value: 0 },
    sweepX: { value: 3 },
    bandMax: { value: 99 },
  };
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uCarbon = u.carbon;
    sh.uniforms.uCarInv = u.inv;
    sh.uniforms.uSweepAmt = u.sweepAmt;
    sh.uniforms.uSweepX = u.sweepX;
    sh.uniforms.uBandMax = u.bandMax;
    sh.vertexShader = sh.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
uniform mat4 uCarInv; varying vec3 vCPos; varying vec3 vCNrm; varying float vCWorldX;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
mat4 cfM = uCarInv * modelMatrix; vCPos = (cfM * vec4(position, 1.0)).xyz; vCNrm = normalize(mat3(cfM) * normal); vCWorldX = (modelMatrix * vec4(position, 1.0)).x;`,
      );
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", CARBON_COMMON)
      .replace("#include <color_fragment>", CARBON_COLOR)
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, cfV.y, cfAmt);`,
      )
      .replace(
        "#include <metalnessmap_fragment>",
        `#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.12, cfAmt);`,
      );
  };
  return u;
};

const toFloatAttr = (attr: THREE.BufferAttribute) => {
  if (attr.array instanceof Float32Array) return attr;
  const a = new Float32Array(attr.count * attr.itemSize);
  for (let i = 0; i < attr.count; i++) {
    for (let k = 0; k < attr.itemSize; k++) a[i * attr.itemSize + k] = attr.getComponent(i, k);
  }
  return new THREE.BufferAttribute(a, attr.itemSize);
};

const rigWheels = (holder: THREE.Group, car: THREE.Object3D, test: RegExp) => {
  holder.updateMatrixWorld(true);
  const inv = holder.matrixWorld.clone().invert();
  const parts: THREE.Mesh[] = [];
  car.traverse((o) => {
    if (!(o as THREE.Mesh).isMesh) return;
    let hit = false;
    let cal = false;
    for (let p: THREE.Object3D | null = o; p && p !== car; p = p.parent) {
      if (test.test(p.name)) hit = true;
      if (/caliper/i.test(p.name)) cal = true;
    }
    if (hit && !cal) parts.push(o as THREE.Mesh);
  });
  if (!parts.length) return [];
  const box = new THREE.Box3();
  parts.forEach((m) => box.expandByObject(m));
  const c = box.getCenter(new THREE.Vector3()).applyMatrix4(inv);
  const corners: THREE.Mesh[][] = [[], [], [], []];
  for (const m of parts) {
    const g = new THREE.BufferGeometry();
    for (const a of ["position", "normal", "uv"]) {
      const attr = m.geometry.getAttribute(a) as THREE.BufferAttribute | undefined;
      if (attr) g.setAttribute(a, toFloatAttr(attr));
    }
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
    const P = g.attributes.position;
    const idx = m.geometry.index ? Array.from(m.geometry.index.array) : Array.from({ length: P.count }, (_, i) => i);
    const quad: number[][] = [[], [], [], []];
    for (let t = 0; t < idx.length; t += 3) {
      const cx = (P.getX(idx[t]) + P.getX(idx[t + 1]) + P.getX(idx[t + 2])) / 3;
      const cz = (P.getZ(idx[t]) + P.getZ(idx[t + 1]) + P.getZ(idx[t + 2])) / 3;
      quad[(cx > c.x ? 0 : 2) + (cz > c.z ? 0 : 1)].push(idx[t], idx[t + 1], idx[t + 2]);
    }
    quad.forEach((q, k) => {
      if (!q.length) return;
      const gq = g.clone();
      gq.setIndex(q);
      corners[k].push(new THREE.Mesh(gq, m.material));
    });
    m.removeFromParent();
  }
  const v = new THREE.Vector3();
  return corners
    .filter((list) => list.length)
    .map((list) => {
      const b = new THREE.Box3();
      list.forEach((mesh) => {
        const P = mesh.geometry.attributes.position as THREE.BufferAttribute;
        const ix = mesh.geometry.index!.array;
        for (let k = 0; k < ix.length; k++) b.expandByPoint(v.fromBufferAttribute(P, ix[k]));
      });
      const centre = b.getCenter(new THREE.Vector3());
      const pivot = new THREE.Group();
      pivot.position.copy(centre);
      holder.add(pivot);
      list.forEach((mesh) => {
        mesh.geometry.translate(-centre.x, -centre.y, -centre.z);
        mesh.castShadow = true;
        pivot.add(mesh);
      });
      return pivot;
    });
};

export interface AutomotiveCar3DProps {
  cars: Car3DSpec[];
  activeCarIndex: number;
  pose: CarCameraPoseId;
  paint: CarPaintOption;
  hotspotLabel?: string;
  reduce: boolean;
  onAeroReadout?: (data: { speed: number; downforce: number }) => void;
  onThumbsReady?: (thumbs: string[]) => void;
  onCarSwapDone?: () => void;
  className?: string;
}

export default function AutomotiveCar3D({
  cars,
  activeCarIndex,
  pose,
  paint,
  hotspotLabel = "",
  reduce,
  onAeroReadout,
  onThumbsReady,
  onCarSwapDone,
  className = "",
}: AutomotiveCar3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  const [webglFailed, setWebglFailed] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [displayCode, setDisplayCode] = useState(cars[activeCarIndex]?.code ?? "");

  const liveRef = useRef({
    pose,
    paint,
    hotspotLabel,
    reduce,
    onAeroReadout,
    onThumbsReady,
    onCarSwapDone,
    cars,
  });

  useEffect(() => {
    liveRef.current = {
      pose,
      paint,
      hotspotLabel,
      reduce,
      onAeroReadout,
      onThumbsReady,
      onCarSwapDone,
      cars,
    };
  });

  const apiRef = useRef<{
    pick: (idx: number) => void;
    applyPaint: (p: CarPaintOption) => void;
  } | null>(null);

  useEffect(() => {
    if (!ready) return;
    apiRef.current?.pick(activeCarIndex);
  }, [activeCarIndex, ready]);

  useEffect(() => {
    if (!ready) return;
    apiRef.current?.applyPaint(paint);
  }, [paint, ready, activeCarIndex]);

  useEffect(() => {
    if (!canUseWebGL()) {
      setWebglFailed(true);
      return;
    }

    const host = hostRef.current;
    const canvas = canvasRef.current;
    const spot = spotRef.current;
    const word = wordRef.current;
    const veil = veilRef.current;
    if (!host || !canvas || !spot || !word || !veil) return;

    const spotLabelEl = spot.querySelector("p");
    const list = liveRef.current.cars;
    const reduceMotion = liveRef.current.reduce;
    const d = reduceMotion ? 0 : 1;

    let alive = true;
    let lightsOn = false;
    let lit = false;
    let swapping = false;
    let pendingCar: number | null = null;
    let sel = activeCarIndex;
    let busyUntil = 0;
    const tweens: (gsap.core.Tween | gsap.core.Timeline)[] = [];
    const later = (t: gsap.core.Tween | gsap.core.Timeline) => {
      tweens.push(t);
      return t;
    };
    const markBusy = (s: number) => {
      busyUntil = Math.max(busyUntil, performance.now() + s * 1000);
    };

    const renderer = createRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    if (!renderer) {
      setWebglFailed(true);
      return;
    }

    const gl = renderer.getContext();
    let raf = 0;

    const onContextLost = () => {
      if (!alive) return;
      cancelAnimationFrame(raf);
      raf = 0;
      setWebglFailed(true);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;

    const scene = new THREE.Scene();
    const room = new RoomEnvironment();
    room.position.y = 0;
    room.traverse((o) => {
      if ((o as THREE.PointLight).isPointLight) (o as THREE.PointLight).intensity = 5;
    });
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(room, 0.04).texture;
    pmrem.dispose();
    room.dispose();
    scene.environment = envTex;
    const env = { v: 0 };

    const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.2, 60);

    const key = new THREE.SpotLight(0xffffff, 0, 16, 0.6, 0.95, 1.2);
    key.position.set(4, 6, 2);
    key.target.position.set(0, 0.4, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0004;
    key.shadow.radius = 6;
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 14;

    const rim = new THREE.DirectionalLight(0xffffff, 0);
    rim.position.set(-5, 2.5, -3);

    const fill = new THREE.PointLight(0xf1f4f8, 0, 8, 1.6);
    fill.position.set(-2.5, 0.4, 2.6);

    const blade = new THREE.SpotLight(0xffffff, 0, 14, 0.18, 0.9, 1);
    blade.position.set(6, 3.2, 3);
    blade.target.position.set(6, 0, 0);

    scene.add(key, key.target, rim, fill, blade, blade.target);

    const contactTex = createRadialTexture("0,0,0", [
      [0, 0.78],
      [0.45, 0.4],
      [0.75, 0.12],
      [1, 0],
    ]);
    const glowTex = createRadialTexture("255,255,255", [
      [0, 1],
      [0.3, 0.4],
      [0.7, 0.08],
      [1, 0],
    ]);
    const poolTex = createRadialTexture("255,255,255", [
      [0, 0.9],
      [0.5, 0.35],
      [1, 0],
    ]);

    const studio = new THREE.Group();
    scene.add(studio);

    const mirrorU = {
      color: { value: null },
      tDiffuse: { value: null },
      textureMatrix: { value: null },
      uOpacity: { value: 0 },
    };
    const mirror = new Reflector(new THREE.PlaneGeometry(14, 9), {
      clipBias: 0.003,
      textureWidth: 512,
      textureHeight: 512,
      color: 0xffffff,
      shader: { uniforms: mirrorU, vertexShader: MIRROR_VERT, fragmentShader: MIRROR_FRAG },
    });
    const mirrorMat = mirror.material as THREE.ShaderMaterial;
    mirrorMat.transparent = true;
    mirrorMat.depthWrite = false;
    mirror.rotation.x = -Math.PI / 2;
    mirror.position.y = 0.001;

    const shadowMat = new THREE.ShadowMaterial({ opacity: 0, depthWrite: false });
    const shadowFloor = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), shadowMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = 0.002;
    shadowFloor.receiveShadow = true;

    const poolMat = new THREE.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      opacity: 0,
      map: poolTex,
    });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.0005;

    studio.add(mirror, shadowFloor, pool);

    const pressureColor = new THREE.Color(0xc8102e);
    const lineColor = new THREE.Color(0x2a2f36);
    const lineMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uFlow: { value: 0 },
        uLevel: { value: 0 },
        uColor: { value: lineColor },
      },
      vertexShader: LINE_VERT,
      fragmentShader: LINE_FRAG,
    });
    const pressureMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      uniforms: {
        uAmount: { value: 0 },
        uSweep: { value: 3 },
        uBandMax: { value: 99 },
        uRed: { value: pressureColor },
      },
      vertexShader: PRESSURE_VERT,
      fragmentShader: PRESSURE_FRAG,
    });
    const heightMat = new THREE.ShaderMaterial({
      vertexShader: HEIGHT_VERT,
      fragmentShader: HEIGHT_FRAG,
    });

    let heights: Uint8Array | null = null;
    let lines: THREE.LineSegments | null = null;

    const heightAt = (x: number, z: number) => {
      if (!heights || Math.abs(x) > HM.x || Math.abs(z) > HM.z) return 0;
      const i = Math.floor(((x + HM.x) / (2 * HM.x)) * (HM.w - 1));
      const j = Math.floor(((HM.z - z) / (2 * HM.z)) * (HM.h - 1));
      return (heights[(j * HM.w + i) * 4] / 255) * 2;
    };

    const buildHeightMap = (holder: THREE.Group) => {
      const rt = new THREE.WebGLRenderTarget(HM.w, HM.h);
      const cam = new THREE.OrthographicCamera(-HM.x, HM.x, HM.z, -HM.z, 0.1, 20);
      cam.position.set(0, 10, 0);
      cam.up.set(0, 0, -1);
      cam.lookAt(0, 0, 0);
      const temp = new THREE.Scene();
      temp.background = new THREE.Color(0x000000);
      temp.overrideMaterial = heightMat;
      const parent = holder.parent;
      const px = holder.position.x;
      const shown = holder.visible;
      holder.position.x = 0;
      holder.visible = true;
      temp.add(holder);
      holder.updateMatrixWorld(true);
      renderer.setRenderTarget(rt);
      renderer.render(temp, cam);
      heights = new Uint8Array(HM.w * HM.h * 4);
      renderer.readRenderTargetPixels(rt, 0, 0, HM.w, HM.h, heights);
      renderer.setRenderTarget(null);
      rt.dispose();
      if (parent) parent.add(holder);
      holder.position.x = px;
      holder.visible = shown;
    };

    const buildLines = () => {
      const X0 = 7;
      const X1 = -7.5;
      const STEPS = 100;
      const pos: number[] = [];
      const u: number[] = [];
      const seed: number[] = [];
      for (let zi = 0; zi < 15; zi++) {
        for (let yi = 0; yi < 6; yi++) {
          const z = -1.5 + zi * (3 / 14);
          const y0 = 0.12 + yi * 0.22 + (zi % 2) * 0.08;
          const h0 = Math.sin((zi * 6 + yi + 1) * 12.9898) * 43758.5453;
          const s = h0 - Math.floor(h0);
          const ys: number[] = [];
          for (let k = 0; k <= STEPS; k++) {
            const x = X0 + ((X1 - X0) * k) / STEPS;
            let h = 0;
            for (let dd = -0.9; dd <= 1.5; dd += 0.12) {
              h = Math.max(h, heightAt(x + dd, z) * (dd < 0 ? 1 + dd * 0.5 : 1 - dd * 0.28));
            }
            ys.push(Math.max(y0, h + 0.06 + (h > 0 ? y0 * 0.25 : 0)));
          }
          for (let pass = 0; pass < 3; pass++) {
            for (let k = 1; k < STEPS; k++) {
              ys[k] = (ys[k - 1] + ys[k] * 2 + ys[k + 1]) / 4;
            }
          }
          for (let k = 0; k < STEPS; k++) {
            const xa = X0 + ((X1 - X0) * k) / STEPS;
            const xb = X0 + ((X1 - X0) * (k + 1)) / STEPS;
            pos.push(xa, ys[k], z, xb, ys[k + 1], z);
            u.push(k / STEPS, (k + 1) / STEPS);
            seed.push(s, s);
          }
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("aU", new THREE.Float32BufferAttribute(u, 1));
      g.setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 1));
      return g;
    };

    const lineCache = new Map<THREE.Group, THREE.BufferGeometry>();
    const showLines = (holder: THREE.Group) => {
      let g = lineCache.get(holder);
      if (!g) {
        buildHeightMap(holder);
        g = buildLines();
        lineCache.set(holder, g);
      }
      if (lines) {
        lines.geometry = g;
      } else {
        lines = new THREE.LineSegments(g, lineMat);
        lines.visible = false;
        scene.add(lines);
      }
    };

    const prepareCar = (spec: Car3DSpec, gltf: GLTF, usedFallback: boolean): LoadedCar => {
      const holder = new THREE.Group();
      scene.add(holder);
      const model = gltf.scene;
      model.rotation.y = spec.turn ?? 0;
      holder.add(model);
      model.updateMatrixWorld(true);

      let box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const maxSpan = Math.max(size.x, size.z, 0.001);
      model.scale.setScalar(spec.length / maxSpan);
      model.updateMatrixWorld(true);
      box = new THREE.Box3().setFromObject(model);
      const ctr = box.getCenter(new THREE.Vector3());
      model.position.set(-ctr.x, -box.min.y, -ctr.z);

      const paintMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color().setStyle(spec.defaultPaint.color),
        metalness: spec.defaultPaint.metalness,
        roughness: spec.defaultPaint.roughness,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        envMapIntensity: 0,
      });
      const u = addCarbonShader(paintMat);
      u.carbon.value = spec.defaultPaint.carbon ? 1 : 0;
      u.bandMax.value = spec.length / 2 + 0.12;

      const paints: THREE.MeshPhysicalMaterial[] = [paintMat];
      const uniforms: CarbonUniforms[] = [u];
      const tailTest = spec.tail ? new RegExp(spec.tail) : null;
      const tail: LoadedCar["tail"] = { mats: [], glow: null };
      holder.updateMatrixWorld(true);
      const inv = holder.matrixWorld.clone().invert();
      const tailBox = new THREE.Box3();
      let matchedPaint = false;

      model.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.castShadow = true;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (!usedFallback && mat?.name === spec.paintMaterial) {
          mesh.material = paintMat;
          matchedPaint = true;
        } else if (usedFallback && mat?.name && /paint|body|car|exterior/i.test(mat.name)) {
          mesh.material = paintMat;
          matchedPaint = true;
        } else if (!usedFallback && tailTest && tailTest.test(mat?.name ?? "") && mat.emissive) {
          const lamp = mat.clone();
          lamp.color.copy(TAIL_DARK);
          lamp.map = null;
          lamp.emissive.copy(TAIL_LIT);
          lamp.emissiveMap = null;
          lamp.emissiveIntensity = 0;
          lamp.toneMapped = false;
          mesh.material = lamp;
          tail.mats.push(lamp);
          tailBox.union(new THREE.Box3().setFromObject(mesh).applyMatrix4(inv));
        }
      });

      if (!matchedPaint && usedFallback) {
        model.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (!mesh.isMesh) return;
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (mat && "color" in mat && mat.roughness < 0.55 && !mat.transparent) {
            const c = mat.color;
            const lum = c.r * 0.299 + c.g * 0.587 + c.b * 0.114;
            if (lum > 0.15) {
              mesh.material = paintMat;
            }
          }
        });
      }

      if (tail.mats.length) {
        const c = tailBox.getCenter(new THREE.Vector3());
        tail.glow = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: 0xff2a32,
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        tail.glow.position.set(c.x - 0.05, c.y, c.z);
        tail.glow.scale.set((tailBox.max.z - tailBox.min.z) * 1.05, 0.3, 1);
        holder.add(tail.glow);
      }

      const wheels = usedFallback ? [] : rigWheels(holder, model, new RegExp(spec.wheels, "i"));
      holder.updateMatrixWorld(true);

      const skins: THREE.Mesh[] = [];
      holder.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh && mesh.material && !(mesh.material as THREE.Material).transparent) {
          skins.push(mesh);
        }
      });
      const overlay = skins.map((m) => {
        const twin = new THREE.Mesh(m.geometry, pressureMat);
        twin.renderOrder = 5;
        twin.visible = false;
        m.add(twin);
        return twin;
      });

      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(spec.length * 1.25, 2.6),
        new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, depthWrite: false }),
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.005;

      const ambient = new THREE.Mesh(
        new THREE.PlaneGeometry(spec.length * 1.9, 4.4),
        new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, opacity: 0.32, depthWrite: false }),
      );
      ambient.rotation.x = -Math.PI / 2;
      ambient.position.y = 0.003;

      holder.add(shadow, ambient);
      return { spec, holder, wheels, paints, uniforms, overlay, tail, tailOn: 0, spin: 0, lastX: 0, usedFallback };
    };

    const loaded: LoadedCar[] = [];

    const applyPaintNow = (p: CarPaintOption) => {
      const car = loaded[sel];
      if (!car) return;
      const c = new THREE.Color().setStyle(p.color);
      markBusy(1.0);
      car.paints.forEach((mat) => {
        later(gsap.to(mat.color, { r: c.r, g: c.g, b: c.b, duration: 0.65 * d }));
        later(gsap.to(mat, { metalness: p.metalness, roughness: p.roughness, duration: 0.65 * d }));
      });
      car.uniforms.forEach((u) => {
        later(gsap.to(u.carbon, { value: p.carbon ? 1 : 0, duration: 0.85 * d }));
      });
    };

    const finishSwap = () => {
      swapping = false;
      liveRef.current.onCarSwapDone?.();
      if (pendingCar !== null) {
        const queued = pendingCar;
        pendingCar = null;
        if (queued !== sel && loaded[queued]) {
          pickCar(queued);
        }
      }
    };

    const pickCar = (nextIdx: number) => {
      if (!loaded[nextIdx]) return;
      if (swapping) {
        pendingCar = nextIdx;
        return;
      }
      if (nextIdx === sel) {
        pendingCar = null;
        return;
      }
      pendingCar = null;
      swapping = true;
      const out = loaded[sel];
      const inn = loaded[nextIdx];
      markBusy(2.4 * d + 0.4);
      setDisplayCode(list[nextIdx]?.code ?? "");

      if (!out) {
        sel = nextIdx;
        inn.holder.visible = true;
        showLines(inn.holder);
        finishSwap();
        return;
      }

      if (d === 0) {
        out.holder.visible = false;
        out.holder.position.x = 0;
        out.lastX = 0;
        sel = nextIdx;
        inn.holder.visible = true;
        inn.holder.position.x = 0;
        inn.lastX = 0;
        showLines(inn.holder);
        applyPaintNow(liveRef.current.paint);
        finishSwap();
        return;
      }

      later(
        gsap.to(out.holder.position, {
          x: 13.5,
          duration: 0.95 * d,
          ease: "power2.in",
          onComplete: () => {
            out.holder.visible = false;
            out.holder.position.x = 0;
            out.lastX = 0;
          },
        }),
      );
      later(
        gsap.delayedCall(0.6 * d, () => {
          sel = nextIdx;
          inn.holder.visible = true;
          inn.holder.position.x = -14.5;
          inn.lastX = -14.5;
          showLines(inn.holder);
          applyPaintNow(liveRef.current.paint);
          later(
            gsap.to(inn.holder.position, {
              x: 0,
              duration: 1.35 * d,
              ease: "power3.out",
              onComplete: finishSwap,
            }),
          );
        }),
      );
    };

    apiRef.current = { pick: pickCar, applyPaint: applyPaintNow };

    let vw = 0;
    let vh = 0;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (w === vw && h === vh) return;
      vw = w;
      vh = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(vw, vh, false);
      mirror.getRenderTarget().setSize(Math.min(768, Math.round(vw * 0.75)), Math.min(512, Math.round(vh * 0.75)));
      camera.aspect = vw / vh;
      camera.updateProjectionMatrix();
    };
    resize();

    const makeThumbs = () => {
      const r = createRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
      if (!r) return [];
      r.setPixelRatio(2);
      r.setSize(152, 76, false);
      r.toneMapping = THREE.ACESFilmicToneMapping;
      r.outputColorSpace = THREE.SRGBColorSpace;
      const s = new THREE.Scene();
      const thumbRoom = new RoomEnvironment();
      thumbRoom.traverse((o) => {
        if ((o as THREE.PointLight).isPointLight) (o as THREE.PointLight).intensity = 5;
      });
      const tp = new THREE.PMREMGenerator(r);
      const tEnv = tp.fromScene(thumbRoom, 0.04).texture;
      tp.dispose();
      thumbRoom.dispose();
      s.environment = tEnv;
      const sun = new THREE.DirectionalLight(0xffffff, 2.2);
      sun.position.set(3, 5, 4);
      s.add(sun);
      const cam = new THREE.PerspectiveCamera(20, 2, 0.1, 60);
      cam.position.set(3.4, 0.95, 9.2);
      cam.lookAt(0, 0.6, 0);

      const out = loaded.map((l) => {
        const keepV = l.holder.visible;
        const keepX = l.holder.position.x;
        const keepR = l.holder.rotation.y;
        const keepEnv = l.paints.map((m) => m.envMapIntensity);
        l.holder.visible = true;
        l.holder.position.x = 0;
        l.holder.rotation.y = 0;
        l.paints.forEach((m) => (m.envMapIntensity = 1.2));
        s.add(l.holder);
        r.render(s, cam);
        const url = r.domElement.toDataURL("image/png");
        scene.add(l.holder);
        l.holder.visible = keepV;
        l.holder.position.x = keepX;
        l.holder.rotation.y = keepR;
        l.paints.forEach((m, idx) => (m.envMapIntensity = keepEnv[idx]));
        return url;
      });

      tEnv.dispose();
      releaseRenderer(r);
      return out;
    };

    const runLightsReveal = () => {
      if (lightsOn || !alive) return;
      lightsOn = true;
      markBusy(3.4 * d + 0.4);
      if (d === 0) {
        veil.style.opacity = "0";
        key.intensity = 38;
        rim.intensity = 2.2;
        fill.intensity = 6;
        env.v = 1;
        renderer.toneMappingExposure = 1.05;
        lit = true;
        return;
      }
      const tl = gsap.timeline();
      later(tl);
      tl.to(veil, { opacity: 0, duration: 1.55, ease: "power2.inOut" }, 0.35);
      tl.call(
        () => {
          lit = true;
        },
        [],
        0.55,
      );
      tl.to(blade, { intensity: 210, duration: 0.45 }, 0.1);
      tl.fromTo(blade.target.position, { x: 4 }, { x: -4, duration: 1.4, ease: "power2.inOut" }, 0.1);
      tl.fromTo(blade.position, { x: 5 }, { x: -3, duration: 1.4, ease: "power2.inOut" }, 0.1);
      tl.to(blade, { intensity: 0, duration: 0.6 }, 1.35);
      tl.to(key, { intensity: 38, duration: 1.25, ease: "power2.out" }, 0.5);
      tl.to(rim, { intensity: 2.2, duration: 1.25 }, 0.45);
      tl.to(fill, { intensity: 6.2, duration: 1.4 }, 0.6);
      tl.fromTo(env, { v: 0 }, { v: 1, duration: 1.5 }, 0.35);
      tl.fromTo(renderer, { toneMappingExposure: 0.25 }, { toneMappingExposure: 1.05, duration: 1.55, ease: "power2.inOut" }, 0.3);
    };

    const gltfLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const loadOne = (url: string, onProgress?: (fraction: number) => void) =>
      new Promise<GLTF>((resolve, reject) => {
        gltfLoader.load(
          url,
          resolve,
          (e) => {
            if (e.total && onProgress) onProgress(Math.min(1, e.loaded / e.total));
          },
          reject,
        );
      });

    const prog = list.map(() => 0);
    const updateProg = () => {
      if (!alive) return;
      const pct = Math.round((prog.reduce((a, b) => a + b, 0) / list.length) * 100);
      setLoadProgress(pct);
    };

    Promise.all(
      list.map(async (spec, i) => {
        try {
          const gltf = await loadOne(localMediaSrc(spec.src), (f) => {
            prog[i] = f;
            updateProg();
          });
          return { spec, gltf, usedFallback: false };
        } catch {
          const gltf = await loadOne(localModelSrc(spec.fallbackSrc), (f) => {
            prog[i] = f;
            updateProg();
          });
          return { spec, gltf, usedFallback: true };
        }
      }),
    )
      .then(async (results) => {
        if (!alive) return;
        results.forEach(({ spec, gltf, usedFallback }) => {
          loaded.push(prepareCar(spec, gltf, usedFallback));
        });
        pressureMat.uniforms.uBandMax.value = Math.max(...list.map((c) => c.length)) / 2 + 0.12;
        setLoadProgress(100);

        loaded.forEach((l, i) => {
          if (i !== sel) {
            buildHeightMap(l.holder);
            lineCache.set(l.holder, buildLines());
          }
          l.holder.visible = i === sel;
        });
        showLines(loaded[sel].holder);

        camera.position.set(...POSES.hero.pos);
        camera.lookAt(0, 0.44, 0);
        studio.visible = true;
        if (lines) lines.visible = true;
        loaded.forEach((l) => {
          l.holder.visible = true;
          l.overlay.forEach((o) => (o.visible = true));
        });

        try {
          await renderer.compileAsync(scene, camera);
        } catch {
          if (alive) setWebglFailed(true);
          return;
        }
        if (!alive || gl.isContextLost()) return;

        const thumbs = makeThumbs();
        if (thumbs.length) liveRef.current.onThumbsReady?.(thumbs);

        renderer.shadowMap.needsUpdate = true;
        renderer.render(scene, camera);
        studio.visible = false;
        if (lines) lines.visible = false;
        loaded.forEach((l, i) => {
          l.holder.visible = i === sel;
          l.overlay.forEach((o) => (o.visible = false));
        });

        setReady(true);
        applyPaintNow(liveRef.current.paint);
        runLightsReveal();
      })
      .catch(() => {
        if (alive) setWebglFailed(true);
      });

    let tmx = 0;
    let tmy = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      tmx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      tmy = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    const onPointerLeave = () => {
      tmx = 0;
      tmy = 0;
    };
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);

    const cam = new THREE.Vector3();
    const tgt = new THREE.Vector3();
    const curT = new THREE.Vector3(0, 0.44, 0);
    const camLocal = new THREE.Vector3();
    const proj = new THREE.Vector3();
    camera.position.set(...POSES.hero.pos);

    const st = {
      fov: 30,
      aero: 0,
      floor: 0,
      sweep: 3,
      wind: 0,
      spin: 0,
      autoSpin: 0,
      mx: 0,
      my: 0,
      flow: 0,
    };
    let lastSpeed = -1;
    let lastDf = -1;
    let lastShadowKey = "";
    let lastSpotText = "";
    let lastSpotOn = false;
    let inView = true;
    let lastTime = performance.now();

    const frame = (now: number) => {
      if (!alive || !inView || document.hidden || gl.isContextLost()) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const f = (r: number) => (reduceMotion ? 1 : 1 - Math.pow(1 - r, dt * 60));

      resize();

      const activePose = POSES[liveRef.current.pose] ?? POSES.hero;
      st.mx += (tmx - st.mx) * f(0.05);
      st.my += (tmy - st.my) * f(0.05);

      const narrow = vw / vh < 1.25 ? 1 + (1.25 - vw / vh) * 0.45 : 1;
      cam.set(...activePose.pos).multiplyScalar(narrow);
      tgt.set(...activePose.tgt);
      if (liveRef.current.pose !== "part0" && liveRef.current.pose !== "part1") {
        cam.x += st.mx * 0.42;
        cam.y -= st.my * 0.16;
      }
      camera.position.lerp(cam, f(0.075));
      curT.lerp(tgt, f(0.075));
      camera.lookAt(curT);

      const nextFov = st.fov + (activePose.fov - st.fov) * f(0.08);
      if (Math.abs(nextFov - st.fov) > 0.001) {
        st.fov = nextFov;
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }

      const on = lit ? 1 : 0;
      st.aero += (activePose.aero - st.aero) * f(0.07);
      st.sweep += (activePose.sweep - st.sweep) * f(0.06);
      st.wind += (activePose.wind - st.wind) * f(0.065);
      st.floor += (activePose.floor * on - st.floor) * f(0.05);

      pressureMat.uniforms.uAmount.value = st.aero;
      pressureMat.uniforms.uSweep.value = st.sweep;
      st.flow += (0.05 + st.wind * 1.9) * dt;
      lineMat.uniforms.uFlow.value = st.flow;
      lineMat.uniforms.uLevel.value = st.aero * (0.35 + st.wind * 0.65);
      if (lines) lines.visible = st.aero > 0.015;

      mirrorMat.uniforms.uOpacity.value = st.floor;
      shadowMat.opacity = 0.28 * st.floor;
      poolMat.opacity = 0.55 * st.floor;
      studio.visible = st.floor > 0.01;

      const wordScale = 1 + Math.abs(st.mx) * 0.012;
      word.style.transform = `translate3d(${(-st.mx * 18).toFixed(1)}px, ${(activePose.aero * -22 - st.my * 6).toFixed(1)}px, 0) scale(${wordScale.toFixed(3)})`;
      word.style.opacity = String(lit ? (activePose.aero > 0.5 ? 0.36 : activePose.part >= 0 ? 0.2 : 0.92) : 0);

      const l = loaded[sel];
      if (l) {
        if (activePose.spin > 0.5 && !reduceMotion) {
          st.autoSpin += dt * 0.32;
          l.holder.rotation.y += (st.autoSpin - l.holder.rotation.y) * f(0.06);
        } else {
          st.autoSpin = 0;
          const curY = l.holder.rotation.y;
          const normY = Math.atan2(Math.sin(curY), Math.cos(curY));
          l.holder.rotation.y = normY + (0 - normY) * f(0.08);
        }

        if (l.tail.mats.length && l.tail.glow) {
          l.holder.updateMatrixWorld();
          camLocal.copy(camera.position);
          l.holder.worldToLocal(camLocal);
          const behind = Math.min(1, Math.max(0, (-camLocal.x - 0.6) / 2.2)) * on;
          l.tailOn += (behind - l.tailOn) * Math.min(1, dt * 10);
          l.tail.mats.forEach((m) => {
            m.emissiveIntensity = l.tailOn * 3.4;
          });
          l.tail.glow.material.opacity = l.tailOn * 0.24;
        }

        l.overlay.forEach((o) => {
          o.visible = st.aero > 0.015;
        });
        l.spin -= st.wind * st.aero * 38 * dt;
      }

      let shadowKey = "";
      for (const L of loaded) {
        L.paints.forEach((m) => {
          m.envMapIntensity = 1.2 * env.v;
        });
        if (!L.holder.visible) continue;
        const travel = L.holder.position.x;
        L.spin -= (travel - L.lastX) / WHEEL_R;
        L.lastX = travel;
        for (const p of L.wheels) p.rotation.z = L.spin;
        L.holder.updateMatrixWorld();
        L.uniforms.forEach((u) => {
          u.inv.value.copy(L.holder.matrixWorld).invert();
          u.sweepAmt.value = st.aero;
          u.sweepX.value = st.sweep;
        });
        shadowKey += `${travel.toFixed(3)}:${L.holder.rotation.y.toFixed(3)};`;
      }

      if (studio.visible && shadowKey !== lastShadowKey) {
        lastShadowKey = shadowKey;
        renderer.shadowMap.needsUpdate = true;
      }
      if (!studio.visible) lastShadowKey = "";

      const spec = list[sel];
      if (spec && activePose.aero > 0.1) {
        const speed = Math.round(st.wind * st.aero * spec.topSpeed);
        const df = Math.round(spec.downforce * Math.pow(speed / spec.topSpeed, 2));
        if (speed !== lastSpeed || df !== lastDf) {
          lastSpeed = speed;
          lastDf = df;
          liveRef.current.onAeroReadout?.({ speed, downforce: df });
        }
      }

      let spotOn = false;
      if (activePose.part >= 0 && l && spec) {
        const frontWheel = l.wheels.reduce<THREE.Group | null>(
          (m, p) => (!m || p.position.x > m.position.x || (p.position.x === m.position.x && p.position.z > m.position.z) ? p : m),
          l.wheels[0] ?? null,
        );
        const pts: Vec[] = [
          frontWheel ? (frontWheel.position.toArray() as Vec) : [1.3, 0.35, 0.8],
          spec.engine,
          spec.cockpit,
        ];
        const pt = pts[Math.min(activePose.part, pts.length - 1)];
        proj.set(...pt).applyMatrix4(l.holder.matrixWorld).project(camera);
        const sx = (proj.x * 0.5 + 0.5) * vw;
        const sy = (-proj.y * 0.5 + 0.5) * vh;
        spot.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
        const labelText = liveRef.current.hotspotLabel;
        if (spotLabelEl) {
          if (labelText !== lastSpotText) {
            lastSpotText = labelText;
            spotLabelEl.textContent = labelText;
          }
          const pad = 12;
          spotLabelEl.style.maxWidth = `${Math.max(120, vw - pad * 2)}px`;
          const labelW = spotLabelEl.offsetWidth || 160;
          let lx = 18;
          if (sx + lx + labelW > vw - pad) {
            const flipX = -18 - labelW;
            lx = sx + flipX >= pad ? flipX : Math.max(pad - sx, Math.min(vw - pad - labelW - sx, flipX));
          }
          spotLabelEl.style.transform = `translateX(${lx.toFixed(1)}px)`;
        }
        spotOn = !!labelText && lit;
      }
      if (spotOn !== lastSpotOn) {
        lastSpotOn = spotOn;
        spot.toggleAttribute("data-on", spotOn);
      }

      if (loaded.length) {
        renderer.render(scene, camera);
      }
    };

    const startLoop = () => {
      if (!raf && alive && inView && !document.hidden && !gl.isContextLost()) {
        lastTime = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) startLoop();
    });
    io.observe(host);

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    startLoop();

    return () => {
      alive = false;
      apiRef.current = null;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      tweens.forEach((t) => t.kill());
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh && !(o as THREE.LineSegments).isLineSegments) return;
        mesh.geometry?.dispose();
        (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => m?.dispose());
      });
      lineCache.forEach((g) => g.dispose());
      mirror.dispose();
      [contactTex, glowTex, poolTex, envTex].forEach((t) => t.dispose());
      [lineMat, pressureMat, heightMat].forEach((m) => m.dispose());
      releaseRenderer(renderer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentCar = cars[activeCarIndex] ?? cars[0];

  if (webglFailed) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#eef0f2] via-[#e5e8ec] to-[#d6dbe0] ${className}`}>
        <p
          aria-hidden="true"
          className="pointer-events-none select-none whitespace-nowrap text-[clamp(7rem,22vw,16rem)] font-light leading-none tracking-[-0.06em] text-[#0c0e11]/10"
        >
          {currentCar.code}
        </p>
        <img
          src={currentCar.fallbackImage}
          alt={currentCar.fallbackAlt}
          className="absolute inset-0 size-full object-cover opacity-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d10]/70 via-transparent to-[#0b0d10]/20" />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className={`relative overflow-hidden bg-[radial-gradient(ellipse_85%_68%_at_50%_38%,#ffffff_0%,#eceff2_48%,#d5dae0_100%)] ${className}`}
    >
      {/* Giant Background Motorsport Numeral */}
      <div
        ref={wordRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid place-items-center pb-[12%] transition-opacity duration-700 will-change-transform"
        style={{ opacity: ready ? 0.92 : 0 }}
      >
        <span className="select-none whitespace-nowrap text-[clamp(7.5rem,23vw,18rem)] font-extralight leading-none tracking-[-0.06em] text-[#111317]/[0.11] tabular-nums">
          {displayCode}
        </span>
      </div>

      {/* Subtle studio floor horizon line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#cfd5dc]/75 via-[#dfe3e8]/30 to-transparent"
      />

      {/* WebGL Canvas */}
      <canvas ref={canvasRef} aria-hidden="true" className="relative z-[1] block size-full" />

      {/* Initial Studio Dark-Room Veil + Loading Progress */}
      <div
        ref={veilRef}
        aria-hidden={ready}
        className="pointer-events-none absolute inset-0 z-[2] flex flex-col items-center justify-center bg-[#0d0f12] text-white"
      >
        {!ready && (
          <div className="flex flex-col items-center gap-3 px-6 text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/60">
              {currentCar.name}
            </span>
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full transition-[width] duration-200"
                style={{ width: `${Math.max(8, loadProgress)}%`, backgroundColor: currentCar.accentHex }}
              />
            </div>
            <span className="text-[11px] font-medium tabular-nums text-white/45">
              {loadProgress}%
            </span>
          </div>
        )}
      </div>

      {/* Projected 3D Hotspot Ping */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-[3] opacity-0 transition-opacity duration-500 data-[on]:opacity-100"
      >
        <div className="absolute -left-[9px] -top-[9px] size-[18px] rounded-full border border-white bg-black/40 backdrop-blur-[4px]">
          <div className="absolute inset-[5px] rounded-full bg-white" />
          <div className="absolute -inset-[9px] rounded-full border border-white/80 motion-safe:animate-ping" />
        </div>
        <p className="absolute left-0 top-[-13px] truncate whitespace-nowrap rounded-full border border-black/10 bg-white/90 px-3 py-1 text-[11px] font-semibold leading-none text-[#111317] shadow-md backdrop-blur-md" />
      </div>
    </div>
  );
}
