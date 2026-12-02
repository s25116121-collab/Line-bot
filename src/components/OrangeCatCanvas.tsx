import React, { useEffect, useRef } from 'react';

export type CatActionMode =
  | 'idle'
  | 'eat_food'
  | 'eat_premium'
  | 'drink_water'
  | 'bite_mouse'
  | 'play_wand';

interface OrangeCatCanvasProps {
  hasCollar: boolean;
  isPetted: boolean;
  petNonce: number;
  actionMode?: CatActionMode;
  actionNonce?: number;
  disabled?: boolean;
  paused?: boolean;
  onPet: () => void;
  className?: string;
  sizeClassName?: string;
}

const OUTLINE = '#331c2c';
const FUR_ORANGE = '#f28c38';
const FUR_CREAM = '#fff2d8';
const STRIPE_ORANGE = '#c75b1c';
const INNER_EAR = '#ff9eb2';

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  fill: string,
  alpha: number
) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.fillStyle = fill;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(-11, -4, -9, -13, 0, -6);
  ctx.bezierCurveTo(9, -13, 11, -4, 0, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.quadraticCurveTo(0, 0, 0, r);
  ctx.quadraticCurveTo(0, 0, -r, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPlushMouse(ctx: CanvasRenderingContext2D, x: number, y: number, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Curled pink tail
  ctx.strokeStyle = '#ff8fab';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(11, 1);
  ctx.bezierCurveTo(18, -2, 19, -9, 14, -11);
  ctx.stroke();

  // Body
  ctx.fillStyle = '#d9cbe8';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, 0, 12, 8.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ears
  ctx.fillStyle = '#d9cbe8';
  ctx.beginPath();
  ctx.arc(-5, -8, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ff9ebb';
  ctx.beginPath();
  ctx.arc(-5, -8, 2.1, 0, Math.PI * 2);
  ctx.fill();

  // Eye & pink nose
  ctx.fillStyle = OUTLINE;
  ctx.beginPath();
  ctx.arc(-7, -1.5, 1.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ff6b98';
  ctx.beginPath();
  ctx.arc(-11.8, 0.5, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawFoodOrWaterBowl(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  mode: 'eat_food' | 'eat_premium' | 'drink_water',
  t: number
) {
  ctx.save();
  ctx.translate(x, y);

  if (mode === 'eat_food') {
    // Kibble mound
    ctx.fillStyle = '#e8873a';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -8, 16, 6.5, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Kibble pellets
    for (const [kx, ky] of [
      [-6, -10],
      [0, -12],
      [6, -10],
      [-3, -8],
      [4, -8],
    ]) {
      ctx.fillStyle = '#c25e1e';
      ctx.beginPath();
      ctx.arc(kx, ky, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Orange pet dish
    ctx.fillStyle = '#f4a261';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-19, -7);
    ctx.lineTo(19, -7);
    ctx.lineTo(22, 4);
    ctx.quadraticCurveTo(0, 8, -22, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (mode === 'eat_premium') {
    // Golden gourmet tin dish
    ctx.fillStyle = '#ffd166';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-19, -9);
    ctx.lineTo(19, -9);
    ctx.lineTo(21, 4);
    ctx.quadraticCurveTo(0, 8, -21, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crimson gourmet band
    ctx.fillStyle = '#9b2242';
    ctx.fillRect(-17, -4, 34, 6);

    // Rich salmon chunks inside
    ctx.fillStyle = '#ff946b';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, -10, 16, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rising aroma wisps
    for (let i = -1; i <= 1; i++) {
      const rise = ((t * 1.4 + (i + 1) * 0.3) % 1);
      ctx.save();
      ctx.globalAlpha = (1 - rise) * 0.65;
      ctx.strokeStyle = '#fff3c4';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(i * 7, -16 - rise * 12);
      ctx.quadraticCurveTo(i * 7 + Math.sin(t * 5 + i) * 3, -22 - rise * 14, i * 7, -27 - rise * 14);
      ctx.stroke();
      ctx.restore();
    }
  } else {
    // Sky-blue pet water bowl
    ctx.fillStyle = '#56b2e8';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-19, -7);
    ctx.lineTo(19, -7);
    ctx.lineTo(22, 4);
    ctx.quadraticCurveTo(0, 8, -22, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Water surface with gentle ripple
    ctx.fillStyle = '#b8eeff';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, -7, 17, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const rippleR = 4 + ((t * 14) % 9);
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - (rippleR - 4) / 9) * 0.7;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, -7, rippleR, rippleR * 0.28, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

export const OrangeCatCanvas: React.FC<OrangeCatCanvasProps> = ({
  hasCollar,
  isPetted,
  petNonce,
  actionMode = 'idle',
  actionNonce = 0,
  disabled = false,
  paused = false,
  onPet,
  className = '',
  sizeClassName = 'h-[140px] w-[138px] sm:h-[170px] sm:w-[166px]',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const petStartRef = useRef<number>(0);
  const actionStartRef = useRef<number>(0);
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
    if (petNonce > 0) {
      petStartRef.current = performance.now();
    }
  }, [petNonce]);

  useEffect(() => {
    if (actionNonce > 0) {
      actionStartRef.current = performance.now();
    }
  }, [actionNonce]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 164;
    const height = 168;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    let rafId = 0;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = (rawNow: number) => {
      const now = pausedRef.current
        ? (frozenNowRef.current ?? (lastNowRef.current || rawNow))
        : rawNow;
      lastNowRef.current = now;
      const t = prefersReduced ? 0 : now / 1000;
      const petElapsed = petStartRef.current > 0 ? (now - petStartRef.current) / 1000 : 99;
      const activelyPetted = actionMode === 'idle' && (isPetted || petElapsed < 2.2);

      const isEating = actionMode === 'eat_food' || actionMode === 'eat_premium';
      const isDrinking = actionMode === 'drink_water';
      const isBitingMouse = actionMode === 'bite_mouse';
      const isPlayingWand = actionMode === 'play_wand';

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = 84;
      const baseY = 146;

      let bounce = Math.sin(t * 2.6) * 1.2;
      let shiftX = 0;
      let bodyStretchY = 1;
      if (activelyPetted) {
        bounce = Math.abs(Math.sin(t * 9)) * 4.5;
      } else if (isBitingMouse) {
        shiftX = Math.sin(t * 6.5) * 4.5;
        bounce = Math.abs(Math.sin(t * 13)) * 5.5;
      } else if (isPlayingWand) {
        bounce = Math.abs(Math.sin(t * 8.2)) * 8.5;
        bodyStretchY = 1.12;
      } else if (isEating || isDrinking) {
        bounce = Math.abs(Math.sin(t * 7.5)) * 1.5;
      }

      // Ground shadow
      ctx.fillStyle = 'rgba(20, 10, 32, 0.34)';
      ctx.beginPath();
      ctx.ellipse(cx + shiftX + 2, baseY + 3, 28, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Food / Water Bowl directly in front of the cat at her exact spot
      if (actionMode === 'eat_food' || actionMode === 'eat_premium' || actionMode === 'drink_water') {
        drawFoodOrWaterBowl(ctx, cx - 32, baseY - 2, actionMode, t);
      }

      ctx.save();
      ctx.translate(cx + shiftX, baseY - bounce);

      // Tail curving up on the right
      const tailSpeed = activelyPetted || isBitingMouse || isPlayingWand || actionMode === 'eat_premium' ? 8.2 : 3.0;
      const tailWag = Math.sin(t * tailSpeed) * (isBitingMouse || isPlayingWand ? 10 : 7);
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 11.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(18, -10);
      ctx.bezierCurveTo(38, -10, 44, -36 + tailWag, 34, -44 + tailWag);
      ctx.stroke();

      ctx.strokeStyle = FUR_ORANGE;
      ctx.lineWidth = 7.5;
      ctx.stroke();

      // Tail tabby rings
      ctx.fillStyle = STRIPE_ORANGE;
      ctx.beginPath();
      ctx.arc(36, -24 + tailWag * 0.4, 2.5, 0, Math.PI * 2);
      ctx.arc(38, -36 + tailWag * 0.8, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Sitting body
      ctx.save();
      ctx.scale(1, bodyStretchY);
      ctx.fillStyle = FUR_ORANGE;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.ellipse(0, -18, 22, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tabby back stripes
      ctx.strokeStyle = STRIPE_ORANGE;
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(11, -24);
      ctx.lineTo(18, -21);
      ctx.moveTo(13, -17);
      ctx.lineTo(20, -14);
      ctx.stroke();

      // Cream belly bib
      ctx.fillStyle = FUR_CREAM;
      ctx.beginPath();
      ctx.ellipse(-2, -16, 11, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Front paws (bat playfully upward when playing with catnip wand)
      if (isPlayingWand) {
        for (const [idx, px] of [-11, 9].entries()) {
          const swipeY = -28 - Math.abs(Math.sin(t * 10 + idx * 1.4)) * 16;
          const swipeX = px + Math.cos(t * 8 + idx) * 4;
          ctx.fillStyle = FUR_CREAM;
          ctx.strokeStyle = OUTLINE;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(swipeX, swipeY, 6.2, 6.8, idx === 0 ? -0.35 : 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else {
        const trotOffset = isBitingMouse ? Math.sin(t * 13) * 3 : 0;
        for (const [idx, px] of [-9, 7].entries()) {
          ctx.fillStyle = FUR_CREAM;
          ctx.strokeStyle = OUTLINE;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(px, -2 + (idx === 0 ? trotOffset : -trotOffset), 6.5, 5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Optional Pet Collar when purchased & equipped
      if (hasCollar) {
        const collarY = isPlayingWand ? -38 : -33;
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.moveTo(-14, collarY);
        ctx.quadraticCurveTo(0, collarY + 5, 14, collarY);
        ctx.stroke();

        ctx.strokeStyle = '#d92b3a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-14, collarY);
        ctx.quadraticCurveTo(0, collarY + 5, 14, collarY);
        ctx.stroke();

        // Gold bell
        ctx.fillStyle = '#ffe066';
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, collarY + 6, 4.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Cat Head (leans toward bowl when eating/drinking, tilts up when playing with wand)
      let headX = -1;
      let headY = -48;
      let headTilt = activelyPetted ? Math.sin(t * 7) * 0.08 : Math.sin(t * 1.8) * 0.03;

      if (isEating) {
        const peck = Math.abs(Math.sin(t * 7.5));
        headX = -14 - peck * 3;
        headY = -34 + peck * 11;
        headTilt = -0.28 - peck * 0.14;
      } else if (isDrinking) {
        const lap = Math.abs(Math.sin(t * 8.2));
        headX = -15;
        headY = -32 + lap * 10;
        headTilt = -0.34 - lap * 0.1;
      } else if (isBitingMouse) {
        headTilt = Math.sin(t * 8) * 0.11;
        headY = -49;
      } else if (isPlayingWand) {
        headY = -55;
        headTilt = Math.sin(t * 6) * 0.14;
      }

      ctx.save();
      ctx.translate(headX, headY);
      ctx.rotate(headTilt);

      // Ears
      for (const dir of [-1, 1]) {
        ctx.fillStyle = FUR_ORANGE;
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        ctx.moveTo(dir * 9, -15);
        ctx.lineTo(dir * 20, -30);
        ctx.lineTo(dir * 22, -7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = INNER_EAR;
        ctx.beginPath();
        ctx.moveTo(dir * 12, -15);
        ctx.lineTo(dir * 18.5, -24);
        ctx.lineTo(dir * 19.5, -10);
        ctx.closePath();
        ctx.fill();
      }

      // Face oval
      ctx.fillStyle = FUR_ORANGE;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.ellipse(0, 0, 23, 19, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cream muzzle patch
      ctx.fillStyle = FUR_CREAM;
      ctx.beginPath();
      ctx.ellipse(0, 6.5, 11.5, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Forehead orange tabby "M" stripes
      ctx.strokeStyle = STRIPE_ORANGE;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-6, -15);
      ctx.lineTo(-4, -10);
      ctx.moveTo(0, -16);
      ctx.lineTo(0, -10);
      ctx.moveTo(6, -15);
      ctx.lineTo(4, -10);
      ctx.moveTo(-19, 0);
      ctx.lineTo(-14, 1);
      ctx.moveTo(19, 0);
      ctx.lineTo(14, 1);
      ctx.stroke();

      // Blush
      ctx.fillStyle = '#ff94a8';
      ctx.globalAlpha = activelyPetted || isEating || isBitingMouse ? 0.78 : 0.42;
      ctx.beginPath();
      ctx.ellipse(-12.5, 4.5, 4, 2.4, 0, 0, Math.PI * 2);
      ctx.ellipse(12.5, 4.5, 4, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Eyes
      const blinkCycle = (t % 4.5) / 4.5;
      const isBlinking = blinkCycle > 0.95;

      for (const ex of [-8.5, 8.5]) {
        if (activelyPetted || isEating || isDrinking || isBitingMouse) {
          // Happy curved smiling eyes (^ ^)
          ctx.strokeStyle = OUTLINE;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(ex - 4.5, -1);
          ctx.quadraticCurveTo(ex, -6, ex + 4.5, -1);
          ctx.stroke();
        } else if (isPlayingWand) {
          // Wide starry excited eyes looking up at wand
          ctx.fillStyle = '#2d1c10';
          ctx.beginPath();
          ctx.ellipse(ex, -3, 4.4, 5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffe066';
          ctx.beginPath();
          ctx.arc(ex, -3.5, 2.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ex - 1.5, -5.2, 1.6, 0, Math.PI * 2);
          ctx.fill();
        } else if (isBlinking) {
          ctx.strokeStyle = OUTLINE;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(ex - 4, -2);
          ctx.lineTo(ex + 4, -2);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#2d1c10';
          ctx.beginPath();
          ctx.ellipse(ex, -2, 3.8, 4.4, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffd15c';
          ctx.beginPath();
          ctx.arc(ex, -1.5, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ex - 1.2, -3.4, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Cute pink nose & mouth / tongue / plush mouse in mouth
      ctx.fillStyle = '#ff6f91';
      ctx.beginPath();
      ctx.moveTo(-2.5, 3);
      ctx.lineTo(2.5, 3);
      ctx.lineTo(0, 5.5);
      ctx.closePath();
      ctx.fill();

      if (isDrinking) {
        // Pink tongue lapping downward
        const tongueLen = 4 + Math.abs(Math.sin(t * 9.5)) * 5;
        ctx.fillStyle = '#ff7b9c';
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(0, 7.5 + tongueLen * 0.4, 3.4, tongueLen * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, 5.5);
        ctx.quadraticCurveTo(-2.5, 8.5, -5, 6.5);
        ctx.moveTo(0, 5.5);
        ctx.quadraticCurveTo(2.5, 8.5, 5, 6.5);
        ctx.stroke();
      }

      if (isBitingMouse) {
        // Plush mouse held proudly in the cat's mouth
        drawPlushMouse(ctx, -4, 9.5, -0.18 + Math.sin(t * 9) * 0.12);
      }

      // Whiskers
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-16, 4);
      ctx.lineTo(-27, 2);
      ctx.moveTo(-16, 7);
      ctx.lineTo(-27, 8);
      ctx.moveTo(16, 4);
      ctx.lineTo(27, 2);
      ctx.moveTo(16, 7);
      ctx.lineTo(27, 8);
      ctx.stroke();

      ctx.restore(); // End Head

      // Catnip Wand dangling overhead when playing with wand
      if (isPlayingWand) {
        const wandSwing = Math.sin(t * 5.2) * 16;
        const tipX = -8 + wandSwing;
        const tipY = -102 + Math.cos(t * 5.2) * 4;
        const pouchX = tipX + Math.sin(t * 7.5) * 6;
        const pouchY = tipY + 18;

        // Wand stick entering from top-right
        ctx.strokeStyle = '#b57445';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(46, -126);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();

        // String
        ctx.strokeStyle = '#ffd873';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.quadraticCurveTo((tipX + pouchX) * 0.5 - 3, tipY + 9, pouchX, pouchY);
        ctx.stroke();

        // Feathers + mint leaf pouch
        ctx.fillStyle = '#6ee7b7';
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(pouchX - 3, pouchY + 4, 4.5, 8, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ff9ebb';
        ctx.beginPath();
        ctx.ellipse(pouchX + 3, pouchY + 5, 3.8, 7, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(pouchX, pouchY - 1, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Action / Petted Particles
      if ((activelyPetted || actionMode === 'eat_premium' || isBitingMouse) && !prefersReduced) {
        for (let i = 0; i < 4; i++) {
          const cycle = (t * 0.9 + i * 0.25) % 1;
          const hx = -22 + i * 15 + Math.sin(t * 4 + i) * 5;
          const hy = -76 - cycle * 36;
          const alpha = cycle < 0.2 ? cycle / 0.2 : 1 - (cycle - 0.2) / 0.8;
          drawHeart(
            ctx,
            hx,
            hy,
            0.62 + (i % 2) * 0.16,
            i % 2 === 0 ? '#ff6f9c' : '#ff99b8',
            alpha
          );
        }
      }

      if ((actionMode === 'eat_food' || isPlayingWand) && !prefersReduced) {
        for (let i = 0; i < 4; i++) {
          const cycle = (t * 1.1 + i * 0.25) % 1;
          const sx = -26 + i * 16 + Math.cos(t * 5 + i) * 6;
          const sy = -72 - cycle * 30;
          const alpha = 1 - cycle;
          drawSparkle(ctx, sx, sy, 5.5, '#ffe066', alpha);
        }
      }

      if (isDrinking && !prefersReduced) {
        for (let i = 0; i < 4; i++) {
          const cycle = (t * 1.3 + i * 0.25) % 1;
          const dx = -34 + (i - 1.5) * 9;
          const dy = -14 - Math.sin(cycle * Math.PI) * 18;
          ctx.save();
          ctx.globalAlpha = 1 - cycle;
          ctx.fillStyle = '#7cd7ff';
          ctx.beginPath();
          ctx.arc(dx, dy, 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.restore();
      ctx.restore();

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [hasCollar, isPetted, actionMode]);

  const badgeText =
    actionMode === 'eat_food'
      ? '啊嗚吃貓糧♪'
      : actionMode === 'eat_premium'
        ? '美味大餐★'
        : actionMode === 'drink_water'
          ? '咕嚕喝水～'
          : actionMode === 'bite_mouse'
            ? '叼著小老鼠！'
            : actionMode === 'play_wand'
              ? '撲撲逗貓棒！'
              : isPetted
                ? '喵～♥'
                : null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (disabled) return;
        onPet();
      }}
      disabled={disabled}
      title="點擊橘貓全身任意位置即可撫摸"
      aria-label="小魔女腳邊的橘貓，全身皆可點擊撫摸"
      className={`group pointer-events-auto relative z-30 flex ${sizeClassName} touch-manipulation items-end justify-center p-0 select-none focus:outline-none ${
        disabled ? 'cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
    >
      {badgeText && (
        <span className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#ff9ec2]/70 bg-[#2a1438]/95 px-2.5 py-0.5 text-xs font-extrabold text-[#ffd4e4] shadow-md">
          {badgeText}
        </span>
      )}
      <canvas
        ref={canvasRef}
        className="pointer-events-none h-full w-full transition-transform group-hover:scale-105 group-active:scale-95"
      />
    </button>
  );
};
