import React, { useEffect, useRef } from 'react';
import { OutfitItem } from '../data/outfits';

export type CharacterView = 'gacha' | 'front' | 'back';
export type CharacterAnimMode =
  | 'idle'
  | 'standby'
  | 'ad_showcase'
  | 'walk'
  | 'cheer'
  | 'dance'
  | 'dance_bounce'
  | 'dance_wave'
  | 'dance_clap'
  | 'starving'
  | 'farewell_teary'
  | 'comfort_hearts'
  | 'crying'
  | 'beach_wave'
  | 'expr_cry'
  | 'expr_angry'
  | 'expr_laugh'
  | 'expr_aggrieved'
  | 'expr_happy';

interface ChibiCharacterCanvasProps {
  outfit: OutfitItem;
  view?: CharacterView;
  animMode?: CharacterAnimMode;
  width?: number;
  height?: number;
  className?: string;
  onClick?: () => void;
  showShadow?: boolean;
  reactionNonce?: number;
  paused?: boolean;
}

const OUTLINE = '#331c2c';
const SKIN_BASE = '#ffeadc';
const SKIN_SHADOW = '#f5cbb7';
const BLUSH = '#ff9d9d';
const HAIR_BASE = '#f7caa2';
const HAIR_SHADOW = '#e5a47d';
const HAIR_HIGHLIGHT = '#ffe8cf';

function drawStar4(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string,
  stroke?: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.34;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.restore();
}

