import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Camera, Shirt, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { OutfitItem } from '../data/outfits';
import { soundEngine } from '../utils/sound';
import { BEACH_EXPRESSION_DURATION_MS } from '../utils/storage';
import { CharacterAnimMode, ChibiCharacterCanvas } from './ChibiCharacterCanvas';
import { OrangeCatCanvas } from './OrangeCatCanvas';
import { PlayTimeBadge } from './RestReminderSystem';
import { TaiwanTimeBadge } from './TaiwanTimeBadge';
import { WitchFloatingDialogue } from './WitchFloatingDialogue';

interface BeachSceneProps {
  equippedOutfit: OutfitItem;
  hasCollar: boolean;
  isCatPetted: boolean;
  catPetNonce: number;
  playTimeSeconds: number;
  onPetCat: () => void;
  onOpenBgmSettings: () => void;
  onReturnMain: () => void;
  onOpenWardrobe: () => void;
  reactionNonce: number;
  onWitchClick: () => void;
  onPhotoTaken?: () => void;
  onPhotoModeChange?: (inPhotoMode: boolean) => void;
  onSyncSave?: () => void;
}

type PhotoStep = 'none' | 'viewfinder' | 'captured';
type BeachExpressionId =
  | 'expr_cry'
  | 'expr_angry'
  | 'expr_laugh'
  | 'expr_aggrieved'
  | 'expr_happy';

const BEACH_EXPRESSIONS: {
  id: BeachExpressionId;
  num: string;
  label: string;
}[] = [
  { id: 'expr_cry', num: '1', label: '哭哭' },
  { id: 'expr_angry', num: '2', label: '生氣' },
  { id: 'expr_laugh', num: '3', label: '大笑' },
  { id: 'expr_aggrieved', num: '4', label: '委屈' },
  { id: 'expr_happy', num: '5', label: '幸福' },
];

const OUTLINE = '#331c2c';

interface SeagullFlight {
  offsetPhase: number;
  yRatio: number;
  speedPxPerSec: number;
  scale: number;
  flapSpeed: number;
  waveAmp: number;
}

const SEAGULLS: SeagullFlight[] = [
  { offsetPhase: 0.08, yRatio: 0.19, speedPxPerSec: 175, scale: 1.15, flapSpeed: 6.2, waveAmp: 9 },
  { offsetPhase: 0.34, yRatio: 0.25, speedPxPerSec: 152, scale: 0.94, flapSpeed: 6.8, waveAmp: 7 },
  { offsetPhase: 0.62, yRatio: 0.15, speedPxPerSec: 198, scale: 0.82, flapSpeed: 7.4, waveAmp: 6 },
  { offsetPhase: 0.84, yRatio: 0.30, speedPxPerSec: 164, scale: 1.04, flapSpeed: 5.9, waveAmp: 8 },
];

