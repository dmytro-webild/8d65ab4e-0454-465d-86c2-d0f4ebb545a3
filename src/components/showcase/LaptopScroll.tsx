"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  BarChart3,
  Circle,
  CircleHelp,
  Folder,
  Globe,
  LayoutDashboard,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";
import { frameBudget } from "@/components/kit/frameBudget";
import { localModelSrc } from "@/components/kit/localModelSrc";
import { useWebildHold } from "@/components/kit/webildReady";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useLocale } from "@/contexts/locale";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type LaptopNavItem = { label: string; icon?: string };
export type LaptopStat = { label: string; value: string; delta?: string; points?: number[] };
export type LaptopBar = { label: string; value: number; target?: number };
export type LaptopRow = { title: string; meta?: string; value?: string };

export type LaptopDashboardData = {
  appName?: string;
  menuLabel?: string;
  navItems?: LaptopNavItem[];
  activeIndex?: number;
  generalLabel?: string;
  generalItems?: LaptopNavItem[];
  pageTitle?: string;
  greeting?: string;
  subline?: string;
  stats?: LaptopStat[];
  chart?: { title: string; legend?: string[]; bars: LaptopBar[] };
  table?: { title: string; columns?: string[]; rows: LaptopRow[] };
  promo?: { title: string; text?: string; progress?: number; button?: { text: string; href: string } };
};

export type LaptopScrollProps = {
  label?: string;
  title: string;
  mutedTitle?: string;
  description?: string;
  imageSrc?: string;
  videoSrc?: string;
  imageAlt?: string;
  dashboard?: LaptopDashboardData;
  className?: string;
};

const MODEL = "https://storage.googleapis.com/webild/default/models/laptop-macbook/model.3f5c76cc8d91.glb";
const HINGE = new THREE.Vector3(0, -0.3085, -0.2155);
const DISPLAY = { x: 0, y: 0.0274, z: -0.3525, width: 0.969, height: 0.6232, lean: 0.3485 };
const FIRST_LID_NODE = 99;
const HIDDEN_NODES = ["Object_107", "Object_109", "Object_113", "Object_115", "Object_123"];
const LOGO_NODE = "Object_125";
const KEYS_NODE = "Object_84";
const KEY_PLATE_NODE = "Object_34";
const VIEW_TILT = 0.49;
const OPEN_ANGLE = DISPLAY.lean - VIEW_TILT;
const CLOSED_ANGLE = Math.PI / 2 + DISPLAY.lean;
const DISTANCE = 3.4;
const OPEN_AT = 0.7;
const SCREEN_RATIO = DISPLAY.width / DISPLAY.height;
const CORNER = 0.012;
const VIRTUAL_W = 960;
const VIRTUAL_H = Math.round(VIRTUAL_W / SCREEN_RATIO);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

const ICONS: Record<string, LucideIcon> = {
  overview: LayoutDashboard,
  folder: Folder,
  globe: Globe,
  chart: BarChart3,
  users: Users,
  settings: Settings,
  help: CircleHelp,
};

const iconFor = (key?: string) => (key && ICONS[key]) || Circle;

const sparkPath = (points: number[]) => {
  if (points.length < 2) return "";
  const min = Math.min(...points);
  const span = Math.max(...points) - min || 1;
  return points
    .map((p, i) => `${i ? "L" : "M"}${((i / (points.length - 1)) * 100).toFixed(1)} ${(32 - ((p - min) / span) * 28).toFixed(1)}`)
    .join(" ");
};

const axisTicks = (max: number) => {
  const raw = (max > 0 ? max : 1) / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((s) => s * mag >= raw) ?? 10) * mag;
  const count = Math.max(1, Math.ceil((max > 0 ? max : 1) / step - 1e-9));
  return Array.from({ length: count + 1 }, (_, i) => Number(((count - i) * step).toPrecision(12)));
};

const isLiveStatus = (value?: string) => {
  const v = (value ?? "").toLowerCase();
  return v.includes("live") || v.includes("deploy") || v.includes("مباشر") || v.includes("تم الإطلاق");
};

const statusToneClass = (value?: string) => {
  if (isLiveStatus(value)) {
    return "bg-secondary text-secondary-foreground";
  }
  return "bg-foreground/10 text-foreground";
};

const roundedScreen = () => {
  const w = DISPLAY.width / 2;
  const h = DISPLAY.height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-w + CORNER, -h);
  shape.lineTo(w - CORNER, -h);
  shape.quadraticCurveTo(w, -h, w, -h + CORNER);
  shape.lineTo(w, h - CORNER);
  shape.quadraticCurveTo(w, h, w - CORNER, h);
  shape.lineTo(-w + CORNER, h);
  shape.quadraticCurveTo(-w, h, -w, h - CORNER);
  shape.lineTo(-w, -h + CORNER);
  shape.quadraticCurveTo(-w, -h, -w + CORNER, -h);
  const geometry = new THREE.ShapeGeometry(shape, 8);
  const uv = geometry.attributes.uv;
  const position = geometry.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / DISPLAY.width + 0.5, position.getY(i) / DISPLAY.height + 0.5);
  return geometry;
};

const studioLight = (renderer: THREE.WebGLRenderer) => {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0.46, 0.47, 0.49);
  const panel = new THREE.PlaneGeometry(1, 1);
  const materials: THREE.MeshBasicMaterial[] = [];
  const add = (light: number, position: [number, number, number], width: number, height: number) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(light, light, light * 1.02), side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(panel, material);
    mesh.position.set(...position);
    mesh.scale.set(width, height, 1);
    mesh.lookAt(0, 0, 0);
    materials.push(material);
    studio.add(mesh);
  };
  add(2.9, [-3, 5.4, -3.4], 3.4, 4.4);
  add(0.75, [2.2, 5.8, -3.8], 4, 4);
  add(3, [-6, 2, 2], 2, 6);
  add(2.4, [6, 2, 2], 2, 6);
  add(1.8, [0, 4.4, 6], 9, 1.6);
  add(0.28, [0, 0.4, 8], 12, 2);
  add(0.12, [0, -6, 0], 14, 8);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(studio, 0.03);
  pmrem.dispose();
  panel.dispose();
  materials.forEach((material) => material.dispose());
  return target;
};