function drawStar5(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.44;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

function drawRibbonBow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  color: string,
  accent: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineWidth = 2;
  ctx.strokeStyle = OUTLINE;

  // Tails
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-4, 2);
  ctx.quadraticCurveTo(-15, 16, -20, 22);
  ctx.lineTo(-9, 19);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(4, 2);
  ctx.quadraticCurveTo(15, 16, 20, 22);
  ctx.lineTo(9, 19);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Left loop
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-18, -16, -28, 6, -4, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right loop
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(18, -16, 28, 6, 4, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner creases
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-4, 1);
  ctx.lineTo(-14, -2);
  ctx.moveTo(4, 1);
  ctx.lineTo(14, -2);
  ctx.stroke();

  // Center knot
  ctx.fillStyle = color;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-5, -4, 10, 9, 3);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawBackAccessory(
  ctx: CanvasRenderingContext2D,
  outfit: OutfitItem,
  cx: number,
  bodyY: number,
  t: number,
  view: CharacterView,
  windGust = 0
) {
  const { backAccessory, palette } = outfit;
  if (backAccessory === 'none') return;

  const flutter = Math.sin(t * 3.2) * 4 + windGust * 6;
  ctx.save();
  ctx.translate(cx + windGust * 3, bodyY);
  if (windGust !== 0) {
    ctx.rotate(windGust * 0.04);
  }

  if (backAccessory === 'butterfly_wings') {
    const spread = 1 + Math.sin(t * 4.5) * 0.06;
    ctx.scale(spread, 1);
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.scale(dir, 1);
      const grad = ctx.createLinearGradient(0, -30, 85, 40);
      grad.addColorStop(0, palette.secondary + 'cc');
      grad.addColorStop(0.6, palette.accent + 'aa');
      grad.addColorStop(1, palette.primary + 'dd');

      // Upper wing
      ctx.fillStyle = grad;
      ctx.strokeStyle = palette.secondary;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(8, -10);
      ctx.bezierCurveTo(45, -62, 96, -34, 72, 10);
      ctx.bezierCurveTo(56, 20, 22, 10, 8, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Lower wing
      ctx.beginPath();
      ctx.moveTo(8, 4);
      ctx.bezierCurveTo(54, 12, 68, 56, 30, 62);
      ctx.bezierCurveTo(14, 54, 10, 28, 8, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawStar4(ctx, 50, -18, 5, '#ffffff');
      ctx.restore();
    }
  } else if (backAccessory === 'bat_wings') {
    const flap = Math.sin(t * 4) * 5;
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.scale(dir, 1);
      ctx.fillStyle = palette.primary;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(8, -6);
      ctx.quadraticCurveTo(38, -32 + flap, 64, -18 + flap);
      ctx.quadraticCurveTo(50, -2 + flap * 0.6, 54, 14 + flap * 0.5);
      ctx.quadraticCurveTo(36, 8, 34, 22);
      ctx.quadraticCurveTo(18, 12, 8, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  } else if (backAccessory === 'moon_halo') {
    ctx.save();
    ctx.translate(0, -34 + Math.sin(t * 2.2) * 3);
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 3;
    ctx.shadowColor = palette.accent;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.stroke();
    drawStar4(ctx, -56, 0, 6, '#fff8d6');
    drawStar4(ctx, 56, 0, 6, '#fff8d6');
    ctx.restore();
  } else if (backAccessory === 'crystal_shards') {
    for (let i = 0; i < 4; i++) {
      const ang = -Math.PI * 0.8 + i * 0.53 + Math.sin(t * 1.8 + i) * 0.08;
      const dist = 56 + (i % 2) * 10;
      const sx = Math.cos(ang) * dist;
      const sy = Math.sin(ang) * dist - 14;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(ang + Math.PI / 2);
      ctx.fillStyle = palette.secondary;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(7, 0);
      ctx.lineTo(0, 14);
      ctx.lineTo(-7, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  } else if (backAccessory === 'cat_tail') {
    const tailSwing = Math.sin(t * 4) * 12;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(12, 24);
    ctx.bezierCurveTo(
      42,
      28,
      56,
      -8 + tailSwing,
      42,
      -20 + tailSwing
    );
    ctx.stroke();
    ctx.strokeStyle = palette.primary;
    ctx.lineWidth = 7;
    ctx.stroke();
  } else if (backAccessory === 'star_cloak' || backAccessory === 'royal_mantle' || backAccessory === 'leaf_cape') {
    ctx.fillStyle = palette.primary;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-26, -12);
    ctx.quadraticCurveTo(-50 - flutter * 0.6, 36, -54 - flutter, 64);
    ctx.quadraticCurveTo(0, 74, 54 + flutter, 64);
    ctx.quadraticCurveTo(50 + flutter * 0.6, 36, 26, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = palette.trim;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-48 - flutter, 58);
    ctx.quadraticCurveTo(0, 68, 48 + flutter, 58);
    ctx.stroke();
  } else if (backAccessory === 'giant_ribbon' && view === 'back') {
    drawRibbonBow(ctx, 0, 18, 1.45, palette.secondary, palette.accent);
  } else if (backAccessory === 'obi_bow' && view === 'back') {
    drawRibbonBow(ctx, 0, 14, 1.55, palette.accent, palette.primary);
  } else if (backAccessory === 'windup_key' && view === 'back') {
    ctx.save();
    ctx.translate(0, 12);
    ctx.rotate(t * 1.4);
    ctx.strokeStyle = OUTLINE;
    ctx.fillStyle = palette.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-4, -14, 8, 28, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -14, 9, 0, Math.PI * 2);
    ctx.arc(0, 14, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (backAccessory === 'backpack' && view === 'back') {
    ctx.fillStyle = palette.primary;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-18, -8, 36, 36, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = palette.accent;
    ctx.fillRect(-5, 6, 10, 6);
  } else if (backAccessory === 'angel_wings') {
    const flap = Math.sin(t * 3.4) * 3.5;
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.scale(dir, 1);
      ctx.fillStyle = palette.accent;
      ctx.strokeStyle = palette.secondary;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(10, -8);
      ctx.bezierCurveTo(42, -52 + flap, 92, -32 + flap, 78, 8);
      ctx.bezierCurveTo(64, 24, 34, 24, 10, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Secondary lower feather tier
      ctx.fillStyle = palette.primary;
      ctx.beginPath();
      ctx.moveTo(10, 4);
      ctx.bezierCurveTo(46, 8, 66, 38, 36, 48);
      ctx.bezierCurveTo(22, 42, 12, 24, 10, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  } else if (backAccessory === 'sun_wheel') {
    ctx.save();
    ctx.translate(0, -18);
    ctx.rotate(t * 0.45);
    ctx.strokeStyle = palette.secondary;
    ctx.fillStyle = palette.accent;
    ctx.lineWidth = 2.6;
    ctx.shadowColor = palette.secondary;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(0, 0, 50, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, -50);
      ctx.lineTo(5, -64);
      ctx.lineTo(-5, -64);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  } else if (backAccessory === 'floating_lanterns') {
    for (const dir of [-1, 1]) {
      const ly = -22 + Math.sin(t * 2.8 + dir) * 5;
      const lx = dir * 56;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.fillStyle = palette.secondary;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.8;
      ctx.shadowColor = palette.secondary;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.ellipse(0, 0, 10, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = palette.primary;
      ctx.fillRect(-6, -13, 12, 3);
      ctx.fillRect(-5, 10, 10, 3);
      ctx.restore();
    }
  } else if (backAccessory === 'music_ribbons') {
    ctx.save();
    ctx.strokeStyle = palette.secondary;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, -12, 54, Math.PI * 0.85, Math.PI * 2.15);
    ctx.stroke();
    ctx.font = 'bold 16px sans-serif';
    ctx.fillStyle = palette.secondary;
    ctx.fillText('♪', -56, -18 + Math.sin(t * 4) * 4);
    ctx.fillText('♫', 46, -24 + Math.cos(t * 4) * 4);
    ctx.restore();
  } else if (backAccessory === 'peacock_fan') {
    ctx.save();
    ctx.translate(0, 6);
    for (let i = -3; i <= 3; i++) {
      const ang = i * 0.28 + Math.sin(t * 2.4 + i) * 0.03;
      ctx.save();
      ctx.rotate(ang);
      ctx.fillStyle = palette.primary;
      ctx.strokeStyle = palette.secondary;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, -48, 9, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = palette.secondary;
      ctx.beginPath();
      ctx.arc(0, -56, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  } else if (backAccessory === 'gift_sack') {
    ctx.save();
    ctx.translate(view === 'back' ? 0 : 28, 16);
    ctx.fillStyle = '#d93848';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 8, 22, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Sack tied top
    ctx.fillStyle = '#f5cb5c';
    ctx.fillRect(-10, -16, 20, 6);
    ctx.strokeRect(-10, -16, 20, 6);
    // Peeking gift box corner
    ctx.fillStyle = '#63e6be';
    ctx.beginPath();
    ctx.roundRect(-12, -28, 14, 12, 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (backAccessory === 'xmas_wreath') {
    ctx.save();
    ctx.translate(0, -14 + Math.sin(t * 2.1) * 2.5);
    ctx.strokeStyle = '#1f7a49';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(0, 0, 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ffe078';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      ctx.fillStyle = i % 2 === 0 ? '#e63946' : '#ffd86b';
      ctx.beginPath();
      ctx.arc(Math.cos(ang) * 48, Math.sin(ang) * 48, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore();
}

function drawLegsAndShoes(
  ctx: CanvasRenderingContext2D,
  outfit: OutfitItem,
  cx: number,
  hipY: number,
  walkPhase: number,
  view: CharacterView
) {
  const { palette, sockStyle } = outfit;
  const leftSwing = Math.sin(walkPhase) * 8;
  const rightSwing = Math.sin(walkPhase + Math.PI) * 8;

  const legs = [
    { xOffset: -13, swing: leftSwing },
    { xOffset: 13, swing: rightSwing },
  ];

  for (const leg of legs) {
    ctx.save();
    ctx.translate(cx + leg.xOffset, hipY);
    const lift = Math.max(0, -leg.swing * 0.65);
    ctx.translate(0, -lift);

    // Thigh skin
    ctx.fillStyle = SKIN_BASE;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-7, 0, 14, 24, 5);
    ctx.fill();
    ctx.stroke();

    // Socks
    const sockTop = sockStyle === 'short' ? 28 : 16;
    const sockHeight = 46 - sockTop;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-7.5, sockTop, 15, sockHeight, 4);
    ctx.clip();

    ctx.fillStyle = palette.sockA;
    ctx.fillRect(-8, sockTop, 16, sockHeight);

    if (sockStyle === 'striped') {
      ctx.fillStyle = palette.sockB;
      for (let sy = sockTop + 4; sy < 46; sy += 9) {
        ctx.fillRect(-8, sy, 16, 4.5);
      }
    } else if (sockStyle === 'lace') {
      ctx.fillStyle = palette.sockB;
      ctx.fillRect(-8, sockTop, 16, 4);
    } else if (sockStyle === 'sheer') {
      ctx.fillStyle = palette.sockB + '66';
      ctx.fillRect(-8, sockTop, 16, sockHeight);
    } else {
      ctx.fillStyle = palette.sockB;
      ctx.fillRect(-8, sockTop, 16, 3.5);
    }
    ctx.restore();

    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-7.5, sockTop, 15, sockHeight, 4);
    ctx.stroke();

    // Shoe
    ctx.fillStyle = palette.shoe;
    ctx.beginPath();
    ctx.roundRect(-9, 44, 18, 12, [4, 4, 6, 6]);
    ctx.fill();
    ctx.stroke();

    // Shoe bow / buckle
    if (view !== 'back') {
      ctx.fillStyle = palette.hatRibbon;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(-3, 45, 3, 0, Math.PI * 2);
      ctx.arc(3, 45, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Back heel tab with tiny bow
      ctx.fillStyle = palette.hatRibbon;
      ctx.beginPath();
      ctx.roundRect(-4, 42, 8, 4, 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

function drawArmPiece(
  ctx: CanvasRenderingContext2D,
  palette: OutfitItem['palette'],
  side: -1 | 1,
  angle: number,
  raised: boolean
) {
  ctx.save();
  ctx.translate(side * 20, 8);
  ctx.rotate(angle);
  // Sleeve
  ctx.fillStyle = palette.primary;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 24, 5);
  ctx.fill();
  ctx.stroke();
  // Cuff trim
  ctx.fillStyle = palette.trim;
  ctx.fillRect(-6, 20, 12, 4);
  // Hand
  ctx.fillStyle = SKIN_BASE;
  ctx.beginPath();
  ctx.arc(0, raised ? 28 : 27, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawDressAndCape(
  ctx: CanvasRenderingContext2D,
  outfit: OutfitItem,
  cx: number,
  neckY: number,
  sway: number,
  walkPhase: number,
  view: CharacterView,
  animMode: CharacterAnimMode,
  t: number
) {
  const { palette, dressStyle, frontBrooch } = outfit;
  const isBack = view === 'back';
  const isGacha = view === 'gacha';
  const armSwing = Math.sin(walkPhase) * 0.25;

  ctx.save();
  ctx.translate(cx, neckY);

  // Arms pose by animation mode
  let leftArmAngle = isGacha ? 0.45 + Math.sin(sway * 1.4) * 0.08 : 0.26 + armSwing;
  let rightArmAngle = isGacha ? -0.65 - Math.sin(sway * 1.4) * 0.08 : -0.26 - armSwing;
  if (animMode === 'dance' || animMode === 'dance_bounce') {
    leftArmAngle = 2.0 + Math.sin(t * 8.5) * 0.55;
    rightArmAngle = -2.0 + Math.sin(t * 8.5) * 0.55;
  } else if (animMode === 'dance_wave') {
    leftArmAngle = 2.35 + Math.sin(t * 5.2) * 0.4;
    rightArmAngle = -2.35 + Math.sin(t * 5.2) * 0.4;
  } else if (animMode === 'dance_clap') {
    leftArmAngle = 0.85 + Math.sin(t * 10) * 0.48;
    rightArmAngle = -0.85 - Math.sin(t * 10) * 0.48;
  } else if (animMode === 'starving') {
    leftArmAngle = -0.32 + Math.sin(t * 5) * 0.04;
    rightArmAngle = 0.32 - Math.sin(t * 5) * 0.04;
  } else if (animMode === 'farewell_teary') {
    leftArmAngle = 0.22;
    rightArmAngle = -2.25 + Math.sin(t * 6.2) * 0.42; // Waving goodbye!
  } else if (animMode === 'comfort_hearts') {
    leftArmAngle = 0.65 + Math.sin(t * 4) * 0.14;
    rightArmAngle = -0.65 - Math.sin(t * 4) * 0.14;
  } else if (animMode === 'crying' || animMode === 'expr_cry') {
    leftArmAngle = 1.55 + Math.sin(t * 10) * 0.16;
    rightArmAngle = -1.55 - Math.sin(t * 10) * 0.16;
  } else if (animMode === 'expr_angry') {
    leftArmAngle = 0.78 + Math.sin(t * 11) * 0.16;
    rightArmAngle = -0.78 - Math.sin(t * 11) * 0.16;
  } else if (animMode === 'expr_laugh') {
    leftArmAngle = 2.15 + Math.sin(t * 9) * 0.45;
    rightArmAngle = -2.15 - Math.sin(t * 9) * 0.45;
  } else if (animMode === 'expr_aggrieved') {
    leftArmAngle = -0.34 + Math.sin(t * 3.8) * 0.05;
    rightArmAngle = 0.34 - Math.sin(t * 3.8) * 0.05;
  } else if (animMode === 'expr_happy') {
    leftArmAngle = 1.15 + Math.sin(t * 3.4) * 0.12;
    rightArmAngle = -1.15 - Math.sin(t * 3.4) * 0.12;
  } else if (animMode === 'beach_wave') {
    // Left hand gently steadying beside skirt; right arm raised waving warmly at the camera!
    leftArmAngle = 0.44 + Math.sin(t * 2.3) * 0.09;
    rightArmAngle = -2.42 + Math.sin(t * 5.2) * 0.4;
  } else if (animMode === 'ad_showcase') {
    // Brand-new boutique showcase pose: left hand stylishly poised outward, right arm gracefully presenting overhead
    leftArmAngle = 0.94 + Math.sin(t * 2.6) * 0.11;
    rightArmAngle = -2.14 + Math.sin(t * 2.6 + 0.45) * 0.3;
  } else if (animMode === 'standby') {
    // Calm stationary welcome stance
    leftArmAngle = 0.22;
    rightArmAngle = -0.22;
  }

  drawArmPiece(ctx, palette, -1, leftArmAngle, false);
  if (animMode !== 'beach_wave') {
    drawArmPiece(ctx, palette, 1, rightArmAngle, isGacha || animMode === 'ad_showcase');
  }

  // White ruffled petticoat underneath
  ctx.fillStyle = palette.petticoat;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  const pettiW = 42;
  ctx.moveTo(-pettiW * 0.5, 34);
  for (let i = -3; i <= 3; i++) {
    const px = (i / 3) * pettiW + sway * 0.5;
    ctx.quadraticCurveTo(px - 4, 62, px, 56 + (i % 2 === 0 ? 4 : 0));
  }
  ctx.lineTo(pettiW * 0.5, 34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Main skirt
  ctx.fillStyle = palette.primary;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.4;
  const skirtW = 40;
  ctx.beginPath();
  ctx.moveTo(-15, 22);
  ctx.quadraticCurveTo(-skirtW - 4, 48, -skirtW + sway * 0.6, 52);
  ctx.quadraticCurveTo(0, 60, skirtW + sway * 0.6, 52);
  ctx.quadraticCurveTo(skirtW + 4, 48, 15, 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Skirt pleated lines & trim band
  ctx.strokeStyle = palette.trim;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-skirtW + 3 + sway * 0.5, 47);
  ctx.quadraticCurveTo(0, 54, skirtW - 3 + sway * 0.5, 47);
  ctx.stroke();

  // Torso / bodice
  ctx.fillStyle = palette.primary;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-16, 0, 32, 28, 7);
  ctx.fill();
  ctx.stroke();

  // Bodice front detail (lacing / apron / coat lapel)
  if (!isBack) {
    if (dressStyle === 'witch_cape' || dressStyle === 'gothic_rose' || dressStyle === 'doll_pinafore') {
      ctx.fillStyle = palette.secondary;
      ctx.beginPath();
      ctx.moveTo(-7, 4);
      ctx.lineTo(7, 4);
      ctx.lineTo(5, 25);
      ctx.lineTo(-5, 25);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (dressStyle === 'patissier_apron' || dressStyle === 'floral_dress') {
      ctx.fillStyle = palette.petticoat;
      ctx.beginPath();
      ctx.roundRect(-11, 14, 22, 34, 5);
      ctx.fill();
      ctx.stroke();
    } else if (dressStyle === 'academy_pleat' || dressStyle === 'butler_tailcoat' || dressStyle === 'postman_coat') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-7, 2);
      ctx.lineTo(7, 2);
      ctx.lineTo(0, 16);
      ctx.closePath();
      ctx.fill();
    } else if (dressStyle === 'star_gown' || dressStyle === 'star_pajama' || dressStyle === 'star_sundress') {
      drawStar5(ctx, -14, 40, 4.5, palette.accent);
      drawStar5(ctx, 15, 43, 4, palette.accent);
    } else if (dressStyle === 'sailor_admiral') {
      // Gold-trimmed sailor collar
      ctx.fillStyle = palette.secondary;
      ctx.beginPath();
      ctx.moveTo(-16, 1);
      ctx.lineTo(0, 17);
      ctx.lineTo(16, 1);
      ctx.lineTo(12, 11);
      ctx.lineTo(-12, 11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (dressStyle === 'imperial_kimono' || dressStyle === 'celestial_hanfu') {
      // Crossed layered kimono/hanfu collar & gold sash
      ctx.fillStyle = palette.secondary;
      ctx.beginPath();
      ctx.moveTo(-13, 2);
      ctx.lineTo(8, 22);
      ctx.lineTo(13, 2);
      ctx.lineTo(0, 15);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = palette.accent;
      ctx.fillRect(-15, 22, 30, 6);
      ctx.strokeRect(-15, 22, 30, 6);
    } else if (dressStyle === 'angelic_robe' || dressStyle === 'mermaid_gown' || dressStyle === 'opera_bustle') {
      // Ornate gold waist sash & scalloped trim
      ctx.fillStyle = palette.secondary;
      ctx.beginPath();
      ctx.moveTo(-15, 20);
      ctx.quadraticCurveTo(0, 28, 15, 20);
      ctx.lineTo(14, 27);
      ctx.quadraticCurveTo(0, 34, -14, 27);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawStar4(ctx, 0, 41, 5, palette.secondary);
    } else if (dressStyle === 'santa_dress') {
      // Fluffy white fur trim strip & golden belt buckle
      ctx.fillStyle = palette.secondary;
      ctx.fillRect(-3.5, 4, 7, 22);
      ctx.fillStyle = '#2b1b24';
      ctx.fillRect(-15, 20, 30, 5);
      ctx.fillStyle = palette.accent;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.6;
      ctx.fillRect(-4.5, 19, 9, 7);
      ctx.strokeRect(-4.5, 19, 9, 7);
    } else if (dressStyle === 'xmas_tree_dress') {
      // Layered festive garland & ornament dots on skirt
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-26, 33);
      ctx.quadraticCurveTo(0, 40, 26, 33);
      ctx.stroke();
      ctx.fillStyle = palette.secondary;
      ctx.beginPath();
      ctx.arc(-14, 41, 3.2, 0, Math.PI * 2);
      ctx.arc(14, 41, 3.2, 0, Math.PI * 2);
      ctx.fill();
      drawStar4(ctx, 0, 43, 5, palette.accent);
    }
  }

  // Signature capelet (for cape/witch/bat/forest/snow/santa styles)
  const hasCapelet =
    dressStyle === 'witch_cape' ||
    dressStyle === 'amethyst_witch' ||
    dressStyle === 'cat_cape' ||
    dressStyle === 'bat_capelet' ||
    dressStyle === 'snow_fur' ||
    dressStyle === 'forest_cloak' ||
    dressStyle === 'explorer_skirt' ||
    dressStyle === 'royal_ballgown' ||
    dressStyle === 'angelic_robe' ||
    dressStyle === 'opera_bustle' ||
    dressStyle === 'santa_dress';

  if (hasCapelet) {
    // Warm inner lining visible underneath
    ctx.fillStyle = palette.secondary;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-16, 4);
    ctx.quadraticCurveTo(-44, 30, -48 + sway * 0.7, 44);
    ctx.quadraticCurveTo(-24, 48, -6, 36);
    ctx.lineTo(6, 36);
    ctx.quadraticCurveTo(24, 48, 48 + sway * 0.7, 44);
    ctx.quadraticCurveTo(44, 30, 16, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Outer capelet
    ctx.fillStyle = palette.primary;
    ctx.beginPath();
    if (isBack) {
      ctx.moveTo(-18, 2);
      ctx.quadraticCurveTo(-46, 24, -46 + sway * 0.7, 39);
      ctx.lineTo(-18, 32);
      ctx.lineTo(0, 41);
      ctx.lineTo(18, 32);
      ctx.lineTo(46 + sway * 0.7, 39);
      ctx.quadraticCurveTo(46, 24, 18, 2);
      ctx.closePath();
    } else {
      // Left cape wing
      ctx.moveTo(-16, 2);
      ctx.quadraticCurveTo(-44, 24, -46 + sway * 0.7, 40);
      ctx.quadraticCurveTo(-24, 38, -8, 18);
      ctx.lineTo(-6, 2);
      ctx.closePath();
      ctx.moveTo(16, 2);
      ctx.quadraticCurveTo(44, 24, 46 + sway * 0.7, 40);
      ctx.quadraticCurveTo(24, 38, 8, 18);
      ctx.lineTo(6, 2);
      ctx.closePath();
    }
    ctx.fill();
    ctx.stroke();

    // Cape gold/orange hem trim & 4-point star embroidery
    ctx.strokeStyle = palette.trim;
    ctx.lineWidth = 2;
    if (isBack) {
      drawStar4(ctx, -22, 27, 4.5, palette.trim);
      drawStar4(ctx, 22, 27, 4.5, palette.trim);
    } else {
      drawStar4(ctx, -31 + sway * 0.4, 30, 4.2, palette.trim);
      drawStar4(ctx, 31 + sway * 0.4, 30, 4.2, palette.trim);
    }
  }

  // Collar / Brooch at neck
  if (!isBack) {
    const bx = 0;
    const by = 5;
    if (frontBrooch === 'pumpkin') {
      // Cute pumpkin brooch
      ctx.fillStyle = '#ff8c29';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(bx, by, 7.5, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4a2b14';
      ctx.fillRect(bx - 1.5, by - 8, 3, 3);
      // Tiny face
      ctx.fillStyle = '#331c2c';
      ctx.beginPath();
      ctx.arc(bx - 2.5, by - 1, 1, 0, Math.PI * 2);
      ctx.arc(bx + 2.5, by - 1, 1, 0, Math.PI * 2);
      ctx.fill();
    } else if (frontBrooch === 'star' || frontBrooch === 'crest') {
      drawStar4(ctx, bx, by, 7, palette.accent, OUTLINE);
    } else if (frontBrooch === 'crown') {
      ctx.fillStyle = palette.accent;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx - 7, by + 3);
      ctx.lineTo(bx - 7, by - 4);
      ctx.lineTo(bx - 2, by);
      ctx.lineTo(bx, by - 6);
      ctx.lineTo(bx + 2, by);
      ctx.lineTo(bx + 7, by - 4);
      ctx.lineTo(bx + 7, by + 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (frontBrooch === 'bell') {
      ctx.fillStyle = '#ffd559';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (frontBrooch === 'potion' || frontBrooch === 'crystal' || frontBrooch === 'gem') {
      ctx.fillStyle = palette.accent;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx, by - 6);
      ctx.lineTo(bx + 5, by);
      ctx.lineTo(bx, by + 7);
      ctx.lineTo(bx - 5, by);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (frontBrooch === 'anchor' || frontBrooch === 'key' || frontBrooch === 'harp') {
      ctx.fillStyle = palette.secondary;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(bx, by - 2, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx, by + 2.5);
      ctx.lineTo(bx, by + 8);
      ctx.moveTo(bx - 4, by + 5);
      ctx.lineTo(bx + 4, by + 5);
      ctx.stroke();
    } else if (frontBrooch === 'fan') {
      ctx.fillStyle = palette.secondary;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx, by + 5);
      ctx.arc(bx, by + 5, 8.5, Math.PI * 1.15, Math.PI * 1.85);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (frontBrooch === 'holly') {
      ctx.fillStyle = '#1f7a49';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(bx - 5, by, 5, 3, -0.4, 0, Math.PI * 2);
      ctx.ellipse(bx + 5, by, 5, 3, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e63946';
      ctx.beginPath();
      ctx.arc(bx - 2, by + 1, 2.5, 0, Math.PI * 2);
      ctx.arc(bx + 2, by + 1, 2.5, 0, Math.PI * 2);
      ctx.arc(bx, by - 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (frontBrooch === 'candy_cane') {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx + 1, by + 7);
      ctx.lineTo(bx + 1, by - 3);
      ctx.arc(bx - 2.5, by - 3, 3.5, 0, Math.PI, true);
      ctx.stroke();
      ctx.strokeStyle = '#e03148';
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      drawRibbonBow(ctx, bx, by, 0.45, palette.secondary, palette.accent);
    }
  }

  ctx.restore();
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  fill: string,
  alpha = 1
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.fillStyle = fill;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(-12, -4, -10, -14, 0, -6);
  ctx.bezierCurveTo(10, -14, 12, -4, 0, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawHeadAndHair(
  ctx: CanvasRenderingContext2D,
  outfit: OutfitItem,
  cx: number,
  headY: number,
  sway: number,
  blinkRatio: number,
  isWinking: boolean,
  isHappy: boolean,
  isStarving: boolean,
  isDancing: boolean,
  isFarewellTeary: boolean,
  isComfortHearts: boolean,
  isCrying: boolean,
  isAngry: boolean,
  isLaughing: boolean,
  isAggrieved: boolean,
  isBlissful: boolean,
  view: CharacterView,
  t: number,
  windGust = 0
) {
  const isBack = view === 'back';
  const isGacha = view === 'gacha';
  const eyeColor = outfit.palette.eyeTint || '#a32c45';
  const windHair = windGust * 7;

  ctx.save();
  ctx.translate(cx, headY);
  const headTilt = isDancing
    ? 0
    : isCrying
      ? Math.sin(t * 12) * 0.045
      : isAngry
        ? Math.sin(t * 10) * 0.035
        : isLaughing
          ? Math.sin(t * 9) * 0.07
          : isAggrieved
            ? 0.09 + Math.sin(t * 3.5) * 0.025
            : isBlissful || isComfortHearts
              ? Math.sin(t * 3.2) * 0.055
              : isFarewellTeary
                ? 0.05 + Math.sin(t * 2.5) * 0.02
                : isStarving
                  ? 0.04 + Math.sin(t * 2.5) * 0.02
                  : windGust !== 0
                    ? -0.03 + Math.sin(t * 2.2) * 0.04
                    : isGacha
                      ? -0.04 + sway * 0.008
                      : sway * 0.005;
  ctx.rotate(headTilt);

  // Back hair layer (curls framing lower head, swept gently by coastal breeze if windy)
  ctx.fillStyle = HAIR_BASE;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  if (isBack) {
    ctx.arc(0, -4, 46, Math.PI * 0.9, Math.PI * 2.1);
    ctx.bezierCurveTo(50 + windHair, 18, 44 + windHair * 1.2, 42, 26 + windHair, 40);
    ctx.quadraticCurveTo(14 + windHair * 0.6, 48, windHair * 0.4, 42);
    ctx.quadraticCurveTo(-14 + windHair * 0.5, 48, -26 + windHair * 0.6, 40);
    ctx.bezierCurveTo(-44 + windHair * 0.4, 42, -50, 18, -46, -4);
  } else {
    ctx.arc(0, -4, 44, Math.PI * 0.95, Math.PI * 2.05);
    ctx.bezierCurveTo(52 + windHair * 1.15, 16, 48 + windHair * 1.35, 42, 32 + windHair * 1.15, 38);
    ctx.quadraticCurveTo(18 + windHair * 0.7, 42, 10 + windHair * 0.4, 32);
    ctx.lineTo(-10 + windHair * 0.4, 32);
    ctx.quadraticCurveTo(-18 + windHair * 0.5, 42, -32 + windHair * 0.6, 38);
    ctx.bezierCurveTo(-48 + windHair * 0.45, 42, -52 + windHair * 0.3, 16, -44, -4);
  }
  ctx.fill();
  ctx.stroke();

  if (!isBack) {
    // Face silhouette
    ctx.fillStyle = SKIN_BASE;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-36, -12);
    ctx.quadraticCurveTo(-38, 34, 0, 36);
    ctx.quadraticCurveTo(38, 34, 36, -12);
    ctx.quadraticCurveTo(36, -38, 0, -38);
    ctx.quadraticCurveTo(-36, -38, -36, -12);
    ctx.fill();
    ctx.stroke();

    // Cheek blush
    ctx.fillStyle = isAngry ? '#ff6f7b' : BLUSH;
    ctx.globalAlpha = isComfortHearts || isBlissful || isLaughing ? 0.82 : isAngry || isAggrieved ? 0.65 : 0.5;
    ctx.beginPath();
    ctx.ellipse(-22, 18, isComfortHearts || isBlissful ? 9.5 : 7.5, isComfortHearts || isBlissful ? 5.2 : 4.2, 0, 0, Math.PI * 2);
    ctx.ellipse(22, 18, isComfortHearts || isBlissful ? 9.5 : 7.5, isComfortHearts || isBlissful ? 5.2 : 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Eyes
    const drawAnimeEye = (ex: number, ey: number, closed: boolean, wink: boolean, sideSign = 1) => {
      ctx.save();
      ctx.translate(ex, ey);
      if (isCrying) {
        // Squeezed crying eyes + streaming tears
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-8 * sideSign, -4);
        ctx.lineTo(6 * sideSign, 2);
        ctx.lineTo(-8 * sideSign, 7);
        ctx.stroke();

        // Streaming tear cascade
        ctx.fillStyle = '#7ad5ff';
        const tearShift = (t * 26) % 14;
        ctx.beginPath();
        ctx.roundRect(-3, 5, 6, 16, 3);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, 12 + tearShift * 0.7, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }
      if (isStarving) {
        // Teary dizzy / sad droopy eyes
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-8 * sideSign, -4);
        ctx.lineTo(6 * sideSign, 2);
        ctx.lineTo(-8 * sideSign, 7);
        ctx.stroke();
        ctx.fillStyle = '#8ad8ff';
        ctx.beginPath();
        ctx.arc(sideSign * 5, 11 + Math.sin(t * 6) * 1.2, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }
      if (wink || isDancing || isComfortHearts || isLaughing || isBlissful) {
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-9, 3);
        ctx.quadraticCurveTo(0, isBlissful ? -8 : -6, 9, 3);
        ctx.stroke();
        ctx.restore();
        return;
      }
      if (closed) {
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-9, 2);
        ctx.quadraticCurveTo(0, 6, 9, 2);
        ctx.stroke();
        ctx.restore();
        return;
      }

      const ew = 10.5;
      const eh = isAngry ? 10.5 : 12.5;
      // Sclera
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 0, ew, eh, 0, 0, Math.PI * 2);
      ctx.fill();

      // Iris
      const irisGrad = ctx.createLinearGradient(0, -eh, 0, eh);
      irisGrad.addColorStop(0, '#4d1421');
      irisGrad.addColorStop(0.55, eyeColor);
      irisGrad.addColorStop(1, '#f0758d');
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.ellipse(0, 1, ew * 0.82, eh * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();

      // Upper eyelash
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, ew + 0.5, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();

      // Specular highlights
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-ew * 0.28, -eh * 0.35, 3.2, 0, Math.PI * 2);
      ctx.arc(ew * 0.25, eh * 0.3, 1.7, 0, Math.PI * 2);
      ctx.fill();

      // Angry V-brow
      if (isAngry) {
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-9 * sideSign, -11);
        ctx.lineTo(7 * sideSign, -16);
        ctx.stroke();
      }

      // Aggrieved upturned puppy brow + big watery glistening tear pool
      if (isAggrieved) {
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(-8 * sideSign, -15);
        ctx.lineTo(7 * sideSign, -11);
        ctx.stroke();

        ctx.fillStyle = '#9be2ff';
        ctx.beginPath();
        ctx.ellipse(0, eh * 0.72, ew * 0.82, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(sideSign * 5, eh * 0.96 + Math.sin(t * 5) * 1.1, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Teary glisten for farewell_teary
      if (isFarewellTeary) {
        ctx.fillStyle = '#9be2ff';
        ctx.beginPath();
        ctx.ellipse(0, eh * 0.72, ew * 0.75, 3.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(sideSign * 6, eh * 0.92 + Math.sin(t * 4.5) * 1.6, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const blinking = blinkRatio > 0.85;
    drawAnimeEye(-17, 6, blinking, false, -1);
    drawAnimeEye(17, 6, blinking, isWinking, 1);

    // Mouth
    ctx.strokeStyle = OUTLINE;
    ctx.fillStyle = '#d95b72';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    if (isCrying) {
      // Open sobbing mouth
      ctx.fillStyle = '#a83c54';
      ctx.beginPath();
      ctx.ellipse(0, 27, 6, 4.5 + Math.sin(t * 14) * 1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (isAngry) {
      // Compact inverted-V (倒V字形) grumpy mouth
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-4.5, 27.5);
      ctx.lineTo(0, 23);
      ctx.lineTo(4.5, 27.5);
      ctx.stroke();
    } else if (isLaughing) {
      // Big joyful wide-open laugh mouth
      ctx.fillStyle = '#e05371';
      ctx.beginPath();
      ctx.moveTo(-8, 22);
      ctx.quadraticCurveTo(0, 35 + Math.sin(t * 10) * 1.5, 8, 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (isStarving || isFarewellTeary || isAggrieved) {
      // Wobbly pout / aggrieved mouth
      ctx.beginPath();
      ctx.moveTo(-6, 26);
      ctx.quadraticCurveTo(-2, 22, 0, 26);
      ctx.quadraticCurveTo(2, 22, 6, 26);
      ctx.stroke();
    } else if (isHappy || isWinking || isDancing || isComfortHearts || isBlissful) {
      ctx.beginPath();
      ctx.moveTo(-5, 24);
      ctx.quadraticCurveTo(0, 32, 5, 24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-3, 25);
      ctx.quadraticCurveTo(0, 27, 3, 25);
      ctx.stroke();
    }

    // Front bangs & side locks (with gentle wind flutter when windy)
    ctx.fillStyle = HAIR_BASE;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-42, -16);
    ctx.quadraticCurveTo(-40, -45, 0, -45);
    ctx.quadraticCurveTo(40, -45, 42, -16);
    ctx.quadraticCurveTo(44 + windHair * 0.7, 18, 35 + windHair * 0.9, 32);
    ctx.quadraticCurveTo(30 + windHair * 0.5, 14, 29, -4);
    ctx.quadraticCurveTo(16 + windHair * 0.3, -2, 11 + windHair * 0.25, -14);
    ctx.quadraticCurveTo(4 + windHair * 0.2, -2, windHair * 0.2, -12);
    ctx.quadraticCurveTo(-4 + windHair * 0.2, -2, -11 + windHair * 0.2, -14);
    ctx.quadraticCurveTo(-16 + windHair * 0.2, -2, -29 + windHair * 0.2, -4);
    ctx.quadraticCurveTo(-30 + windHair * 0.4, 14, -35 + windHair * 0.65, 32);
    ctx.quadraticCurveTo(-44 + windHair * 0.3, 18, -42, -16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft hair highlight arc
    ctx.strokeStyle = HAIR_HIGHLIGHT;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -20, 24, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
  } else {
    // Back hair wave details
    ctx.strokeStyle = HAIR_SHADOW;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-18, 12);
    ctx.quadraticCurveTo(-22 + windHair * 0.5, 28, -14 + windHair * 0.7, 38);
    ctx.moveTo(0, 14);
    ctx.quadraticCurveTo(2 + windHair * 0.5, 28, windHair * 0.7, 40);
    ctx.moveTo(18, 12);
    ctx.quadraticCurveTo(22 + windHair * 0.6, 28, 14 + windHair * 0.8, 38);
    ctx.stroke();
  }

  // Hat / Headpiece (subtle breeze tilt when windy)
  drawHat(ctx, outfit, view, windGust);

  ctx.restore();
}

function drawHat(
  ctx: CanvasRenderingContext2D,
  outfit: OutfitItem,
  view: CharacterView,
  windGust = 0
) {
  const { hatStyle, palette } = outfit;
  const isBack = view === 'back';

  ctx.save();
  ctx.translate(0, -33);
  if (windGust !== 0) {
    ctx.rotate(windGust * 0.03);
  }

  const isWitchHat =
    hatStyle === 'witch_bow' ||
    hatStyle === 'witch_star' ||
    hatStyle === 'crystal_witch' ||
    hatStyle === 'cat_witch' ||
    hatStyle === 'travel_witch';

  if (isWitchHat) {
    // Brim
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, 8, 66, 17, -0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cone
    ctx.beginPath();
    ctx.moveTo(-30, 5);
    ctx.bezierCurveTo(-26, -24, -14, -44, -2, -58);
    ctx.bezierCurveTo(6, -54, 16, -42, 28, -46);
    ctx.bezierCurveTo(18, -32, 28, -18, 30, 5);
    ctx.quadraticCurveTo(0, 11, -30, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cat ears for cat_witch
    if (hatStyle === 'cat_witch') {
      for (const dir of [-1, 1]) {
        ctx.fillStyle = palette.hatMain;
        ctx.beginPath();
        ctx.moveTo(dir * 16, -4);
        ctx.lineTo(dir * 27, -28);
        ctx.lineTo(dir * 34, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Hat bow or star accent
    if (!isBack) {
      drawRibbonBow(ctx, -22, -4, 0.85, palette.hatRibbon, palette.accent);
      if (hatStyle === 'witch_star') {
        drawStar4(ctx, 24, -42, 6, palette.accent, OUTLINE);
      } else if (hatStyle === 'crystal_witch') {
        ctx.fillStyle = palette.hatRibbon;
        ctx.beginPath();
        ctx.moveTo(0, -18);
        ctx.lineTo(6, -8);
        ctx.lineTo(0, 2);
        ctx.lineTo(-6, -8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else {
      drawRibbonBow(ctx, -22, -4, 0.78, palette.hatRibbon, palette.accent);
    }
  } else if (hatStyle === 'pumpkin_crown' || hatStyle === 'moon_tiara') {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-24, 4);
    ctx.lineTo(-28, -18);
    ctx.lineTo(-10, -8);
    ctx.lineTo(0, -24);
    ctx.lineTo(10, -8);
    ctx.lineTo(28, -18);
    ctx.lineTo(24, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = palette.hatRibbon;
    ctx.beginPath();
    ctx.arc(0, -6, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (
    hatStyle === 'academy_beret' ||
    hatStyle === 'goggle_beret' ||
    hatStyle === 'postman_cap' ||
    hatStyle === 'chef_toque'
  ) {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    if (hatStyle === 'chef_toque') {
      ctx.beginPath();
      ctx.roundRect(-22, -26, 44, 30, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = palette.hatRibbon;
      ctx.fillRect(-20, -2, 40, 6);
    } else {
      ctx.beginPath();
      ctx.ellipse(-4, -4, 36, 17, -0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (hatStyle === 'goggle_beret' && !isBack) {
        ctx.fillStyle = '#9be8ff';
        ctx.beginPath();
        ctx.arc(-10, -2, 8, 0, Math.PI * 2);
        ctx.arc(10, -2, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (hatStyle === 'postman_cap' && !isBack) {
        ctx.fillStyle = '#1d2d44';
        ctx.beginPath();
        ctx.ellipse(0, 7, 26, 6, 0, 0, Math.PI);
        ctx.fill();
        ctx.stroke();
      }
    }
  } else if (hatStyle === 'straw_hat' || hatStyle === 'garden_sunhat') {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 6, 58, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(-26, -16, 52, 22, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = palette.hatRibbon;
    ctx.fillRect(-26, -2, 52, 6);
  } else if (hatStyle === 'mini_tophat') {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(-18, 2, 22, 7, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.translate(-18, -14);
    ctx.rotate(-0.25);
    ctx.beginPath();
    ctx.roundRect(-12, -10, 24, 24, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = palette.hatRibbon;
    ctx.fillRect(-12, 5, 24, 5);
    ctx.restore();
  } else if (hatStyle === 'nightcap') {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-34, 6);
    ctx.bezierCurveTo(-24, -40, 26, -38, 44, -8);
    ctx.quadraticCurveTo(22, -4, 32, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(46, -6, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (hatStyle === 'bat_hood' || hatStyle === 'hoodie_ears' || hatStyle === 'snow_hood' || hatStyle === 'rain_hood') {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 2, 42, Math.PI * 0.96, Math.PI * 2.04);
    ctx.fill();
    ctx.stroke();
    if (hatStyle === 'bat_hood' || hatStyle === 'hoodie_ears') {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 18, -28);
        ctx.lineTo(dir * 32, -52);
        ctx.lineTo(dir * 36, -18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (hatStyle === 'snow_hood') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-40, 8, 9, 0, Math.PI * 2);
      ctx.arc(40, 8, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (hatStyle === 'forest_antler' || hatStyle === 'lily_crown') {
    if (hatStyle === 'forest_antler') {
      ctx.strokeStyle = '#6e472d';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 16, -2);
        ctx.lineTo(dir * 30, -32);
        ctx.moveTo(dir * 23, -18);
        ctx.lineTo(dir * 38, -24);
        ctx.stroke();
      }
    }
    for (let i = -2; i <= 2; i++) {
      ctx.fillStyle = i % 2 === 0 ? palette.hatRibbon : palette.accent;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(i * 12, -4 + Math.abs(i) * 2, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (
    hatStyle === 'macaron_bonnet' ||
    hatStyle === 'doll_bonnet' ||
    hatStyle === 'butterfly_veil' ||
    hatStyle === 'rose_fascinator'
  ) {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 2, 41, Math.PI * 1.05, Math.PI * 1.95);
    ctx.fill();
    ctx.stroke();
    if (!isBack) {
      drawRibbonBow(ctx, -24, -6, 0.72, palette.hatRibbon, palette.accent);
      drawRibbonBow(ctx, 24, -6, 0.72, palette.hatRibbon, palette.accent);
    }
  } else if (hatStyle === 'candy_ribbon' || hatStyle === 'headband') {
    ctx.strokeStyle = palette.hatMain;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 6, 39, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    if (hatStyle === 'candy_ribbon') {
      drawRibbonBow(ctx, -20, -14, 0.85, palette.hatMain, palette.hatRibbon);
    }
  } else if (hatStyle === 'fox_festival') {
    // Cute side fox mask
    ctx.fillStyle = '#fff8ef';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2;
    ctx.save();
    ctx.translate(26, -6);
    ctx.rotate(0.25);
    ctx.beginPath();
    ctx.moveTo(-14, -4);
    ctx.lineTo(-10, -18);
    ctx.lineTo(0, -8);
    ctx.lineTo(10, -18);
    ctx.lineTo(14, -4);
    ctx.quadraticCurveTo(0, 14, -14, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = palette.hatRibbon;
    ctx.beginPath();
    ctx.moveTo(-7, -2);
    ctx.lineTo(-3, 0);
    ctx.moveTo(3, 0);
    ctx.lineTo(7, -2);
    ctx.stroke();
    ctx.restore();
  } else if (hatStyle === 'pumpkin_beanie') {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.arc(0, 0, 36, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4f3222';
    ctx.fillRect(-3, -42, 6, 8);
  } else if (hatStyle === 'angel_halo') {
    ctx.strokeStyle = palette.hatMain;
    ctx.lineWidth = 4.2;
    ctx.shadowColor = palette.hatMain;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.ellipse(0, -24, 28, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
    for (const dir of [-1, 1]) {
      ctx.fillStyle = palette.hatRibbon;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(dir * 32, -24, 7, 3.5, dir * -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (hatStyle === 'phoenix_crest' || hatStyle === 'peacock_crown') {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(i * 11, -12 - (2 - Math.abs(i)) * 6, 5.5, 13, i * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = palette.hatRibbon;
    ctx.beginPath();
    ctx.arc(0, -6, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (hatStyle === 'opera_mask_hat' || hatStyle === 'clockwork_tophat') {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(-16, 2, 24, 7, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.translate(-16, -15);
    ctx.rotate(-0.22);
    ctx.beginPath();
    ctx.roundRect(-13, -11, 26, 25, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = palette.hatRibbon;
    ctx.fillRect(-13, 5, 26, 5);
    if (hatStyle === 'clockwork_tophat') {
      ctx.beginPath();
      ctx.arc(6, -3, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (!isBack) {
      drawStar4(ctx, 11, -12, 6, palette.accent, OUTLINE);
    }
    ctx.restore();
  } else if (hatStyle === 'sailor_beret') {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, -2, 37, 16, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = palette.hatRibbon;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 6, 31, 6, -0.05, 0, Math.PI);
    ctx.stroke();
    if (!isBack) {
      drawStar4(ctx, -16, -4, 5, palette.hatRibbon, OUTLINE);
    }
  } else if (hatStyle === 'imperial_kanzashi' || hatStyle === 'cloud_hairbun') {
    for (const dir of [-1, 1]) {
      ctx.fillStyle = palette.hatMain;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.arc(dir * 31, -4, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = palette.hatRibbon;
      ctx.beginPath();
      ctx.arc(dir * 31, -4, 5, 0, Math.PI * 2);
      ctx.fill();
      if (hatStyle === 'imperial_kanzashi') {
        ctx.strokeStyle = palette.hatMain;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(dir * 35, 6);
        ctx.lineTo(dir * 38, 22);
        ctx.stroke();
      }
    }
  } else if (hatStyle === 'santa_hat') {
    // Classic red/berry drooping Santa hat with fluffy brim & pom-pom
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-34, 4);
    ctx.bezierCurveTo(-24, -44, 18, -50, 44, -18);
    ctx.quadraticCurveTo(26, -10, 34, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Fluffy white cuff
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-38, -2, 76, 14, 7);
    ctx.fill();
    ctx.stroke();

    // Pom-pom
    ctx.beginPath();
    ctx.arc(46, -14, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (hatStyle === 'reindeer_antlers') {
    // Cute headband with antlers & festive bow
    ctx.strokeStyle = palette.hatRibbon;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 6, 38, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();

    ctx.strokeStyle = palette.hatMain;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -24);
      ctx.lineTo(dir * 26, -54);
      ctx.moveTo(dir * 21, -39);
      ctx.lineTo(dir * 36, -46);
      ctx.moveTo(dir * 19, -46);
      ctx.lineTo(dir * 12, -55);
      ctx.stroke();
    }
    if (!isBack) {
      drawRibbonBow(ctx, -20, -24, 0.72, palette.hatRibbon, palette.accent);
    }
  } else if (hatStyle === 'xmas_tree_hat') {
    // Festive tiered Christmas tree mini-hat topped with glowing gold star
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-32, 6);
    ctx.lineTo(-18, -14);
    ctx.lineTo(-26, -14);
    ctx.lineTo(-10, -34);
    ctx.lineTo(-16, -34);
    ctx.lineTo(0, -54);
    ctx.lineTo(16, -34);
    ctx.lineTo(10, -34);
    ctx.lineTo(26, -14);
    ctx.lineTo(18, -14);
    ctx.lineTo(32, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    drawStar4(ctx, 0, -58, 8.5, palette.hatRibbon, OUTLINE);
    if (!isBack) {
      ctx.fillStyle = palette.secondary;
      ctx.beginPath();
      ctx.arc(-8, -18, 3, 0, Math.PI * 2);
      ctx.arc(10, -8, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (hatStyle === 'holly_beret') {
    ctx.fillStyle = palette.hatMain;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(-2, -4, 37, 17, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Icing/trim wave
    ctx.strokeStyle = palette.trim;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-2, 4, 32, 7, -0.06, 0, Math.PI);
    ctx.stroke();
    if (!isBack) {
      ctx.fillStyle = '#1f7a49';
      ctx.beginPath();
      ctx.ellipse(-20, -10, 7, 3.5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = palette.hatRibbon;
      ctx.beginPath();
      ctx.arc(-15, -10, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // hairclip / star_clips
    if (!isBack) {
      drawStar5(ctx, -24, 6, 7.5, palette.hatMain);
      drawStar5(ctx, -14, 10, 5.5, palette.hatRibbon);
    }
  }

  ctx.restore();
}

export const ChibiCharacterCanvas: React.FC<ChibiCharacterCanvasProps> = ({
  outfit,
  view = 'gacha',
  animMode = 'idle',
  width = 340,
  height = 420,
  className = '',
  onClick,
  showShadow = true,
  reactionNonce = 0,
  paused = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reactionStartRef = useRef<number>(0);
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
    if (reactionNonce > 0) {
      reactionStartRef.current = performance.now();
    }
  }, [reactionNonce]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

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
      const reactionElapsed = (now - reactionStartRef.current) / 1000;
      const isReacting = reactionStartRef.current > 0 && reactionElapsed < 1.1;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const scale = Math.min(width / 260, height / 340);
      const cx = width / 2;
      const baseFootY = height * 0.88;

      const isStandby = animMode === 'standby';
      const isAdShowcase = animMode === 'ad_showcase';
      const isStarving = animMode === 'starving';
      const isDancing =
        animMode === 'dance' ||
        animMode === 'dance_bounce' ||
        animMode === 'dance_wave' ||
        animMode === 'dance_clap';
      const isFarewellTeary = animMode === 'farewell_teary';
      const isComfortHearts = animMode === 'comfort_hearts';
      const isCrying = animMode === 'crying' || animMode === 'expr_cry';
      const isAngry = animMode === 'expr_angry';
      const isLaughing = animMode === 'expr_laugh';
      const isAggrieved = animMode === 'expr_aggrieved';
      const isBlissful = animMode === 'expr_happy';
      const isBeachWave = animMode === 'beach_wave';
      const isSadState = isStarving || isFarewellTeary || isCrying || isAngry || isAggrieved;
      const windGust = isBeachWave
        ? 0.55 + Math.sin(t * 2.2) * 0.45 + Math.sin(t * 5.1) * 0.22
        : 0;

      const walkPhase =
        animMode === 'walk'
          ? t * 5.2
          : animMode === 'dance' || animMode === 'dance_bounce'
            ? t * 8.5
            : animMode === 'dance_clap'
              ? t * 11
              : isAdShowcase
                ? Math.sin(t * 2.6) * 0.55
                : 0;
      const hop = isStandby
        ? 0
        : animMode === 'dance' || animMode === 'dance_bounce'
          ? Math.abs(Math.sin(t * 8.5)) * 18
          : animMode === 'dance_wave'
            ? Math.abs(Math.sin(t * 5.2)) * 8
            : animMode === 'dance_clap'
              ? Math.abs(Math.sin(t * 11)) * 10
              : isLaughing
                ? Math.abs(Math.sin(t * 9.5)) * 14
                : isAngry
                  ? Math.abs(Math.sin(t * 8.5)) * 6.5
                  : isComfortHearts || isBlissful
                    ? Math.abs(Math.sin(t * 3.8)) * 7
                    : isCrying
                      ? -4 + Math.sin(t * 16) * 1.8
                      : isStarving || isAggrieved
                        ? -5 + Math.sin(t * 12) * 1.0
                        : animMode === 'cheer'
                          ? Math.abs(Math.sin(t * 4.5)) * 12
                          : isAdShowcase
                            ? Math.abs(Math.sin(t * 2.6)) * 3.8
                            : isBeachWave
                              ? Math.sin(t * 2.6) * 3.2
                              : isReacting
                                ? Math.sin(reactionElapsed * Math.PI * 2.8) * 14 * (1 - reactionElapsed / 1.1)
                                : animMode === 'walk'
                                  ? Math.abs(Math.sin(walkPhase)) * 5
                                  : Math.sin(t * 2.4) * 3.5;

      const swayX = isStandby
        ? 0
        : animMode === 'dance' || animMode === 'dance_bounce'
          ? Math.sin(t * 4.25) * 8
          : animMode === 'dance_wave'
            ? Math.sin(t * 5.2) * 16
            : animMode === 'dance_clap'
              ? Math.sin(t * 5.5) * 4
              : isLaughing
                ? Math.sin(t * 6.5) * 7
                : isComfortHearts || isBlissful
                  ? Math.sin(t * 3.2) * 5
                  : isAngry
                    ? Math.sin(t * 18) * 2.2
                    : isStarving || isCrying
                      ? Math.sin(t * 16) * 1.5
                      : isAggrieved
                        ? Math.sin(t * 3.5) * 2
                        : isAdShowcase
                          ? Math.sin(t * 2.6) * 6.2
                          : isBeachWave
                            ? Math.sin(t * 1.8) * 2.5
                            : 0;
      const sway = isStandby
        ? 0
        : isBeachWave
          ? 5.5 + windGust * 8.5
          : isAdShowcase
            ? Math.sin(t * 2.6) * 5.2
            : isDancing || isLaughing
              ? Math.sin(t * 6.5) * 6
              : Math.sin(t * 2.0) * 3;
      const blinkCycle = (t % 4.2) / 4.2;
      const blinkRatio = blinkCycle > 0.94 ? Math.sin(((blinkCycle - 0.94) / 0.06) * Math.PI) : 0;
      const winkCycle = (t % 6.0) / 6.0;
      const isWinking =
        !isStandby &&
        !isSadState &&
        !isBeachWave &&
        ((view === 'gacha' && (winkCycle < 0.42 || isReacting)) ||
          animMode === 'cheer' ||
          (isAdShowcase && (t % 3.8) < 0.95));
      const isHappy =
        !isStandby &&
        !isSadState &&
        (view === 'gacha' ||
          animMode === 'cheer' ||
          isAdShowcase ||
          isBeachWave ||
          isDancing ||
          isComfortHearts ||
          isLaughing ||
          isBlissful ||
          isReacting);

      // Ground shadow
      if (showShadow) {
        ctx.fillStyle = 'rgba(20, 10, 32, 0.36)';
        ctx.beginPath();
        ctx.ellipse(cx + swayX * 0.5, baseFootY + 4, 48 * scale, 10 * scale, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Boutique showcase spotlight aura ring under ad-wall witch
      if (isAdShowcase && !prefersReduced) {
        const ringPulse = 1 + Math.sin(t * 2.6) * 0.08;
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 224, 130, 0.52)';
        ctx.lineWidth = 2.2 * scale;
        ctx.beginPath();
        ctx.ellipse(
          cx + swayX * 0.6,
          baseFootY + 4,
          56 * scale * ringPulse,
          13 * scale * ringPulse,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(cx + swayX, baseFootY - hop);
      ctx.scale(scale, scale);
      if (isAdShowcase && !prefersReduced) {
        ctx.rotate(Math.sin(t * 2.6) * 0.042);
      }

      // Draw from bottom to top relative to origin (0, 0) at feet
      const hipY = -56;
      const neckY = isStarving || isCrying || isAggrieved ? -103 : -108;
      const headY = isStarving || isCrying || isAggrieved ? -138 : -146;

      drawBackAccessory(ctx, outfit, 0, neckY + 20, t, view, windGust);
      drawLegsAndShoes(ctx, outfit, 0, hipY, walkPhase, view);
      drawDressAndCape(ctx, outfit, 0, neckY, sway, walkPhase, view, animMode, t);
      drawHeadAndHair(
        ctx,
        outfit,
        0,
        headY,
        sway,
        blinkRatio,
        isWinking,
        isHappy,
        isStarving,
        isDancing,
        isFarewellTeary,
        isComfortHearts,
        isCrying,
        isAngry,
        isLaughing,
        isAggrieved,
        isBlissful,
        view,
        t,
        windGust
      );

      // In beach_wave mode, draw the waving right arm IN FRONT of hair, face, hat, and dress
      if (isBeachWave) {
        ctx.save();
        ctx.translate(0, neckY);
        drawArmPiece(ctx, outfit.palette, 1, -2.42 + Math.sin(t * 5.2) * 0.4, true);
        ctx.restore();
      }

      // Boutique showcase orbiting golden stars & light flourishes
      if (isAdShowcase && !prefersReduced) {
        ctx.save();
        for (let i = 0; i < 4; i++) {
          const angle = t * 1.9 + (i * Math.PI) / 2;
          const sx = Math.cos(angle) * 74;
          const sy = -98 + Math.sin(angle * 1.5) * 38;
          const starR = 4.2 + Math.sin(t * 4.2 + i) * 1.4;
          const starColor = i % 2 === 0 ? 'rgba(255, 232, 140, 0.92)' : 'rgba(255, 206, 232, 0.88)';
          drawStar4(ctx, sx, sy, starR, starColor, '#ffffff88');
        }
        ctx.restore();
      }

      // Gentle looping sea-breeze ribbons & coastal sparkles in beach_wave mode
      if (isBeachWave && !prefersReduced) {
        ctx.save();
        for (let i = 0; i < 3; i++) {
          const cycle = (t * 0.55 + i * 0.33) % 1;
          const bx = -115 + cycle * 230;
          const by = -45 - i * 48 + Math.sin(cycle * Math.PI * 2 + i) * 9;
          const alpha = Math.sin(cycle * Math.PI) * 0.46;
          ctx.strokeStyle = `rgba(255, 224, 246, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(bx - 24, by + 3);
          ctx.quadraticCurveTo(bx - 6, by - 7, bx + 20, by + 2);
          ctx.stroke();

          drawStar4(ctx, bx + 24, by - 4, 3.2, `rgba(255, 240, 178, ${(alpha * 1.4).toFixed(3)})`);
        }
        ctx.restore();
      }

      // Playful golden-orange exclamation accents in gacha/cheer mode matching mockup
      if (
        (view === 'gacha' || animMode === 'cheer') &&
        !isSadState &&
        !isDancing &&
        !isComfortHearts &&
        !isBlissful &&
        !isLaughing &&
        !prefersReduced
      ) {
        const pulse = 1 + Math.sin(t * 5) * 0.08;
        ctx.save();
        ctx.translate(64, headY - 12);
        ctx.scale(pulse, pulse);
        ctx.fillStyle = '#ffbc3b';
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 1.6;
        // Upper spark
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(18, -14);
        ctx.lineTo(22, -7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Lower spark
        ctx.beginPath();
        ctx.moveTo(3, 10);
        ctx.lineTo(24, 6);
        ctx.lineTo(24, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Dancing musical notes & sparkles
      if (isDancing && !prefersReduced) {
        ctx.save();
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        const note1Y = headY - 46 + Math.sin(t * 6) * 6;
        const note2Y = headY - 58 + Math.cos(t * 6) * 6;
        ctx.fillStyle = '#ffdf6b';
        ctx.fillText('♪', -56, note1Y);
        ctx.fillStyle = '#ff9dc4';
        ctx.fillText('♫', 58, note2Y);
        drawStar4(ctx, 0, headY - 82 + Math.sin(t * 8) * 4, 6.5, '#ffe885');
        ctx.restore();
      }

      // Angry pulsing vein cross & puff clouds
      if (isAngry && !prefersReduced) {
        const pulse = 1 + Math.sin(t * 10) * 0.16;
        ctx.save();
        ctx.translate(46, headY - 34);
        ctx.scale(pulse, pulse);
        ctx.strokeStyle = '#ff3b5c';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
          ctx.save();
          ctx.rotate((i * Math.PI) / 2);
          ctx.beginPath();
          ctx.moveTo(3, 3);
          ctx.quadraticCurveTo(6, 7, 11, 6);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      // Laughing golden stars & cheerful burst
      if (isLaughing && !prefersReduced) {
        ctx.save();
        ctx.font = 'bold 16px sans-serif';
        ctx.fillStyle = '#ffe27a';
        ctx.fillText('哈哈♪', 48, headY - 36 + Math.sin(t * 8) * 4);
        drawStar4(ctx, -56, headY - 24 + Math.cos(t * 7) * 5, 6.5, '#ffe27a');
        drawStar4(ctx, 56, headY - 6 + Math.sin(t * 7) * 5, 5, '#ff9ec2');
        ctx.restore();
      }

      // Aggrieved gloom lines & tiny blue sniffle drop
      if (isAggrieved && !prefersReduced) {
        ctx.save();
        ctx.strokeStyle = '#89b7ff';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
          const lx = 34 + i * 7;
          const ly = headY - 40 + Math.sin(t * 4 + i) * 2;
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          ctx.lineTo(lx, ly + 18);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Comforted or blissful floating hearts loop
      if ((isComfortHearts || isBlissful) && !prefersReduced) {
        for (let i = 0; i < 5; i++) {
          const cycle = (t * 0.55 + i * 0.2) % 1;
          const hx = -58 + i * 29 + Math.sin(t * 3 + i) * 8;
          const hy = headY - 25 - cycle * 75;
          const alpha = cycle < 0.2 ? cycle / 0.2 : 1 - (cycle - 0.2) / 0.8;
          drawHeart(
            ctx,
            hx,
            hy,
            0.85 + (i % 2) * 0.25,
            i % 2 === 0 ? '#ff6f9c' : '#ff99b8',
            Math.max(0, alpha)
          );
        }
      }

      // Crying flying teardrops loop
      if (isCrying && !prefersReduced) {
        for (const dir of [-1, 1]) {
          const drop = (t * 2.2) % 1;
          ctx.fillStyle = '#8be0ff';
          ctx.globalAlpha = 1 - drop;
          ctx.beginPath();
          ctx.arc(dir * (38 + drop * 22), headY + 12 - Math.sin(drop * Math.PI) * 14 + drop * 26, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // Starving rumble & dizzy swirl indicator
      if (isStarving && !prefersReduced) {
        ctx.save();
        ctx.translate(42, neckY + 24);
        ctx.strokeStyle = '#d4b8ff';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, 8 + Math.sin(t * 8) * 1.5, 0.2, Math.PI * 1.5);
        ctx.stroke();
        ctx.font = 'bold 13px sans-serif';
        ctx.fillStyle = '#e7d6ff';
        ctx.fillText('咕嚕...', 12, 4 + Math.sin(t * 7) * 2);
        ctx.restore();
      }

      // Reaction sparkles
      if (isReacting) {
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + t * 2;
          const dist = 60 + reactionElapsed * 48;
          drawStar4(
            ctx,
            Math.cos(ang) * dist,
            headY + Math.sin(ang) * dist * 0.7,
            6 * (1 - reactionElapsed / 1.1),
            '#ffe37a'
          );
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
  }, [outfit, view, animMode, width, height, showShadow]);

  return (
    <canvas
      ref={canvasRef}
      onClick={onClick}
      style={{ width, height }}
      className={`select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      aria-label={`角色即時預覽：${outfit.name}`}
    />
  );
};

export const WitchPeekCanvas: React.FC<{
  outfit: OutfitItem;
  className?: string;
}> = ({ outfit, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 114;
    const height = 136;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    let rafId = 0;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = (rawNow: number) => {
      const t = prefersReduced ? 0 : rawNow / 1000;
      // Gentle peeking loop: pops slightly out from the left screen edge
      const peekX = Math.sin(t * 3.1) * 4;
      const peekTilt = -0.13 + Math.sin(t * 2.6) * 0.04;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Mirror horizontally so the witch peeks from the LEFT edge looking rightward
      ctx.translate(width, 0);
      ctx.scale(-1, 1);

      ctx.translate(width - 31 + peekX, height * 0.62);
      ctx.rotate(peekTilt);
      ctx.scale(0.68, 0.68);

      // Shoulder / cape peeking from left edge
      ctx.fillStyle = outfit.palette.primary;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(-24, 22, 68, 56, 14);
      ctx.fill();
      ctx.stroke();

      // Head looking right toward the player with angry expression
      drawHeadAndHair(
        ctx,
        outfit,
        0,
        0,
        0,
        0,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        true, // isAngry
        false,
        false,
        false,
        'front',
        t,
        0
      );

      // Cute fist/hand gripping the screen edge while scolding
      ctx.fillStyle = SKIN_BASE;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(-28, 34 + Math.sin(t * 6) * 2, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pulsing anger vein mark on forehead
      const pulse = 1 + Math.sin(t * 9) * 0.16;
      ctx.save();
      ctx.translate(-34, -22);
      ctx.scale(pulse, pulse);
      ctx.strokeStyle = '#ff3b5c';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 2);
        ctx.beginPath();
        ctx.moveTo(2.5, 2.5);
        ctx.quadraticCurveTo(5, 6, 9, 5);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      ctx.restore();
      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [outfit]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: 114, height: 136 }}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
};
