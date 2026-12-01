"use client";

import { useEffect, useRef } from "react";

// A low-poly town street drawn in real time at a tiny resolution, then scaled up with hard pixels,
// the way late-90s consoles rendered: flat-shaded boxes, per-strip distance fog,
// colour banding with ordered dithering, and the camera creeping slowly down the road.
// Everything is seeded (not Math.random) so the town is the same every visit.

type RGB = [number, number, number];

const FOG: RGB = [128, 127, 120];
const SKY_TOP: RGB = [46, 46, 43];
const ROAD: RGB = [34, 33, 31];
const KERB: RGB = [70, 68, 63];
const LOOP = 160; // the street repeats every LOOP units
const FOG_START = 6;
const FOG_END = 62;
const CAM_Y = 1.7;
const NEAR = 0.35;
const FPS = 30;

// 4x4 Bayer matrix for ordered dithering
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Window = { z0: number; z1: number; y0: number; y1: number; lit: boolean };
type Building = {
  side: -1 | 1;
  z0: number;
  z1: number;
  inner: number;
  outer: number;
  h: number;
  base: RGB;
  windows: Window[];
};

function buildTown() {
  const rand = seeded(1999);
  const buildings: Building[] = [];
  for (const side of [-1, 1] as const) {
    let z = 0;
    while (z < LOOP) {
      const len = 6 + rand() * 9;
      const h = 4 + rand() * 11;
      const grey = 38 + rand() * 30;
      const warm = rand() * 10;
      const windows: Window[] = [];
      for (let y = 1.6; y < h - 1.2; y += 3) {
        for (let wz = z + 1; wz < z + len - 1.6; wz += 2.6) {
          if (rand() < 0.2) continue; // some walls are blank
          windows.push({ z0: wz, z1: wz + 1.3, y0: y, y1: y + 1.5, lit: rand() < 0.1 });
        }
      }
      const inner = 6.6 + rand() * 1.4;
      buildings.push({
        side,
        z0: z,
        z1: z + len,
        inner,
        outer: inner + 9,
        h,
        base: [grey + warm, grey + warm * 0.5, grey - warm * 0.3],
        windows,
      });
      z += len + (rand() < 0.3 ? 2 + rand() * 3 : 0); // the odd alley
    }
  }
  const poles: number[] = [];
  for (let z = 4; z < LOOP; z += 16) poles.push(z);
  const lamps: number[] = [];
  for (let z = 10; z < LOOP; z += 26) lamps.push(z);
  return { buildings, poles, lamps };
}

const TOWN = buildTown();

const ASH = (() => {
  const rand = seeded(42);
  return Array.from({ length: 70 }, () => ({
    x: rand(),
    y: rand(),
    speed: 0.05 + rand() * 0.09,
    sway: rand() * Math.PI * 2,
  }));
})();

const WISPS = (() => {
  const rand = seeded(7);
  return Array.from({ length: 7 }, () => ({
    x: rand(),
    y: 0.35 + rand() * 0.5,
    r: 0.25 + rand() * 0.3,
    speed: 0.004 + rand() * 0.01,
  }));
})();

function fogK(depth: number) {
  const k = Math.min(Math.max((depth - FOG_START) / (FOG_END - FOG_START), 0), 1);
  return Math.pow(k, 0.75);
}

