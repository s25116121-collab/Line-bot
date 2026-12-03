import React, { useEffect, useMemo, useState } from 'react';
import { Check, Shirt, X } from 'lucide-react';
import {
  ALL_COLLECTIBLE_OUTFITS,
  DEFAULT_OUTFIT,
  OUTFIT_MAP,
  OutfitItem,
  RARITY_CONFIG,
  Rarity,
} from '../data/outfits';
import { GameSaveData } from '../utils/storage';
import {
  CharacterAnimMode,
  CharacterView,
  ChibiCharacterCanvas,
} from './ChibiCharacterCanvas';
import { GoldSparkleLayer } from './GoldSparkleLayer';

interface OwnedWardrobeModalProps {
  isOpen: boolean;
  saveData: GameSaveData;
  onEquipOutfit: (outfitId: string) => void;
  onClose: () => void;
}

export const OwnedWardrobeModal: React.FC<OwnedWardrobeModalProps> = ({
  isOpen,
  saveData,
  onEquipOutfit,
  onClose,
}) => {
  const ownedOutfits = useMemo(() => {
    const unlocked = ALL_COLLECTIBLE_OUTFITS.filter(
      (o) => (saveData.collection[o.id] ?? 0) > 0
    );
    return [DEFAULT_OUTFIT, ...unlocked];
  }, [saveData.collection]);

  const [rarityFilter, setRarityFilter] = useState<'all' | 'shop' | Rarity>('all');
  const [selectedOutfitId, setSelectedOutfitId] = useState<string>(
    saveData.equippedOutfitId || DEFAULT_OUTFIT.id
  );
  const [previewView, setPreviewView] = useState<CharacterView>('front');
  const [previewAnim, setPreviewAnim] = useState<CharacterAnimMode>('idle');

  // Keep selection synced when modal opens or equipped outfit changes
  useEffect(() => {
    if (isOpen) {
      setSelectedOutfitId(saveData.equippedOutfitId || DEFAULT_OUTFIT.id);
    }
  }, [isOpen, saveData.equippedOutfitId]);

  const filteredOwnedOutfits = useMemo(() => {
    if (rarityFilter === 'all') return ownedOutfits;
    if (rarityFilter === 'shop') {
      return ownedOutfits.filter((o) => o.isShopExclusive);
    }
    return ownedOutfits.filter((o) => !o.isDefault && o.rarity === rarityFilter);
  }, [ownedOutfits, rarityFilter]);

  if (!isOpen) return null;

  const selectedOutfit: OutfitItem =
    ownedOutfits.find((o) => o.id === selectedOutfitId) ??
    OUTFIT_MAP[saveData.equippedOutfitId] ??
    DEFAULT_OUTFIT;
  const selectedOwnedCount = selectedOutfit.isDefault
    ? 1
    : saveData.collection[selectedOutfit.id] ?? 0;
  const isSelectedEquipped = saveData.equippedOutfitId === selectedOutfit.id;
  const selectedCfg = RARITY_CONFIG[selectedOutfit.rarity];

  const countByFilter = {
    all: ownedOutfits.length,
    shop: ownedOutfits.filter((o) => o.isShopExclusive).length,
    gold: ownedOutfits.filter((o) => !o.isDefault && o.rarity === 'gold').length,
    purple: ownedOutfits.filter((o) => !o.isDefault && o.rarity === 'purple').length,
    blue: ownedOutfits.filter((o) => !o.isDefault && o.rarity === 'blue').length,
    common: ownedOutfits.filter((o) => !o.isDefault && o.rarity === 'common').length,
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10071c]/82 p-3 backdrop-blur-md sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="角色衣櫃（僅顯示已擁有服裝）"
    >
      <div className="flex h-[90%] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#d6ab6d]/40 bg-[#1e1130] shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#170c26] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#f5c451]/40 bg-[#2c1944]">
              <Shirt className="h-4 w-4 text-[#ffd873]" />
            </div>
            <div>
              <h2 className="font-serif-tc text-xl font-bold leading-tight text-[#fff2dc] sm:text-2xl">
                角色衣櫃
              </h2>
              <p className="font-mono-num text-xs leading-tight text-[#cbb8de] sm:text-sm">
                僅顯示已擁有服裝 · 共 {ownedOutfits.length} 套 · 全場景即時同步
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#f4e6ff] transition-colors hover:bg-white/15"
            aria-label="關閉角色衣櫃"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="custom-scroll flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Live Character Preview & Equip */}
            <div className="flex flex-col rounded-xl border border-white/10 bg-[#150b24] p-5 lg:col-span-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <span className={`font-bold ${selectedCfg.textClass}`}>
                      {selectedOutfit.isDefault ? '預設原裝' : selectedCfg.label}
                    </span>
                    <span className="text-white/30">·</span>
                    <span className="font-mono-num text-[#cbb8de]">
                      #{selectedOutfit.number}
                    </span>
                    <span className="text-white/30">·</span>
                    <span className="text-[#cbb8de]">{selectedOutfit.styleTag}</span>
                  </div>
                  <h3 className="mt-1 font-serif-tc text-2xl font-bold text-[#fff4e3]">
                    {selectedOutfit.name}
                  </h3>
                </div>
                <span className="font-mono-num text-xs font-bold text-[#e9d1a0] sm:text-sm">
                  {selectedOutfit.isDefault ? '永久持有' : `持有 ×${selectedOwnedCount}`}
                </span>
              </div>

              <div
                className={`relative mt-4 flex flex-col items-center justify-center overflow-hidden rounded-xl border py-3 ${selectedCfg.borderClass} ${
                  selectedOutfit.rarity === 'gold' ? 'animate-gold-card-shimmer' : ''
                }`}
                style={{
                  background: selectedCfg.cardGradient,
                  boxShadow:
                    selectedOutfit.rarity === 'gold' ? undefined : selectedCfg.glowShadow,
                }}
              >
                {selectedOutfit.rarity === 'gold' && <GoldSparkleLayer intense />}
                <div className="relative z-10 flex w-full flex-col items-center">
                  <ChibiCharacterCanvas
                    outfit={selectedOutfit}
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
                          type="button"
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
                          { id: 'walk', label: '踏步' },
                          { id: 'cheer', label: '雀躍' },
                          { id: 'dance_bounce', label: '舞步一' },
                          { id: 'dance_wave', label: '舞步二' },
                          { id: 'dance_clap', label: '舞步三' },
                        ] as { id: CharacterAnimMode; label: string }[]
                      ).map((a) => (
                        <button
                          key={a.id}
                          type="button"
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

              <dl className="mt-3.5 space-y-1.5 text-xs leading-snug sm:text-sm">
                <div className="flex gap-2">
                  <dt className="w-12 shrink-0 font-bold text-[#e7bd74]">主色</dt>
                  <dd className="text-[#e7dcf2]">{selectedOutfit.spec.mainColor}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-12 shrink-0 font-bold text-[#e7bd74]">裙裝</dt>
                  <dd className="text-[#e7dcf2]">{selectedOutfit.spec.dress}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-12 shrink-0 font-bold text-[#e7bd74]">帽子</dt>
                  <dd className="text-[#e7dcf2]">{selectedOutfit.spec.hat}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-12 shrink-0 font-bold text-[#e7bd74]">配件</dt>
                  <dd className="text-[#e7dcf2]">{selectedOutfit.spec.accessory}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-12 shrink-0 font-bold text-[#e7bd74]">鞋襪</dt>
                  <dd className="text-[#e7dcf2]">{selectedOutfit.spec.footwear}</dd>
                </div>
              </dl>

              <div className="mt-5 pt-2">
                <button
                  type="button"
                  onClick={() => onEquipOutfit(selectedOutfit.id)}
                  disabled={isSelectedEquipped}
                  className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition-all ${
                    isSelectedEquipped
                      ? 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-200 cursor-default'
                      : 'bg-gradient-to-b from-[#ffd977] to-[#eb9e2e] text-[#2e1809] shadow-md hover:brightness-105'
                  }`}
                >
                  {isSelectedEquipped ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>角色目前正穿戴此服裝</span>
                    </>
                  ) : (
                    <>
                      <Shirt className="h-4 w-4" />
                      <span>立即穿戴（主畫面與海灘同步）</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right: Owned Outfits Grid */}
            <div className="flex flex-col lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center gap-1 rounded-xl bg-white/5 p-1">
                {(
                  [
                    { id: 'all', label: `全部已擁有 ${countByFilter.all}` },
                    { id: 'shop', label: `聖誕預售 ${countByFilter.shop}` },
                    { id: 'gold', label: `金色 ${countByFilter.gold}` },
                    { id: 'purple', label: `紫色 ${countByFilter.purple}` },
                    { id: 'blue', label: `藍色 ${countByFilter.blue}` },
                    { id: 'common', label: `一般 ${countByFilter.common}` },
                  ] as { id: 'all' | 'shop' | Rarity; label: string }[]
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setRarityFilter(f.id)}
                    className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                      rarityFilter === f.id
                        ? 'bg-[#f4c062] text-[#2b1708]'
                        : 'text-[#d8c7ea] hover:bg-white/10'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {filteredOwnedOutfits.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-white/10 bg-[#150b24] p-10 text-center">
                  <Shirt className="h-10 w-10 text-white/30" />
                  <p className="mt-2.5 text-base font-bold leading-snug text-[#e2d4f0]">
                    此分類目前尚未擁有任何服裝
                  </p>
                  <p className="text-sm leading-snug text-[#b5a2cb]">
                    可於主畫面抽獎或前往商店街預購服裝，解鎖後將同步顯示於此衣櫃！
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {filteredOwnedOutfits.map((item) => {
                    const count = item.isDefault ? 1 : saveData.collection[item.id] ?? 0;
                    const equipped = saveData.equippedOutfitId === item.id;
                    const selected = selectedOutfit.id === item.id;
                    const cfg = RARITY_CONFIG[item.rarity];
                    const isGold = item.rarity === 'gold';

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedOutfitId(item.id)}
                        className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border p-3 text-left transition-all hover:brightness-105 ${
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
                            {item.isDefault
                              ? '預設'
                              : item.isShopExclusive
                                ? '聖誕預售'
                                : cfg.shortLabel}{' '}
                            · #{item.number}
                          </span>
                          {equipped ? (
                            <span
                              className={`font-extrabold ${
                                isGold ? 'text-[#14532d]' : 'text-emerald-300'
                              }`}
                            >
                              穿戴中
                            </span>
                          ) : (
                            <span
                              className={`font-mono-num font-bold ${
                                isGold ? 'text-[#3d1b02]' : 'text-[#ffe6a3]'
                              }`}
                            >
                              {item.isDefault ? '原裝' : `×${count}`}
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
                            <div className={`truncate text-xs font-medium ${cfg.subTextClass}`}>
                              {item.styleTag}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
