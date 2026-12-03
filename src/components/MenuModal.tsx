import React, { useMemo, useState } from 'react';
import {
  Cat,
  Check,
  Clock,
  Coins,
  History,
  Shirt,
  ShoppingBag,
  Trash2,
  Trophy,
  Utensils,
  X,
} from 'lucide-react';
import { FOOD_ITEMS, FoodIcon, FoodId } from '../data/foods';
import {
  PET_SUPPLIES,
  PET_SUPPLY_MAP,
  PetSupplyIcon,
  PetSupplyId,
} from '../data/petSupplies';
import {
  ALL_COLLECTIBLE_OUTFITS,
  DEFAULT_OUTFIT,
  OUTFITS,
  OUTFIT_MAP,
  OutfitItem,
  RARITY_CONFIG,
  Rarity,
  SHOP_OUTFITS,
} from '../data/outfits';
import {
  DUPLICATE_OUTFIT_SELL_BULBS,
  GameSaveData,
  MAX_SATIETY,
  PITY_LIMIT,
  SATIETY_DECAY_PER_MINUTE,
  SATIETY_RECOVER_THRESHOLD,
  SELL_OUTFIT_PRICE,
  SHOP_OUTFIT_PRICE,
} from '../utils/storage';
import {
  CharacterAnimMode,
  CharacterView,
  ChibiCharacterCanvas,
} from './ChibiCharacterCanvas';
import { GoldSparkleLayer } from './GoldSparkleLayer';

export type MenuTab =
  | 'food'
  | 'shop'
  | 'pet_shop'
  | 'sell'
  | 'collection'
  | 'history';

interface MenuModalProps {
  isOpen: boolean;
  activeTab: MenuTab;
  onTabChange: (tab: MenuTab) => void;
  saveData: GameSaveData;
  secondsToNextTick: number;
  secondsToNextSatietyTick: number;
  isDancing: boolean;
  witchDialogue: string | null;
  onFeedFood: (foodId: FoodId) => void;
  onFeedAllFood: () => void;
  onEquipOutfit: (outfitId: string) => void;
  onBuyOutfit: (outfitId: string) => void;
  onBuyPetSupply: (supplyId: PetSupplyId) => void;
  onToggleCollar: () => void;
  onSellOutfit: (outfitId: string) => void;
  onClearHistory: () => void;
  onClose: () => void;
}

