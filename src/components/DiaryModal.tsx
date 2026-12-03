import React from 'react';
import { BookOpen, Camera, Clock, Lightbulb, Shirt, Sparkles, X } from 'lucide-react';
import { DIARY_INTERVAL_MS, DiaryEntry, DiaryTracker, getTopWornOutfit } from '../utils/storage';

interface DiaryModalProps {
  isOpen: boolean;
  diaryEntries: DiaryEntry[];
  diaryTracker: DiaryTracker;
  equippedOutfitId: string;
  secondsToNextDiary: number;
  onClose: () => void;
}

function formatClockTime(timestamp: number): string {
  const date = new Date(timestamp);
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function formatMonthDay(timestamp: number): string {
  const date = new Date(timestamp);
  const m = date.getMonth() + 1;
  const d = date.getDate();
  return `${m}/${d}`;
}

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const DiaryModal: React.FC<DiaryModalProps> = ({
  isOpen,
  diaryEntries,
  diaryTracker,
  equippedOutfitId,
  secondsToNextDiary,
  onClose,
}) => {
  if (!isOpen) return null;

  const liveTopOutfit = getTopWornOutfit(
    diaryTracker?.outfitWearSeconds ?? {},
    equippedOutfitId
  );
  const totalIntervalSecs = Math.round(DIARY_INTERVAL_MS / 1000);
  const elapsedSecs = Math.max(0, Math.min(totalIntervalSecs, totalIntervalSecs - secondsToNextDiary));
  const progressPercent = Math.round((elapsedSecs / Math.max(1, totalIntervalSecs)) * 100);
  const liveBulbsSpent = diaryTracker?.bulbsSpent ?? 0;
  const liveBeachPhotos = diaryTracker?.beachPhotosTaken ?? 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f0619]/80 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="小魔女的魔法日記簿"
    >
      <div className="relative flex max-h-[90%] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-2 border-[#f4c062]/75 bg-gradient-to-b from-[#2b1742] via-[#221236] to-[#1a0d2b] shadow-[0_28px_90px_rgba(0,0,0,0.88)]">
        {/* Decorative golden top ribbon */}
        <div
          className="pointer-events-none h-1.5 w-full bg-gradient-to-r from-[#d4963b] via-[#ffe699] to-[#d4963b]"
          aria-hidden="true"
        />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#f5c451]/25 bg-[#311b4b]/80 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#ffd873]/60 bg-gradient-to-br from-[#59296e] to-[#34184a] text-[#ffd873] shadow-inner">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 leading-tight">
                <h2 className="font-serif-tc text-xl font-bold tracking-wide text-[#fff4de] sm:text-2xl">
                  小魔女的日記簿
                </h2>
                <Sparkles className="h-4 w-4 text-[#ffd873]" />
              </div>
              <p className="text-sm leading-snug text-[#e6d1f2]/90 sm:text-[15px]">
                每 10 分鐘會自動寫下一頁日常：記錄你穿得最久的服裝、花費燈泡與海灘拍照回憶
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="關閉日記簿"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#fff3df] transition-colors hover:border-[#ffd873]/60 hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {/* Live Current 10-Minute Period Tracker */}
          <section
            aria-label="本輪日記進行中"
            className="rounded-2xl border border-[#ffd873]/45 bg-[#2d1a46]/90 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#ffd873]" />
                <span className="text-sm font-extrabold text-[#ffe7a6] sm:text-base">
                  正在記錄這一頁的冒險日常…
                </span>
              </div>
              <span className="font-mono-num rounded-lg border border-[#ffd873]/35 bg-[#1b0e2e] px-3 py-1 text-xs font-bold text-[#ffd873] sm:text-sm">
                距離寫入日記 {formatCountdown(secondsToNextDiary)}
              </span>
            </div>

            {/* Smooth 10-minute progress bar */}
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#150a24]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#f3a63b] via-[#ffe27a] to-[#ff9ec2] transition-all duration-500"
                style={{ width: `${Math.max(4, progressPercent)}%` }}
              />
            </div>

            {/* Live summary grid */}
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#1c0f30]/85 px-3.5 py-2.5 leading-tight">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#d8beeb] sm:text-[13px]">
                  <Shirt className="h-3.5 w-3.5 text-[#ffb6d9]" />
                  <span>目前穿戴最久服裝</span>
                </div>
                <div className="mt-1 truncate text-sm font-extrabold text-[#fff4de] sm:text-base">
                  {liveTopOutfit.name}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#1c0f30]/85 px-3.5 py-2.5 leading-tight">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#d8beeb] sm:text-[13px]">
                  <Lightbulb className="h-3.5 w-3.5 text-[#ffd873]" />
                  <span>本輪已花費燈泡</span>
                </div>
                <div className="mt-1 font-mono-num text-sm font-extrabold text-[#ffe28a] sm:text-base">
                  {liveBulbsSpent.toLocaleString()} 燈泡
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#1c0f30]/85 px-3.5 py-2.5 leading-tight">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#d8beeb] sm:text-[13px]">
                  <Camera className="h-3.5 w-3.5 text-[#86e3ff]" />
                  <span>海灘場景拍照</span>
                </div>
                <div
                  className={`mt-1 text-sm font-extrabold sm:text-base ${
                    liveBeachPhotos > 0 ? 'text-[#86e3ff]' : 'text-[#cbb7dc]'
                  }`}
                >
                  {liveBeachPhotos > 0 ? `有（已拍 ${liveBeachPhotos} 張）` : '無'}
                </div>
              </div>
            </div>
          </section>

          {/* Saved 10-Minute Diary Entries */}
          <section aria-label="已寫入的日記列表" className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-serif-tc text-base font-bold text-[#ffe9bd] sm:text-lg">
                過往日記紀錄（共 {diaryEntries.length} 篇）
              </h3>
              <span className="text-xs font-semibold text-[#cbb5df] sm:text-sm">由新到舊排列</span>
            </div>

            {diaryEntries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#f4c062]/35 bg-[#1b0e2e]/70 px-5 py-8 text-center">
                <BookOpen className="mx-auto h-9 w-9 text-[#ffd873]/70" />
                <p className="mt-2.5 text-base font-bold leading-snug text-[#fff3de]">
                  日記簿第一頁還在撰寫中呢～
                </p>
                <p className="text-sm leading-snug text-[#d4bfe5]/90">
                  滿 10 分鐘後就會自動生成第一篇完整日記，上方可以隨時查看目前的即時統計喔！
                </p>
              </div>
            ) : (
              diaryEntries.map((entry) => {
                const tookBeachPhoto = entry.beachPhotoCount > 0;
                return (
                  <article
                    key={entry.id}
                    className="relative overflow-hidden rounded-2xl border border-[#e7be7c]/35 bg-gradient-to-br from-[#34204c]/90 to-[#221338]/95 p-4 shadow-[0_10px_28px_rgba(0,0,0,0.4)]"
                  >
                    {/* Journal Page Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-[#f4c062]/20 px-2.5 py-0.5 text-xs font-extrabold text-[#ffd873] sm:text-sm">
                          第 {entry.entryNumber} 篇日記
                        </span>
                        <span className="font-mono-num text-xs font-semibold text-[#e2cff0] sm:text-sm">
                          {formatMonthDay(entry.endTime)} · {formatClockTime(entry.startTime)} ～{' '}
                          {formatClockTime(entry.endTime)}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#cbb5df] sm:text-[13px]">
                        10 分鐘小結
                      </span>
                    </div>

                    {/* Clear Easy-to-Read Journal Narrative + Separate Rows */}
                    <div className="mt-3 space-y-2 text-sm sm:text-base">
                      {/* Row 1: Most Worn Outfit */}
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#180c29]/75 px-3.5 py-2.5">
                        <div className="flex items-center gap-2 text-[#e8d5f5]">
                          <Shirt className="h-4 w-4 shrink-0 text-[#ffb6d9]" />
                          <span className="font-bold">穿戴最久的服裝</span>
                        </div>
                        <div className="text-right font-extrabold text-[#fff4de]">
                          「{entry.topOutfitName}」
                        </div>
                      </div>

                      {/* Row 2: Bulbs Spent */}
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#180c29]/75 px-3.5 py-2.5">
                        <div className="flex items-center gap-2 text-[#e8d5f5]">
                          <Lightbulb className="h-4 w-4 shrink-0 text-[#ffd873]" />
                          <span className="font-bold">花費燈泡數量</span>
                        </div>
                        <div className="font-mono-num text-right font-extrabold text-[#ffe28a]">
                          {entry.bulbsSpent > 0
                            ? `共花費 ${entry.bulbsSpent.toLocaleString()} 燈泡`
                            : '0 燈泡（這段期間沒有消費）'}
                        </div>
                      </div>

                      {/* Row 3: Standalone Beach Scene Photography Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#86e3ff]/20 bg-[#16102c]/85 px-3.5 py-2.5">
                        <div className="flex items-center gap-2 text-[#e8d5f5]">
                          <Camera className="h-4 w-4 shrink-0 text-[#86e3ff]" />
                          <span className="font-bold">海灘場景拍照</span>
                        </div>
                        <div
                          className={`text-right font-extrabold ${
                            tookBeachPhoto ? 'text-[#86e3ff]' : 'text-[#bda8cf]'
                          }`}
                        >
                          {tookBeachPhoto
                            ? `有（拍了 ${entry.beachPhotoCount} 張海灘紀念照）`
                            : '無'}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-white/10 bg-[#1a0d2b]/95 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-gradient-to-b from-[#ffe27a] to-[#e99a2e] px-6 py-2 text-sm font-extrabold text-[#2f1809] shadow-md transition-transform hover:scale-[1.03] active:scale-95 sm:text-base"
          >
            合上日記簿
          </button>
        </div>
      </div>
    </div>
  );
};
