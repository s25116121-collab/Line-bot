import React from 'react';
import { Sparkles } from 'lucide-react';
import { OutfitItem } from '../data/outfits';
import { EndingPhase } from '../utils/storage';
import { ChibiCharacterCanvas } from './ChibiCharacterCanvas';

interface WelcomeModalProps {
  isOpen: boolean;
  equippedOutfit: OutfitItem;
  endingPhase?: EndingPhase;
  onStart: () => void;
  onThankYou?: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({
  isOpen,
  equippedOutfit,
  endingPhase = 'none',
  onStart,
  onThankYou,
}) => {
  if (!isOpen) return null;

  const isThankYouStart = endingPhase === 'thank_you_start';
  const isCongratsLocked = endingPhase === 'congrats_locked';
  const isPostEnding = isThankYouStart || isCongratsLocked;

  return (
    <div
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-between overflow-hidden px-6 py-8 select-none sm:py-11 ${
        isCongratsLocked ? 'pointer-events-none' : ''
      }`}
      role={isCongratsLocked ? 'region' : 'dialog'}
      aria-modal={isCongratsLocked ? undefined : true}
      aria-label={
        isCongratsLocked
          ? '恭喜通關'
          : isThankYouStart
            ? '迷霧魔女屋感謝遊玩畫面'
            : '迷霧魔女屋遊戲初始畫面'
      }
      style={{
        background:
          'radial-gradient(circle at 76% 24%, rgba(255, 224, 158, 0.2) 0%, rgba(102, 54, 138, 0.42) 32%, rgba(33, 17, 54, 0.96) 72%, #140924 100%), linear-gradient(180deg, #1d0e33 0%, #371c56 58%, #1d0f2f 100%)',
      }}
    >
      {/* Clean Moonlit Sky Decor (uncluttered, spacious game title atmosphere) */}
      <div
        className="pointer-events-none absolute right-[11%] top-[10%] h-36 w-36 rounded-full opacity-90 sm:h-48 sm:w-48"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 42% 42%, #fff8dc 0%, #ffdf9a 56%, rgba(255, 200, 115, 0.12) 84%, transparent 100%)',
          boxShadow: '0 0 80px 18px rgba(255, 215, 130, 0.24)',
        }}
      />

      <svg
        viewBox="0 0 1440 810"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="#f6d8ff" opacity="0.55">
          <circle cx="190" cy="120" r="2" />
          <circle cx="340" cy="78" r="1.8" />
          <circle cx="520" cy="145" r="1.5" />
          <circle cx="880" cy="90" r="2" />
          <circle cx="1010" cy="175" r="1.6" />
          <circle cx="1270" cy="110" r="2" />
        </g>
        {/* Soft distant twilight horizon & cobblestone path silhouette */}
        <path
          d="M0,650 Q380,605 760,632 Q1140,656 1440,618 L1440,810 L0,810 Z"
          fill="#2d1942"
          opacity="0.88"
        />
        <path
          d="M0,710 Q460,675 920,700 Q1220,715 1440,690 L1440,810 L0,810 Z"
          fill="#1b0e2a"
          opacity="0.95"
        />
      </svg>

      {/* Top Game Title Logo Block */}
      <header className="relative z-10 flex flex-col items-center pt-1 text-center sm:pt-3">
        <div className="flex items-center gap-2.5 text-[#ffd873]">
          <Sparkles className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
          <span className="text-xs font-extrabold tracking-[0.38em] text-[#ffe5a8]/90 uppercase sm:text-sm">
            MISTBOUND WITCH HOUSE
          </span>
          <Sparkles className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
        </div>

        <h1 className="mt-2 font-serif-tc text-4xl font-extrabold tracking-[0.16em] text-[#fff6e3] drop-shadow-[0_6px_22px_rgba(0,0,0,0.7)] sm:text-5xl md:text-6xl">
          迷霧魔女屋
        </h1>
      </header>

      {/* Center Piece: Standby Witch before leaving, or Quiet Moonlit Lantern after she has departed */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div
          className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(244,192,98,0.16)_0%,transparent_68%)]"
          aria-hidden="true"
        />
        {!isPostEnding ? (
          <ChibiCharacterCanvas
            outfit={equippedOutfit}
            view="front"
            animMode="standby"
            width={290}
            height={330}
            className="h-[235px] w-[206px] sm:h-[285px] sm:w-[250px] md:h-[310px] md:w-[272px]"
          />
        ) : (
          <div className="flex flex-col items-center text-center">
            <svg
              viewBox="0 0 180 200"
              className="h-[190px] w-[170px] drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)] sm:h-[225px] sm:w-[200px]"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="farewellLanternGlow" cx="50%" cy="52%" r="50%">
                  <stop offset="0%" stopColor="#fff9d6" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#ffd269" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="90" cy="108" r="68" fill="url(#farewellLanternGlow)" />
              {/* Quiet stone post & warm lantern left in the courtyard */}
              <rect x="84" y="138" width="12" height="46" rx="3" fill="#4f3768" stroke="#c8a873" strokeWidth="1.8" />
              <rect x="66" y="178" width="48" height="10" rx="4" fill="#3a2650" stroke="#c8a873" strokeWidth="1.8" />
              <path d="M68,84 L112,84 L106,138 L74,138 Z" fill="#2c1940" stroke="#f0c878" strokeWidth="2.4" />
              <rect x="76" y="92" width="28" height="38" rx="4" fill="#ffe69c" opacity="0.9" />
              <path d="M62,84 L90,62 L118,84 Z" fill="#48296a" stroke="#f0c878" strokeWidth="2.4" />
              <circle cx="90" cy="58" r="4.5" fill="#ffd97d" />
            </svg>

            {isCongratsLocked ? (
              <div className="mt-3 flex flex-col items-center gap-2">
                <p className="font-serif-tc text-4xl font-extrabold tracking-[0.26em] text-[#ffe8a3] drop-shadow-[0_4px_20px_rgba(255,204,92,0.55)] sm:text-5xl">
                  恭喜通關
                </p>
                <p className="text-sm font-semibold tracking-[0.18em] text-[#f0defc]/85 sm:text-base">
                  迷霧已散，這段溫柔的旅程在此圓滿落幕
                </p>
              </div>
            ) : (
              <p className="mt-2 text-sm font-semibold tracking-[0.18em] text-[#eedbf9]/85 sm:text-base">
                小魔女已經踏上遠方的旅程，屋裡的燈火依然為你亮著
              </p>
            )}
          </div>
        )}
      </div>

      {/* Bottom Action Zone */}
      <div className="relative z-10 flex flex-col items-center gap-3 pb-1 sm:pb-3">
        {endingPhase === 'none' && (
          <>
            <button
              type="button"
              onClick={onStart}
              className="flex h-14 w-64 cursor-pointer items-center justify-center rounded-2xl border-2 border-[#fff2b2] bg-gradient-to-b from-[#ffe68a] via-[#f7bd46] to-[#e49022] px-10 text-xl font-extrabold tracking-[0.26em] text-[#2f1809] shadow-[0_12px_34px_rgba(0,0,0,0.6),0_0_24px_rgba(255,212,102,0.34)] transition-transform hover:scale-[1.04] hover:brightness-105 active:scale-95 sm:h-15 sm:w-72 sm:text-2xl"
            >
              開始遊戲
            </button>

            <p className="text-xs font-semibold tracking-[0.18em] text-[#e5d2f4]/75 sm:text-sm">
              點擊「開始遊戲」進入魔女屋
            </p>
          </>
        )}

        {isThankYouStart && (
          <>
            <button
              type="button"
              onClick={onThankYou}
              className="flex h-14 w-64 cursor-pointer items-center justify-center rounded-2xl border-2 border-[#fff2b2] bg-gradient-to-b from-[#ffe68a] via-[#f7bd46] to-[#e49022] px-10 text-xl font-extrabold tracking-[0.26em] text-[#2f1809] shadow-[0_12px_34px_rgba(0,0,0,0.6),0_0_24px_rgba(255,212,102,0.34)] transition-transform hover:scale-[1.04] hover:brightness-105 active:scale-95 sm:h-15 sm:w-72 sm:text-2xl"
            >
              感謝遊玩
            </button>

            <p className="text-xs font-semibold tracking-[0.18em] text-[#e5d2f4]/75 sm:text-sm">
              謝謝你這段時間陪伴迷霧魔女屋
            </p>
          </>
        )}

        {isCongratsLocked && (
          <p className="text-sm font-bold tracking-[0.22em] text-[#ffe5a8]/90 sm:text-base">
            感謝遊玩 · 迷霧魔女屋 全劇終
          </p>
        )}
      </div>
    </div>
  );
};

