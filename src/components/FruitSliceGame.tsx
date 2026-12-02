import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Lightbulb, LogOut, SlidersHorizontal, Sparkles, Trophy } from 'lucide-react';
import { OutfitItem } from '../data/outfits';
import { soundEngine } from '../utils/sound';
import { ChibiCharacterCanvas } from './ChibiCharacterCanvas';
import { PlayTimeBadge } from './RestReminderSystem';

interface FruitSliceGameProps {
  equippedOutfit: OutfitItem;
  savedHighScore: number;
  currentBulbs: number;
  playTimeSeconds: number;
  onEarnScore: (gainedPoints: number, newScore: number) => void;
  onExitGame: (finalScore: number) => void;
  onOpenBgmSettings: () => void;
}

type FruitKind =
  | 'watermelon'
  | 'banana'
  | 'apple'
  | 'pineapple'
  | 'orange'
  | 'strawberry';

interface ActiveFruit {
  id: number;
  kind: FruitKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  vr: number;
}

interface SlicedHalf {
  kind: FruitKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  vr: number;
  side: -1 | 1;
  alpha: number;
}

interface JuiceDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  life: number;
  maxLife: number;
}

interface ScorePopup {
  x: number;
  y: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface BladePoint {
  x: number;
  y: number;
  time: number;
}

const OUTLINE = '#2c1528';

const FRUIT_META: Record<
  FruitKind,
  { name: string; juiceColor: string; radius: number }
> = {
  watermelon: { name: '西瓜', juiceColor: '#ff4d6d', radius: 52 },
  banana: { name: '香蕉', juiceColor: '#ffe066', radius: 44 },
  apple: { name: '蘋果', juiceColor: '#ff6b6b', radius: 42 },
  pineapple: { name: '鳳梨', juiceColor: '#ffc93c', radius: 49 },
  orange: { name: '香橙', juiceColor: '#ff9234', radius: 40 },
  strawberry: { name: '草莓', juiceColor: '#ff477e', radius: 37 },
};

const FRUIT_KINDS: FruitKind[] = [
  'watermelon',
  'banana',
  'apple',
  'pineapple',
  'orange',
  'strawberry',
];

const WITCH_COACH_TIPS = [
  {
    tag: '操作說明',
    text: '移動或拖曳滑鼠劃開從下方拋出的西瓜、香蕉、蘋果與鳳梨！',
  },
  {
    tag: '加油鼓勵',
    text: '切開一顆水果就能獲得 99 分並轉換為 99 燈泡！節奏超棒，繼續連切衝高分♪',
  },
  {
    tag: '操作說明',
    text: '本模式可無限暢玩！隨時可點擊右上角「結束遊戲」保存最高紀錄～',
  },
  {
    tag: '加油鼓勵',
    text: '哇～手速好快！小魔女在這裡全力為你加油應援喔★',
  },
] as const;

function segmentIntersectsCircle(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  cx: number,
  cy: number,
  r: number
): boolean {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) {
    return Math.hypot(cx - x1, cy - y1) <= r;
  }
  const t = Math.max(0, Math.min(1, ((cx - x1) * dx + (cy - y1) * dy) / lenSq));
  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  return Math.hypot(cx - projX, cy - projY) <= r;
}