function drawCozySeagull(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  flapPhase: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const wingY = Math.sin(flapPhase) * 14;
  const rearWingY = Math.sin(flapPhase - 0.35) * 11;

  // Far wing
  ctx.fillStyle = '#e7d7f4';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 1.9;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -2);
  ctx.quadraticCurveTo(10, -14 + rearWingY, 24, -6 + rearWingY * 1.15);
  ctx.quadraticCurveTo(13, -3 + rearWingY * 0.5, 6, 1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Streamlined seagull body facing left (flying right -> left)
  ctx.fillStyle = '#fff6eb';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.ellipse(2, 1, 16, 6.2, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tail feathers on right
  ctx.fillStyle = '#d8c5eb';
  ctx.beginPath();
  ctx.moveTo(15, -1);
  ctx.lineTo(25, -4);
  ctx.lineTo(23, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Golden-peach beak pointing left
  ctx.fillStyle = '#ffb66b';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-13, 0);
  ctx.lineTo(-22, 2);
  ctx.lineTo(-13, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cute eye
  ctx.fillStyle = OUTLINE;
  ctx.beginPath();
  ctx.arc(-9.5, -0.4, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Near wing
  ctx.fillStyle = '#fff9f0';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-3, 0);
  ctx.quadraticCurveTo(6, -15 + wingY, 22, -8 + wingY * 1.25);
  ctx.quadraticCurveTo(12, -2 + wingY * 0.45, 5, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

const BeachSeagullsCanvas: React.FC<{ paused?: boolean }> = ({ paused = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  const lastNowRef = useRef<number>(0);
  const frozenNowRef = useRef<number | null>(null);

  useEffect(() => {
    pausedRef.current = paused;
    if (paused) {
      frozenNowRef.current = lastNowRef.current || performance.now();
    } else {
      frozenNowRef.current = null;
    }
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
    };

    resize();
    window.addEventListener('resize', resize);

    const render = (rawNow: number) => {
      const now = pausedRef.current
        ? (frozenNowRef.current ?? (lastNowRef.current || rawNow))
        : rawNow;
      lastNowRef.current = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      const t = prefersReduced ? 2.4 : now / 1000;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const span = w + 180;
      for (const gull of SEAGULLS) {
        const traveled = (t * gull.speedPxPerSec + gull.offsetPhase * span) % span;
        const x = w + 90 - traveled;
        const y = h * gull.yRatio + Math.sin(t * 2.2 + gull.offsetPhase * 10) * gull.waveAmp;
        drawCozySeagull(ctx, x, y, gull.scale, t * gull.flapSpeed + gull.offsetPhase * 6);
      }

      ctx.restore();

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  );
};

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

const FIREWORK_COLORS = [
  '#ffe066',
  '#ff85b3',
  '#7ce8ff',
  '#c89eff',
  '#8affb8',
  '#ffb36b',
  '#ffffff',
];

const FireworksOverlay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: FireworkParticle[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let nextBurstAt = 0;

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

    const spawnBurst = (cx: number, cy: number) => {
      const baseColor =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const secondColor =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const count = 34 + Math.floor(Math.random() * 14);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
        const speed = 75 + Math.random() * 165;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 0.95 + Math.random() * 0.65,
          color: i % 2 === 0 ? baseColor : secondColor,
          size: 2.2 + Math.random() * 2.2,
        });
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      if (now >= nextBurstAt) {
        // Prefer perimeter / surrounding zones around the center memory frame
        const side = Math.random();
        const bx =
          side < 0.35
            ? w * (0.08 + Math.random() * 0.2)
            : side < 0.7
              ? w * (0.72 + Math.random() * 0.2)
              : w * (0.15 + Math.random() * 0.7);
        const by =
          side >= 0.7
            ? h * (0.08 + Math.random() * 0.16)
            : h * (0.14 + Math.random() * 0.56);
        spawnBurst(bx, by);
        nextBurstAt = now + 380 + Math.random() * 340;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.vy += 120 * dt;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.5 + 0.5 * alpha), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
      rafId = requestAnimationFrame(tick);
    };

    // Initial immediate twin firework burst
    const initW = canvas.clientWidth || window.innerWidth;
    const initH = canvas.clientHeight || window.innerHeight;
    spawnBurst(initW * 0.2, initH * 0.26);
    spawnBurst(initW * 0.8, initH * 0.24);

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] h-full w-full"
    />
  );
};

export const BeachScene: React.FC<BeachSceneProps> = ({
  equippedOutfit,
  hasCollar,
  isCatPetted,
  catPetNonce,
  playTimeSeconds,
  onPetCat,
  onOpenBgmSettings,
  onReturnMain,
  onOpenWardrobe,
  reactionNonce,
  onWitchClick,
  onPhotoTaken,
  onPhotoModeChange,
  onSyncSave,
}) => {
  const [photoStep, setPhotoStep] = useState<PhotoStep>('none');
  const [capturedPhotoUrl, setCapturedPhotoUrl] = useState<string | null>(null);
  const [fireworksActive, setFireworksActive] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [activeExpression, setActiveExpression] = useState<BeachExpressionId | null>(null);

  const stageRef = useRef<HTMLElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const exprTimerRef = useRef<number | null>(null);

  const isPhotoMode = photoStep !== 'none';
  const isFrozen = photoStep === 'captured';
  const isExprLocked = activeExpression !== null;
  const witchAnimMode: CharacterAnimMode = activeExpression ?? 'beach_wave';

  useEffect(() => {
    onPhotoModeChange?.(isPhotoMode);
    return () => onPhotoModeChange?.(false);
  }, [isPhotoMode, onPhotoModeChange]);

  useEffect(() => {
    return () => {
      if (exprTimerRef.current) window.clearTimeout(exprTimerRef.current);
    };
  }, []);

  const handleTriggerExpression = useCallback(
    (exprId: BeachExpressionId) => {
      if (isExprLocked || isFrozen) return;
      soundEngine.playClick();
      setActiveExpression(exprId);
      if (exprTimerRef.current) window.clearTimeout(exprTimerRef.current);
      exprTimerRef.current = window.setTimeout(() => {
        setActiveExpression(null);
        exprTimerRef.current = null;
      }, BEACH_EXPRESSION_DURATION_MS);
    },
    [isExprLocked, isFrozen]
  );

  const captureBeachSnapshot = useCallback((): string | null => {
    const stageEl = stageRef.current;
    const bgImg = bgImgRef.current;
    if (!stageEl || !bgImg || !bgImg.complete || bgImg.naturalWidth === 0) {
      return null;
    }

    const stageRect = stageEl.getBoundingClientRect();
    const stageAspect = Math.max(0.5, stageRect.width / Math.max(1, stageRect.height));
    const outW = 1280;
    const outH = Math.max(1, Math.round(outW / stageAspect));
    const offscreen = document.createElement('canvas');
    offscreen.width = outW;
    offscreen.height = outH;
    const ctx = offscreen.getContext('2d');
    if (!ctx) return null;

    // 1. Draw object-cover backdrop image matching screen crop
    const imgRatio = bgImg.naturalWidth / bgImg.naturalHeight;
    const stageRatio = stageRect.width / Math.max(1, stageRect.height);
    let sx = 0;
    let sy = 0;
    let sw = bgImg.naturalWidth;
    let sh = bgImg.naturalHeight;
    if (imgRatio > stageRatio) {
      sw = bgImg.naturalHeight * stageRatio;
      sx = (bgImg.naturalWidth - sw) / 2;
    } else {
      sh = bgImg.naturalWidth / stageRatio;
      sy = (bgImg.naturalHeight - sh) / 2;
    }
    ctx.drawImage(bgImg, sx, sy, sw, sh, 0, 0, outW, outH);

    // Subtle twilight gradient matching scene
    const grad = ctx.createLinearGradient(0, 0, 0, outH);
    grad.addColorStop(0, 'rgba(18, 7, 33, 0.25)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(1, 'rgba(20, 9, 36, 0.42)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, outW, outH);

    // 2. Draw all visible scene canvases (seagulls, witch, orange cat) in DOM order
    const canvases = stageEl.querySelectorAll('canvas');
    canvases.forEach((canvasEl) => {
      if (canvasEl.width === 0 || canvasEl.height === 0) return;
      const r = canvasEl.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const dx = ((r.left - stageRect.left) / Math.max(1, stageRect.width)) * outW;
      const dy = ((r.top - stageRect.top) / Math.max(1, stageRect.height)) * outH;
      const dw = (r.width / Math.max(1, stageRect.width)) * outW;
      const dh = (r.height / Math.max(1, stageRect.height)) * outH;
      try {
        ctx.drawImage(canvasEl, dx, dy, dw, dh);
      } catch {
        // Ignore unexpected canvas draw issues safely
      }
    });

    try {
      return offscreen.toDataURL('image/png');
    } catch {
      return null;
    }
  }, []);

  const handleEnterPhotoMode = useCallback(() => {
    if (isExprLocked) return;
    soundEngine.playClick();
    setCapturedPhotoUrl(null);
    setFireworksActive(false);
    setPhotoStep('viewfinder');
  }, [isExprLocked]);

  const handleSnapPhoto = useCallback(() => {
    if (exprTimerRef.current) {
      window.clearTimeout(exprTimerRef.current);
      exprTimerRef.current = null;
    }
    soundEngine.playCameraShutter();
    const snapshot = captureBeachSnapshot();
    setCapturedPhotoUrl(snapshot);
    setFireworksActive(false);
    setShowFlash(true);
    setPhotoStep('captured');
    onPhotoTaken?.();
    window.setTimeout(() => setShowFlash(false), 260);
  }, [captureBeachSnapshot, onPhotoTaken]);

  const handleCelebrateMemory = useCallback(() => {
    if (fireworksActive) return;
    soundEngine.playFireworkBurst();
    setFireworksActive(true);
  }, [fireworksActive]);

  const handleClosePhotoToBeach = useCallback(() => {
    soundEngine.playClick();
    if (exprTimerRef.current) {
      window.clearTimeout(exprTimerRef.current);
      exprTimerRef.current = null;
    }
    setFireworksActive(false);
    setCapturedPhotoUrl(null);
    setActiveExpression(null);
    setPhotoStep('none');
    onSyncSave?.();
  }, [onSyncSave]);

  const handleExitPhotoToBeach = useCallback(() => {
    if (!fireworksActive) return;
    handleClosePhotoToBeach();
  }, [fireworksActive, handleClosePhotoToBeach]);

  return (
    <main
      ref={stageRef}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#180d2c] select-none"
      aria-label="月夜海灘場景"
    >
      {/* Uploaded Moonlit Purple Beach Scene Backdrop */}
      <img
        ref={bgImgRef}
        src="/assets/aistudio/_________724ddb72.png"
        alt="月夜海灘場景背景"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        draggable={false}
      />

      {/* Subtle vignette & gentle sea-breeze shimmer overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140924]/45 via-transparent to-[#120721]/30"
        aria-hidden="true"
      />

      {/* Swiftly flying matching-style seagulls gliding from right to left behind UI buttons */}
      <BeachSeagullsCanvas paused={isFrozen} />

      {/* Animated coastal breeze particles (hidden in clean photo mode or frozen cleanly) */}
      {!isPhotoMode && (
        <div className="pointer-events-none absolute inset-0 z-[6] overflow-hidden" aria-hidden="true">
          <span
            className="absolute left-[12%] top-[36%] h-0.5 w-24 rounded-full bg-gradient-to-r from-transparent via-[#ffdcf2]/45 to-transparent animate-pulse"
            style={{ animationDuration: '3.2s' }}
          />
          <span
            className="absolute left-[56%] top-[44%] h-0.5 w-32 rounded-full bg-gradient-to-r from-transparent via-[#ffe9b8]/40 to-transparent animate-pulse"
            style={{ animationDuration: '4.1s', animationDelay: '0.8s' }}
          />
          <span
            className="absolute left-[28%] top-[62%] h-0.5 w-28 rounded-full bg-gradient-to-r from-transparent via-[#ffd6f0]/40 to-transparent animate-pulse"
            style={{ animationDuration: '3.7s', animationDelay: '1.5s' }}
          />
        </div>
      )}

      {/* Top Navigation Bar (hidden during Photo Mode so only clean beach, witch, cat & seagulls remain) */}
      {!isPhotoMode && (
        <header className="relative z-30 flex flex-wrap items-start justify-between gap-3 px-4 pt-4 sm:px-7 sm:pt-6">
          {/* Left Column: Return Button + 5 Expression Buttons on its right + Universal Play Time readout below */}
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={onReturnMain}
                disabled={isExprLocked}
                className={`flex h-12 items-center gap-2 rounded-full border-2 border-[#f4c062]/80 bg-[#261538]/88 px-5 text-sm font-extrabold text-[#fff4e0] shadow-[0_6px_18px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-transform sm:h-[54px] sm:px-6 sm:text-base ${
                  isExprLocked
                    ? 'cursor-not-allowed opacity-50'
                    : 'hover:scale-[1.03] hover:border-[#ffe28a] active:scale-95'
                }`}
                aria-label="返回場景回到主畫面"
              >
                <ArrowLeft className="h-5 w-5 shrink-0 text-[#ffd873]" />
                <span className="whitespace-nowrap">返回場景</span>
              </button>

              {/* 5 Expression Buttons directly to the right of Return Scene (5s animation & locks other buttons) */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="group" aria-label="海灘小魔女表情選單">
                {BEACH_EXPRESSIONS.map((expr) => {
                  const isActive = activeExpression === expr.id;
                  return (
                    <button
                      key={expr.id}
                      type="button"
                      onClick={() => handleTriggerExpression(expr.id)}
                      disabled={isExprLocked}
                      className={`flex h-11 items-center gap-1.5 rounded-full border-2 px-3.5 text-sm font-extrabold shadow-[0_5px_14px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all sm:h-[50px] sm:px-4 sm:text-base ${
                        isActive
                          ? 'border-[#ffe484] bg-[#4a2669]/95 text-[#ffe484] scale-105 cursor-not-allowed'
                          : isExprLocked
                            ? 'border-[#b58a63]/50 bg-[#261538]/75 text-[#fff4e0]/45 cursor-not-allowed'
                            : 'border-[#b58a63] bg-[#261538]/88 text-[#fff4e0] hover:scale-[1.04] hover:border-[#ffd873] active:scale-95'
                      }`}
                      aria-label={`觸發表情 ${expr.num} ${expr.label}（持續 5 秒）`}
                    >
                      <span className="font-mono-num text-[#ffd873]">{expr.num}</span>
                      <span className="whitespace-nowrap">{expr.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Universal Play Time Readout (Max 05:00) */}
            <PlayTimeBadge playTimeSeconds={playTimeSeconds} />
          </div>

          {/* Top-Center Remaining Space: Translucent Live Taiwan Time */}
          <div className="hidden flex-1 items-start justify-center pt-1 lg:flex">
            <TaiwanTimeBadge />
          </div>

          <div className="flex flex-col items-end gap-2.5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={onOpenWardrobe}
                disabled={isExprLocked}
                className={`flex h-12 items-center gap-2 rounded-full border-2 border-[#b58a63] bg-[#261538]/88 px-4.5 text-sm font-extrabold text-[#fff4e0] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform sm:h-[54px] sm:px-5 sm:text-base ${
                  isExprLocked
                    ? 'cursor-not-allowed opacity-50'
                    : 'hover:scale-[1.03] hover:border-[#f0c783] active:scale-95'
                }`}
                aria-label="開啟角色衣櫃（僅顯示已擁有服裝）"
              >
                <Shirt className="h-5 w-5 shrink-0 text-[#ffd873]" />
                <span className="whitespace-nowrap">衣櫃</span>
              </button>

              <button
                type="button"
                onClick={onOpenBgmSettings}
                disabled={isExprLocked}
                className={`flex h-12 items-center gap-2 rounded-full border-2 border-[#b58a63] bg-[#261538]/88 px-4.5 text-sm font-extrabold text-[#ffe7b8] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform sm:h-[54px] sm:px-5 sm:text-base ${
                  isExprLocked
                    ? 'cursor-not-allowed opacity-50'
                    : 'hover:scale-[1.03] hover:border-[#ffd873] active:scale-95'
                }`}
                aria-label="開啟 BGM 設定"
              >
                <SlidersHorizontal className="h-5 w-5 shrink-0 text-[#ffd873]" />
                <span className="whitespace-nowrap">BGM設定</span>
              </button>
            </div>

            <TaiwanTimeBadge className="lg:hidden" />
          </div>
        </header>
      )}

      {/* Beach Foreground Stage: Floating Mood Dialogue (normal mode) + Equipped Little Witch + Synced Orange Cat */}
      <div className="relative z-20 flex flex-1 flex-col items-center justify-end pb-5 sm:pb-6">
        <div className="flex flex-col items-center">
          {/* Moved from Main Screen: 10-second 3-slot rotating mood dialogue above the witch's head */}
          {!isPhotoMode && <WitchFloatingDialogue className="-mb-1 sm:mb-0" />}

          <div className="relative flex items-end justify-center">
            <ChibiCharacterCanvas
              outfit={equippedOutfit}
              view="front"
              animMode={witchAnimMode}
              width={390}
              height={470}
              reactionNonce={reactionNonce}
              paused={isFrozen}
              onClick={isPhotoMode || isExprLocked ? undefined : onWitchClick}
              className="h-[312px] w-[258px] sm:h-[385px] sm:w-[320px] md:h-[430px] md:w-[356px] xl:h-[452px] xl:w-[375px]"
            />

            {/* Synced Orange Cat cleanly beside the Little Witch's legs without overlapping */}
            <OrangeCatCanvas
              hasCollar={hasCollar}
              isPetted={isCatPetted}
              petNonce={catPetNonce}
              paused={isFrozen}
              disabled={isPhotoMode || isExprLocked}
              onPet={onPetCat}
              sizeClassName="h-[146px] w-[144px] sm:h-[174px] sm:w-[170px] md:h-[188px] md:w-[184px]"
              className="-ml-10 mb-5 shrink-0 sm:-ml-12 sm:mb-6 md:-ml-12 md:mb-6"
            />
          </div>

          {!isPhotoMode && (
            <button
              type="button"
              onClick={onOpenWardrobe}
              disabled={isExprLocked}
              className={`-mt-2 rounded-xl border border-[#f5c451]/40 bg-[#201033]/82 px-5 py-2 text-sm font-bold text-[#ffe9c2] shadow-md backdrop-blur-sm transition-colors sm:text-base ${
                isExprLocked
                  ? 'cursor-not-allowed opacity-50'
                  : 'hover:border-[#ffd873] hover:bg-[#2d1747]'
              }`}
            >
              穿戴中：{equippedOutfit.name} · 點擊開啟衣櫃
            </button>
          )}
        </div>
      </div>

      {/* Bottom-Right Photo Mode Entry Button (normal beach mode only) */}
      {!isPhotoMode && (
        <div className="fixed bottom-4 right-4 z-30 sm:bottom-6 sm:right-6">
          <button
            type="button"
            onClick={handleEnterPhotoMode}
            disabled={isExprLocked}
            className={`flex h-12 items-center gap-2 rounded-full border-2 border-[#f4c062] bg-[#261538]/90 px-5 text-sm font-extrabold text-[#fff4e0] shadow-[0_6px_18px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-transform sm:h-[54px] sm:px-6 sm:text-base ${
              isExprLocked
                ? 'cursor-not-allowed opacity-50'
                : 'hover:scale-105 hover:border-[#ffe28a] active:scale-95'
            }`}
            aria-label="進入拍照模式"
          >
            <Camera className="h-5 w-5 shrink-0 text-[#ffd873]" />
            <span className="whitespace-nowrap">拍照</span>
          </button>
        </div>
      )}

      {/* Camera Viewfinder Overlay, Synced 5 Expressions & Shutter Button (photoStep === 'viewfinder') */}
      {photoStep === 'viewfinder' && (
        <>
          {/* Synced 5 Expression Buttons inside Photo Mode */}
          <div
            className="fixed left-1/2 top-4 z-40 flex max-w-[94vw] -translate-x-1/2 flex-wrap items-center justify-center gap-2 sm:top-6"
            role="group"
            aria-label="拍照模式表情切換選單"
          >
            {BEACH_EXPRESSIONS.map((expr) => {
              const isActive = activeExpression === expr.id;
              return (
                <button
                  key={expr.id}
                  type="button"
                  onClick={() => handleTriggerExpression(expr.id)}
                  disabled={isExprLocked}
                  className={`flex h-11 items-center gap-1.5 rounded-full border-2 px-3.5 text-sm font-extrabold shadow-[0_6px_18px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-all sm:h-[50px] sm:px-4 sm:text-base ${
                    isActive
                      ? 'border-[#ffe484] bg-[#4a2669]/95 text-[#ffe484] scale-105 cursor-not-allowed'
                      : isExprLocked
                        ? 'border-[#b58a63]/50 bg-[#261538]/75 text-[#fff4e0]/45 cursor-not-allowed'
                        : 'border-[#b58a63] bg-[#261538]/88 text-[#fff4e0] hover:scale-[1.04] hover:border-[#ffd873] active:scale-95'
                  }`}
                  aria-label={`拍照表情 ${expr.num} ${expr.label}（持續 5 秒）`}
                >
                  <span className="font-mono-num text-[#ffd873]">{expr.num}</span>
                  <span className="whitespace-nowrap">{expr.label}</span>
                </button>
              );
            })}
          </div>

          {/* Top-Right Close (X) Button to Return to Beach Scene & Sync Save */}
          <button
            type="button"
            onClick={handleClosePhotoToBeach}
            aria-label="退出拍照模式回到海灘背景"
            title="回到海灘背景"
            className="fixed right-4 top-4 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#f4c062]/85 bg-[#261538]/90 text-[#fff4e0] shadow-[0_6px_18px_rgba(0,0,0,0.6)] backdrop-blur-sm transition-transform hover:scale-105 hover:border-[#ffe28a] hover:bg-[#381f54] active:scale-95 sm:right-6 sm:top-6 sm:h-12 sm:w-12"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Viewfinder Corner Framing Brackets */}
          <div className="pointer-events-none fixed inset-5 z-30 sm:inset-8" aria-hidden="true">
            <span className="absolute left-0 top-0 h-9 w-9 border-l-3 border-t-3 border-[#fff4d4]/85" />
            <span className="absolute right-0 top-0 h-9 w-9 border-r-3 border-t-3 border-[#fff4d4]/85" />
            <span className="absolute bottom-0 left-0 h-9 w-9 border-b-3 border-l-3 border-[#fff4d4]/85" />
            <span className="absolute bottom-0 right-0 h-9 w-9 border-b-3 border-r-3 border-[#fff4d4]/85" />
            <div className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#fff4d4]/45" />
          </div>

          {/* Shutter Trigger Button (remains active so player can capture the chosen expression) */}
          <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2">
            <button
              type="button"
              onClick={handleSnapPhoto}
              aria-label="按下拍照鍵拍攝相片"
              className="group flex h-[72px] w-[72px] items-center justify-center rounded-full border-4 border-[#fff4dc] bg-[#2a163d]/70 shadow-[0_0_28px_rgba(0,0,0,0.65)] backdrop-blur-sm transition-transform hover:scale-105 active:scale-92 sm:h-[82px] sm:w-[82px]"
            >
              <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-gradient-to-b from-[#ffe79c] to-[#f4b342] text-[#2b1507] shadow-inner transition-transform group-hover:scale-95 sm:h-[62px] sm:w-[62px]">
                <Camera className="h-7 w-7" />
              </span>
            </button>
          </div>
        </>
      )}

      {/* Camera Shutter White Flash */}
      {showFlash && (
        <div
          className="pointer-events-none fixed inset-0 z-[70] bg-white/85 transition-opacity duration-200"
          aria-hidden="true"
        />
      )}

      {/* Continuous Fireworks Surrounding the Memory Card */}
      {photoStep === 'captured' && fireworksActive && <FireworksOverlay />}

      {/* Freeze-Frame Precious Memory Polaroid Modal (Zero-Scroll Fit & Distortion-Free) */}
      {photoStep === 'captured' && (
        <div
          className="fixed inset-0 z-[50] flex items-center justify-center overflow-hidden bg-[#0f0619]/48 p-2 backdrop-blur-[2px] sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="獲得珍貴回憶錄"
        >
          <div className="relative z-10 flex max-h-[calc(100%-8px)] w-full max-w-[760px] flex-col items-center overflow-hidden rounded-3xl border-2 border-[#f5c451]/80 bg-[#231438]/96 px-4 py-3.5 text-center shadow-[0_26px_90px_rgba(0,0,0,0.88)] sm:px-7 sm:py-5">
            <button
              type="button"
              onClick={handleClosePhotoToBeach}
              aria-label="關閉拍照畫面回到海灘背景"
              title="回到海灘背景"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f4c062]/65 bg-[#352052]/90 text-[#fff4e0] transition-colors hover:border-[#ffe28a] hover:bg-[#492c70] sm:right-4 sm:top-4 sm:h-10 sm:w-10"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex shrink-0 items-center justify-center gap-2 text-[#ffd873]">
              <Sparkles className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
              <h2 className="font-serif-tc text-xl font-bold tracking-wide text-[#fff4de] sm:text-2xl">
                獲得珍貴回憶錄
              </h2>
              <Sparkles className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
            </div>

            {/* Captured Snapshot Polaroid Frame (preserves natural aspect ratio & fits without scrolling) */}
            <div className="mx-auto mt-2.5 flex min-h-0 w-fit max-w-full flex-col overflow-hidden rounded-2xl border-4 border-[#fff6e5] bg-[#180d2c] p-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.7)] sm:mt-3 sm:p-2">
              <div className="relative flex min-h-0 items-center justify-center overflow-hidden rounded-xl bg-[#140924]">
                <img
                  src={capturedPhotoUrl || '/assets/aistudio/_________724ddb72.png'}
                  alt="海灘夜景珍貴回憶相片"
                  className="block h-auto max-h-[40vh] w-auto max-w-full object-contain sm:max-h-[325px]"
                />
              </div>
              <div className="mt-2 flex shrink-0 items-center justify-between gap-3 px-2 pb-0.5 text-xs font-bold sm:text-sm">
                <span className="rounded-md bg-[#fff6e5] px-2.5 py-0.5 text-[#6c4b37]">
                  月夜海灘紀念照 · {equippedOutfit.name}
                </span>
                <span className="font-mono-num shrink-0 text-[#ffe6b0]">珍貴收藏</span>
              </div>
            </div>

            {/* Little Witch Dialogue */}
            <div className="mt-2.5 w-full shrink-0 rounded-xl border border-[#f5c451]/45 bg-[#170c29] px-4 py-2.5 text-base font-bold leading-snug text-[#fff5e4] shadow-inner sm:mt-3 sm:text-lg">
              「謝謝你的陪伴，今後也要開心呀」
            </div>

            {/* Two Sequential Action Options */}
            <div className="mt-2.5 flex w-full shrink-0 flex-col gap-2.5 sm:mt-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleCelebrateMemory}
                disabled={fireworksActive}
                className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-base font-extrabold transition-all sm:text-lg ${
                  fireworksActive
                    ? 'border border-[#ff9ec2]/50 bg-[#4b1e3f]/90 text-[#ffd8e6] cursor-default'
                    : 'bg-gradient-to-b from-[#ffe27a] to-[#e99a2e] text-[#2e1809] shadow-md hover:brightness-105 active:scale-95'
                }`}
              >
                <Sparkles className="h-5 w-5 shrink-0" />
                <span>{fireworksActive ? '煙火綻放中！' : '感謝你的喜歡'}</span>
              </button>

              <button
                type="button"
                onClick={handleExitPhotoToBeach}
                disabled={!fireworksActive}
                className={`flex min-h-11 flex-1 items-center justify-center rounded-xl border px-5 py-2.5 text-base font-extrabold transition-all sm:text-lg ${
                  fireworksActive
                    ? 'border-[#f4c062]/75 bg-[#352052] text-[#fff4e0] shadow-md hover:bg-[#462b6b] active:scale-95 cursor-pointer'
                    : 'border-white/10 bg-white/5 text-white/35 cursor-not-allowed'
                }`}
              >
                回到海灘場景
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
