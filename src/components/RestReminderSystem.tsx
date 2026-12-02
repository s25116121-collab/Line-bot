import React from 'react';
import { Clock, Heart } from 'lucide-react';
import { OutfitItem } from '../data/outfits';
import { PLAY_TIME_LIMIT_SECONDS } from '../utils/storage';
import { ChibiCharacterCanvas, WitchPeekCanvas } from './ChibiCharacterCanvas';

function formatPlayClock(seconds: number): string {
  const clamped = Math.max(0, Math.min(PLAY_TIME_LIMIT_SECONDS, Math.floor(seconds)));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const PlayTimeBadge: React.FC<{
  playTimeSeconds: number;
  className?: string;
}> = ({ playTimeSeconds, className = '' }) => {
  const hasReachedLimit = playTimeSeconds >= PLAY_TIME_LIMIT_SECONDS;

  return (
    <div
      className={`pointer-events-auto flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold shadow-md backdrop-blur-sm sm:text-sm ${
        hasReachedLimit
          ? 'border-rose-400/80 bg-[#3e162e]/92 text-rose-100'
          : 'border-[#f4c062]/45 bg-[#211134]/88 text-[#ffe6bc]'
      } ${className}`}
      aria-label={`目前累積遊玩時間 ${formatPlayClock(playTimeSeconds)}，上限 05:00`}
    >
      <Clock className="h-4 w-4 shrink-0 text-[#ffd873]" />
      <span className="font-mono-num whitespace-nowrap">
        遊玩時間 {formatPlayClock(playTimeSeconds)} / 05:00
      </span>
      {hasReachedLimit && (
        <span className="ml-1 whitespace-nowrap font-extrabold text-rose-300">
          · 已達上限
        </span>
      )}
    </div>
  );
};

interface RestReminderOverlayProps {
  equippedOutfit: OutfitItem;
  playTimeSeconds: number;
  hidePeek?: boolean;
  placement?: 'default' | 'minigame';
  dimNoticeVisible: boolean;
  dimNoticeKey: number;
  onComfort: () => void;
}

export const RestReminderOverlay: React.FC<RestReminderOverlayProps> = ({
  equippedOutfit,
  playTimeSeconds,
  hidePeek = false,
  placement = 'default',
  dimNoticeVisible,
  dimNoticeKey,
  onComfort,
}) => {
  const hasReachedLimit = playTimeSeconds >= PLAY_TIME_LIMIT_SECONDS;
  const positionClass =
    placement === 'minigame'
      ? 'bottom-4 left-0'
      : 'left-0 top-[57%] -translate-y-1/2';

  return (
    <>
      {/* Left-Edge Peeking Angry Little Witch across all scenes when reaching 5-min limit */}
      {hasReachedLimit && !hidePeek && !dimNoticeVisible && (
        <div
          aria-live="polite"
          className={`pointer-events-none fixed ${positionClass} z-40 flex flex-col items-start select-none`}
        >
          <button
            type="button"
            onClick={onComfort}
            aria-label="點擊小魔女進行安撫並重置時間"
            className="pointer-events-auto cursor-pointer -ml-1 bg-transparent p-0 focus:outline-none"
          >
            <WitchPeekCanvas outfit={equippedOutfit} />
          </button>

          <div className="pointer-events-auto relative -mt-4 ml-1.5 flex w-[124px] flex-col items-center gap-1 rounded-2xl border-2 border-rose-400/85 bg-[#2c122a]/95 px-2 py-1.5 text-center shadow-[0_10px_28px_rgba(0,0,0,0.68)] backdrop-blur-sm">
            <span
              className="pointer-events-none absolute -top-1.5 left-9 h-3 w-3 rotate-45 border-l-2 border-t-2 border-rose-400/85 bg-[#2c122a]"
              aria-hidden="true"
            />
            <span className="text-xs font-extrabold leading-tight text-[#ffe6ea] sm:text-sm">
              「該休息了！」
            </span>
            <button
              type="button"
              onClick={onComfort}
              aria-label="安撫小魔女並重置遊玩時間"
              className="flex items-center gap-1 rounded-full border border-[#ffe28a]/80 bg-gradient-to-b from-[#ff96ba] to-[#e05286] px-3 py-1 text-xs font-extrabold text-white shadow-md transition-transform hover:scale-105 active:scale-95"
            >
              <Heart className="h-3.5 w-3.5 fill-white" />
              <span>安撫</span>
            </button>
          </div>
        </div>
      )}

      {/* 5-Second Dimmed Screen + Early Rest Dialogue after Comforting */}
      {dimNoticeVisible && (
        <div
          key={dimNoticeKey}
          role="status"
          aria-live="polite"
          className="animate-rest-dim-fade pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-[#090311]/78 px-4 backdrop-blur-[2px] select-none"
        >
          <div className="flex max-w-md flex-col items-center text-center">
            <ChibiCharacterCanvas
              outfit={equippedOutfit}
              view="front"
              animMode="cheer"
              width={180}
              height={210}
              showShadow={false}
              className="h-[175px] w-[150px] sm:h-[210px] sm:w-[180px]"
            />

            <div className="relative -mt-3 rounded-2xl border-2 border-[#f5c451]/80 bg-[#25133b]/96 px-6 py-4 shadow-[0_18px_50px_rgba(0,0,0,0.85)]">
              <span
                className="absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-l-2 border-t-2 border-[#f5c451]/80 bg-[#25133b]"
                aria-hidden="true"
              />
              <div className="text-sm font-extrabold leading-tight tracking-wide text-[#ffd873]">
                小魔女的溫柔提醒
              </div>
              <p className="font-serif-tc text-base font-bold leading-snug text-[#fff5e4] sm:text-xl">
                「好啦～既然你安撫我了，但還是要記得早點休息、好好讓眼睛放鬆一下喔！」
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
