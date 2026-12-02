import React from 'react';
import { Sparkles, Check, Shirt, Utensils, X } from 'lucide-react';
import { FoodIcon } from '../data/foods';
import { RARITY_CONFIG } from '../data/outfits';
import { PullResultItem } from '../utils/storage';
import { ChibiCharacterCanvas } from './ChibiCharacterCanvas';
import { GoldSparkleLayer } from './GoldSparkleLayer';

interface GachaResultModalProps {
  results: PullResultItem[] | null;
  equippedOutfitId: string;
  pity: number;
  onEquip: (outfitId: string) => void;
  onOpenFoodWarehouse: () => void;
  onClose: () => void;
}

const MiniBulbIcon: React.FC<{ isSingle?: boolean }> = ({ isSingle = false }) => (
  <svg
    viewBox="0 0 64 64"
    className={isSingle ? 'h-24 w-24' : 'h-14 w-14 sm:h-16 sm:w-16'}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="resBulb" cx="45%" cy="38%" r="55%">
        <stop offset="0%" stopColor="#fffee6" />
        <stop offset="50%" stopColor="#ffe15c" />
        <stop offset="100%" stopColor="#eb9b21" />
      </radialGradient>
    </defs>
    <circle cx="32" cy="27" r="22" fill="#ffe169" opacity="0.22" />
    <path
      d="M32,8 C21,8 13,16 13,26 C13,33 17,39 22,43 C23,44 24,46 24,48 L40,48 C40,46 41,44 42,43 C47,39 51,33 51,26 C51,16 43,8 32,8 Z"
      fill="url(#resBulb)"
      stroke="#3b2113"
      strokeWidth="3"
    />
    <path
      d="M27,33 L27,25 L30,28 L32,24 L34,28 L37,25 L37,33"
      fill="none"
      stroke="#fffdf2"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="24" y="48" width="16" height="5" rx="2" fill="#8b96a8" stroke="#3b2113" strokeWidth="2.2" />
    <rect x="26" y="53" width="12" height="4" rx="2" fill="#6b7585" stroke="#3b2113" strokeWidth="2.2" />
  </svg>
);