const softShadow = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.shadowOffsetX = 512;
    ctx.shadowColor = "rgba(0,0,0,0.3)";
    ctx.shadowBlur = 40;
    ctx.fillRect(52 - 512, 60, 152, 140);
    ctx.shadowColor = "rgba(0,0,0,0.7)";
    ctx.shadowBlur = 14;
    ctx.fillRect(46 - 512, 48, 164, 160);
  }
  return new THREE.CanvasTexture(canvas);
};

const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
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
};

const wrapCanvasText = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] => {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
};

const paintDashboardTexture = (
  el: Element,
  dashboard: LaptopDashboardData,
  isRtl: boolean,
): THREE.CanvasTexture => {
  const styles = getComputedStyle(el);
  const read = (token: string, fallback: string) => styles.getPropertyValue(token).trim() || fallback;
  const bg = read("--background", "#f5f4ef");
  const fg = read("--foreground", "#191919");
  const card = read("--card", "#ffffff");
  const mutedFg = read("--muted-foreground", "#557065");
  const border = read("--border", "#d6ddd7");
  const accent = read("--accent", "#142820");
  const deep = read("--deep", accent);
  const primaryFg = read("--primary-foreground", bg);
  const secondary = read("--secondary", "#c5f4a4");
  const secondaryFg = read("--secondary-foreground", "#142820");

  const fontFamily = isRtl
    ? '"Montserrat Arabic", "Montserrat", "IBM Plex Sans Arabic", "Manrope", system-ui, sans-serif'
    : '"Manrope", system-ui, sans-serif';
  const font = (weight: number, size: number) => `${weight} ${size}px ${fontFamily}`;
  const fx = (x: number, w = 0) => (isRtl ? VIRTUAL_W - x - w : x);
  const tx = (x: number) => (isRtl ? VIRTUAL_W - x : x);
  const alignStart: CanvasTextAlign = isRtl ? "right" : "left";
  const alignEnd: CanvasTextAlign = isRtl ? "left" : "right";
  const dirAttr: CanvasDirection = isRtl ? "rtl" : "ltr";

  const canvas = document.createElement("canvas");
  canvas.width = VIRTUAL_W * 1.5;
  canvas.height = VIRTUAL_H * 1.5;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  ctx.scale(1.5, 1.5);
  ctx.direction = dirAttr;
  ctx.textAlign = alignStart;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VIRTUAL_W, VIRTUAL_H);

  // Subtle ambient wash at top-end inside dashboard
  const glowX = tx(VIRTUAL_W - 80);
  const glow = ctx.createRadialGradient(glowX, 40, 20, glowX, 40, 360);
  glow.addColorStop(0, "rgba(197, 244, 164, 0.18)");
  glow.addColorStop(1, "rgba(197, 244, 164, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, VIRTUAL_W, VIRTUAL_H);

  // Sidebar
  const sidebarW = 208;
  ctx.fillStyle = card;
  ctx.fillRect(fx(0, sidebarW), 0, sidebarW, VIRTUAL_H);
  ctx.fillStyle = border;
  ctx.fillRect(fx(sidebarW, 1), 0, 1, VIRTUAL_H);

  // Brand mark
  ctx.fillStyle = accent;
  roundRect(ctx, fx(22, 8), 22, 8, 8, 2);
  ctx.fill();
  roundRect(ctx, fx(22, 8), 33, 8, 8, 2);
  ctx.fill();
  roundRect(ctx, fx(33, 8), 33, 8, 8, 2);
  ctx.fill();

  ctx.fillStyle = fg;
  ctx.font = font(600, 16);
  ctx.textAlign = alignStart;
  ctx.fillText(dashboard.appName ?? "Studio", tx(50), 37);

  if (dashboard.menuLabel) {
    ctx.fillStyle = mutedFg;
    ctx.font = font(500, 11);
    ctx.fillText(dashboard.menuLabel, tx(24), 72);
  }

  const navItems = dashboard.navItems ?? [];
  const activeIndex = dashboard.activeIndex ?? 0;
  navItems.slice(0, 5).forEach((item, i) => {
    const y = 84 + i * 34;
    if (i === activeIndex) {
      ctx.fillStyle = deep;
      roundRect(ctx, fx(14, sidebarW - 28), y, sidebarW - 28, 30, 7);
      ctx.fill();
      ctx.fillStyle = secondary;
      ctx.beginPath();
      ctx.arc(tx(28), y + 15, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = primaryFg;
    } else {
      ctx.fillStyle = mutedFg;
      ctx.beginPath();
      ctx.arc(tx(28), y + 15, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = fg;
    }
    ctx.font = font(500, 12.5);
    ctx.textAlign = alignStart;
    ctx.fillText(item.label, tx(42), y + 19);
  });

  const generalItems = dashboard.generalItems ?? [];
  if (generalItems.length > 0) {
    const dividerY = 84 + Math.min(5, navItems.length) * 34 + 12;
    ctx.fillStyle = border;
    ctx.fillRect(fx(22, sidebarW - 44), dividerY, sidebarW - 44, 1);

    let gy = dividerY + 20;
    if (dashboard.generalLabel) {
      ctx.fillStyle = mutedFg;
      ctx.font = font(500, 11);
      ctx.textAlign = alignStart;
      ctx.fillText(dashboard.generalLabel, tx(24), gy);
      gy += 10;
    }

    generalItems.slice(0, 3).forEach((item, i) => {
      const y = gy + i * 30;
      ctx.fillStyle = mutedFg;
      ctx.beginPath();
      ctx.arc(tx(28), y + 14, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = fg;
      ctx.globalAlpha = 0.75;
      ctx.font = font(400, 12);
      ctx.textAlign = alignStart;
      ctx.fillText(item.label, tx(42), y + 18);
      ctx.globalAlpha = 1;
    });
  }

  if (dashboard.promo) {
    const promoH = 136;
    const py = VIRTUAL_H - promoH - 14;
    ctx.fillStyle = deep;
    roundRect(ctx, fx(14, sidebarW - 28), py, sidebarW - 28, promoH, 10);
    ctx.fill();
    ctx.fillStyle = primaryFg;
    ctx.font = font(600, 12.5);
    ctx.textAlign = alignStart;
    ctx.fillText(dashboard.promo.title, tx(28), py + 26);

    let textTopY = py + 52;
    if (dashboard.promo.progress !== undefined) {
      const trackW = sidebarW - 56;
      ctx.fillStyle = "rgba(245,244,239,0.22)";
      roundRect(ctx, fx(28, trackW), py + 38, trackW, 4, 2);
      ctx.fill();
      ctx.fillStyle = secondary;
      const p = Math.min(1, Math.max(0, dashboard.promo.progress));
      const fillW = trackW * p;
      roundRect(ctx, fx(28, fillW), py + 38, fillW, 4, 2);
      ctx.fill();
      textTopY = py + 58;
    }

    if (dashboard.promo.text) {
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.font = font(400, 10.5);
      ctx.textAlign = alignStart;
      const lines = wrapCanvasText(ctx, dashboard.promo.text, sidebarW - 56).slice(0, 2);
      lines.forEach((line, i) => {
        ctx.fillText(line, tx(28), textTopY + i * 14.5);
      });
    }

    if (dashboard.promo.button) {
      const btnW = sidebarW - 56;
      const btnX = fx(28, btnW);
      ctx.fillStyle = secondary;
      roundRect(ctx, btnX, py + promoH - 42, btnW, 28, 7);
      ctx.fill();
      ctx.fillStyle = secondaryFg;
      ctx.font = font(600, 11.5);
      ctx.textAlign = "center";
      ctx.fillText(dashboard.promo.button.text, btnX + btnW / 2, py + promoH - 24);
      ctx.textAlign = alignStart;
    }
  }

  // Top bar
  ctx.fillStyle = border;
  ctx.fillRect(fx(sidebarW + 1, VIRTUAL_W - sidebarW), 52, VIRTUAL_W - sidebarW, 1);
  ctx.fillStyle = fg;
  ctx.font = font(600, 13);
  ctx.textAlign = alignStart;
  ctx.fillText(dashboard.pageTitle ?? "", tx(sidebarW + 28), 32);

  // Live indicator pill
  const liveLabel = isRtl ? "مباشر" : "Live";
  ctx.font = font(500, 10.5);
  const livePillW = Math.max(74, Math.ceil(ctx.measureText(liveLabel).width) + 34);
  const livePillLocalX = VIRTUAL_W - 28 - livePillW;
  ctx.fillStyle = card;
  roundRect(ctx, fx(livePillLocalX, livePillW), 16, livePillW, 22, 11);
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(tx(livePillLocalX + 14), 27, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.textAlign = alignStart;
  ctx.fillText(liveLabel, tx(livePillLocalX + 25), 31);

  // Greeting
  const contentX = sidebarW + 28;
  const contentW = VIRTUAL_W - sidebarW - 56;
  ctx.textAlign = alignStart;
  if (dashboard.greeting) {
    ctx.fillStyle = fg;
    ctx.font = font(isRtl ? 500 : 400, isRtl ? 28 : 30);
    ctx.fillText(dashboard.greeting, tx(contentX), 94);
  }
  if (dashboard.subline) {
    ctx.fillStyle = mutedFg;
    ctx.font = font(400, 12.5);
    ctx.fillText(dashboard.subline, tx(contentX), 116);
  }

  // Stats
  const stats = (dashboard.stats ?? []).slice(0, 2);
  const statGap = 14;
  const statW = (contentW - statGap) / Math.max(1, stats.length);
  stats.forEach((stat, i) => {
    const sx = contentX + i * (statW + statGap);
    const cardX = fx(sx, statW);
    const sy = 132;
    ctx.fillStyle = card;
    roundRect(ctx, cardX, sy, statW, 102, 12);
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    roundRect(ctx, cardX, sy, statW, 102, 12);
    ctx.stroke();

    ctx.fillStyle = mutedFg;
    ctx.font = font(500, 12);
    ctx.textAlign = alignStart;
    ctx.fillText(stat.label, tx(sx + 18), sy + 28);

    if (stat.delta) {
      const deltaX = fx(sx + statW - 64, 48);
      ctx.fillStyle = secondary;
      roundRect(ctx, deltaX, sy + 14, 48, 22, 11);
      ctx.fill();
      ctx.fillStyle = secondaryFg;
      ctx.font = font(600, 10.5);
      ctx.textAlign = "center";
      if (!/[\u0600-\u06FF]/.test(stat.delta)) ctx.direction = "ltr";
      ctx.fillText(stat.delta, deltaX + 24, sy + 29);
      ctx.direction = dirAttr;
      ctx.textAlign = alignStart;
    }

    ctx.fillStyle = fg;
    ctx.font = font(600, isRtl ? 24 : 28);
    ctx.textAlign = alignStart;
    ctx.fillText(stat.value, tx(sx + 18), sy + 74);

    if (stat.points && stat.points.length > 1) {
      const min = Math.min(...stat.points);
      const span = Math.max(...stat.points) - min || 1;
      const sparkX = fx(sx + statW - 116, 96);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();
      stat.points.forEach((pt, idx) => {
        const px = sparkX + (idx / (stat.points!.length - 1)) * 96;
        const py = sy + 78 - ((pt - min) / span) * 28;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }
  });

  // Chart + Table side by side
  const lowerY = 250;
  const lowerH = VIRTUAL_H - lowerY - 24;
  const chartW = Math.round(contentW * 0.56);
  const tableX = contentX + chartW + 14;
  const tableW = contentW - chartW - 14;

  // Chart card
  if (dashboard.chart) {
    const chartCardX = fx(contentX, chartW);
    ctx.fillStyle = card;
    roundRect(ctx, chartCardX, lowerY, chartW, lowerH, 12);
    ctx.fill();
    ctx.strokeStyle = border;
    roundRect(ctx, chartCardX, lowerY, chartW, lowerH, 12);
    ctx.stroke();

    ctx.fillStyle = fg;
    ctx.font = font(600, 14);
    ctx.textAlign = alignStart;
    ctx.fillText(dashboard.chart.title, tx(contentX + 18), lowerY + 28);

    if (dashboard.chart.legend && dashboard.chart.legend.length > 0) {
      const legendItems = dashboard.chart.legend.slice(0, 2);
      ctx.font = font(400, 10.5);
      let cursorX = contentX + chartW - 18;
      for (let i = legendItems.length - 1; i >= 0; i--) {
        const labelText = legendItems[i];
        const textW = ctx.measureText(labelText).width;
        const textLocalX = cursorX - textW;
        ctx.fillStyle = mutedFg;
        ctx.textAlign = "left";
        ctx.fillText(labelText, fx(textLocalX, textW), lowerY + 27);
        const swatchLocalX = textLocalX - 14;
        ctx.fillStyle = i === 0 ? accent : border;
        roundRect(ctx, fx(swatchLocalX, 8), lowerY + 19.5, 8, 8, 2);
        ctx.fill();
        cursorX = swatchLocalX - 12;
      }
      ctx.textAlign = alignStart;
    }

    const bars = dashboard.chart.bars;
    const ticks = axisTicks(Math.max(0, ...bars.map((b) => Math.max(b.value, b.target ?? 0))));
    const maxVal = ticks[0] || 1;
    const yAxisW = 24;
    const areaX = contentX + 18 + yAxisW + 12;
    const areaY = lowerY + 58;
    const areaW = chartW - 36 - yAxisW - 12;
    const areaH = lowerH - 102;
    const slotW = areaW / Math.max(1, bars.length);

    // Y-axis ticks
    ctx.fillStyle = mutedFg;
    ctx.font = font(400, 10);
    ctx.textAlign = alignEnd;
    const tickDenominator = Math.max(1, ticks.length - 1);
    ticks.forEach((tick, i) => {
      const ty = areaY + (i / tickDenominator) * areaH + 3;
      ctx.fillText(String(tick), tx(contentX + 18 + yAxisW), ty);
    });
    ctx.textAlign = alignStart;

    // Baseline under bars
    ctx.fillStyle = border;
    ctx.fillRect(fx(areaX, areaW), areaY + areaH, areaW, 1);

    bars.forEach((bar, i) => {
      const bw = slotW * 0.76;
      const bx = fx(areaX + i * slotW + slotW * 0.12, bw);
      if (bar.target !== undefined) {
        const th = (bar.target / maxVal) * areaH;
        ctx.fillStyle = border;
        roundRect(ctx, bx, areaY + areaH - th, bw, th, 6);
        ctx.fill();
      }
      const vh = (bar.value / maxVal) * areaH;
      ctx.save();
      ctx.globalAlpha = i === bars.length - 1 ? 1 : 0.75;
      ctx.fillStyle = accent;
      roundRect(ctx, bx, areaY + areaH - vh, bw, vh, 6);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = mutedFg;
      ctx.font = font(500, 11);
      ctx.textAlign = "center";
      ctx.fillText(bar.label, bx + bw / 2, areaY + areaH + 22);
      ctx.textAlign = alignStart;
    });
  }

  // Table card
  if (dashboard.table) {
    const tableCardX = fx(tableX, tableW);
    ctx.fillStyle = card;
    roundRect(ctx, tableCardX, lowerY, tableW, lowerH, 12);
    ctx.fill();
    ctx.strokeStyle = border;
    roundRect(ctx, tableCardX, lowerY, tableW, lowerH, 12);
    ctx.stroke();

    ctx.fillStyle = fg;
    ctx.font = font(600, 14);
    ctx.textAlign = alignStart;
    ctx.fillText(dashboard.table.title, tx(tableX + 18), lowerY + 28);

    dashboard.table.rows.forEach((row, i) => {
      const ry = lowerY + 56 + i * 76;
      ctx.strokeStyle = border;
      ctx.beginPath();
      ctx.moveTo(tableCardX, ry - 10);
      ctx.lineTo(tableCardX + tableW, ry - 10);
      ctx.stroke();

      const avatarX = fx(tableX + 18, 30);
      ctx.fillStyle = accent;
      roundRect(ctx, avatarX, ry + 6, 30, 30, 8);
      ctx.fill();
      ctx.fillStyle = secondary;
      ctx.font = font(600, 12);
      ctx.textAlign = "center";
      ctx.fillText(row.title.charAt(0), avatarX + 15, ry + 25);
      ctx.textAlign = alignStart;

      ctx.fillStyle = fg;
      ctx.font = font(500, 12);
      ctx.fillText(row.title, tx(tableX + 58), ry + 18);
      if (row.meta) {
        ctx.fillStyle = mutedFg;
        ctx.font = font(400, 10.5);
        ctx.fillText(row.meta, tx(tableX + 58), ry + 34);
      }

      if (row.value) {
        const isLive = isLiveStatus(row.value);
        ctx.font = font(500, 10);
        const pillW = Math.max(68, Math.ceil(ctx.measureText(row.value).width) + 20);
        const pillX = fx(tableX + tableW - 16 - pillW, pillW);
        ctx.fillStyle = isLive ? secondary : bg;
        roundRect(ctx, pillX, ry + 11, pillW, 22, 11);
        ctx.fill();
        ctx.fillStyle = isLive ? secondaryFg : fg;
        ctx.textAlign = "center";
        ctx.fillText(row.value, pillX + pillW / 2, ry + 25);
        ctx.textAlign = alignStart;
      }
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

const LaptopDashboardScreen = ({
  dashboard,
  isRtl,
}: {
  dashboard: LaptopDashboardData;
  isRtl: boolean;
}) => {
  const nav = dashboard.navItems ?? [];
  const activeIndex = dashboard.activeIndex ?? 0;
  const general = dashboard.generalItems ?? [];
  const stats = (dashboard.stats ?? []).slice(0, 2);
  const bars = dashboard.chart?.bars ?? [];
  const ticks = axisTicks(Math.max(0, ...bars.map((b) => Math.max(b.value, b.target ?? 0))));
  const max = ticks[0] || 1;
  const rows = dashboard.table?.rows ?? [];

  return (
    <div
      style={{ width: `${VIRTUAL_W}px`, height: `${VIRTUAL_H}px` }}
      className="absolute left-0 top-0 flex origin-top-left select-none overflow-hidden bg-background text-foreground"
    >
      <aside className="flex w-[208px] shrink-0 flex-col border-e border-border bg-card p-3.5">
        {dashboard.appName && (
          <div className="flex items-center gap-2 px-2 pt-1.5">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-accent">
              <rect x="1" y="1" width="7.5" height="7.5" rx="1.5" />
              <rect x="1" y="11.5" width="7.5" height="7.5" rx="1.5" />
              <rect x="11.5" y="11.5" width="7.5" height="7.5" rx="1.5" />
            </svg>
            <p className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">{dashboard.appName}</p>
          </div>
        )}

        {dashboard.menuLabel && (
          <p className="mt-6 px-2 text-[11px] font-medium text-muted-foreground">{dashboard.menuLabel}</p>
        )}
        <nav aria-label={isRtl ? "تنقل معاينة البوابة" : "Portal preview navigation"} className="mt-2 flex flex-col gap-0.5">
          {nav.map((item, i) => {
            const Icon = iconFor(item.icon);
            const active = i === activeIndex;
            return (
              <div
                key={`${item.label}-${i}`}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium ${
                  active ? "bg-secondary text-deep" : "text-foreground/75"
                }`}
              >
                <Icon size={14} className={active ? "text-deep" : "text-muted-foreground"} aria-hidden="true" />
                <p className="truncate">{item.label}</p>
              </div>
            );
          })}
        </nav>

        {general.length > 0 && (
          <>
            <div className="mx-2 my-3 h-px bg-border" />
            {dashboard.generalLabel && (
              <p className="px-2 text-[11px] font-medium text-muted-foreground">{dashboard.generalLabel}</p>
            )}
            <div className="mt-1.5 flex flex-col gap-0.5">
              {general.map((item, i) => {
                const Icon = iconFor(item.icon);
                return (
                  <div
                    key={`${item.label}-${i}`}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[12px] text-foreground/75"
                  >
                    <Icon size={13} className="text-muted-foreground" aria-hidden="true" />
                    <p className="truncate">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {dashboard.promo && (
          <div className="mt-auto rounded-[var(--radius)] border border-white/10 bg-deep p-3.5 text-white">
            <p className="text-[12.5px] font-semibold">{dashboard.promo.title}</p>
            {dashboard.promo.progress !== undefined && (
              <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-secondary"
                  style={{ width: `${Math.min(100, Math.max(0, dashboard.promo.progress * 100))}%` }}
                />
              </div>
            )}
            {dashboard.promo.text && (
              <p className="mt-2 text-[10.5px] leading-[1.4] text-white/70">{dashboard.promo.text}</p>
            )}
            {dashboard.promo.button && (
              <a
                href={dashboard.promo.button.href}
                className="mt-3 flex h-7 items-center justify-center rounded-md bg-secondary text-[11.5px] font-semibold text-secondary-foreground transition-opacity hover:opacity-90"
              >
                {dashboard.promo.button.text}
              </a>
            )}
          </div>
        )}
      </aside>

      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-[radial-gradient(60%_55%_at_90%_0%,color-mix(in_srgb,var(--secondary)_24%,transparent)_0%,transparent_70%)]">
        <div className="flex h-[52px] shrink-0 items-center justify-between border-b border-border px-7">
          <p className="text-[13px] font-semibold text-foreground">{dashboard.pageTitle}</p>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-[10.5px] font-medium text-foreground">{isRtl ? "مباشر" : "Live"}</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-7 pt-5">
          <div>
            {dashboard.greeting && (
              <h3 className="font-sans text-[30px] font-normal leading-[1.05] tracking-[-0.03em] text-foreground">
                {dashboard.greeting}
              </h3>
            )}
            {dashboard.subline && (
              <p className="mt-1.5 text-[12.5px] text-muted-foreground">{dashboard.subline}</p>
            )}
          </div>

          {stats.length > 0 && (
            <div className={`grid gap-3.5 ${stats.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              {stats.map((stat, i) => (
                <div
                  key={`${stat.label}-${i}`}
                  className="rounded-[var(--radius)] border border-border bg-card p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12px] font-medium text-muted-foreground">{stat.label}</p>
                    {stat.delta && (
                      <p
                        dir={/[\u0600-\u06FF]/.test(stat.delta) ? undefined : "ltr"}
                        className="rounded-full bg-secondary px-2 py-0.5 text-[10.5px] font-semibold tabular-nums text-secondary-foreground"
                      >
                        {stat.delta}
                      </p>
                    )}
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <p className="text-[28px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-foreground">
                      {stat.value}
                    </p>
                    {stat.points && stat.points.length > 1 && (
                      <svg viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true" className="h-8 w-[96px] overflow-visible text-accent">
                        <path
                          d={sparkPath(stat.points)}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1.28fr)_minmax(0,1fr)] gap-3.5">
            {dashboard.chart && bars.length > 0 && (
              <div className="flex flex-col rounded-[var(--radius)] border border-border bg-card p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[14px] font-semibold text-foreground">{dashboard.chart.title}</p>
                  {dashboard.chart.legend && (
                    <div className="flex items-center gap-3 text-[10.5px] text-muted-foreground">
                      {dashboard.chart.legend.slice(0, 2).map((item, i) => (
                        <div key={`${item}-${i}`} className="flex items-center gap-1.5">
                          <span className={`size-2 rounded-sm ${i === 0 ? "bg-accent" : "bg-border"}`} aria-hidden="true" />
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="mt-4 flex min-h-0 flex-1 gap-3">
                  <div className="flex flex-col justify-between pb-6 text-end text-[10px] tabular-nums text-muted-foreground">
                    {ticks.map((tick, i) => (
                      <p key={`${tick}-${i}`}>{tick}</p>
                    ))}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex min-h-0 flex-1 items-end gap-3.5 border-b border-border pb-0">
                      {bars.map((bar, i) => (
                        <div key={`${bar.label}-${i}`} className="relative h-full min-w-0 flex-1">
                          {bar.target !== undefined && (
                            <div
                              style={{ height: `${(bar.target / max) * 100}%` }}
                              className="absolute inset-x-0 bottom-0 rounded-t-md bg-border"
                            />
                          )}
                          <div
                            style={{ height: `${(bar.value / max) * 100}%` }}
                            className={`absolute inset-x-0 bottom-0 rounded-t-md ${
                              i === bars.length - 1 ? "bg-accent" : "bg-accent/75"
                            }`}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 flex gap-3.5">
                      {bars.map((bar, i) => (
                        <p key={`${bar.label}-${i}`} className="flex-1 text-center text-[11px] font-medium text-muted-foreground">
                          {bar.label}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {dashboard.table && rows.length > 0 && (
              <div className="flex flex-col overflow-hidden rounded-[var(--radius)] border border-border bg-card">
                <div className="flex items-center justify-between px-4 pb-2.5 pt-4">
                  <p className="text-[14px] font-semibold text-foreground">{dashboard.table.title}</p>
                  {dashboard.table.columns?.[1] && (
                    <p className="text-[10.5px] font-medium text-muted-foreground">{dashboard.table.columns[1]}</p>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  {rows.map((row, i) => (
                    <div
                      key={`${row.title}-${i}`}
                      className="flex flex-1 items-center justify-between gap-2 border-t border-border px-4 py-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="grid size-7 shrink-0 place-items-center rounded-md bg-deep text-[11px] font-semibold text-secondary">
                          {row.title.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[12px] font-medium text-foreground">{row.title}</p>
                          {row.meta && (
                            <p className="truncate text-[10.5px] text-muted-foreground">{row.meta}</p>
                          )}
                        </div>
                      </div>
                      {row.value && (
                        <p className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${statusToneClass(row.value)}`}>
                          {row.value}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const LaptopScroll = ({
  label,
  title,
  mutedTitle,
  description,
  imageSrc,
  videoSrc,
  imageAlt = "",
  dashboard,
  className,
}: LaptopScrollProps) => {
  const { isRtl } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const ready = useWebildHold(canvasRef);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const header = headerRef.current;
    const canvas = canvasRef.current;
    const screen = screenRef.current;
    if (!section || !stage || !header || !canvas || !screen) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const media = !dashboard ? (screen.firstElementChild as HTMLImageElement | HTMLVideoElement | null) : null;
    const video = media instanceof HTMLVideoElement ? media : null;
    if (reduce) video?.pause();

    let renderer: THREE.WebGLRenderer | null = createRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    if (!renderer) ready();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 12);
    const world = new THREE.Group();
    const body = new THREE.Group();
    const lid = new THREE.Group();
    world.rotation.x = VIEW_TILT;
    body.position.copy(HINGE).negate();
    world.add(body, lid);
    scene.add(world);
    camera.position.z = DISTANCE;

    let canvasTex: THREE.CanvasTexture | null = null;
    let mediaTex: THREE.Texture | null = null;
    if (dashboard) {
      canvasTex = paintDashboardTexture(section, dashboard, isRtl);
    } else if (media) {
      mediaTex = video ? new THREE.VideoTexture(video) : new THREE.Texture(media as HTMLImageElement);
      mediaTex.colorSpace = THREE.SRGBColorSpace;
    }

    const displayMaterial = new THREE.MeshBasicMaterial({
      color: 0x000000,
      map: canvasTex ?? null,
      toneMapped: false,
    });
    const display = new THREE.Mesh(roundedScreen(), displayMaterial);
    display.position.set(DISPLAY.x, DISPLAY.y, DISPLAY.z).sub(HINGE);
    display.rotation.x = -DISPLAY.lean;
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.978, 0.64), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    glass.position.copy(display.position);
    glass.rotation.copy(display.rotation);
    glass.translateZ(0.002);
    display.translateZ(0.0035);
    lid.add(glass, display);

    const shadowTexture = softShadow();
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.58, 1.14),
      new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, opacity: 0.7, depthWrite: false, toneMapped: false }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -0.338, 0.14);
    const keyBed = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.318), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    keyBed.rotation.x = -Math.PI / 2;
    keyBed.position.set(0, -0.2983, 0.0075);
    body.add(shadow, keyBed);

    const budget = frameBudget();
    let environment: THREE.WebGLRenderTarget | null = null;
    let loaded = false;
    let dead = false;
    let inView = true;
    let drawn = -1;
    let lastDraw = 0;
    let videoFrame = 0;

    const draw = (opened: number) => {
      if (!renderer || !loaded) return;
      drawn = opened;
      lid.rotation.x = mix(CLOSED_ANGLE, OPEN_ANGLE, opened);
      displayMaterial.color.setScalar(smooth(range(opened, 0.2, 0.8)));
      renderer.render(scene, camera);
    };

    const render = () => {
      const travel = section.offsetHeight - stage.offsetHeight;
      const progress = reduce ? 1 : clamp01(-section.getBoundingClientRect().top / Math.max(1, travel));
      const opened = smooth(range(progress, 0, OPEN_AT));
      const faded = reduce ? 0 : range(progress, 0.06, 0.32);

      header.style.opacity = String(1 - faded);
      header.style.transform = `translate3d(0, ${(-faded * 3.5).toFixed(3)}rem, 0)`;
      canvas.style.opacity = loaded ? "1" : "0";

      if (inView && opened !== drawn) {
        const now = performance.now();
        if (renderer && now - lastDraw < 80 && budget.measure(now - lastDraw)) {
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * budget.scale());
        }
        lastDraw = now;
        draw(opened);
      }

      if (video && !reduce) {
        const open = opened > 0.6;
        if (open && video.paused) {
          video.currentTime = 0;
          void video.play().catch(() => {});
        } else if (!open && !video.paused) {
          video.pause();
          video.currentTime = 0;
        }
      }

      const settled = loaded ? range(progress, OPEN_AT, OPEN_AT + 0.05) : 0;
      screen.style.opacity = String(renderer ? settled : opened);
      screen.style.pointerEvents = (renderer ? settled : opened) > 0.5 ? "auto" : "none";
    };

    const measure = () => {
      const stageWidth = stage.clientWidth;
      const stageHeight = stage.clientHeight;
      const portrait = stageWidth < stageHeight;
      const laptop = portrait ? Math.min(stageWidth * 0.82, stageHeight * 0.5) : Math.min(stageWidth * 0.54, stageHeight * (reduce ? 0.6 : 0.76));
      const hinge = stageHeight * (reduce ? 0.75 : portrait ? 0.6 : 0.63);

      camera.aspect = stageWidth / stageHeight;
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(stageHeight / laptop / (2 * DISTANCE)));
      camera.setViewOffset(stageWidth, stageHeight, 0, stageHeight / 2 - hinge, stageWidth, stageHeight);
      camera.updateMatrixWorld();
      lid.rotation.x = OPEN_ANGLE;
      world.updateMatrixWorld(true);
      const corner = (x: number, y: number) => display.localToWorld(new THREE.Vector3((x * DISPLAY.width) / 2, (y * DISPLAY.height) / 2, 0)).project(camera);
      const a = corner(-1, 1);
      const b = corner(1, -1);
      const width = ((b.x - a.x) / 2) * stageWidth;
      const height = ((a.y - b.y) / 2) * stageHeight;
      screen.style.left = `${((a.x + 1) / 2) * stageWidth}px`;
      screen.style.top = `${((1 - a.y) / 2) * stageHeight}px`;
      screen.style.width = `${width}px`;
      screen.style.height = `${height}px`;
      screen.style.borderRadius = `${(CORNER / DISPLAY.width) * width}px`;

      if (dashboard) {
        const inner = screen.firstElementChild as HTMLElement | null;
        if (inner) {
          inner.style.transform = `scale(${width / VIRTUAL_W})`;
        }
      }

      renderer?.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * budget.scale());
      renderer?.setSize(stageWidth, stageHeight, false);
      drawn = -1;
      render();
    };

    const showMedia = () => {
      if (!media || !mediaTex) return;
      const width = video ? video.videoWidth : (media as HTMLImageElement).naturalWidth;
      const height = video ? video.videoHeight : (media as HTMLImageElement).naturalHeight;
      if (!width || !height || dead) return;
      const ratio = width / height;
      if (ratio < SCREEN_RATIO) mediaTex.repeat.set(1, ratio / SCREEN_RATIO);
      else mediaTex.repeat.set(SCREEN_RATIO / ratio, 1);
      mediaTex.offset.set((1 - mediaTex.repeat.x) / 2, (1 - mediaTex.repeat.y) / 2);
      if (renderer) mediaTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      mediaTex.needsUpdate = true;
      displayMaterial.map = mediaTex;
      displayMaterial.needsUpdate = true;
      drawn = -1;
      render();
    };

    const mediaEvent = video ? "loadeddata" : "load";
    if (media) {
      media.addEventListener(mediaEvent, showMedia);
      if (video ? video.readyState >= 2 : (media as HTMLImageElement).complete) showMedia();
    }

    const playFrame = () => {
      const opened = drawn;
      if (inView && opened > 0.2 && Number(screen.style.opacity) < 1) draw(opened);
      videoFrame = video?.requestVideoFrameCallback?.(playFrame) ?? 0;
    };
    if (video && !reduce) videoFrame = video.requestVideoFrameCallback?.(playFrame) ?? 0;

    if (renderer) {
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 1;
      if (canvasTex) {
        canvasTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      }
      if (dashboard && document.fonts?.ready) {
        const fontLoads = isRtl
          ? [
              '400 12px "Montserrat Arabic"',
              '500 12px "Montserrat Arabic"',
              '600 16px "Montserrat Arabic"',
              '700 24px "Montserrat Arabic"',
            ]
          : [
              '400 12px "Manrope"',
              '500 12px "Manrope"',
              '600 16px "Manrope"',
            ];
        const waitForFonts =
          typeof document.fonts.load === "function"
            ? Promise.allSettled(fontLoads.map((spec) => document.fonts.load(spec))).then(
                () => document.fonts.ready,
              )
            : document.fonts.ready;
        void waitForFonts.then(() => {
          if (dead || !renderer) return;
          const nextTex = paintDashboardTexture(section, dashboard, isRtl);
          nextTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
          const prevTex = canvasTex;
          canvasTex = nextTex;
          displayMaterial.map = nextTex;
          displayMaterial.needsUpdate = true;
          prevTex?.dispose();
          drawn = -1;
          render();
        });
      }
      environment = studioLight(renderer);
      scene.environment = environment.texture;
      new GLTFLoader()
        .setMeshoptDecoder(MeshoptDecoder)
        .loadAsync(localModelSrc(MODEL))
        .then(async ({ scene: model }) => {
          if (dead || !renderer) return;
          const meshes: THREE.Mesh[] = [];
          model.traverse((node) => {
            if (node instanceof THREE.Mesh) meshes.push(node);
          });
          const lidParts = new THREE.Group();
          lidParts.position.copy(HINGE).negate();
          lid.add(lidParts);
          body.add(model);
          meshes.forEach((mesh) => {
            const material = mesh.material as THREE.MeshStandardMaterial;
            if (HIDDEN_NODES.includes(mesh.name) || (material.transparent && material.opacity === 0)) mesh.visible = false;
            if (mesh.name === LOGO_NODE) {
              mesh.material = new THREE.MeshStandardMaterial({ color: 0x8d9095, metalness: 1, roughness: 0.12 });
              mesh.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, Math.sin(DISPLAY.lean), Math.cos(DISPLAY.lean)), Math.PI));
            }
            if (mesh.name === KEYS_NODE) mesh.material = new THREE.MeshPhysicalMaterial({ color: 0x474747, roughness: 1, specularIntensity: 0 });
            if (mesh.name === KEY_PLATE_NODE) mesh.material = new THREE.MeshPhysicalMaterial({ color: 0x050506, roughness: 1, specularIntensity: 0 });
            if (Number(mesh.name.split("_")[1]) >= FIRST_LID_NODE) lidParts.add(mesh);
          });
          await renderer.compileAsync(scene, camera);
          if (dead) return;
          loaded = true;
          drawn = -1;
          render();
          ready();
        })
        .catch((error) => {
          if (dead) return;
          console.warn("LaptopScroll: model failed to load", error);
          releaseRenderer(renderer);
          renderer = null;
          render();
          ready();
        });
    }

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    const view = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) render();
    });
    view.observe(section);
    if (!reduce) window.addEventListener("scroll", render, { passive: true });

    return () => {
      dead = true;
      resize.disconnect();
      view.disconnect();
      window.removeEventListener("scroll", render);
      media?.removeEventListener(mediaEvent, showMedia);
      if (videoFrame) video?.cancelVideoFrameCallback?.(videoFrame);
      scene.traverse((node) => {
        if (!(node instanceof THREE.Mesh)) return;
        node.geometry.dispose();
        const material = node.material as THREE.Material;
        Object.values(material).forEach((value) => value instanceof THREE.Texture && value.dispose());
        material.dispose();
      });
      canvasTex?.dispose();
      mediaTex?.dispose();
      shadowTexture.dispose();
      environment?.dispose();
      releaseRenderer(renderer);
    };
  }, [imageSrc, videoSrc, dashboard, isRtl, ready]);

  return (
    <section
      ref={sectionRef}
      aria-label={label || title}
      className={cn("relative h-[195svh] w-full bg-background text-foreground md:h-[220svh] motion-reduce:h-svh", className)}
    >
      <div ref={stageRef} className="sticky top-0 h-svh w-full overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_62%,color-mix(in_srgb,var(--secondary)_20%,transparent)_0%,color-mix(in_srgb,var(--accent)_6%,transparent)_45%,transparent_75%)]"
        />

        <div
          ref={headerRef}
          className="absolute inset-x-0 top-[clamp(4.5rem,11svh,7.5rem)] mx-auto flex w-[var(--container)] flex-col items-center text-center motion-reduce:top-[5svh]"
        >
          {label && (
            <div className="inline-flex items-center rounded-lg border border-border bg-card px-3 py-1.5 text-[length:var(--text-small)] text-foreground/85">
              <p>{label}</p>
            </div>
          )}
          <MutedAccentTitle
            text={title}
            muted={mutedTitle}
            as="h2"
            className="mt-4 max-w-[18ch] text-[length:var(--text-h1)] text-foreground"
          />
          {description && (
            <p className="mt-3 max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-0" />

        <div ref={screenRef} className="absolute overflow-hidden bg-background opacity-0">
          {dashboard ? (
            <LaptopDashboardScreen dashboard={dashboard} isRtl={isRtl} />
          ) : videoSrc ? (
            <video src={videoSrc} crossOrigin="anonymous" aria-label={imageAlt || title} muted loop playsInline preload="auto" className="h-full w-full object-cover" />
          ) : (
            <img src={imageSrc} crossOrigin="anonymous" alt={imageAlt} draggable={false} className="h-full w-full object-cover" />
          )}
        </div>
      </div>
    </section>
  );
};

export default LaptopScroll;
