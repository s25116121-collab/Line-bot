import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../utils/sound';

interface WitchSelfieBoardProps {
  disabled?: boolean;
  boardSize?: number;
}

const OUTLINE = '#331c2c';
const SKIN_BASE = '#ffeadc';
const BLUSH = '#ff9d9d';
const HAIR_BASE = '#f7caa2';
const HAIR_HIGHLIGHT = '#ffe8cf';
const HAT_MAIN = '#2e2240';
const HAT_RIBBON = '#f49334';
const CAPE_PRIMARY = '#2e2240';
const CAPE_ORANGE = '#f49334';
const EYE_TINT = '#a32c45';

const SELFIE_POSES = [
  { id: 0, label: '1/3 俏皮比耶' },
  { id: 1, label: '2/3 托腮甜笑' },
  { id: 2, label: '3/3 南瓜舉帽' },
] as const;

function drawStar4(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string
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
  ctx.fillStyle = color;

  // Tails
  ctx.beginPath();
  ctx.moveTo(-4, 2);
  ctx.quadraticCurveTo(-14, 15, -19, 20);
  ctx.lineTo(-8, 17);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(4, 2);
  ctx.quadraticCurveTo(14, 15, 19, 20);
  ctx.lineTo(8, 17);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Loops
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-18, -16, -27, 6, -4, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(18, -16, 27, 6, 4, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-4, 1);
  ctx.lineTo(-13, -2);
  ctx.moveTo(4, 1);
  ctx.lineTo(13, -2);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-5, -4, 10, 8, 3);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  fill: string
) {
  ctx.save();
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

function drawSelfieScene(ctx: CanvasRenderingContext2D, poseIndex: number, size: number) {
  ctx.clearRect(0, 0, size, size);

  // Warm magical selfie backdrop tailored per pose
  const bg = ctx.createRadialGradient(
    size * 0.5,
    size * 0.42,
    size * 0.08,
    size * 0.5,
    size * 0.5,
    size * 0.72
  );
  if (poseIndex === 0) {
    bg.addColorStop(0, '#5a3282');
    bg.addColorStop(0.6, '#341a52');
    bg.addColorStop(1, '#1d0e32');
  } else if (poseIndex === 1) {
    bg.addColorStop(0, '#6a2e62');
    bg.addColorStop(0.6, '#3b1844');
    bg.addColorStop(1, '#1e0d2b');
  } else {
    bg.addColorStop(0, '#6b3b2e');
    bg.addColorStop(0.6, '#3b1f3b');
    bg.addColorStop(1, '#1c0f28');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Soft bokeh orbs
  const bokehs = [
    { x: 0.16, y: 0.2, r: 0.09, c: 'rgba(255, 212, 120, 0.22)' },
    { x: 0.84, y: 0.24, r: 0.11, c: 'rgba(244, 147, 52, 0.2)' },
    { x: 0.18, y: 0.72, r: 0.08, c: 'rgba(202, 145, 255, 0.2)' },
    { x: 0.86, y: 0.68, r: 0.07, c: 'rgba(255, 168, 204, 0.22)' },
  ];
  for (const b of bokehs) {
    ctx.fillStyle = b.c;
    ctx.beginPath();
    ctx.arc(size * b.x, size * b.y, size * b.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Scale normalized 220x220 coordinate space
  const s = size / 220;
  ctx.save();
  ctx.scale(s, s);

  const headTilt = poseIndex === 0 ? -0.11 : poseIndex === 1 ? 0.1 : -0.05;
  const cx = poseIndex === 0 ? 105 : poseIndex === 1 ? 112 : 108;
  const headY = poseIndex === 2 ? 124 : 118;

  // Shoulders & Pumpkin Witch Capelet (close-up chest-up selfie framing)
  ctx.save();
  ctx.translate(cx, headY + 46);
  ctx.rotate(headTilt * 0.35);

  // Cape inner orange lining
  ctx.fillStyle = CAPE_ORANGE;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-24, -4);
  ctx.quadraticCurveTo(-56, 28, -62, 60);
  ctx.lineTo(62, 60);
  ctx.quadraticCurveTo(56, 28, 24, -4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Outer plum capelet wings
  ctx.fillStyle = CAPE_PRIMARY;
  ctx.beginPath();
  ctx.moveTo(-22, -4);
  ctx.quadraticCurveTo(-54, 24, -56, 52);
  ctx.quadraticCurveTo(-28, 48, -10, 16);
  ctx.closePath();
  ctx.moveTo(22, -4);
  ctx.quadraticCurveTo(54, 24, 56, 52);
  ctx.quadraticCurveTo(28, 48, 10, 16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bodice center
  ctx.fillStyle = CAPE_PRIMARY;
  ctx.beginPath();
  ctx.roundRect(-22, -4, 44, 58, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = CAPE_ORANGE;
  ctx.beginPath();
  ctx.moveTo(-9, 2);
  ctx.lineTo(9, 2);
  ctx.lineTo(6, 36);
  ctx.lineTo(-6, 36);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Signature pumpkin brooch
  ctx.fillStyle = '#ff8c29';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 6, 9, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#4a2b14';
  ctx.fillRect(-1.8, -4, 3.6, 4);

  // Star embroidery on cape
  drawStar4(ctx, -35, 30, 5, CAPE_ORANGE);
  drawStar4(ctx, 35, 30, 5, CAPE_ORANGE);
  ctx.restore();

  // Head & Hat Group
  ctx.save();
  ctx.translate(cx, headY);
  ctx.rotate(headTilt);

  // Back curls
  ctx.fillStyle = HAIR_BASE;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(0, -4, 49, Math.PI * 0.92, Math.PI * 2.08);
  ctx.bezierCurveTo(57, 18, 52, 46, 35, 42);
  ctx.quadraticCurveTo(20, 46, 10, 35);
  ctx.lineTo(-10, 35);
  ctx.quadraticCurveTo(-20, 46, -35, 42);
  ctx.bezierCurveTo(-52, 46, -57, 18, -49, -4);
  ctx.fill();
  ctx.stroke();

  // Face
  ctx.fillStyle = SKIN_BASE;
  ctx.beginPath();
  ctx.moveTo(-40, -14);
  ctx.quadraticCurveTo(-42, 38, 0, 40);
  ctx.quadraticCurveTo(42, 38, 40, -14);
  ctx.quadraticCurveTo(40, -42, 0, -42);
  ctx.quadraticCurveTo(-40, -42, -40, -14);
  ctx.fill();
  ctx.stroke();

  // Rosy cheek blush
  ctx.fillStyle = BLUSH;
  ctx.globalAlpha = poseIndex === 1 ? 0.7 : 0.52;
  ctx.beginPath();
  ctx.ellipse(-25, 20, 9, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(25, 20, 9, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Eyes by pose
  const drawOpenEye = (ex: number, ey: number) => {
    ctx.save();
    ctx.translate(ex, ey);
    const ew = 11.5;
    const eh = 13.5;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(0, 0, ew, eh, 0, 0, Math.PI * 2);
    ctx.fill();

    const iris = ctx.createLinearGradient(0, -eh, 0, eh);
    iris.addColorStop(0, '#4d1421');
    iris.addColorStop(0.55, EYE_TINT);
    iris.addColorStop(1, '#f0758d');
    ctx.fillStyle = iris;
    ctx.beginPath();
    ctx.ellipse(0, 1, ew * 0.82, eh * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, ew + 0.5, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-ew * 0.28, -eh * 0.35, 3.5, 0, Math.PI * 2);
    ctx.arc(ew * 0.25, eh * 0.3, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const drawHappyArcEye = (ex: number, ey: number) => {
    ctx.save();
    ctx.translate(ex, ey);
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, 3);
    ctx.quadraticCurveTo(0, -7, 10, 3);
    ctx.stroke();
    ctx.restore();
  };

  if (poseIndex === 0) {
    // Wink right eye + sparkling left eye
    drawOpenEye(-19, 6);
    drawHappyArcEye(19, 6);
  } else if (poseIndex === 1) {
    // Both eyes sparkling open for sweet cheek-rest selfie
    drawOpenEye(-19, 6);
    drawOpenEye(19, 6);
  } else {
    // Cheerful starry-happy eyes
    drawHappyArcEye(-19, 6);
    drawHappyArcEye(19, 6);
  }

  // Cheerful anime smile
  ctx.strokeStyle = OUTLINE;
  ctx.fillStyle = '#d95b72';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-6, 26);
  ctx.quadraticCurveTo(0, 35, 6, 26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Front bangs
  ctx.fillStyle = HAIR_BASE;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-46, -16);
  ctx.quadraticCurveTo(-44, -49, 0, -49);
  ctx.quadraticCurveTo(44, -49, 46, -16);
  ctx.quadraticCurveTo(48, 20, 38, 36);
  ctx.quadraticCurveTo(33, 16, 32, -4);
  ctx.quadraticCurveTo(18, -2, 12, -15);
  ctx.quadraticCurveTo(5, -2, 0, -13);
  ctx.quadraticCurveTo(-5, -2, -12, -15);
  ctx.quadraticCurveTo(-18, -2, -32, -4);
  ctx.quadraticCurveTo(-33, 16, -38, 36);
  ctx.quadraticCurveTo(-48, 20, -46, -16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = HAIR_HIGHLIGHT;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, -22, 26, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();

  // Witch Hat (Pumpkin Apprentice Witch)
  ctx.save();
  ctx.translate(0, -37);
  ctx.fillStyle = HAT_MAIN;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.ellipse(0, 8, 72, 18, -0.04, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-33, 5);
  ctx.bezierCurveTo(-28, -26, -14, -48, -2, -62);
  ctx.bezierCurveTo(8, -58, 18, -44, 30, -48);
  ctx.bezierCurveTo(20, -34, 30, -18, 33, 5);
  ctx.quadraticCurveTo(0, 12, -33, 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  drawRibbonBow(ctx, -24, -4, 0.92, HAT_RIBBON, '#ffd978');
  ctx.restore();

  ctx.restore(); // End head group

  // ==================== POSE-SPECIFIC SELFIE HANDS & PROPS ====================
  if (poseIndex === 0) {
    // Pose 1: Peace sign (V-sign) near cheek + subtle selfie phone corner
    ctx.save();
    ctx.translate(162, 126);
    ctx.rotate(0.12);
    ctx.fillStyle = SKIN_BASE;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    // Two V fingers
    ctx.beginPath();
    ctx.roundRect(-9, -24, 7.5, 22, 3.8);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(1, -26, 7.5, 24, 3.8);
    ctx.fill();
    ctx.stroke();
    // Palm
    ctx.beginPath();
    ctx.ellipse(0, 2, 11, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawStar4(ctx, 42, 74, 7, '#ffe27a');
    drawStar4(ctx, 182, 72, 5.5, '#ff9ec4');
  } else if (poseIndex === 1) {
    // Pose 2: Both hands resting on cheeks (托腮甜笑) + floating hearts
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.translate(cx + dir * 34, headY + 26);
      ctx.rotate(dir * -0.32);
      ctx.fillStyle = SKIN_BASE;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 10, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    drawHeart(ctx, 42, 78, 0.95, '#ff7ca8');
    drawHeart(ctx, 178, 72, 0.85, '#ff9ec0');
  } else {
    // Pose 3: Holding a cute mini glowing Jack-o'-lantern + tipping hat brim
    // Left hand tipping brim
    ctx.save();
    ctx.translate(54, 90);
    ctx.rotate(-0.25);
    ctx.fillStyle = SKIN_BASE;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9.5, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Cute mini Jack-o'-lantern held in foreground
    ctx.save();
    ctx.translate(154, 168);
    ctx.rotate(-0.08);
    ctx.fillStyle = '#4a2b14';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-3, -24, 6, 9, 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ff8c29';
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#d96216';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 16.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Glowing pumpkin face
    ctx.fillStyle = '#fff199';
    ctx.beginPath();
    ctx.moveTo(-9, -4);
    ctx.lineTo(-5, -9);
    ctx.lineTo(-2, -4);
    ctx.closePath();
    ctx.moveTo(9, -4);
    ctx.lineTo(5, -9);
    ctx.lineTo(2, -4);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 3, 7, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.fill();
    ctx.restore();

    drawStar4(ctx, 174, 96, 6.5, '#ffe27a');
    drawStar4(ctx, 38, 148, 5.5, '#ffb454');
  }

  ctx.restore();
}

export const WitchSelfieBoard: React.FC<WitchSelfieBoardProps> = ({
  disabled = false,
  boardSize = 224,
}) => {
  const [poseIndex, setPoseIndex] = useState(0);
  const [flashNonce, setFlashNonce] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cssSize = Math.max(180, Math.round(boardSize - 12));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = cssSize * dpr;
    canvas.height = cssSize * dpr;
    ctx.save();
    ctx.scale(dpr, dpr);
    drawSelfieScene(ctx, poseIndex, cssSize);
    ctx.restore();
  }, [poseIndex, boardSize]);

  const handleSwitchPhoto = () => {
    if (disabled) return;
    soundEngine.playClick();
    setPoseIndex((prev) => (prev + 1) % SELFIE_POSES.length);
    setFlashNonce((n) => n + 1);
  };

  const currentPose = SELFIE_POSES[poseIndex];

  return (
    <button
      onClick={handleSwitchPhoto}
      disabled={disabled}
      style={{ width: `${boardSize}px`, height: `${boardSize}px` }}
      title="點擊切換南瓜見習魔女自拍照（共 3 張）"
      aria-label={`公告牌：南瓜見習魔女自拍照 ${currentPose.label}，點擊切換下一張`}
      className={`group relative flex aspect-square shrink-0 flex-col overflow-hidden rounded-xl border-2 border-[#c7955b] bg-[#2a1a38]/94 p-1.5 shadow-[0_8px_22px_rgba(0,0,0,0.52)] backdrop-blur-sm transition-transform ${
        disabled
          ? 'cursor-not-allowed opacity-50'
          : 'cursor-pointer hover:-translate-y-0.5 hover:border-[#ffd873] active:scale-[0.97]'
      }`}
    >
      {/* Cute top-center brass pushpin on the bulletin board */}
      <span
        className="pointer-events-none absolute left-1/2 top-0.5 z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-[#4a2b13] bg-gradient-to-br from-[#ffe58f] to-[#d98a26] shadow-sm"
        aria-hidden="true"
      />

      {/* Square selfie photo canvas */}
      <div className="relative h-full w-full overflow-hidden rounded-lg border border-[#f5c451]/45 bg-[#1a0d2b]">
        <canvas
          key={flashNonce}
          ref={canvasRef}
          className="h-full w-full object-cover"
        />

        {/* Subtle bottom caption bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12071e]/95 via-[#12071e]/78 to-transparent px-2 pb-1.5 pt-3 text-center leading-tight">
          <div className="truncate text-xs font-extrabold text-[#ffe599] sm:text-sm">
            {currentPose.label}
          </div>
          <div className="text-xs font-semibold text-[#e5d2f4]/95">
            點擊切換自拍
          </div>
        </div>
      </div>
    </button>
  );
};