export const GachaResultModal: React.FC<GachaResultModalProps> = ({
  results,
  equippedOutfitId,
  pity,
  onEquip,
  onOpenFoodWarehouse,
  onClose,
}) => {
  if (!results || results.length === 0) return null;

  const isSingle = results.length === 1;
  const hasGold = results.some((r) => r.kind === 'outfit' && r.rarity === 'gold');
  const hasOutfit = results.some((r) => r.kind === 'outfit');
  const hasFood = results.some((r) => r.kind === 'food');
  const totalBonusBulbs = results.reduce(
    (sum, r) => sum + (r.bulbAmount ?? 0) + r.convertedBulbs,
    0
  );
  const totalThreads = results.reduce((sum, r) => sum + r.convertedThreads, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12081f]/86 p-2.5 backdrop-blur-md sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="珍寶抽取結果"
    >
      <div
        className={`relative flex max-h-[94%] w-full flex-col overflow-hidden rounded-2xl border bg-[#231438] shadow-[0_24px_80px_rgba(0,0,0,0.8)] ${
          isSingle ? 'max-w-[460px] sm:max-w-[520px]' : 'max-w-[1220px]'
        } ${hasGold ? 'border-[#ffe178]/85 shadow-[0_0_55px_rgba(255,204,70,0.35)]' : 'border-[#d6ab6d]/45'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 leading-tight">
            <h2 className="font-serif-tc text-lg font-bold tracking-wide text-[#fff3df] sm:text-2xl">
              {hasGold
                ? '獲得限定金色服裝'
                : hasOutfit
                  ? '珍寶抽取結果 · 獲得服裝'
                  : '珍寶抽取結果'}
            </h2>
            <span className="font-mono-num text-xs font-semibold text-[#d7c2e8] sm:text-sm">
              本次 {results.length} 抽 · 保底 {pity}/100
            </span>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#f3e3ff] transition-colors hover:bg-white/15"
            aria-label="關閉結果視窗"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Summary Banner (single compact row, zero blank lines) */}
        {(hasGold || totalBonusBulbs > 0 || totalThreads > 0 || hasFood) && (
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border-b border-white/10 bg-[#1a0f2b]/75 px-4 py-2 text-xs leading-tight sm:px-6 sm:text-sm">
            {hasGold ? (
              <span className="flex items-center gap-1.5 font-bold text-[#ffd873]">
                <Sparkles className="h-4 w-4 shrink-0" />
                金色奇蹟降臨！限定金保底進度已重置為 0
              </span>
            ) : (
              <span className="font-medium text-[#d7c2e8]">
                所有抽取到的服裝、食物與燈泡皆已自動入庫
              </span>
            )}
            <div className="flex flex-wrap items-center gap-3 font-mono-num font-bold text-[#f6d28a]">
              {totalBonusBulbs > 0 && <span>獲得／售出 +{totalBonusBulbs.toLocaleString()} 燈泡</span>}
              {totalThreads > 0 && <span>+{totalThreads} 星輝織線</span>}
            </div>
          </div>
        )}

        {/* Proportionally Enlarged Results Grid */}
        <div className="flex-1 overflow-y-auto overflow-x-visible px-5 py-4 sm:px-8 sm:py-5">
          <div
            className={`grid ${
              isSingle
                ? 'mx-auto max-w-[330px] grid-cols-1 sm:max-w-[360px]'
                : 'grid-cols-2 gap-3.5 sm:grid-cols-5 sm:gap-4'
            }`}
          >
            {results.map((item, idx) => {
              const cfg = RARITY_CONFIG[item.rarity];

              if (item.kind === 'outfit' && item.outfit) {
                const outfit = item.outfit;
                const isEquipped = equippedOutfitId === outfit.id;
                const isGoldOutfit = outfit.rarity === 'gold';
                const isDuplicateOwned = !item.isNew;
                const soldBulbs = item.convertedBulbs > 0 ? item.convertedBulbs : 1299;

                return (
                  <div
                    key={`outfit-${outfit.id}-${item.pullNumber}-${idx}`}
                    className="relative"
                  >
                    <div
                      className={`relative flex flex-col overflow-hidden rounded-xl border transition-transform duration-200 hover:-translate-y-0.5 ${
                        isSingle ? 'gap-2.5 p-4' : 'gap-2 p-2.5 sm:p-3'
                      } ${cfg.borderClass} ${isGoldOutfit ? 'animate-gold-card-glow' : ''}`}
                      style={{
                        background: cfg.cardGradient,
                        boxShadow: isGoldOutfit ? undefined : cfg.glowShadow,
                      }}
                    >
                      {isGoldOutfit && <GoldSparkleLayer intense />}

                      <div className="relative z-10 flex items-center justify-between gap-1.5 leading-tight">
                        <span
                          className={`whitespace-nowrap font-extrabold ${
                            isSingle ? 'text-sm' : 'text-xs'
                          } ${cfg.badgeTextClass}`}
                        >
                          {isGoldOutfit ? '金色限定' : `${cfg.shortLabel}服裝`} · #{outfit.number}
                        </span>
                        <span
                          className={`font-mono-num whitespace-nowrap font-bold ${
                            isSingle ? 'text-xs sm:text-sm' : 'text-[11px] sm:text-xs'
                          } ${isGoldOutfit ? 'text-[#4d2504]' : 'text-[#ffe18c]'}`}
                        >
                          {item.isNew ? '新獲得' : '重複直接售出'}
                        </span>
                      </div>

                      <div
                        className={`relative z-10 flex items-center justify-center rounded-lg ${
                          isSingle ? 'h-[205px] sm:h-[225px]' : 'h-[112px] sm:h-[124px]'
                        } ${cfg.slotBgClass}`}
                      >
                        <ChibiCharacterCanvas
                          outfit={outfit}
                          view="front"
                          animMode={isGoldOutfit ? 'cheer' : 'idle'}
                          width={isSingle ? 190 : 104}
                          height={isSingle ? 208 : 114}
                          showShadow={false}
                        />
                      </div>

                      {/* Centered Slanted Paper Strip when pulling a duplicate owned outfit */}
                      {isDuplicateOwned && (
                        <div
                          className="pointer-events-none absolute inset-x-2 top-1/2 z-20 flex -translate-y-1/2 items-center justify-center"
                          aria-label="重複已售出"
                        >
                          <div className="animate-paper-stamp relative flex items-center justify-center rounded-md border-2 border-[#c88d42] bg-gradient-to-b from-[#fff9ea] to-[#f7e2b6] px-4 py-1.5 shadow-[0_8px_18px_rgba(0,0,0,0.48)]">
                            <span
                              className="pointer-events-none absolute -left-1.5 top-1/2 h-3 w-2 -translate-y-1/2 rounded-sm bg-[#e6c589]/80"
                              aria-hidden="true"
                            />
                            <span
                              className="pointer-events-none absolute -right-1.5 top-1/2 h-3 w-2 -translate-y-1/2 rounded-sm bg-[#e6c589]/80"
                              aria-hidden="true"
                            />
                            <span
                              className={`whitespace-nowrap font-black tracking-[0.16em] text-[#8a2315] ${
                                isSingle ? 'text-lg sm:text-xl' : 'text-xs sm:text-sm'
                              }`}
                            >
                              重複已售出
                            </span>
                          </div>
                        </div>
                      )}

                      <h3
                        className={`relative z-10 truncate font-extrabold leading-tight ${
                          isSingle ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]'
                        } ${cfg.titleTextClass}`}
                      >
                        {outfit.name}
                      </h3>

                      <button
                        onClick={() => onEquip(outfit.id)}
                        className={`relative z-10 flex w-full items-center justify-center gap-1.5 rounded-lg font-bold leading-tight transition-colors ${
                          isSingle ? 'px-4 py-2 text-sm' : 'px-2.5 py-1.5 text-xs sm:text-[13px]'
                        } ${
                          isEquipped
                            ? isGoldOutfit
                              ? 'bg-emerald-800 text-emerald-100'
                              : 'border border-emerald-300/50 bg-emerald-500/25 text-emerald-100'
                            : isGoldOutfit
                              ? 'bg-[#3b1c08] text-[#ffe58f] shadow-sm hover:bg-[#52270c]'
                              : 'bg-[#f4c062] text-[#2c1709] hover:bg-[#ffd07a]'
                        }`}
                      >
                        {isEquipped ? (
                          <>
                            <Check className="h-3.5 w-3.5 shrink-0" />
                            <span>穿戴中</span>
                          </>
                        ) : (
                          <>
                            <Shirt className="h-3.5 w-3.5 shrink-0" />
                            <span>立即換上</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Right-side Floating Burst Effect (+1,299燈泡) that pops out and disappears cleanly */}
                    {isDuplicateOwned && (
                      <div
                        className="animate-duplicate-sold-pop pointer-events-none absolute -right-2 top-[34%] z-30 flex items-center gap-1 rounded-xl border-2 border-[#fff2a8] bg-gradient-to-b from-[#ffe27a] to-[#eb9324] px-3 py-1.5 shadow-[0_8px_22px_rgba(255,196,60,0.65)] sm:-right-3"
                        aria-hidden="true"
                      >
                        <Sparkles className="h-4 w-4 shrink-0 text-[#5c2805]" />
                        <span className="font-mono-num whitespace-nowrap text-xs font-black text-[#3b1705] sm:text-sm">
                          已售出+{soldBulbs.toLocaleString()}燈泡
                        </span>
                      </div>
                    )}
                  </div>
                );
              }

              if (item.kind === 'food' && item.food) {
                const food = item.food;
                const isGoldFood = item.rarity === 'gold';
                return (
                  <div
                    key={`food-${food.id}-${item.pullNumber}-${idx}`}
                    className={`relative flex flex-col overflow-hidden rounded-xl border ${
                      isSingle ? 'gap-2.5 p-4' : 'gap-2 p-2.5 sm:p-3'
                    } ${cfg.borderClass} ${isGoldFood ? 'animate-gold-card-glow' : ''}`}
                    style={{
                      background: cfg.cardGradient,
                      boxShadow: isGoldFood ? undefined : cfg.glowShadow,
                    }}
                  >
                    {isGoldFood && <GoldSparkleLayer intense />}

                    <div className="relative z-10 flex items-center justify-between gap-1.5 leading-tight">
                      <span
                        className={`whitespace-nowrap font-bold ${
                          isSingle ? 'text-sm' : 'text-xs'
                        } ${cfg.badgeTextClass}`}
                      >
                        {cfg.shortLabel} · 食物補給
                      </span>
                      <span
                        className={`font-mono-num whitespace-nowrap font-bold ${
                          isSingle ? 'text-xs sm:text-sm' : 'text-[11px] sm:text-xs'
                        } ${isGoldFood ? 'text-[#28541b]' : 'text-emerald-200'}`}
                      >
                        +{food.satietyRestore} 飽足
                      </span>
                    </div>

                    <div
                      className={`relative z-10 flex items-center justify-center rounded-lg ${cfg.slotBgClass} ${
                        isSingle ? 'h-[205px] sm:h-[225px]' : 'h-[112px] sm:h-[124px]'
                      }`}
                    >
                      <FoodIcon
                        id={food.id}
                        className={
                          isSingle
                            ? 'h-24 w-24 drop-shadow-md'
                            : 'h-14 w-14 drop-shadow-md sm:h-16 sm:w-16'
                        }
                      />
                    </div>

                    <h3
                      className={`relative z-10 truncate font-bold leading-tight ${cfg.titleTextClass} ${
                        isSingle ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]'
                      }`}
                    >
                      {food.name}
                    </h3>

                    <button
                      onClick={() => {
                        onClose();
                        onOpenFoodWarehouse();
                      }}
                      className={`relative z-10 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-black/25 font-bold leading-tight text-[#fff5e4] transition-colors hover:bg-black/40 ${
                        isSingle ? 'px-4 py-2 text-sm' : 'px-2.5 py-1.5 text-xs sm:text-[13px]'
                      }`}
                    >
                      <Utensils className="h-3.5 w-3.5 shrink-0" />
                      <span>餵食小魔女</span>
                    </button>
                  </div>
                );
              }

              // Bulbs reward
              const bulbAmount = item.bulbAmount ?? 10;
              const isGoldBulb = item.rarity === 'gold';
              return (
                <div
                  key={`bulbs-${item.pullNumber}-${idx}`}
                  className={`relative flex flex-col overflow-hidden rounded-xl border ${
                    isSingle ? 'gap-2.5 p-4' : 'gap-2 p-2.5 sm:p-3'
                  } ${cfg.borderClass} ${isGoldBulb ? 'animate-gold-card-glow' : ''}`}
                  style={{
                    background: cfg.cardGradient,
                    boxShadow: isGoldBulb ? undefined : cfg.glowShadow,
                  }}
                >
                  {isGoldBulb && <GoldSparkleLayer intense />}

                  <div className="relative z-10 flex items-center justify-between gap-1.5 leading-tight">
                    <span
                      className={`whitespace-nowrap font-bold ${
                        isSingle ? 'text-sm' : 'text-xs'
                      } ${cfg.badgeTextClass}`}
                    >
                      {cfg.shortLabel} · 燈泡補給
                    </span>
                    <span
                      className={`font-mono-num whitespace-nowrap font-bold ${
                        isSingle ? 'text-xs sm:text-sm' : 'text-[11px] sm:text-xs'
                      } ${isGoldBulb ? 'text-[#4d2504]' : 'text-[#ffe17a]'}`}
                    >
                      已入帳
                    </span>
                  </div>

                  <div
                    className={`relative z-10 flex items-center justify-center rounded-lg ${cfg.slotBgClass} ${
                      isSingle ? 'h-[205px] sm:h-[225px]' : 'h-[112px] sm:h-[124px]'
                    }`}
                  >
                    <MiniBulbIcon isSingle={isSingle} />
                  </div>

                  <h3
                    className={`relative z-10 font-mono-num truncate font-bold leading-tight ${
                      isGoldBulb ? 'text-[#281202]' : 'text-[#ffe89c]'
                    } ${isSingle ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]'}`}
                  >
                    +{bulbAmount.toLocaleString()} 燈泡
                  </h3>

                  <div
                    className={`relative z-10 rounded-lg bg-black/20 text-center font-semibold leading-tight text-[#f4ecff] ${
                      isSingle ? 'px-4 py-2 text-sm' : 'px-2.5 py-1.5 text-xs sm:text-[13px]'
                    }`}
                  >
                    已計入總燈泡
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Confirm */}
        <div className="flex items-center justify-end gap-3 border-t border-white/10 bg-[#1c102e] px-4 py-3 sm:px-6">
          {hasFood && (
            <button
              onClick={() => {
                onClose();
                onOpenFoodWarehouse();
              }}
              className="min-h-10 rounded-xl border border-[#f4c062]/45 bg-[#f4c062]/15 px-5 py-2 text-sm font-bold text-[#ffd873] transition-colors hover:bg-[#f4c062]/25 sm:text-base"
            >
              前往食物倉庫
            </button>
          )}
          <button
            onClick={onClose}
            className="min-h-10 rounded-xl bg-gradient-to-b from-[#ffd977] to-[#eb9e2e] px-7 py-2 text-sm font-extrabold text-[#2f1809] shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98] sm:text-base"
          >
            確定返回舞台
          </button>
        </div>
      </div>
    </div>
  );
};
