import React from 'react';
import { Music, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';

interface BgmSettingsModalProps {
  isOpen: boolean;
  volume: number;
  muted: boolean;
  onVolumeChange: (volume: number) => void;
  onToggleMuted: () => void;
  onClose: () => void;
}

const VOLUME_PRESETS = [
  { label: '輕柔 25%', value: 25 },
  { label: '適中 50%', value: 50 },
  { label: '清晰 80%', value: 80 },
  { label: '最大 100%', value: 100 },
];

export const BgmSettingsModal: React.FC<BgmSettingsModalProps> = ({
  isOpen,
  volume,
  muted,
  onVolumeChange,
  onToggleMuted,
  onClose,
}) => {
  if (!isOpen) return null;

  const effectiveVol = muted ? 0 : volume;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10071c]/78 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="BGM 設定"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl border-2 border-[#d6ab6d]/55 bg-[#1e1130] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.85)] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#f5c451]/40 bg-[#2d1a46]">
              <SlidersHorizontal className="h-4 w-4 text-[#ffd873]" />
            </div>
            <div>
              <h2 className="font-serif-tc text-xl font-bold leading-tight text-[#fff4e3]">
                BGM 設定
              </h2>
              <p className="text-xs leading-tight text-[#cbb8de] sm:text-sm">
                《nop》風格療癒輕音樂背景曲
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#f4e6ff] transition-colors hover:bg-white/15"
            aria-label="關閉 BGM 設定"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mute / Unmute Toggle Row */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#150b24] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Music className="h-4 w-4 text-[#ffd873]" />
            <span className="text-sm font-bold text-[#fff3df] sm:text-base">背景音樂開關</span>
          </div>
          <button
            type="button"
            onClick={onToggleMuted}
            className={`flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-extrabold transition-colors sm:text-sm ${
              muted
                ? 'border-rose-400/40 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
            }`}
          >
            {muted ? (
              <>
                <VolumeX className="h-4 w-4" />
                <span>已靜音</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4" />
                <span>播放中</span>
              </>
            )}
          </button>
        </div>

        {/* Volume Slider */}
        <div className="mt-4 rounded-xl border border-white/10 bg-[#150b24] p-4">
          <div className="flex items-center justify-between text-sm sm:text-base">
            <span className="font-bold text-[#fff3df]">音樂大小調整</span>
            <span className="font-mono-num font-extrabold text-[#ffd873]">
              {muted ? '靜音（0%）' : `${volume}%`}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <VolumeX className="h-4 w-4 shrink-0 text-[#9e89b3]" />
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={effectiveVol}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="調整 BGM 音樂大小"
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#f5c451]"
            />
            <Volume2 className="h-4 w-4 shrink-0 text-[#ffd873]" />
          </div>

          {/* Quick Volume Presets */}
          <div className="mt-3.5 grid grid-cols-4 gap-1.5">
            {VOLUME_PRESETS.map((preset) => {
              const active = !muted && volume === preset.value;
              return (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => onVolumeChange(preset.value)}
                  className={`rounded-lg border px-1.5 py-1.5 text-xs font-bold transition-colors sm:text-[13px] ${
                    active
                      ? 'border-[#f5c451] bg-[#f4c062] text-[#2b1708]'
                      : 'border-white/10 bg-white/5 text-[#d8c7ea] hover:bg-white/10'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