function drawFruitShape(
  ctx: CanvasRenderingContext2D,
  kind: FruitKind,
  radius: number,
  halfSide: -1 | 0 | 1
) {
  ctx.save();
  if (halfSide !== 0) {
    ctx.beginPath();
    if (halfSide === -1) {
      ctx.rect(-radius * 1.6, -radius * 1.6, radius * 1.6, radius * 3.2);
    } else {
      ctx.rect(0, -radius * 1.6, radius * 1.6, radius * 3.2);
    }
    ctx.clip();
  }

  switch (kind) {
    case 'watermelon': {
      const s = radius / 42;
      ctx.fillStyle = halfSide === 0 ? '#2e9e49' : '#ff4769';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (halfSide === 0) {
        ctx.strokeStyle = '#1b632d';
        ctx.lineWidth = 4 * s;
        for (const sx of [-16 * s, 0, 16 * s]) {
          ctx.beginPath();
          ctx.moveTo(sx, -radius + 7 * s);
          ctx.quadraticCurveTo(sx + 6 * s, 0, sx, radius - 7 * s);
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = '#2e9e49';
        ctx.lineWidth = 6 * s;
        ctx.beginPath();
        ctx.arc(0, 0, radius - 2 * s, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#24141d';
        for (const [bx, by] of [
          [-12 * s, -12 * s],
          [11 * s, -10 * s],
          [-8 * s, 12 * s],
          [13 * s, 11 * s],
        ]) {
          ctx.beginPath();
          ctx.ellipse(bx, by, 2.3 * s, 3.6 * s, 0.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }

    case 'banana': {
      const s = radius / 36;
      ctx.fillStyle = '#ffd93d';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.8 * s;
      ctx.beginPath();
      ctx.moveTo(-radius * 0.85, -radius * 0.45);
      ctx.quadraticCurveTo(0, radius * 1.05, radius * 0.9, -radius * 0.35);
      ctx.quadraticCurveTo(0, radius * 0.3, -radius * 0.85, -radius * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#7c4d25';
      ctx.beginPath();
      ctx.arc(-radius * 0.85, -radius * 0.45, 3.5 * s, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'apple': {
      const s = radius / 34;
      ctx.fillStyle = '#4ec75b';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.2 * s;
      ctx.beginPath();
      ctx.ellipse(9 * s, -radius + 2 * s, 10 * s, 5.5 * s, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = halfSide === 0 ? '#e63946' : '#fff0c9';
      ctx.strokeStyle = halfSide === 0 ? OUTLINE : '#e63946';
      ctx.lineWidth = halfSide === 0 ? 2.8 * s : 5.5 * s;
      ctx.beginPath();
      ctx.arc(-7 * s, 2 * s, radius * 0.72, 0, Math.PI * 2);
      ctx.arc(7 * s, 2 * s, radius * 0.72, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (halfSide === 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.ellipse(-11 * s, -8 * s, 5 * s, 9 * s, 0.35, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#5c3317';
        ctx.beginPath();
        ctx.arc(-4 * s, 2 * s, 2.2 * s, 0, Math.PI * 2);
        ctx.arc(4 * s, 2 * s, 2.2 * s, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'pineapple': {
      const s = radius / 40;
      ctx.fillStyle = '#38b000';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.4 * s;
      ctx.beginPath();
      ctx.moveTo(-14 * s, -radius * 0.55);
      ctx.lineTo(-18 * s, -radius * 1.15);
      ctx.lineTo(-6 * s, -radius * 0.85);
      ctx.lineTo(0, -radius * 1.3);
      ctx.lineTo(6 * s, -radius * 0.85);
      ctx.lineTo(18 * s, -radius * 1.15);
      ctx.lineTo(14 * s, -radius * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = halfSide === 0 ? '#ffb703' : '#ffe885';
      ctx.strokeStyle = halfSide === 0 ? OUTLINE : '#e08e00';
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.ellipse(0, 6 * s, radius * 0.68, radius * 0.82, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (halfSide === 0) {
        ctx.strokeStyle = '#c77200';
        ctx.lineWidth = 1.6 * s;
        ctx.beginPath();
        ctx.moveTo(-14 * s, -8 * s);
        ctx.lineTo(14 * s, 18 * s);
        ctx.moveTo(14 * s, -8 * s);
        ctx.lineTo(-14 * s, 18 * s);
        ctx.stroke();
      }
      break;
    }

    case 'orange': {
      const s = radius / 33;
      ctx.fillStyle = halfSide === 0 ? '#ff8c24' : '#ffb84d';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.8 * s;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (halfSide !== 0) {
        ctx.strokeStyle = '#fff5d6';
        ctx.lineWidth = 2.5 * s;
        ctx.beginPath();
        ctx.arc(0, 0, radius - 4 * s, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#4ec75b';
        ctx.beginPath();
        ctx.ellipse(6 * s, -radius + 2 * s, 7 * s, 4 * s, -0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'strawberry': {
      const s = radius / 30;
      ctx.fillStyle = '#ff3b6b';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.6 * s;
      ctx.beginPath();
      ctx.moveTo(0, radius);
      ctx.bezierCurveTo(-radius, radius * 0.3, -radius * 0.9, -radius * 0.7, 0, -radius * 0.7);
      ctx.bezierCurveTo(radius * 0.9, -radius * 0.7, radius, radius * 0.3, 0, radius);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#4ec75b';
      ctx.beginPath();
      ctx.ellipse(0, -radius * 0.7, 13 * s, 5 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffe58f';
      for (const [sx, sy] of [
        [-8 * s, -4 * s],
        [8 * s, -4 * s],
        [-5 * s, 8 * s],
        [5 * s, 8 * s],
        [0, 16 * s],
      ]) {
        ctx.beginPath();
        ctx.arc(sx, sy, 1.8 * s, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
  }

  ctx.restore();
}

export const FruitSliceGame: React.FC<FruitSliceGameProps> = ({
  equippedOutfit,
  savedHighScore,
  currentBulbs,
  playTimeSeconds,
  onEarnScore,
  onExitGame,
  onOpenBgmSettings,
}) => {
  const [score, setScore] = useState(0);
  const [slicedCount, setSlicedCount] = useState(0);
  const [coachIndex, setCoachIndex] = useState(0);
  const [coachPulseKey, setCoachPulseKey] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scoreRef = useRef(0);
  const onEarnScoreRef = useRef(onEarnScore);
  onEarnScoreRef.current = onEarnScore;

  const fruitsRef = useRef<ActiveFruit[]>([]);
  const halvesRef = useRef<SlicedHalf[]>([]);
  const dropsRef = useRef<JuiceDrop[]>([]);
  const popupsRef = useRef<ScorePopup[]>([]);
  const bladeRef = useRef<BladePoint[]>([]);
  const prevPointerRef = useRef<{ x: number; y: number } | null>(null);
  const nextFruitIdRef = useRef(1);

  const liveHighScore = Math.max(savedHighScore, score);

  // Cycle top-left little witch guide & cheer dialogue every 15s gently
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCoachIndex((prev) => (prev + 1) % WITCH_COACH_TIPS.length);
      setCoachPulseKey((k) => k + 1);
    }, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSliceSegment = useCallback(
    (x1: number, y1: number, x2: number, y2: number) => {
      const dist = Math.hypot(x2 - x1, y2 - y1);
      if (dist < 2) return;

      const fruits = fruitsRef.current;
      let hitCount = 0;

      for (let i = fruits.length - 1; i >= 0; i--) {
        const f = fruits[i];
        if (segmentIntersectsCircle(x1, y1, x2, y2, f.x, f.y, f.radius * 1.15)) {
          fruits.splice(i, 1);
          hitCount += 1;

          const meta = FRUIT_META[f.kind];
          // Spawn two flying sliced halves
          for (const side of [-1, 1] as const) {
            halvesRef.current.push({
              kind: f.kind,
              x: f.x + side * 8,
              y: f.y,
              vx: f.vx + side * (95 + Math.random() * 55),
              vy: f.vy - 45,
              radius: f.radius,
              rotation: f.rotation,
              vr: f.vr + side * 3.2,
              side,
              alpha: 1,
            });
          }

          // Juice droplets (enlarged proportionally)
          for (let j = 0; j < 14; j++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 75 + Math.random() * 200;
            dropsRef.current.push({
              x: f.x,
              y: f.y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 40,
              radius: 4 + Math.random() * 5.5,
              color: meta.juiceColor,
              life: 0,
              maxLife: 0.55 + Math.random() * 0.25,
            });
          }

          // Floating +99 popup
          popupsRef.current.push({
            x: f.x,
            y: f.y - 14,
            vy: -72,
            life: 0,
            maxLife: 0.78,
          });
        }
      }

      if (hitCount > 0) {
        soundEngine.playFruitSlice();
        const gained = hitCount * 99;
        scoreRef.current += gained;
        const newScore = scoreRef.current;
        setScore(newScore);
        setSlicedCount((c) => c + hitCount);
        onEarnScoreRef.current(gained, newScore);
      }
    },
    []
  );

  // Main physics + render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
    };

    resize();
    window.addEventListener('resize', resize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(canvas);

    let rafId = 0;
    let lastTime = performance.now();
    let nextSpawnAt = performance.now() + 250;

    const spawnWave = (w: number, h: number) => {
      const count = 1 + Math.floor(Math.random() * 3); // 1 to 3 fruits per wave
      const gravity = 760;

      for (let i = 0; i < count; i++) {
        const kind = FRUIT_KINDS[Math.floor(Math.random() * FRUIT_KINDS.length)];
        const meta = FRUIT_META[kind];
        const margin = Math.min(110, w * 0.14);
        const startX = margin + Math.random() * Math.max(80, w - margin * 2);
        const startY = h + meta.radius + 14;

        // Target apex comfortably inside upper-middle playfield (22%..50% from top)
        const targetApexY = h * (0.2 + Math.random() * 0.28);
        const riseDist = Math.max(220, startY - targetApexY);
        const vy = -Math.sqrt(2 * gravity * riseDist);

        // Aim gently toward center half of screen
        const centerBias = (w * 0.5 - startX) * (0.35 + Math.random() * 0.25);
        const vx = centerBias + (Math.random() - 0.5) * 90;

        fruitsRef.current.push({
          id: nextFruitIdRef.current++,
          kind,
          x: startX,
          y: startY,
          vx,
          vy,
          radius: meta.radius,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 3.4,
        });
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.045, (now - lastTime) / 1000);
      lastTime = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      const gravity = 760;

      if (now >= nextSpawnAt) {
        spawnWave(w, h);
        nextSpawnAt = now + 820 + Math.random() * 620;
      }

      // Update whole fruits
      for (let i = fruitsRef.current.length - 1; i >= 0; i--) {
        const f = fruitsRef.current[i];
        f.vy += gravity * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.rotation += f.vr * dt;
        if (f.y > h + f.radius + 80) {
          fruitsRef.current.splice(i, 1);
        }
      }

      // Update sliced halves
      for (let i = halvesRef.current.length - 1; i >= 0; i--) {
        const half = halvesRef.current[i];
        half.vy += gravity * dt;
        half.x += half.vx * dt;
        half.y += half.vy * dt;
        half.rotation += half.vr * dt;
        half.alpha = Math.max(0, half.alpha - dt * 0.45);
        if (half.y > h + 90 || half.alpha <= 0) {
          halvesRef.current.splice(i, 1);
        }
      }

      // Update juice drops
      for (let i = dropsRef.current.length - 1; i >= 0; i--) {
        const d = dropsRef.current[i];
        d.life += dt;
        d.vy += gravity * 0.7 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.life >= d.maxLife) {
          dropsRef.current.splice(i, 1);
        }
      }

      // Update score popups
      for (let i = popupsRef.current.length - 1; i >= 0; i--) {
        const p = popupsRef.current[i];
        p.life += dt;
        p.y += p.vy * dt;
        if (p.life >= p.maxLife) {
          popupsRef.current.splice(i, 1);
        }
      }

      // Prune old blade points (> 160ms)
      bladeRef.current = bladeRef.current.filter((pt) => now - pt.time <= 160);

      // Draw frame
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Draw Juice Drops
      for (const d of dropsRef.current) {
        const alpha = Math.max(0, 1 - d.life / d.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw Sliced Halves
      for (const half of halvesRef.current) {
        ctx.save();
        ctx.globalAlpha = half.alpha;
        ctx.translate(half.x, half.y);
        ctx.rotate(half.rotation);
        drawFruitShape(ctx, half.kind, half.radius, half.side);
        ctx.restore();
      }

      // Draw Active Whole Fruits
      for (const f of fruitsRef.current) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);
        drawFruitShape(ctx, f.kind, f.radius, 0);
        ctx.restore();
      }

      // Draw Glowing Magic Blade Trail
      const trail = bladeRef.current;
      if (trail.length >= 2) {
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const age = (now - p1.time) / 160;
          const alpha = Math.max(0, 1 - age);
          const width = Math.max(2.5, (i / trail.length) * 14 * alpha);

          ctx.save();
          ctx.lineCap = 'round';
          ctx.strokeStyle = `rgba(255, 232, 138, ${(alpha * 0.92).toFixed(3)})`;
          ctx.shadowColor = '#ffd873';
          ctx.shadowBlur = 14;
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(3)})`;
          ctx.lineWidth = Math.max(1.2, width * 0.42);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Draw Enlarged Floating +99 Bulb Popups
      for (const p of popupsRef.current) {
        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = '800 28px ui-monospace, SFMono-Regular, Menlo, sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#2a1230';
        ctx.lineWidth = 5;
        ctx.strokeText('+99 燈泡', p.x, p.y);
        ctx.fillStyle = '#ffe169';
        ctx.fillText('+99 燈泡', p.x, p.y);
        ctx.restore();
      }

      ctx.restore();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      resizeObserver?.disconnect();
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const now = performance.now();

      bladeRef.current.push({ x, y, time: now });
      if (prevPointerRef.current) {
        handleSliceSegment(prevPointerRef.current.x, prevPointerRef.current.y, x, y);
      }
      prevPointerRef.current = { x, y };
    },
    [handleSliceSegment]
  );

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    prevPointerRef.current = { x, y };
    bladeRef.current.push({ x, y, time: performance.now() });
  }, []);

  const handlePointerLeave = useCallback(() => {
    prevPointerRef.current = null;
  }, []);

  const currentTip = WITCH_COACH_TIPS[coachIndex];

  return (
    <main
      className="relative flex h-full w-full flex-col justify-between overflow-hidden select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 24%, #3c1e5c 0%, #201038 55%, #120822 100%)',
      }}
      aria-label="切水果小遊戲"
    >
      {/* Subtle orchard moonlit horizon ambiance */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#3a1f16]/75 via-[#2a1522]/35 to-transparent"
        aria-hidden="true"
      />

      {/* Interactive Fruit Slicing Playfield Canvas */}
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerLeave}
        onPointerLeave={handlePointerLeave}
        className="absolute inset-0 z-10 h-full w-full touch-none cursor-crosshair"
      />

      {/* Top Banner + HUD: Matching-style Game Title Row, Top-Left Scoreboard + Enlarged Witch Helper, Top-Right Controls */}
      <header className="pointer-events-none relative z-30 flex flex-col gap-3 px-4 pt-3.5 sm:px-7 sm:pt-5">
        {/* Top Centered Prominent Game Name Row */}
        <div className="flex justify-center">
          <div className="relative flex items-center gap-3 overflow-hidden rounded-full border-2 border-[#f4c062]/80 bg-gradient-to-b from-[#331a4e]/95 via-[#25123a]/95 to-[#1c0d2e]/95 px-7 py-2 shadow-[0_8px_26px_rgba(0,0,0,0.6)] backdrop-blur-md sm:px-10 sm:py-2.5">
            <span
              className="pointer-events-none absolute inset-x-4 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#ffe48f] to-transparent opacity-85"
              aria-hidden="true"
            />
            <Sparkles className="h-5 w-5 shrink-0 text-[#ffd873] sm:h-6 sm:w-6" />
            <h1 className="font-serif-tc whitespace-nowrap text-xl font-extrabold tracking-widest text-[#ffe8a6] drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] sm:text-[28px]">
              迷霧星夜 · 魔法切水果
            </h1>
            <Sparkles className="h-5 w-5 shrink-0 text-[#ffd873] sm:h-6 sm:w-6" />
          </div>
        </div>

        {/* Second Row: Top-Left Scoreboard & Enlarged Witch Helper + Top-Right BGM & Exit */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          {/* Top-Left Column: Scoreboard + Proportionally Enlarged Little Witch & 15s Dialogue */}
          <div className="flex flex-col items-start gap-2.5">
            <div className="pointer-events-auto flex flex-wrap items-center gap-4 rounded-2xl border-2 border-[#f4c062]/55 bg-[#221238]/90 px-5 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-md sm:gap-5">
              <div className="leading-tight">
                <div className="text-xs font-bold text-[#d7c2e8] sm:text-sm">
                  目前積分（= 燈泡）
                </div>
                <div className="font-mono-num text-2xl font-extrabold text-[#ffe27a] sm:text-[28px]">
                  {score.toLocaleString()}
                </div>
              </div>

              <span className="h-9 w-px bg-white/15" aria-hidden="true" />

              <div className="leading-tight">
                <div className="flex items-center gap-1 text-xs font-bold text-amber-300 sm:text-sm">
                  <Lightbulb className="h-4 w-4" />
                  <span>擁有燈泡</span>
                </div>
                <div className="font-mono-num text-2xl font-extrabold text-[#fff4de] sm:text-[28px]">
                  {currentBulbs.toLocaleString()}
                </div>
              </div>

              <span className="h-9 w-px bg-white/15" aria-hidden="true" />

              <div className="leading-tight">
                <div className="flex items-center gap-1 text-xs font-bold text-emerald-300 sm:text-sm">
                  <Trophy className="h-4 w-4" />
                  <span>最高紀錄</span>
                </div>
                <div className="font-mono-num text-2xl font-extrabold text-[#fff4de] sm:text-[28px]">
                  {liveHighScore.toLocaleString()}
                </div>
              </div>

              <span className="hidden h-9 w-px bg-white/15 sm:inline-block" aria-hidden="true" />

              <div className="hidden leading-tight sm:block">
                <div className="text-xs font-bold text-[#cbb8de] sm:text-sm">
                  已切開水果
                </div>
                <div className="font-mono-num text-xl font-extrabold text-[#ffd0ea] sm:text-2xl">
                  {slicedCount} 顆
                </div>
              </div>
            </div>

            {/* Proportionally Enlarged Static-Size Little Witch & Dialogue without colliding with bottom-left rest peek */}
            <div
              className="pointer-events-none flex w-[300px] flex-col items-center sm:w-[348px]"
              aria-live="polite"
            >
              <ChibiCharacterCanvas
                outfit={equippedOutfit}
                view="front"
                animMode="cheer"
                width={326}
                height={272}
                className="block h-[242px] w-[290px] sm:h-[272px] sm:w-[326px]"
              />

              <div
                key={coachPulseKey}
                className="animate-gentle-pop relative -mt-2 w-full rounded-2xl border-2 border-[#f5c451]/75 bg-[#25133b]/94 px-4.5 py-3 text-left shadow-[0_8px_24px_rgba(0,0,0,0.58)] backdrop-blur-md"
              >
                <span
                  className="absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-l-2 border-t-2 border-[#f5c451]/75 bg-[#25133b]"
                  aria-hidden="true"
                />
                <div className="text-sm font-extrabold leading-tight text-[#ffd873] sm:text-[15px]">
                  {currentTip.tag}
                </div>
                <p className="text-[15px] font-bold leading-snug text-[#fff4e2] sm:text-base">
                  {currentTip.text}
                </p>
              </div>
            </div>
          </div>

          <div className="pointer-events-auto flex flex-col items-end gap-2.5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={onOpenBgmSettings}
                className="flex h-12 items-center gap-2 rounded-full border-2 border-[#b58a63] bg-[#261538]/90 px-5 text-sm font-extrabold text-[#ffe7b8] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform hover:scale-[1.03] hover:border-[#ffd873] active:scale-95 sm:h-[54px] sm:px-5.5 sm:text-base"
                aria-label="開啟 BGM 設定"
              >
                <SlidersHorizontal className="h-5 w-5 shrink-0 text-[#ffd873]" />
                <span className="whitespace-nowrap">BGM設定</span>
              </button>

              <button
                type="button"
                onClick={() => onExitGame(score)}
                className="flex h-12 items-center gap-2 rounded-full border-2 border-[#f4c062] bg-gradient-to-b from-[#ffe28a] to-[#e99a2e] px-5 text-sm font-extrabold text-[#2e1809] shadow-[0_6px_18px_rgba(0,0,0,0.5)] transition-transform hover:scale-[1.03] active:scale-95 sm:h-[54px] sm:px-6 sm:text-base"
                aria-label="結束遊戲並保存最高紀錄"
              >
                <LogOut className="h-5 w-5 shrink-0" />
                <span className="whitespace-nowrap">結束遊戲</span>
              </button>
            </div>

            <PlayTimeBadge playTimeSeconds={playTimeSeconds} />
          </div>
        </div>
      </header>
    </main>
  );
};
