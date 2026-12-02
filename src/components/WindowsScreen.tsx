import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Lock, MailOpen } from 'lucide-react';
import { OutfitItem } from '../data/outfits';
import { soundEngine } from '../utils/sound';
import { ChibiCharacterCanvas } from './ChibiCharacterCanvas';

interface WindowsScreenProps {
  equippedOutfit: OutfitItem;
  onLeave: () => void;
}

const formatTaiwanClock = (): string => {
  try {
    return new Intl.DateTimeFormat('zh-TW', {
      timeZone: 'Asia/Taipei',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }
};

export const WindowsScreen: React.FC<WindowsScreenProps> = ({
  equippedOutfit,
  onLeave,
}) => {
  const [giftOpened, setGiftOpened] = useState(false);
  const [lockedNotice, setLockedNotice] = useState(false);
  const [wipePercent, setWipePercent] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [clockText, setClockText] = useState<string>(formatTaiwanClock);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const lockedNoticeTimerRef = useRef<number | null>(null);
  const lastCheckTsRef = useRef(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClockText(formatTaiwanClock());
    }, 15_000);
    return () => {
      window.clearInterval(id);
      if (lockedNoticeTimerRef.current) {
        window.clearTimeout(lockedNoticeTimerRef.current);
      }
    };
  }, []);

  // Paint the frosted mist veil onto the canvas when the farewell envelope opens
  const paintMistVeil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width || canvas.width));
    const h = Math.max(240, Math.round(rect.height || canvas.height));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#dcd0ec');
    grad.addColorStop(0.5, '#e8dff3');
    grad.addColorStop(1, '#cfc0e4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle frosty mist clouds & stardust texture
    for (let i = 0; i < 42; i++) {
      const rx = ((i * 73) % 97) / 97;
      const ry = ((i * 41) % 89) / 89;
      const rad = 18 + (i % 5) * 9;
      const cloud = ctx.createRadialGradient(
        rx * w,
        ry * h,
        2,
        rx * w,
        ry * h,
        rad
      );
      cloud.addColorStop(0, 'rgba(255, 255, 255, 0.5)');
      cloud.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = cloud;
      ctx.beginPath();
      ctx.arc(rx * w, ry * h, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 36; i++) {
      const sx = ((i * 61 + 19) % 101) / 101;
      const sy = ((i * 37 + 13) % 97) / 97;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(232, 184, 86, 0.45)' : 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.arc(sx * w, sy * h, 1.4 + (i % 3) * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center tactile prompt directly on the mist veil
    ctx.save();
    ctx.fillStyle = '#3f2856';
    ctx.font = 'bold 17px "Noto Serif TC", "Microsoft JhengHei", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('小魔女留下了告別的話', w / 2, h / 2 - 16);

    ctx.fillStyle = '#5c4176';
    ctx.font = '600 13px "Noto Sans TC", "Microsoft JhengHei", sans-serif';
    ctx.fillText('按住滑鼠左鍵或手指來回擦拭螢幕', w / 2, h / 2 + 14);
    ctx.restore();
  }, []);

  useEffect(() => {
    if (!giftOpened) return;
    const raf = window.requestAnimationFrame(() => {
      paintMistVeil();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [giftOpened, paintMistVeil]);

  const computeClearedPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const data = ctx.getImageData(0, 0, width, height).data;
    const cols = 20;
    const rows = 14;
    let cleared = 0;
    const total = cols * rows;

    for (let r = 0; r < rows; r++) {
      const py = Math.min(height - 1, Math.floor(((r + 0.5) / rows) * height));
      for (let c = 0; c < cols; c++) {
        const px = Math.min(width - 1, Math.floor(((c + 0.5) / cols) * width));
        const alpha = data[(py * width + px) * 4 + 3];
        if (alpha < 72) cleared += 1;
      }
    }

    const pct = Math.min(100, Math.round((cleared / total) * 100));
    setWipePercent(pct);
    if (pct >= 48) {
      setIsRevealed(true);
      setWipePercent(100);
      soundEngine.playEquip();
    }
  }, [isRevealed]);

  const eraseAt = useCallback(
    (clientX: number, clientY: number, isStart: boolean) => {
      const canvas = canvasRef.current;
      if (!canvas || isRevealed) return;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;
      const radius = Math.max(30, Math.round(canvas.width * 0.085));

      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';

      const stampCircle = (cx: number, cy: number) => {
        const g = ctx.createRadialGradient(cx, cy, radius * 0.35, cx, cy, radius);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(0.7, 'rgba(0,0,0,0.88)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      };

      if (isStart || !lastPtRef.current) {
        stampCircle(x, y);
      } else {
        const prev = lastPtRef.current;
        const dx = x - prev.x;
        const dy = y - prev.y;
        const dist = Math.hypot(dx, dy);
        const step = Math.max(6, radius * 0.32);
        const steps = Math.max(1, Math.ceil(dist / step));
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          stampCircle(prev.x + dx * t, prev.y + dy * t);
        }
      }

      ctx.restore();
      lastPtRef.current = { x, y };

      const now = performance.now();
      if (now - lastCheckTsRef.current >= 90) {
        lastCheckTsRef.current = now;
        computeClearedPercent();
      }
    },
    [computeClearedPercent, isRevealed]
  );

  const handleLockedWitchShortcutClick = () => {
    soundEngine.playClick();
    setLockedNotice(true);
    if (lockedNoticeTimerRef.current) {
      window.clearTimeout(lockedNoticeTimerRef.current);
    }
    lockedNoticeTimerRef.current = window.setTimeout(() => {
      setLockedNotice(false);
    }, 3200);
  };

  const handleOpenGift = () => {
    soundEngine.playEquip();
    setGiftOpened(true);
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex flex-col justify-between overflow-hidden select-none"
      role="region"
      aria-label="Windows 桌面彩蛋畫面"
      style={{
        background:
          'linear-gradient(180deg, #1b5091 0%, #3477c4 44%, #6ba8e2 69%, #4b8f42 70%, #2f6d29 100%)',
      }}
    >
      {/* Classic Serene Windows Hillside Sky Overlay */}
      <svg
        viewBox="0 0 1366 768"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="winSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1d569b" />
            <stop offset="56%" stopColor="#589ae0" />
            <stop offset="100%" stopColor="#9ec8f2" />
          </linearGradient>
          <linearGradient id="winHillBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5d9d44" />
            <stop offset="100%" stopColor="#3c7a2d" />
          </linearGradient>
          <linearGradient id="winHillFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#72b64e" />
            <stop offset="100%" stopColor="#468934" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1366" height="768" fill="url(#winSky)" />
        {/* Soft drifted clouds */}
        <ellipse cx="290" cy="155" rx="165" ry="38" fill="#ffffff" opacity="0.28" />
        <ellipse cx="360" cy="145" rx="115" ry="30" fill="#ffffff" opacity="0.34" />
        <ellipse cx="970" cy="122" rx="190" ry="42" fill="#ffffff" opacity="0.24" />
        <ellipse cx="1050" cy="136" rx="120" ry="28" fill="#ffffff" opacity="0.32" />
        {/* Gentle green hills */}
        <path
          d="M0,510 Q380,410 820,495 Q1130,545 1366,465 L1366,768 L0,768 Z"
          fill="url(#winHillBack)"
        />
        <path
          d="M0,565 Q460,468 950,550 Q1190,590 1366,540 L1366,768 L0,768 Z"
          fill="url(#winHillFront)"
        />
      </svg>

      {/* Desktop Surface */}
      <div className="relative z-10 flex flex-1 items-center justify-center p-5 sm:p-8">
        {/* Left-Column Desktop Icons */}
        <div className="absolute left-5 top-5 flex flex-col items-center gap-5 sm:left-7 sm:top-7">
          {/* My Computer */}
          <div className="flex w-22 flex-col items-center gap-1 rounded px-2 py-1.5 text-center">
            <svg viewBox="0 0 48 48" className="h-11 w-11 drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]" aria-hidden="true">
              <rect x="6" y="8" width="36" height="24" rx="2.5" fill="#dfe8f5" stroke="#314a70" strokeWidth="2.2" />
              <rect x="10" y="12" width="28" height="16" fill="#4f93db" />
              <rect x="18" y="32" width="12" height="4" fill="#a2b4cd" />
              <rect x="13" y="36" width="22" height="4" rx="1.5" fill="#d1dceb" stroke="#314a70" strokeWidth="1.6" />
            </svg>
            <span className="text-xs font-semibold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
              我的電腦
            </span>
          </div>

          {/* Recycle Bin */}
          <div className="flex w-22 flex-col items-center gap-1 rounded px-2 py-1.5 text-center">
            <svg viewBox="0 0 48 48" className="h-11 w-11 drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]" aria-hidden="true">
              <path d="M14,15 L34,15 L31,40 L17,40 Z" fill="#e2ecf7" stroke="#425874" strokeWidth="2.2" />
              <rect x="11" y="11" width="26" height="4" rx="1.5" fill="#b9cce0" stroke="#425874" strokeWidth="1.8" />
              <line x1="20" y1="20" x2="20.5" y2="35" stroke="#7a93b0" strokeWidth="2" />
              <line x1="24" y1="20" x2="24" y2="35" stroke="#7a93b0" strokeWidth="2" />
              <line x1="28" y1="20" x2="27.5" y2="35" stroke="#7a93b0" strokeWidth="2" />
            </svg>
            <span className="text-xs font-semibold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
              資源回收筒
            </span>
          </div>

          {/* Locked Mistbound Witch House Shortcut */}
          <button
            type="button"
            onClick={handleLockedWitchShortcutClick}
            className="group relative flex w-24 cursor-pointer flex-col items-center gap-1 rounded px-1.5 py-1.5 text-center transition-colors hover:bg-white/15"
          >
            <div className="relative">
              <svg viewBox="0 0 48 48" className="h-11 w-11 opacity-75 drop-shadow-[0_3px_6px_rgba(0,0,0,0.5)]" aria-hidden="true">
                <rect x="8" y="8" width="32" height="32" rx="7" fill="#3a2356" stroke="#c3a4df" strokeWidth="2" />
                <path d="M14,32 L24,13 L34,32 Z" fill="#6f439c" stroke="#f4d484" strokeWidth="1.8" />
                <ellipse cx="24" cy="32" rx="13" ry="3.5" fill="#4f2d73" stroke="#f4d484" strokeWidth="1.6" />
              </svg>
              <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-white/80 bg-[#2d1a38] text-amber-200 shadow">
                <Lock className="h-3 w-3" />
              </span>
            </div>
            <span className="text-xs font-semibold leading-tight text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
              迷霧魔女屋
            </span>
          </button>
        </div>

        {/* Shortcut Locked Toast */}
        {lockedNotice && (
          <div className="pointer-events-none absolute left-32 top-44 z-20 rounded-lg border border-[#d6ab6d] bg-[#fdf9e8] px-3.5 py-2 text-xs font-bold text-[#322112] shadow-lg sm:text-sm">
            已徹底關閉遊戲，無法再次進入迷霧魔女屋
          </div>
        )}

        {/* Center Glowing Gift Box (Before Opening) */}
        {!giftOpened && (
          <div className="relative flex flex-col items-center justify-center">
            {/* Soft warm glowing aura behind the gift box */}
            <div
              className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,226,130,0.58)_0%,rgba(255,196,86,0.22)_48%,transparent_74%)] blur-xl animate-pulse"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={handleOpenGift}
              aria-label="點開微微發光的禮物盒"
              className="group relative flex cursor-pointer flex-col items-center rounded-2xl px-6 py-5 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-amber-200"
            >
              <div className="relative drop-shadow-[0_0_24px_rgba(255,222,120,0.85)]">
                <svg viewBox="0 0 120 120" className="h-28 w-28 sm:h-32 sm:w-32" aria-hidden="true">
                  <defs>
                    <linearGradient id="giftBoxBody" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fff7e2" />
                      <stop offset="100%" stopColor="#f3dfb5" />
                    </linearGradient>
                    <linearGradient id="giftRibbon" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#e8647c" />
                      <stop offset="100%" stopColor="#b8324e" />
                    </linearGradient>
                  </defs>
                  {/* Box Shadow */}
                  <ellipse cx="60" cy="105" rx="38" ry="7" fill="rgba(18, 28, 12, 0.35)" />
                  {/* Box Body */}
                  <rect x="22" y="46" width="76" height="54" rx="7" fill="url(#giftBoxBody)" stroke="#8c6434" strokeWidth="2.5" />
                  {/* Vertical Ribbon */}
                  <rect x="52" y="46" width="16" height="54" fill="url(#giftRibbon)" />
                  {/* Box Lid */}
                  <rect x="17" y="32" width="86" height="17" rx="5" fill="#fffaf0" stroke="#8c6434" strokeWidth="2.5" />
                  <rect x="52" y="32" width="16" height="17" fill="url(#giftRibbon)" />
                  {/* Satin Bow */}
                  <path
                    d="M60,32 C46,16 32,22 38,32 C42,36 53,34 60,32 Z"
                    fill="#df506b"
                    stroke="#872038"
                    strokeWidth="2"
                  />
                  <path
                    d="M60,32 C74,16 88,22 82,32 C78,36 67,34 60,32 Z"
                    fill="#df506b"
                    stroke="#872038"
                    strokeWidth="2"
                  />
                  <circle cx="60" cy="31" r="5.5" fill="#f26b85" stroke="#872038" strokeWidth="2" />
                  {/* Soft sparkles around gift */}
                  <circle cx="15" cy="30" r="3" fill="#fff5b8" opacity="0.9" />
                  <circle cx="105" cy="40" r="2.5" fill="#fff5b8" opacity="0.85" />
                  <circle cx="96" cy="20" r="2" fill="#ffffff" opacity="0.85" />
                </svg>
              </div>
              <span className="mt-2 rounded-md bg-black/45 px-3.5 py-1 text-sm font-bold tracking-wide text-[#fff7db] shadow-md backdrop-blur-xs sm:text-base">
                微微發光的禮物盒 · 點擊開啟
              </span>
            </button>
          </div>
        )}

        {/* Final Easter Egg: Little Witch's Farewell Envelope Window & Wipe-to-Reveal Letter */}
        {giftOpened && (
          <div
            className="relative z-20 flex w-full max-w-[820px] flex-col overflow-hidden rounded-xl border-2 border-[#08318c] bg-[#ece9d8] shadow-[0_22px_60px_rgba(0,0,0,0.65)]"
            role="dialog"
            aria-modal="true"
            aria-label="小魔女留下的告別信封"
          >
            {/* Classic Windows Title Bar */}
            <div className="flex h-10 items-center justify-between bg-gradient-to-r from-[#0953c7] via-[#1b70e0] to-[#084cb8] px-3.5 text-white">
              <div className="flex items-center gap-2">
                <MailOpen className="h-4.5 w-4.5 shrink-0 text-amber-200" />
                <span className="text-sm font-bold tracking-wide sm:text-base">
                  小魔女留下的告別信封
                </span>
              </div>
              <span className="text-xs font-medium text-blue-100/90">
                最終彩蛋
              </span>
            </div>

            {/* Envelope Content Area */}
            <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-[210px_1fr] sm:gap-5 sm:p-5">
              {/* Left Postcard Frame: Static Little Witch Farewell Portrait */}
              <div className="flex flex-col items-center justify-between rounded-lg border border-[#cfc6b0] bg-[#f8f3e6] p-3 text-center">
                <div className="flex flex-1 items-center justify-center">
                  <ChibiCharacterCanvas
                    outfit={equippedOutfit}
                    view="front"
                    animMode="standby"
                    width={190}
                    height={225}
                    className="h-[170px] w-[144px] sm:h-[210px] sm:w-[178px]"
                  />
                </div>
                <div className="mt-2 border-t border-[#e0d6bf] pt-2">
                  <p className="font-serif-tc text-sm font-bold text-[#3f2854]">
                    迷霧魔女屋的小魔女
                  </p>
                  <p className="mt-0.5 text-xs text-[#6e567f]">
                    給最珍貴的旅伴
                  </p>
                </div>
              </div>

              {/* Right Parchment Letter with Interactive Wipe Canvas */}
              <div className="flex flex-col justify-between gap-3">
                <div className="relative overflow-hidden rounded-lg border-2 border-[#d4be98] bg-[#fcf5e6] p-5 shadow-inner sm:p-6">
                  {/* Farewell Message Beneath the Mist Veil */}
                  <div className="relative z-0 space-y-2.5 font-serif-tc text-[15px] leading-relaxed text-[#2d1b36] sm:text-base">
                    <p className="font-bold text-[#4a2662]">親愛的旅伴：</p>
                    <p>
                      謝謝你一直以來的溫柔陪伴與照顧。那些一起度過的夜晚、換上的每一套服裝，還有屋裡的燈火與橘貓，我都會好好珍藏在心裡。
                    </p>
                    <p>
                      外頭的迷霧已經慢慢散去，我也準備好踏上新的旅程、要離開了。
                    </p>
                    <p>
                      願你在螢幕之外的世界裡，每天都能平安快樂。再見了，珍重。
                    </p>
                    <p className="pt-1 text-right font-bold text-[#4a2662]">
                      —— 小魔女 敬上
                    </p>
                  </div>

                  {/* Interactive Scratch/Wipe Frosted Mist Canvas */}
                  <canvas
                    ref={canvasRef}
                    width={520}
                    height={300}
                    onPointerDown={(e) => {
                      if (isRevealed) return;
                      e.currentTarget.setPointerCapture(e.pointerId);
                      isDrawingRef.current = true;
                      eraseAt(e.clientX, e.clientY, true);
                    }}
                    onPointerMove={(e) => {
                      if (!isDrawingRef.current || isRevealed) return;
                      eraseAt(e.clientX, e.clientY, false);
                    }}
                    onPointerUp={() => {
                      isDrawingRef.current = false;
                      lastPtRef.current = null;
                      computeClearedPercent();
                    }}
                    onPointerCancel={() => {
                      isDrawingRef.current = false;
                      lastPtRef.current = null;
                    }}
                    className={`absolute inset-0 z-10 h-full w-full touch-none transition-opacity duration-700 ${
                      isRevealed
                        ? 'pointer-events-none opacity-0'
                        : 'cursor-crosshair opacity-100'
                    }`}
                    aria-label="擦拭螢幕揭開小魔女的告別信"
                  />
                </div>

                {/* Wipe Progress & Leave Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-num text-xs font-bold text-[#4a375e] sm:text-sm">
                    {isRevealed
                      ? '已揭開全部告別信件內容'
                      : `輕輕擦拭螢幕看見道別的話 · 進度 ${wipePercent}%`}
                  </span>

                  <button
                    type="button"
                    disabled={!isRevealed}
                    onClick={() => {
                      soundEngine.playEquip();
                      onLeave();
                    }}
                    className={`h-11 min-w-[132px] rounded-lg border-2 px-6 text-base font-extrabold transition-all ${
                      isRevealed
                        ? 'cursor-pointer border-[#b87a24] bg-gradient-to-b from-[#ffe28a] to-[#e99a2e] text-[#2f1809] shadow-md hover:scale-105 active:scale-95'
                        : 'cursor-not-allowed border-[#c5beae] bg-[#dcd7ca] text-[#7e7769]'
                    }`}
                  >
                    離開
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Classic Windows Taskbar */}
      <footer className="relative z-20 flex h-11 w-full shrink-0 items-center justify-between border-t-2 border-[#4d93ec] bg-gradient-to-b from-[#2a73da] via-[#225dc4] to-[#1a49a3] px-1.5 text-white shadow-[0_-2px_10px_rgba(0,0,0,0.35)]">
        <div className="flex items-center gap-2">
          {/* Classic Start Button */}
          <div className="flex h-9 items-center gap-2 rounded-r-xl rounded-l-md border border-[#5cb65f]/70 bg-gradient-to-b from-[#49aa48] to-[#2c7e2b] px-3.5 shadow-inner">
            <div className="grid grid-cols-2 gap-0.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-[1px] bg-[#ff6347]" />
              <span className="h-2 w-2 rounded-[1px] bg-[#7cd956]" />
              <span className="h-2 w-2 rounded-[1px] bg-[#52b4ff]" />
              <span className="h-2 w-2 rounded-[1px] bg-[#ffd44d]" />
            </div>
            <span className="text-sm font-extrabold italic tracking-wide text-white drop-shadow">
              開始
            </span>
          </div>

          <div className="hidden h-8 items-center rounded border border-[#5694ea]/60 bg-[#1a52ab]/90 px-3 text-xs font-semibold text-blue-50 shadow-inner sm:flex">
            {giftOpened ? '小魔女留下的告別信封' : '桌面'}
          </div>
        </div>

        {/* System Tray Clock */}
        <div className="flex h-9 items-center rounded border border-[#12428f] bg-[#1483e0]/80 px-3.5 text-xs font-bold tracking-wider text-white shadow-inner sm:text-sm">
          {clockText}
        </div>
      </footer>
    </div>
  );
};
