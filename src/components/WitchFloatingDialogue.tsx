import React, { useEffect, useState } from 'react';

const FLOATING_MOOD_LINES = [
  '今天的心情還好嗎？累了就來這裡喘口氣吧～♪',
  '不管發生什麼事，我跟小橘貓都會一直陪著你喔！',
  '不要不開心嘛～把煩惱都交給魔法夜風吹走吧！',
] as const;

// 10-second full loop divided evenly across the 3 rotating dialogue slots
const SLOT_DURATION_MS = 10_000 / FLOATING_MOOD_LINES.length;

export const WitchFloatingDialogue: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const [slotIndex, setSlotIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlotIndex((prev) => (prev + 1) % FLOATING_MOOD_LINES.length);
    }, SLOT_DURATION_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className={`pointer-events-none relative z-30 flex flex-col items-center select-none ${className}`}
      aria-live="polite"
    >
      <div className="relative w-[292px] rounded-2xl border-2 border-[#f5c451]/75 bg-[#24133a]/92 px-5 py-3 text-center shadow-[0_8px_24px_rgba(12,5,22,0.62)] backdrop-blur-md transition-all duration-300 sm:w-[344px]">
        <p className="text-[15px] font-bold leading-snug text-[#fff4e2] sm:text-[17px]">
          「{FLOATING_MOOD_LINES[slotIndex]}」
        </p>

        {/* 3-slot rotation indicator bars (10s full cycle) */}
        <div className="mt-1.5 flex items-center justify-center gap-1.5" aria-hidden="true">
          {FLOATING_MOOD_LINES.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === slotIndex
                  ? 'w-6 bg-[#ffd873]'
                  : 'w-2.5 bg-white/25'
              }`}
            />
          ))}
        </div>

        {/* Speech Bubble Pointer Tail */}
        <span
          className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#f5c451]/75 bg-[#24133a]"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