export const MenuModal: React.FC<MenuModalProps> = ({
  isOpen,
  activeTab,
  onTabChange,
  saveData,
  secondsToNextTick,
  secondsToNextSatietyTick,
  isDancing,
  witchDialogue,
  onFeedFood,
  onFeedAllFood,
  onEquipOutfit,
  onBuyOutfit,
  onBuyPetSupply,
  onToggleCollar,
  onSellOutfit,
  onClearHistory,
  onClose,
}) => {
  const [selectedShopOutfitId, setSelectedShopOutfitId] = useState<string>(
    SHOP_OUTFITS[0]?.id ?? ''
  );
  const [selectedPetSupplyId, setSelectedPetSupplyId] = useState<PetSupplyId>(
    PET_SUPPLIES[0].id
  );
  const [selectedSellOutfitId, setSelectedSellOutfitId] = useState<string>('');
  const [previewView, setPreviewView] = useState<CharacterView>('front');
  const [previewAnim, setPreviewAnim] = useState<CharacterAnimMode>('idle');

  const equippedOutfit: OutfitItem =
    OUTFIT_MAP[saveData.equippedOutfitId] ?? DEFAULT_OUTFIT;
  const selectedShopOutfit: OutfitItem | null =
    SHOP_OUTFITS.find((o) => o.id === selectedShopOutfitId) ?? SHOP_OUTFITS[0] ?? null;

  const ownedOutfitsCount = useMemo(
    () =>
      ALL_COLLECTIBLE_OUTFITS.filter((o) => (saveData.collection[o.id] ?? 0) > 0)
        .length,
    [saveData.collection]
  );

  const ownedShopOutfitsCount = useMemo(
    () => SHOP_OUTFITS.filter((o) => (saveData.collection[o.id] ?? 0) > 0).length,
    [saveData.collection]
  );

  const sellableOutfits = useMemo(
    () => ALL_COLLECTIBLE_OUTFITS.filter((o) => (saveData.collection[o.id] ?? 0) > 0),
    [saveData.collection]
  );

  const selectedSellOutfit: OutfitItem | null = useMemo(() => {
    if (sellableOutfits.length === 0) return null;
    return (
      sellableOutfits.find((o) => o.id === selectedSellOutfitId) ??
      sellableOutfits[0]
    );
  }, [sellableOutfits, selectedSellOutfitId]);

  const totalFoodCount = useMemo(
    () => FOOD_ITEMS.reduce((sum, f) => sum + (saveData.foodInventory[f.id] ?? 0), 0),
    [saveData.foodInventory]
  );

  if (!isOpen) return null;

  const isSatietyFull = saveData.satiety >= MAX_SATIETY;

  const foodStageAnim: CharacterAnimMode = isDancing
    ? 'dance'
    : saveData.isStarving
      ? 'starving'
      : 'idle';

  const activeSpeechBubble =
    witchDialogue ||
    (saveData.isStarving
      ? `肚子咕嚕叫了……快餵我吃點食物吧（需恢復至 ${SATIETY_RECOVER_THRESHOLD} 飽足感）！`
      : isSatietyFull
        ? '肚子已經吃得飽飽的了（100/100）！現在不能再吃東西囉～'
        : '點一點倉庫裡的美食，或使用「一鍵餵食」我會開心跳舞給你看喔♪');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10071c]/82 p-3 backdrop-blur-md sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="迷霧珍寶系統選單"
    >
      <div className="flex h-[90%] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#d6ab6d]/40 bg-[#1e1130] shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#170c26] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <h2 className="font-serif-tc text-xl font-bold text-[#fff2dc] sm:text-2xl">
              {activeTab === 'shop' || activeTab === 'pet_shop'
                ? '迷霧商店街'
                : '迷霧珍寶手冊'}
            </h2>
            <span className="hidden font-mono-num text-xs font-semibold text-[#cbb8de] sm:inline sm:text-sm">
              燈泡 {saveData.bulbs.toLocaleString()} · 飽足感 {saveData.satiety}/{MAX_SATIETY} · 食物 {totalFoodCount}
            </span>
          </div>

          {/* Navigation Tabs: Shop modal only shows 商店街 & 寵物用品 */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-white/5 p-1">
            {(activeTab === 'shop' || activeTab === 'pet_shop'
              ? [
                  { id: 'shop' as MenuTab, label: '商店街', Icon: ShoppingBag },
                  { id: 'pet_shop' as MenuTab, label: '寵物用品', Icon: Cat },
                ]
              : [
                  { id: 'food' as MenuTab, label: '食物倉庫', Icon: Utensils },
                  { id: 'sell' as MenuTab, label: '售出衣物', Icon: Coins },
                  { id: 'collection' as MenuTab, label: '圖鑑統計', Icon: Trophy },
                  { id: 'history' as MenuTab, label: '抽取紀錄', Icon: History },
                ]
            ).map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => onTabChange(id)}
                  className={`flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-bold transition-colors sm:text-[15px] ${
                    active
                      ? 'bg-[#f4c062] text-[#2b1708] shadow-sm'
                      : 'text-[#d8c7ea] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#f4e6ff] transition-colors hover:bg-white/15"
            aria-label="關閉選單"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="custom-scroll flex-1 overflow-y-auto p-5 sm:p-6">
          {/* ==================== TAB 0: FOOD WAREHOUSE ==================== */}
          {activeTab === 'food' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left: Live Witch Stage + Speech Bubble + Satiety Meter */}
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#150b24] p-5 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-serif-tc text-xl font-bold leading-tight text-[#fff4e3] sm:text-2xl">
                        小魔女點心時間
                      </h3>
                      <p className="text-xs leading-tight text-[#cbb8de] sm:text-sm">
                        狀態：
                        <span
                          className={`font-bold ${
                            isDancing
                              ? 'text-[#ffd873]'
                              : saveData.isStarving
                                ? 'text-rose-300'
                                : 'text-emerald-300'
                          }`}
                        >
                          {isDancing
                            ? '開心跳舞中♪'
                            : saveData.isStarving
                              ? `挨餓中（需恢復至 ${SATIETY_RECOVER_THRESHOLD}）`
                              : '活力滿滿'}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono-num text-xs font-bold text-[#e8d2a6] sm:text-sm">
                      倉庫總計 {totalFoodCount} 份
                    </span>
                  </div>

                  {/* Speech Bubble */}
                  <div className="relative mt-3 rounded-xl border border-[#f5c451]/45 bg-[#2a1742] px-4 py-3 text-sm font-medium leading-snug text-[#fff5e4] shadow-md sm:text-[15px]">
                    <span>「{activeSpeechBubble}」</span>
                  </div>

                  {/* Live Interactive Character Preview */}
                  <div className="mt-3 flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[radial-gradient(circle_at_50%_45%,rgba(128,68,176,0.28),rgba(19,9,34,0.92))] py-2">
                    <ChibiCharacterCanvas
                      outfit={equippedOutfit}
                      view="front"
                      animMode={foodStageAnim}
                      width={240}
                      height={265}
                    />
                  </div>
                </div>

                {/* Satiety Gauge with One-Click Feed Button directly above 目前飽足感 */}
                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <button
                    onClick={onFeedAllFood}
                    disabled={isSatietyFull || totalFoodCount === 0}
                    className={`mb-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold transition-all sm:text-[15px] ${
                      isSatietyFull || totalFoodCount === 0
                        ? 'border border-white/10 bg-white/5 text-white/45 cursor-not-allowed'
                        : 'bg-gradient-to-b from-[#ffd977] to-[#eb9e2e] text-[#2e1809] shadow-md hover:brightness-105 active:scale-[0.98]'
                    }`}
                  >
                    <Utensils className="h-4 w-4 shrink-0" />
                    <span>
                      {isSatietyFull
                        ? '一鍵餵食（飽足感已滿 100/100）'
                        : totalFoodCount === 0
                          ? '一鍵餵食（倉庫暫無食物）'
                          : `一鍵餵食（自動扣除對應飽足感食物，還差 ${MAX_SATIETY - saveData.satiety} 點）`}
                    </span>
                  </button>

                  <div className="flex items-center justify-between text-sm sm:text-base">
                    <span className="font-bold text-[#fff3df]">目前飽足感</span>
                    <span className="font-mono-num font-bold text-[#ffd873]">
                      {saveData.satiety} / {MAX_SATIETY}
                    </span>
                  </div>
                  <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        saveData.isStarving
                          ? 'bg-gradient-to-r from-rose-500 to-amber-400'
                          : 'bg-gradient-to-r from-emerald-400 to-[#ffe07d]'
                      }`}
                      style={{ width: `${Math.min(100, saveData.satiety)}%` }}
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs leading-tight text-[#cbb8de] sm:text-[13px]">
                    <span>
                      每 60 秒扣除 {SATIETY_DECAY_PER_MINUTE} 點（下次扣除：{secondsToNextSatietyTick}s）
                    </span>
                    {saveData.isStarving && (
                      <span className="font-bold text-rose-300">
                        距離恢復正常還差 {Math.max(0, SATIETY_RECOVER_THRESHOLD - saveData.satiety)} 點
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right: 7 Food Warehouse Cards */}
              <div className="flex flex-col lg:col-span-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold leading-tight text-[#fff3df]">食物倉庫</h3>
                    <p className="text-xs leading-snug text-[#cbb8de] sm:text-sm">
                      {isSatietyFull
                        ? '目前飽足感已達 100 上限，暫時無法再選擇餵食；待飽足感下降後即可繼續餵食。'
                        : '初始庫存為 0，透過抽取珍寶取得食物。點擊已擁有的食物即可餵食並觸發專屬對話與跳舞動畫！'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {FOOD_ITEMS.map((food) => {
                    const count = saveData.foodInventory[food.id] ?? 0;
                    const hasFood = count > 0;
                    const canFeed = hasFood && !isSatietyFull;
                    const cfg = RARITY_CONFIG[food.rarity];

                    return (
                      <button
                        key={food.id}
                        onClick={() => canFeed && onFeedFood(food.id)}
                        disabled={!canFeed}
                        className={`flex items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all ${
                          canFeed
                            ? `${cfg.borderClass} bg-[#180d29] hover:-translate-y-0.5 hover:bg-[#271542] cursor-pointer`
                            : 'border-white/10 bg-[#140a22]/70 opacity-60 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
                          <FoodIcon id={food.id} className="h-12 w-12" />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col gap-0.5 leading-tight">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-base font-bold text-[#fff4e3]">
                              {food.name}
                            </span>
                            <span
                              className={`font-mono-num text-xs font-bold sm:text-sm ${
                                hasFood ? 'text-[#ffd873]' : 'text-white/45'
                              }`}
                            >
                              持有 ×{count}
                            </span>
                          </div>
                          <div className="font-mono-num text-xs font-semibold text-emerald-300 sm:text-[13px]">
                            飽足感 +{food.satietyRestore}
                          </div>
                          <p className="line-clamp-2 text-xs leading-snug text-[#c7b3db] sm:text-[13px]">
                            {food.description}
                          </p>
                          <div className="mt-0.5 text-xs font-bold text-[#f4c062] sm:text-[13px]">
                            {!hasFood
                              ? '尚無庫存（抽獎可獲得）'
                              : isSatietyFull
                                ? '飽足感已達 100，不可再餵食'
                                : '點擊餵食小魔女 →'}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAB 1B: SHOP ==================== */}
          {activeTab === 'shop' && (
            !selectedShopOutfit ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-amber-300/20 bg-[#150b24] px-6 py-16 text-center">
                <ShoppingBag className="h-12 w-12 text-[#ffd873]/75" />
                <h3 className="mt-4 font-serif-tc text-xl font-bold text-[#fff3df]">
                  商店街目前暫無上架服裝
                </h3>
                <p className="mt-1.5 max-w-md text-sm leading-snug text-[#cbb8de] sm:text-base">
                  原商店金皮膚已全數下架移除，商店街入口按鈕仍為您保留。你可以前往寵物用品購買道具，或回到主舞台抽取珍寶服裝！
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => onTabChange('pet_shop')}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#ffe28a] to-[#e99a2e] px-5 py-2.5 text-sm font-extrabold text-[#2e1809] shadow-md hover:brightness-105 sm:text-base"
                  >
                    <Cat className="h-4 w-4" />
                    <span>前往寵物用品</span>
                  </button>
                  <button
                    onClick={onClose}
                    className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-[#fff3df] hover:bg-white/10 sm:text-base"
                  >
                    <span>返回抽獎舞台</span>
                  </button>
                </div>
              </div>
            ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left: Shop Outfit Preview & Purchase */}
              <div className="flex flex-col rounded-xl border border-amber-300/30 bg-[#150b24] p-5 lg:col-span-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm">
                      <span className="font-bold text-amber-300">聖誕節全新服裝預售</span>
                      <span className="text-white/30">·</span>
                      <span className="font-mono-num text-[#cbb8de]">
                        #{selectedShopOutfit.number}
                      </span>
                      <span className="text-white/30">·</span>
                      <span className="text-[#cbb8de]">
                        {selectedShopOutfit.styleTag}
                      </span>
                    </div>
                    <h3 className="mt-1 font-serif-tc text-2xl font-bold text-[#fff4e3]">
                      {selectedShopOutfit.name}
                    </h3>
                  </div>
                  <span
                    className={`font-mono-num text-xs font-bold sm:text-sm ${
                      (saveData.collection[selectedShopOutfit.id] ?? 0) > 0
                        ? 'text-emerald-300'
                        : 'text-[#e9d1a0]'
                    }`}
                  >
                    {(saveData.collection[selectedShopOutfit.id] ?? 0) > 0
                      ? '已擁有'
                      : '尚未購買'}
                  </span>
                </div>

                {/* Live Preview */}
                <div
                  className="animate-gold-card-shimmer relative mt-4 flex flex-col items-center justify-center overflow-hidden rounded-xl border border-[#fff6c4] py-3"
                  style={{ background: RARITY_CONFIG.gold.cardGradient }}
                >
                  <GoldSparkleLayer intense />
                  <div className="relative z-10 flex w-full flex-col items-center">
                    <ChibiCharacterCanvas
                      outfit={selectedShopOutfit}
                      view={previewView}
                      animMode={previewAnim}
                      width={240}
                      height={270}
                    />

                    <div className="mt-2 flex flex-wrap items-center justify-center gap-2 px-3">
                      <div className="flex items-center gap-1 rounded-lg bg-black/35 p-1">
                        {(
                          [
                            { id: 'front', label: '正面' },
                            { id: 'back', label: '背面' },
                          ] as { id: CharacterView; label: string }[]
                        ).map((v) => (
                          <button
                            key={v.id}
                            onClick={() => setPreviewView(v.id)}
                            className={`rounded-md px-3 py-1 text-xs font-bold transition-colors ${
                              previewView === v.id
                                ? 'bg-[#e8b665] text-[#2a170a]'
                                : 'text-[#d9c7ea] hover:bg-white/10'
                            }`}
                          >
                            {v.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-1 rounded-lg bg-black/35 p-1">
                        {(
                          [
                            { id: 'idle', label: '待機' },
                            { id: 'dance_bounce', label: '舞步一' },
                            { id: 'dance_wave', label: '舞步二' },
                            { id: 'dance_clap', label: '舞步三' },
                          ] as { id: CharacterAnimMode; label: string }[]
                        ).map((a) => (
                          <button
                            key={a.id}
                            onClick={() => setPreviewAnim(a.id)}
                            className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                              previewAnim === a.id
                                ? 'bg-[#b37cff] text-[#1a0b2e]'
                                : 'text-[#d9c7ea] hover:bg-white/10'
                            }`}
                          >
                            {a.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5-Part Spec */}
                <dl className="mt-3.5 space-y-1.5 text-xs leading-snug sm:text-sm">
                  <div className="flex gap-2">
                    <dt className="w-12 shrink-0 font-bold text-[#e7bd74]">主色</dt>
                    <dd className="text-[#e7dcf2]">{selectedShopOutfit.spec.mainColor}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-12 shrink-0 font-bold text-[#e7bd74]">裙裝</dt>
                    <dd className="text-[#e7dcf2]">{selectedShopOutfit.spec.dress}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-12 shrink-0 font-bold text-[#e7bd74]">帽子</dt>
                    <dd className="text-[#e7dcf2]">{selectedShopOutfit.spec.hat}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-12 shrink-0 font-bold text-[#e7bd74]">配件</dt>
                    <dd className="text-[#e7dcf2]">{selectedShopOutfit.spec.accessory}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-12 shrink-0 font-bold text-[#e7bd74]">鞋襪</dt>
                    <dd className="text-[#e7dcf2]">{selectedShopOutfit.spec.footwear}</dd>
                  </div>
                </dl>

                {/* Purchase & Quick Equip Actions */}
                <div className="mt-5 space-y-2.5 pt-2">
                  {(() => {
                    const isShopOwned = (saveData.collection[selectedShopOutfit.id] ?? 0) > 0;
                    const canBuy = !isShopOwned && saveData.bulbs >= SHOP_OUTFIT_PRICE;
                    return (
                      <button
                        onClick={() => onBuyOutfit(selectedShopOutfit.id)}
                        disabled={!canBuy}
                        className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition-all sm:text-base ${
                          isShopOwned
                            ? 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-200 cursor-not-allowed'
                            : canBuy
                              ? 'bg-gradient-to-b from-[#ffe27a] to-[#e99a2e] text-[#2e1809] shadow-md hover:brightness-105'
                              : 'border border-white/10 bg-white/5 text-white/45 cursor-not-allowed'
                        }`}
                      >
                        {isShopOwned ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <ShoppingBag className="h-4 w-4" />
                        )}
                        <span>
                          {isShopOwned
                            ? '已擁有（不可再次購買）'
                            : saveData.bulbs >= SHOP_OUTFIT_PRICE
                              ? `預購服裝（扣除 ${SHOP_OUTFIT_PRICE.toLocaleString()} 燈泡）`
                              : `燈泡不足（需要 ${SHOP_OUTFIT_PRICE.toLocaleString()} 燈泡）`}
                        </span>
                      </button>
                    );
                  })()}

                  {(saveData.collection[selectedShopOutfit.id] ?? 0) > 0 && (
                    <button
                      onClick={() => onEquipOutfit(selectedShopOutfit.id)}
                      disabled={saveData.equippedOutfitId === selectedShopOutfit.id}
                      className={`flex min-h-10 w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold transition-all ${
                        saveData.equippedOutfitId === selectedShopOutfit.id
                          ? 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-200 cursor-default'
                          : 'border border-[#ffd873]/40 bg-[#2d1a46] text-[#ffd873] hover:bg-[#3a2259]'
                      }`}
                    >
                      <Shirt className="h-4 w-4" />
                      <span>
                        {saveData.equippedOutfitId === selectedShopOutfit.id
                          ? '角色目前正穿戴此服裝'
                          : '立即穿戴至抽卡主畫面'}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right: 30 Gold-Rarity Shop Outfits Grid */}
              <div className="flex flex-col lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold leading-tight text-[#ffd873]">
                      商店街 · 聖誕節全新服裝預售（{SHOP_OUTFITS.length} 款）
                    </h3>
                    <p className="text-xs leading-snug text-[#cbb8de] sm:text-sm">
                      全新 {SHOP_OUTFITS.length} 款聖誕節限定服裝預售，每件售價 {SHOP_OUTFIT_PRICE.toLocaleString()} 燈泡；購買後即顯示「已擁有」且不可再次購買，同步更新資料庫（已擁有 {ownedShopOutfitsCount}/{SHOP_OUTFITS.length}）。
                    </p>
                  </div>
                  <div className="rounded-xl border border-amber-300/35 bg-[#150b24] px-3.5 py-2 font-mono-num text-sm font-bold text-[#ffd873]">
                    持有燈泡：{saveData.bulbs.toLocaleString()}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {SHOP_OUTFITS.map((item) => {
                    const count = saveData.collection[item.id] ?? 0;
                    const owned = count > 0;
                    const equipped = saveData.equippedOutfitId === item.id;
                    const selected = selectedShopOutfit.id === item.id;
                    const goldCfg = RARITY_CONFIG.gold;

                    return (
                      <button
                        key={item.id}
                        onClick={() => setSelectedShopOutfitId(item.id)}
                        className={`animate-gold-card-shimmer relative flex flex-col justify-between overflow-hidden rounded-xl border p-3 text-left transition-all hover:brightness-105 ${
                          goldCfg.borderClass
                        } ${
                          selected
                            ? 'ring-2 ring-white shadow-[0_0_22px_rgba(255,255,255,0.48)]'
                            : ''
                        }`}
                        style={{ background: goldCfg.cardGradient }}
                      >
                        <GoldSparkleLayer />

                        <div className="relative z-10 flex w-full items-center justify-between text-xs">
                          <span className={`font-extrabold ${goldCfg.badgeTextClass}`}>
                            聖誕預售 · #{item.number}
                          </span>
                          {equipped ? (
                            <span className="font-extrabold text-[#14532d]">穿戴中 · 已擁有</span>
                          ) : owned ? (
                            <span className="font-extrabold text-[#14532d]">
                              已擁有
                            </span>
                          ) : (
                            <span className="font-mono-num font-extrabold text-[#4d2504]">
                              {SHOP_OUTFIT_PRICE}
                            </span>
                          )}
                        </div>

                        <div className="relative z-10 mt-2 flex items-center gap-2.5 leading-tight">
                          <div className="flex h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-white/45 shadow-sm">
                            <span
                              className="h-full w-1/2"
                              style={{ backgroundColor: item.palette.primary }}
                            />
                            <span
                              className="h-full w-1/2"
                              style={{ backgroundColor: item.palette.secondary }}
                            />
                          </div>
                          <div className="min-w-0">
                            <div className={`truncate text-sm font-extrabold sm:text-[15px] ${goldCfg.titleTextClass}`}>
                              {item.name}
                            </div>
                            <div className={`truncate font-mono-num text-xs font-bold ${goldCfg.subTextClass}`}>
                              {owned ? '已擁有（不可再次購買）' : `售價 ${SHOP_OUTFIT_PRICE} 燈泡`}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            )
          )}

          {/* ==================== TAB 1B-2: PET SUPPLIES SHOP ==================== */}
          {activeTab === 'pet_shop' && (() => {
            const selectedSupply = PET_SUPPLY_MAP[selectedPetSupplyId] ?? PET_SUPPLIES[0];
            const selectedOwned = saveData.petSupplies?.[selectedSupply.id] ?? 0;
            const isAtLimit = selectedOwned >= selectedSupply.maxQuantity;
            const canBuySupply = !isAtLimit && saveData.bulbs >= selectedSupply.price;
            const isCollarSelected = selectedSupply.id === 'collar';

            return (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left: Selected Pet Supply Preview & Purchase */}
                <div className="flex flex-col justify-between rounded-xl border border-amber-300/30 bg-[#150b24] p-5 lg:col-span-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm">
                          <span className="font-bold text-[#ffd873]">橘貓寵物用品</span>
                          <span className="text-white/30">·</span>
                          <span className="text-[#cbb8de]">
                            {selectedSupply.maxQuantity === 1
                              ? '限購 1 次'
                              : `上限 ${selectedSupply.maxQuantity} 份`}
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif-tc text-2xl font-bold text-[#fff4e3]">
                          {selectedSupply.name}
                        </h3>
                      </div>
                      <span
                        className={`font-mono-num text-xs font-bold sm:text-sm ${
                          isAtLimit
                            ? 'text-emerald-300'
                            : selectedOwned > 0
                              ? 'text-[#ffd873]'
                              : 'text-[#e9d1a0]'
                        }`}
                      >
                        {selectedSupply.maxQuantity === 1
                          ? isAtLimit
                            ? '已擁有'
                            : '尚未購買'
                          : isAtLimit
                            ? `已擁有（${selectedOwned}/${selectedSupply.maxQuantity}）`
                            : `已擁有 ${selectedOwned}/${selectedSupply.maxQuantity}`}
                      </span>
                    </div>

                    {/* Icon Showcase */}
                    <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[radial-gradient(circle_at_50%_45%,rgba(242,140,56,0.22),rgba(20,10,36,0.92))] py-8">
                      <PetSupplyIcon id={selectedSupply.id} className="h-28 w-28 drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]" />
                      <div className="mt-3 font-mono-num text-base font-extrabold text-[#ffd873]">
                        售價 {selectedSupply.price.toLocaleString()} 燈泡
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-snug text-[#e7dcf2] sm:text-[15px]">
                      {selectedSupply.description}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2.5 pt-2">
                    <button
                      onClick={() => onBuyPetSupply(selectedSupply.id)}
                      disabled={!canBuySupply}
                      className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition-all sm:text-base ${
                        isAtLimit
                          ? 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-200 cursor-not-allowed'
                          : canBuySupply
                            ? 'bg-gradient-to-b from-[#ffe27a] to-[#e99a2e] text-[#2e1809] shadow-md hover:brightness-105'
                            : 'border border-white/10 bg-white/5 text-white/45 cursor-not-allowed'
                      }`}
                    >
                      {isAtLimit ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Cat className="h-4 w-4" />
                      )}
                      <span>
                        {isAtLimit
                          ? '已擁有（不可再次購買）'
                          : saveData.bulbs >= selectedSupply.price
                            ? `購買商品（扣除 ${selectedSupply.price.toLocaleString()} 燈泡）`
                            : `燈泡不足（需要 ${selectedSupply.price.toLocaleString()} 燈泡）`}
                      </span>
                    </button>

                    {isCollarSelected && selectedOwned > 0 && (
                      <button
                        type="button"
                        onClick={onToggleCollar}
                        className={`flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-extrabold transition-colors ${
                          saveData.collarEquipped
                            ? 'border-[#ff9ec2]/60 bg-[#4b1e3f] text-[#ffe2ed] hover:bg-[#5c254d]'
                            : 'border-[#ffd873]/55 bg-[#2a1745] text-[#ffe8ad] hover:bg-[#38205b]'
                        }`}
                      >
                        <Cat className="h-4 w-4 shrink-0" />
                        <span>
                          {saveData.collarEquipped
                            ? '橘貓配戴項圈中 · 點擊取下項圈'
                            : '橘貓未配戴項圈 · 點擊戴上項圈'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Right: Pet Supplies Catalog Grid */}
                <div className="flex flex-col lg:col-span-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold leading-tight text-[#ffd873]">
                        寵物用品專區（共 {PET_SUPPLIES.length} 項）
                      </h3>
                      <p className="text-xs leading-snug text-[#cbb8de] sm:text-sm">
                        全系列寵物用品限購 1 件，購買後即顯示「已擁有」且不可再次購買，並同步保存至資料庫。
                      </p>
                    </div>
                    <div className="rounded-xl border border-amber-300/35 bg-[#150b24] px-3.5 py-2 font-mono-num text-sm font-bold text-[#ffd873]">
                      持有燈泡：{saveData.bulbs.toLocaleString()}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {PET_SUPPLIES.map((item) => {
                      const count = saveData.petSupplies?.[item.id] ?? 0;
                      const reachedLimit = count >= item.maxQuantity;
                      const selected = selectedSupply.id === item.id;

                      return (
                        <button
                          key={item.id}
                          onClick={() => setSelectedPetSupplyId(item.id)}
                          className={`flex items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all hover:bg-[#271542] ${
                            selected
                              ? 'border-[#ffd873] bg-[#26143f] ring-2 ring-white/80'
                              : reachedLimit
                                ? 'border-emerald-400/35 bg-[#181028]'
                                : 'border-white/15 bg-[#180d29]'
                          }`}
                        >
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
                            <PetSupplyIcon id={item.id} className="h-12 w-12" />
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col gap-0.5 leading-tight">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-base font-bold text-[#fff4e3]">
                                {item.name}
                              </span>
                              <span className="font-mono-num text-sm font-extrabold text-[#ffd873]">
                                {item.price.toLocaleString()} 元
                              </span>
                            </div>

                            <div className="text-xs font-semibold text-[#cbb8de]">
                              {item.categoryLabel}
                            </div>

                            <div className="mt-1 text-xs font-bold sm:text-[13px]">
                              {reachedLimit ? (
                                <span className="text-emerald-300">
                                  {item.id === 'collar'
                                    ? saveData.collarEquipped
                                      ? '已擁有（配戴中）'
                                      : '已擁有（未配戴）'
                                    : item.maxQuantity === 1
                                      ? '已擁有（不可再次購買）'
                                      : `已擁有（${count}/${item.maxQuantity} 上限）`}
                                </span>
                              ) : count > 0 ? (
                                <span className="font-mono-num text-emerald-300">
                                  已擁有 {count}/{item.maxQuantity} · 可繼續購買
                                </span>
                              ) : (
                                <span className="text-[#f4c062]">
                                  點擊查看並購買 →
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* ==================== TAB 1C: SELL OUTFITS ==================== */}
          {activeTab === 'sell' && (
            sellableOutfits.length === 0 || !selectedSellOutfit ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#150b24] px-6 py-16 text-center">
                <Coins className="h-12 w-12 text-[#ffd873]/75" />
                <h3 className="mt-4 font-serif-tc text-xl font-bold text-[#fff3df]">
                  目前沒有可售出的服裝
                </h3>
                <p className="mt-1.5 max-w-md text-sm leading-snug text-[#cbb8de] sm:text-base">
                  初始「南瓜見習魔女」為永久原裝不可售出。你可以透過抽取珍寶或前往商店街購買服裝，再於此處售出每件固定獲得 {SELL_OUTFIT_PRICE.toLocaleString()} 燈泡！
                </p>
                <button
                  onClick={() => onTabChange('shop')}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#ffe28a] to-[#e99a2e] px-5 py-2.5 text-sm font-extrabold text-[#2e1809] shadow-md hover:brightness-105 sm:text-base"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>前往商店街逛逛</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left: Selected Outfit to Sell */}
                <div className="flex flex-col rounded-xl border border-white/10 bg-[#150b24] p-5 lg:col-span-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <span className={`font-bold ${RARITY_CONFIG[selectedSellOutfit.rarity].textClass}`}>
                          {RARITY_CONFIG[selectedSellOutfit.rarity].label}
                        </span>
                        <span className="text-white/30">·</span>
                        <span className="font-mono-num text-[#cbb8de]">
                          #{selectedSellOutfit.number}
                        </span>
                        <span className="text-white/30">·</span>
                        <span className="text-[#cbb8de]">
                          {selectedSellOutfit.styleTag}
                        </span>
                      </div>
                      <h3 className="mt-1 font-serif-tc text-2xl font-bold text-[#fff4e3]">
                        {selectedSellOutfit.name}
                      </h3>
                    </div>
                    <span className="font-mono-num text-xs font-bold text-[#ffd873] sm:text-sm">
                      持有 ×{saveData.collection[selectedSellOutfit.id] ?? 0}
                    </span>
                  </div>

                  <div
                    className={`relative mt-4 flex flex-col items-center justify-center overflow-hidden rounded-xl border py-3 ${
                      RARITY_CONFIG[selectedSellOutfit.rarity].borderClass
                    } ${
                      selectedSellOutfit.rarity === 'gold' ? 'animate-gold-card-shimmer' : ''
                    }`}
                    style={{
                      background: RARITY_CONFIG[selectedSellOutfit.rarity].cardGradient,
                      boxShadow:
                        selectedSellOutfit.rarity === 'gold'
                          ? undefined
                          : RARITY_CONFIG[selectedSellOutfit.rarity].glowShadow,
                    }}
                  >
                    {selectedSellOutfit.rarity === 'gold' && <GoldSparkleLayer intense />}
                    <div className="relative z-10 flex w-full flex-col items-center">
                      <ChibiCharacterCanvas
                        outfit={selectedSellOutfit}
                        view={previewView}
                        animMode="idle"
                        width={240}
                        height={270}
                      />
                      <div className="mt-2 flex items-center gap-1 rounded-lg bg-black/35 p-1">
                        {(
                          [
                            { id: 'front', label: '正面' },
                            { id: 'back', label: '背面' },
                          ] as { id: CharacterView; label: string }[]
                        ).map((v) => (
                          <button
                            key={v.id}
                            onClick={() => setPreviewView(v.id)}
                            className={`rounded-md px-3 py-1 text-xs font-bold transition-colors sm:text-sm ${
                              previewView === v.id
                                ? 'bg-[#e8b665] text-[#2a170a]'
                                : 'text-[#d9c7ea] hover:bg-white/10'
                            }`}
                          >
                            {v.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-amber-300/25 bg-white/[0.04] p-3.5 text-sm leading-snug text-[#e7dcf2]">
                    <div className="flex items-center justify-between font-bold text-[#ffd873]">
                      <span>售出回收價</span>
                      <span className="font-mono-num text-base">
                        +{SELL_OUTFIT_PRICE.toLocaleString()} 燈泡
                      </span>
                    </div>
                    {saveData.equippedOutfitId === selectedSellOutfit.id &&
                      (saveData.collection[selectedSellOutfit.id] ?? 0) === 1 && (
                        <p className="mt-1 text-xs text-rose-300 sm:text-sm">
                          ※ 此為最後一件目前穿戴中的服裝，售出後將自動換回「南瓜見習魔女」。
                        </p>
                      )}
                  </div>

                  <button
                    onClick={() => onSellOutfit(selectedSellOutfit.id)}
                    className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#ffd977] to-[#eb9e2e] px-4 py-2.5 text-sm font-extrabold text-[#2e1809] shadow-md transition-all hover:brightness-105 sm:text-base"
                  >
                    <Coins className="h-4 w-4" />
                    <span>
                      確認售出此服裝（+{SELL_OUTFIT_PRICE.toLocaleString()} 燈泡）
                    </span>
                  </button>
                </div>

                {/* Right: Owned Sellable Outfits List */}
                <div className="flex flex-col lg:col-span-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold leading-tight text-[#fff3df]">
                        售出衣物（目前可售 {sellableOutfits.length} 款）
                      </h3>
                      <p className="text-xs leading-snug text-[#cbb8de] sm:text-sm">
                        點選任意已擁有的服裝即可售出，每次售出立即獲得 {SELL_OUTFIT_PRICE.toLocaleString()} 燈泡並同步更新資料庫。
                      </p>
                    </div>
                    <div className="rounded-xl border border-amber-300/35 bg-[#150b24] px-3.5 py-2 font-mono-num text-sm font-bold text-[#ffd873]">
                      持有燈泡：{saveData.bulbs.toLocaleString()}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {sellableOutfits.map((item) => {
                      const count = saveData.collection[item.id] ?? 0;
                      const equipped = saveData.equippedOutfitId === item.id;
                      const selected = selectedSellOutfit.id === item.id;
                      const cfg = RARITY_CONFIG[item.rarity];
                      const isGold = item.rarity === 'gold';

                      return (
                        <button
                          key={item.id}
                          onClick={() => setSelectedSellOutfitId(item.id)}
                          className={`relative flex flex-col justify-between overflow-hidden rounded-xl border p-3 text-left transition-all hover:brightness-105 ${
                            cfg.borderClass
                          } ${isGold ? 'animate-gold-card-shimmer' : ''} ${
                            selected
                              ? 'ring-2 ring-white shadow-[0_0_20px_rgba(255,255,255,0.42)]'
                              : ''
                          }`}
                          style={{
                            background: cfg.cardGradient,
                            boxShadow: isGold ? undefined : cfg.glowShadow,
                          }}
                        >
                          {isGold && <GoldSparkleLayer />}

                          <div className="relative z-10 flex w-full items-center justify-between text-xs">
                            <span className={`font-extrabold ${cfg.badgeTextClass}`}>
                              {item.isShopExclusive ? '聖誕預售' : cfg.shortLabel} · #{item.number}
                            </span>
                            {equipped ? (
                              <span
                                className={`font-extrabold ${
                                  isGold ? 'text-[#14532d]' : 'text-emerald-300'
                                }`}
                              >
                                穿戴中 ×{count}
                              </span>
                            ) : (
                              <span
                                className={`font-mono-num font-bold ${
                                  isGold ? 'text-[#3d1b02]' : 'text-[#ffe6a3]'
                                }`}
                              >
                                持有 ×{count}
                              </span>
                            )}
                          </div>

                          <div className="relative z-10 mt-2 flex items-center gap-2.5 leading-tight">
                            <div className="flex h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-white/35 shadow-sm">
                              <span
                                className="h-full w-1/2"
                                style={{ backgroundColor: item.palette.primary }}
                              />
                              <span
                                className="h-full w-1/2"
                                style={{ backgroundColor: item.palette.secondary }}
                              />
                            </div>
                            <div className="min-w-0">
                              <div className={`truncate text-sm font-extrabold sm:text-[15px] ${cfg.titleTextClass}`}>
                                {item.name}
                              </div>
                              <div
                                className={`truncate font-mono-num text-xs font-bold ${
                                  isGold ? 'text-[#14532d]' : 'text-emerald-300'
                                }`}
                              >
                                售出 +{SELL_OUTFIT_PRICE} 燈泡
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )
          )}

          {/* ==================== TAB 2: COLLECTION & STATS ==================== */}
          {activeTab === 'collection' && (
            <div className="space-y-6">
              {/* Key Metrics Strip */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-xl border border-white/10 bg-[#150b24] p-4">
                  <div className="text-xs font-semibold text-[#cbb8de] sm:text-sm">累計抽取次數</div>
                  <div className="mt-1 font-mono-num text-2xl font-bold text-[#fff4e0]">
                    {saveData.totalPulls.toLocaleString()} 抽
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#150b24] p-4">
                  <div className="text-xs font-semibold text-[#cbb8de] sm:text-sm">限定金保底進度</div>
                  <div className="mt-1 font-mono-num text-2xl font-bold text-[#ffd873]">
                    {saveData.pity} / {PITY_LIMIT}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#150b24] p-4">
                  <div className="text-xs font-semibold text-[#cbb8de] sm:text-sm">服裝圖鑑收集率</div>
                  <div className="mt-1 font-mono-num text-2xl font-bold text-[#b8e2ff]">
                    {ownedOutfitsCount} / {ALL_COLLECTIBLE_OUTFITS.length}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#150b24] p-4">
                  <div className="text-xs font-semibold text-[#cbb8de] sm:text-sm">下次 +1,000 燈泡倒數</div>
                  <div className="mt-1 flex items-center gap-1.5 font-mono-num text-2xl font-bold text-emerald-300">
                    <Clock className="h-5 w-5 shrink-0" />
                    <span>{secondsToNextTick}s</span>
                  </div>
                </div>
              </div>

              {/* Pity Progress Bar */}
              <div className="rounded-xl border border-white/10 bg-[#150b24] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base">
                  <span className="font-bold text-[#fff3df]">
                    限定金色保底進度（第 100 抽必出金色服裝）
                  </span>
                  <span className="font-mono-num text-xs font-bold text-[#ffd873] sm:text-sm">
                    距離必得限定金還差 {PITY_LIMIT - saveData.pity} 抽
                  </span>
                </div>
                <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#e59b32] to-[#ffe07d] transition-all duration-300"
                    style={{ width: `${Math.min(100, saveData.pity)}%` }}
                  />
                </div>
              </div>

              {/* Rarity Breakdown & Duplicate Conversion */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#150b24] p-5">
                  <h3 className="text-base font-bold text-[#fff3df]">抽獎機率分配與統計（10% 服裝 · 90% 補給）</h3>
                  <div className="mt-3.5 space-y-2.5 text-sm">
                    {(
                      [
                        {
                          key: 'gold' as Rarity,
                          rateLabel: '服裝 0.5%（第 100 抽必出）',
                          count: saveData.goldCount,
                          owned: OUTFITS.filter((o) => o.rarity === 'gold' && (saveData.collection[o.id] ?? 0) > 0).length,
                          total: 5,
                        },
                        {
                          key: 'purple' as Rarity,
                          rateLabel: '服裝 2.0%',
                          count: saveData.purpleCount,
                          owned: OUTFITS.filter((o) => o.rarity === 'purple' && (saveData.collection[o.id] ?? 0) > 0).length,
                          total: 10,
                        },
                        {
                          key: 'blue' as Rarity,
                          rateLabel: '服裝 3.5%',
                          count: saveData.blueCount,
                          owned: OUTFITS.filter((o) => o.rarity === 'blue' && (saveData.collection[o.id] ?? 0) > 0).length,
                          total: 10,
                        },
                        {
                          key: 'common' as Rarity,
                          rateLabel: '服裝 4.0%',
                          count: saveData.commonCount,
                          owned: OUTFITS.filter((o) => o.rarity === 'common' && (saveData.collection[o.id] ?? 0) > 0).length,
                          total: 5,
                        },
                      ]
                    ).map((row) => {
                      const cfg = RARITY_CONFIG[row.key];
                      const isGold = row.key === 'gold';
                      return (
                        <div
                          key={row.key}
                          className={`relative flex items-center justify-between overflow-hidden rounded-xl border px-3.5 py-2.5 ${
                            cfg.borderClass
                          } ${isGold ? 'animate-gold-card-shimmer' : ''}`}
                          style={{ background: cfg.rowGradient }}
                        >
                          {isGold && <GoldSparkleLayer />}
                          <div className="relative z-10">
                            <span className={`font-extrabold ${cfg.badgeTextClass}`}>
                              {cfg.label}
                            </span>
                            <span className={`ml-2 font-mono-num text-xs sm:text-[13px] ${cfg.subTextClass}`}>
                              {row.rateLabel}
                            </span>
                          </div>
                          <div className={`relative z-10 font-mono-num text-xs font-bold sm:text-[13px] ${cfg.titleTextClass}`}>
                            圖鑑 {row.owned}/{row.total} · 抽中 {row.count} 次
                          </div>
                        </div>
                      );
                    })}
                    <div className="flex items-center justify-between rounded-xl border border-emerald-400/25 bg-emerald-950/35 px-3.5 py-2.5 text-xs sm:text-sm">
                      <span className="font-bold text-emerald-300">補給珍寶（10~1,000 燈泡與 7 種食物）</span>
                      <span className="font-mono-num text-[#f2e8fa]">
                        機率 90.0% · 已抽中 {saveData.supplyPullCount} 次
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#150b24] p-5">
                  <h3 className="text-base font-bold text-[#fff3df]">重複抽中服裝直接售出機制</h3>
                  <p className="mt-1 text-xs leading-snug text-[#cbb8de] sm:text-sm">
                    再次抽獎獲得已擁有的服裝時，不會重複堆疊庫存，系統將直接售出並立即獲得 {DUPLICATE_OUTFIT_SELL_BULBS.toLocaleString()} 燈泡；於商店街已擁有的服裝亦不可重複購買。
                  </p>
                  <div className="mt-3.5 space-y-2.5 text-xs sm:text-sm">
                    {(['gold', 'purple', 'blue', 'common'] as Rarity[]).map((r) => {
                      const cfg = RARITY_CONFIG[r];
                      const isGold = r === 'gold';
                      return (
                        <div
                          key={r}
                          className={`relative flex items-center justify-between overflow-hidden rounded-xl border px-3.5 py-2.5 ${
                            cfg.borderClass
                          } ${isGold ? 'animate-gold-card-shimmer' : ''}`}
                          style={{ background: cfg.rowGradient }}
                        >
                          {isGold && <GoldSparkleLayer />}
                          <span className={`relative z-10 font-extrabold ${cfg.badgeTextClass}`}>
                            {cfg.label}重複
                          </span>
                          <span className={`relative z-10 font-mono-num font-bold ${cfg.titleTextClass}`}>
                            直接售出 · +{DUPLICATE_OUTFIT_SELL_BULBS.toLocaleString()} 燈泡
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAB 3: HISTORY ==================== */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold leading-tight text-[#fff3df]">最近抽取紀錄</h3>
                  <p className="text-xs leading-snug text-[#cbb8de] sm:text-sm">
                    顯示最近 120 次抽取明細；清除歷史列表不會影響圖鑑收藏與累計統計。
                  </p>
                </div>
                <button
                  onClick={onClearHistory}
                  disabled={saveData.history.length === 0}
                  className="flex min-h-10 items-center gap-1.5 rounded-xl border border-rose-400/35 bg-rose-500/15 px-4 py-2 text-xs font-bold text-rose-200 transition-colors hover:bg-rose-500/25 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>清除歷史列表</span>
                </button>
              </div>

              {saveData.history.length === 0 ? (
                <div className="rounded-xl border border-white/10 bg-[#150b24] py-14 text-center text-base text-[#bba6cf]">
                  目前尚無抽取紀錄，回到主畫面試試「抽一次」或「抽十次」吧！
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="hidden grid-cols-12 items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-xs font-bold text-[#d7c2e8] sm:grid sm:text-sm">
                    <span className="col-span-1">抽次</span>
                    <span className="col-span-1">類型</span>
                    <span className="col-span-4">獎品內容</span>
                    <span className="col-span-2">稀有度</span>
                    <span className="col-span-4 text-right">備註與轉換</span>
                  </div>
                  {saveData.history.map((entry) => {
                    const cfg = RARITY_CONFIG[entry.rarity];
                    const isGold = entry.rarity === 'gold';
                    const kindLabel =
                      entry.kind === 'outfit'
                        ? '服裝'
                        : entry.kind === 'food'
                          ? '食物'
                          : '燈泡';
                    const noteText =
                      entry.kind === 'outfit'
                        ? entry.isNew
                          ? entry.isPityGold
                            ? '新獲得（100抽保底）'
                            : '新獲得'
                          : entry.convertedThreads > 0
                            ? `重複轉換 +${entry.convertedBulbs} 燈泡 / +${entry.convertedThreads} 織線`
                            : `重複直接售出 +${entry.convertedBulbs.toLocaleString()} 燈泡`
                        : entry.kind === 'food'
                          ? '已放入食物倉庫'
                          : '已計入總燈泡';

                    return (
                      <div
                        key={entry.id}
                        className={`relative grid grid-cols-12 items-center gap-2 overflow-hidden rounded-xl border px-4 py-2.5 text-sm ${
                          cfg.borderClass
                        } ${isGold ? 'animate-gold-card-shimmer' : ''}`}
                        style={{ background: cfg.rowGradient }}
                      >
                        {isGold && <GoldSparkleLayer />}
                        <span className={`relative z-10 col-span-2 font-mono-num font-bold sm:col-span-1 ${cfg.badgeTextClass}`}>
                          #{entry.pullIndex}
                        </span>
                        <span className={`relative z-10 col-span-2 text-xs font-bold sm:col-span-1 sm:text-sm ${cfg.subTextClass}`}>
                          {kindLabel}
                        </span>
                        <span className={`relative z-10 col-span-8 truncate font-extrabold sm:col-span-4 ${cfg.titleTextClass}`}>
                          {entry.title}
                        </span>
                        <span className={`relative z-10 col-span-4 font-extrabold sm:col-span-2 ${cfg.badgeTextClass}`}>
                          {cfg.shortLabel}
                        </span>
                        <span className={`relative z-10 col-span-8 text-right font-mono-num text-xs font-bold sm:col-span-4 sm:text-sm ${cfg.subTextClass}`}>
                          {noteText}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