function mix(c: RGB, k: number, shade = 1): string {
  const r = c[0] * shade * (1 - k) + FOG[0] * k;
  const g = c[1] * shade * (1 - k) + FOG[1] * k;
  const b = c[2] * shade * (1 - k) + FOG[2] * k;
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

type Light = { x: number; y: number };

function render(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  speed: number,
  light: Light | null,
) {
  const f = H * 0.95;
  const horizon = H * 0.45;
  const camZ = t * speed;
  const base = Math.floor(camZ / LOOP) * LOOP;

  const px = (x: number, z: number) => W / 2 + (x * f) / (z - camZ);
  const py = (y: number, z: number) => horizon - ((y - CAM_Y) * f) / (z - camZ);

  const quad = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, color: string) => {
    // a vertical quad running from (x0,z0) to (x1,z1), between heights y0 and y1
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(px(x0, z0), py(y0, z0));
    ctx.lineTo(px(x0, z0), py(y1, z0));
    ctx.lineTo(px(x1, z1), py(y1, z1));
    ctx.lineTo(px(x1, z1), py(y0, z1));
    ctx.closePath();
    ctx.fill();
  };

  // sky fading into the fog at the horizon
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, `rgb(${SKY_TOP.join(",")})`);
  sky.addColorStop(1, `rgb(${FOG.join(",")})`);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, Math.ceil(horizon) + 1);

  // the road, one scanline at a time so the fog bands with distance
  for (let y = Math.ceil(horizon) + 1; y < H; y++) {
    const depth = (CAM_Y * f) / (y - horizon);
    ctx.fillStyle = mix(ROAD, fogK(depth));
    ctx.fillRect(0, y, W, 1);
  }

  // pavements and lane dashes, in 3-unit strips
  const zStart = camZ + NEAR;
  const zEnd = camZ + FOG_END + 4;
  for (let z = Math.floor(zStart / 3) * 3; z < zEnd; z += 3) {
    const z0 = Math.max(z, zStart);
    const z1 = z + 3;
    const color = mix(KERB, fogK(z0 - camZ), 0.9);
    for (const side of [-1, 1]) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(px(side * 4.2, z0), py(0, z0));
      ctx.lineTo(px(side * 7, z0), py(0, z0));
      ctx.lineTo(px(side * 7, z1), py(0, z1));
      ctx.lineTo(px(side * 4.2, z1), py(0, z1));
      ctx.fill();
    }
    if (Math.floor(z / 3) % 3 === 0) {
      ctx.fillStyle = mix([120, 112, 90], fogK(z0 - camZ));
      ctx.beginPath();
      ctx.moveTo(px(-0.1, z0), py(0, z0));
      ctx.lineTo(px(0.1, z0), py(0, z0));
      ctx.lineTo(px(0.1, z0 + 1.5), py(0, z0 + 1.5));
      ctx.lineTo(px(-0.1, z0 + 1.5), py(0, z0 + 1.5));
      ctx.fill();
    }
  }

  // everything standing up, gathered then drawn far to near
  const items: { z: number; draw: () => void }[] = [];

  for (let k = 0; k < 2; k++) {
    const off = base + k * LOOP;

    for (const b of TOWN.buildings) {
      const z0 = b.z0 + off;
      const z1 = b.z1 + off;
      if (z1 <= zStart || z0 > zEnd) continue;
      const xi = b.side * b.inner;
      const xo = b.side * b.outer;
      items.push({
        z: Math.max(z0, zStart),
        draw: () => {
          // the wall facing the road, in 2-unit strips so the fog bands across it
          const shade = b.side < 0 ? 0.62 : 0.5;
          for (let s = Math.max(z0, zStart); s < z1; s += 2) {
            const e = Math.min(s + 2, z1);
            quad(xi, 0, s, xi, b.h, e, mix(b.base, fogK(s - camZ), shade));
          }
          // the end wall facing the camera
          if (z0 > zStart) quad(xi, 0, z0, xo, b.h, z0, mix(b.base, fogK(z0 - camZ), 0.78));
          // windows
          for (const w of b.windows) {
            const wz0 = w.z0 + off;
            const wz1 = w.z1 + off;
            if (wz1 <= zStart || wz0 > zEnd) continue;
            const s = Math.max(wz0, zStart);
            const kf = fogK(s - camZ);
            const color = w.lit ? mix([170, 132, 70], kf * 0.75) : mix([22, 22, 21], kf);
            quad(xi - b.side * 0.02, w.y0, s, xi - b.side * 0.02, w.y1, wz1, color);
          }
        },
      });
    }

    // telephone poles on the right, with sagging wires to the next pole
    for (let i = 0; i < TOWN.poles.length; i++) {
      const z = TOWN.poles[i] + off;
      if (z <= zStart || z > zEnd) continue;
      const kf = fogK(z - camZ);
      const wood = mix([44, 38, 32], kf);
      items.push({
        z,
        draw: () => {
          quad(5.05, 0, z, 5.35, 9, z, wood);
          quad(4, 8.2, z, 6.4, 8.45, z, wood);
        },
      });
    }

    // street lamps on the left
    TOWN.lamps.forEach((lz, i) => {
      const z = lz + off;
      if (z <= zStart || z > zEnd) return;
      const kf = fogK(z - camZ);
      const metal = mix([30, 30, 30], kf);
      // one lamp is failing
      const dying = i === 2 && (Math.sin(t * 9) > 0.6 || Math.sin(t * 1.3) > 0.92);
      items.push({
        z,
        draw: () => {
          quad(-5.3, 0, z, -5.1, 6, z, metal);
          quad(-5.3, 5.85, z, -4, 6.05, z, metal);
          if (dying) return;
          const gx = px(-4.1, z);
          const gy = py(5.8, z);
          const r = (3.2 * f) / (z - camZ);
          const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
          glow.addColorStop(0, `rgba(255,214,150,${0.5 * (1 - kf)})`);
          glow.addColorStop(1, "rgba(255,214,150,0)");
          ctx.fillStyle = glow;
          ctx.fillRect(gx - r, gy - r, r * 2, r * 2);
        },
      });
    });
  }

  items.sort((a, b) => b.z - a.z);
  for (const item of items) item.draw();

  // wires, drawn as sagging polylines and clipped at the camera
  ctx.lineWidth = 1;
  for (let k = 0; k < 2; k++) {
    const off = base + k * LOOP;
    for (const pz of TOWN.poles) {
      const za = pz + off;
      const zb = za + 16;
      if (zb <= zStart || za > zEnd) continue;
      for (const wx of [4.2, 5.2, 6.2]) {
        ctx.strokeStyle = mix([20, 20, 20], fogK(Math.max(za, zStart) + 8 - camZ));
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 1.0001; s += 0.1) {
          const z = za + s * 16;
          if (z <= zStart) continue;
          const y = 8.35 - 1.2 * 4 * s * (1 - s);
          const x = px(wx, z);
          const yy = py(y, z);
          if (!started) {
            ctx.moveTo(x, yy);
            started = true;
          } else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      }
    }
  }

  // drifting fog banks
  for (const w of WISPS) {
    const x = (((w.x + t * w.speed) % 1.4) - 0.2) * W;
    const y = w.y * H;
    const r = w.r * W;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${FOG.join(",")},0.3)`);
    g.addColorStop(1, `rgba(${FOG.join(",")},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // ash falling
  ctx.fillStyle = "rgba(215,212,200,0.75)";
  for (const a of ASH) {
    const y = ((a.y + t * a.speed) % 1) * H;
    const x = ((a.x + Math.sin(t * 0.7 + a.sway) * 0.02 + 1) % 1) * W;
    ctx.fillRect(x | 0, y | 0, 1, 1);
  }

  // the flashlight
  if (light) {
    const g = ctx.createRadialGradient(light.x, light.y, 0, light.x, light.y, H * 0.95);
    g.addColorStop(0, "rgba(255,240,210,0.06)");
    g.addColorStop(0.22, "rgba(0,0,0,0)");
    g.addColorStop(0.6, "rgba(0,0,0,0.35)");
    g.addColorStop(1, "rgba(0,0,0,0.7)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  // colour banding with ordered dithering, like a 16-bit framebuffer
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const bias = (BAYER[(y & 3) * 4 + (x & 3)] - 7.5) * 1.1;
      d[i] = Math.round((d[i] + bias) / 8) * 8;
      d[i + 1] = Math.round((d[i + 1] + bias) / 8) * 8;
      d[i + 2] = Math.round((d[i + 2] + bias) / 8) * 8;
    }
  }
  ctx.putImageData(img, 0, 0);
}

