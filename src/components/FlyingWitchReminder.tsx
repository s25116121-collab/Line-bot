import React, { useEffect, useRef } from 'react';
import { OutfitItem } from '../data/outfits';

interface FlyingWitchReminderProps {
  visible: boolean;
  equippedOutfit: OutfitItem;
}

const OUTLINE = '#331c2c';

export const FlyingWitchReminder: React.FC<FlyingWitchReminderProps> = ({
  visible,
  equippedOutfit,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 186;
    const height = 148;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    let rafId = 0;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = (now: number) => {
      const t = prefersReduced ? 0 : now / 1000;
      const { palette } = equippedOutfit;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const hoverY = Math.sin(t * 2.5) * 6.5;
      const tilt = Math.sin(t * 2.0) * 0.045;

      // Trailing golden star-dust particles behind broom
      if (!prefersReduced) {
        for (let i = 0; i < 6; i++) {
          const cycle = (t * 0.95 + i * 0.17) % 1;
          const sx = 120 + cycle * 56;
          const sy = 96 + hoverY + Math.sin(cycle * Math.PI * 2 + i) * 7;
          const alpha = (1 - cycle) * 0.85;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = i % 2 === 0 ? '#ffe585' : '#ffb8d9';
          ctx.beginPath();
          ctx.arc(sx, sy, 2.2 + (1 - cycle) * 1.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.save();
      ctx.translate(92, 88 + hoverY);
      ctx.rotate(tilt);

      // Wooden Witch Broom facing left
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 7.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-58, 12);
      ctx.lineTo(42, 0);
      ctx.stroke();

      ctx.strokeStyle = '#9c6236';
      ctx.lineWidth = 4.2;
      ctx.stroke();

      // Broom bristles at right tail
      ctx.fillStyle = '#e7bd6d';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(32, -2);
      ctx.lineTo(66, -11 + Math.sin(t * 6) * 2);
      ctx.lineTo(69, 9 + Math.sin(t * 6) * 2);
      ctx.lineTo(32, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Little Witch legs & shoes swinging gently on the broom
      ctx.fillStyle = palette.sockA;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.roundRect(-8, 6, 8, 16, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = palette.shoe;
      ctx.beginPath();
      ctx.roundRect(-12, 19, 13, 7, 3);
      ctx.fill();
      ctx.stroke();

      // Fluttering Witch Dress / Cape
      const flutter = Math.sin(t * 5.2) * 4;
      ctx.fillStyle = palette.primary;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(-12, -24);
      ctx.quadraticCurveTo(18, -14 + flutter, 30, 6 + flutter);
      ctx.quadraticCurveTo(4, 14, -18, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Trim ribbon
      ctx.strokeStyle = palette.trim;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-16, 4);
      ctx.quadraticCurveTo(4, 11, 27, 4 + flutter);
      ctx.stroke();

      // Arm reaching forward to hold broomstick
      ctx.fillStyle = palette.primary;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-24, -16, 14, 8, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffeadc';
      ctx.beginPath();
      ctx.arc(-24, -6, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Fluffy Hair (warm peach-blonde)
      ctx.fillStyle = '#f7caa2';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.arc(-4, -38, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Face looking gently forward/left
      ctx.fillStyle = '#ffeadc';
      ctx.beginPath();
      ctx.arc(-10, -35, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Blush & friendly eye & gentle smile
      ctx.fillStyle = '#ff9d9d';
      ctx.globalAlpha = 0.58;
      ctx.beginPath();
      ctx.ellipse(-15, -30, 3.8, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#b82542';
      ctx.beginPath();
      ctx.ellipse(-16, -36, 3.4, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-17, -38, 1.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-15, -28, 3, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      // Pointed Witch Hat matching equipped outfit
      ctx.fillStyle = palette.hatMain;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(-5, -52, 29, 7, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-20, -53);
      ctx.quadraticCurveTo(-4, -84, 15, -72);
      ctx.quadraticCurveTo(8, -60, 11, -53);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Hat ribbon bow
      ctx.fillStyle = palette.hatRibbon;
      ctx.beginPath();
      ctx.roundRect(-14, -56, 16, 4.5, 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
      ctx.restore();

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [visible, equippedOutfit]);

  if (!visible) return null;

  return (
    <div
      className="animate-gentle-pop pointer-events-none fixed right-[3%] top-[18%] z-20 hidden flex-col items-end sm:flex xl:right-[4.5%] xl:top-[19%]"
      role="status"
      aria-live="polite"
      aria-label="飛天小魔女燈泡提醒"
    >
      {/* Speech Bubble cleanly tucked above/beside the flying witch in open sky */}
      <div className="mb-1 max-w-[238px] rounded-2xl border-2 border-[#f4c062]/85 bg-[#25133c]/94 px-3.5 py-2 text-left text-xs font-extrabold leading-snug text-[#fff4de] shadow-[0_10px_28px_rgba(0,0,0,0.6)] backdrop-blur-sm sm:text-[13px]">
        「通過小遊戲可以獲得更多燈泡資源喔♪」
      </div>

      {/* Broom-Flying Little Witch Canvas */}
      <canvas
        ref={canvasRef}
        className="h-[132px] w-[166px] drop-shadow-[0_10px_18px_rgba(0,0,0,0.5)] xl:h-[148px] xl:w-[186px]"
      />
    </div>
  );
};