export default function FogTown({
  speed = 1.1,
  flashlight = false,
}: {
  speed?: number;
  flashlight?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let visible = true;
    let frame = 0;
    let last = 0;
    const start = performance.now();
    const target = { x: 0.68, y: 0.5 };
    const light = { x: 0, y: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      // roughly 400 pixels across on desktop, fewer on phones, so the pixels stay chunky
      W = rect.width < 640 ? 220 : 400;
      H = Math.max(1, Math.round((W * rect.height) / rect.width));
      canvas.width = W;
      canvas.height = H;
      light.x = target.x * W;
      light.y = target.y * H;
      draw((performance.now() - start) / 1000);
    };

    const draw = (t: number) => {
      if (!W) return;
      light.x += (target.x * W - light.x) * 0.12;
      light.y += (target.y * H - light.y) * 0.12;
      render(ctx, W, H, t, speed, flashlight ? light : null);
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      if (now - last < 1000 / FPS) return;
      last = now;
      draw((now - start) / 1000);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      target.x = (e.clientX - rect.left) / rect.width;
      target.y = (e.clientY - rect.top) / rect.height;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);
    if (flashlight) window.addEventListener("pointermove", onPointer);
    resize();
    if (!still) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [speed, flashlight]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full bg-[#767570] [image-rendering:pixelated]"
    />
  );
}
