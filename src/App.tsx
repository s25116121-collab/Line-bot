import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Coins,
  Disc3,
  Gamepad2,
  Heart,
  Music,
  Palmtree,
  Power,
  PowerOff,
  RotateCcw,
  Shirt,
  ShoppingBag,
  SlidersHorizontal,
  Utensils,
} from 'lucide-react';
import { BeachScene } from './components/BeachScene';
import { BgmSettingsModal } from './components/BgmSettingsModal';
import { CharacterAnimMode, ChibiCharacterCanvas } from './components/ChibiCharacterCanvas';
import { DiaryModal } from './components/DiaryModal';
import { FlyingWitchReminder } from './components/FlyingWitchReminder';
import { FruitSliceGame } from './components/FruitSliceGame';
import { GachaResultModal } from './components/GachaResultModal';
import { MenuModal, MenuTab } from './components/MenuModal';
import { MistboundBackdrop } from './components/MistboundBackdrop';
import { OrangeCatCanvas, CatActionMode } from './components/OrangeCatCanvas';
import { OwnedWardrobeModal } from './components/OwnedWardrobeModal';
import { PetSuppliesStage } from './components/PetSuppliesStage';
import { PlayTimeBadge, RestReminderOverlay } from './components/RestReminderSystem';
import { SongMenuModal } from './components/SongMenuModal';
import { TaiwanTimeBadge } from './components/TaiwanTimeBadge';
import { WelcomeModal } from './components/WelcomeModal';
import { WindowsScreen } from './components/WindowsScreen';
import { WitchSelfieBoard } from './components/WitchSelfieBoard';
import { FOOD_ITEMS, FoodId } from './data/foods';
import { PET_SUPPLY_MAP, PetSupplyId } from './data/petSupplies';
import {
  DEFAULT_OUTFIT,
  OUTFIT_MAP,
  Rarity,
  SHOP_OUTFITS,
} from './data/outfits';
import { soundEngine } from './utils/sound';
import {
  BULBS_PER_MINUTE,
  buyPetSupply,
  buyShopOutfit,
  CAT_ACTION_DURATION_MS,
  createInitialState,
  DANCE_ACTION_DURATION_MS,
  DIARY_INTERVAL_MS,
  feedWitchAllToFull,
  feedWitchWithFood,
  GACHA_ANIMATION_DURATION_MS,
  GameSaveData,
  GameScene,
  GOLD_OUTFIT_FLASH_DELAY_MS,
  MAX_SATIETY,
  MINUTE_MS,
  performGachaPull,
  PITY_LIMIT,
  PLAY_TIME_LIMIT_SECONDS,
  PullResultItem,
  recordDiaryBeachPhoto,
  recordFruitGameScoreAndBulbs,
  resetPlayTimeSeconds,
  resetSaveToInitial,
  SATIETY_DECAY_PER_MINUTE,
  SATIETY_RECOVER_THRESHOLD,
  saveState,
  SELL_OUTFIT_PRICE,
  sellOwnedOutfit,
  setEndingPhase,
  setTvPoweredOn,
  SHOP_OUTFIT_PRICE,
  SINGLE_COST,
  TEN_COST,
  tickDiarySecond,
  toggleCollarEquipped,
  updateFruitGameHighScore,
} from './utils/storage';

const LightbulbIcon: React.FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="bulbGlow" cx="45%" cy="38%" r="55%">
        <stop offset="0%" stopColor="#fffde0" />
        <stop offset="48%" stopColor="#ffe15c" />
        <stop offset="100%" stopColor="#eb9b21" />
      </radialGradient>
    </defs>
    {/* Subtle outer aura */}
    <circle cx="24" cy="19" r="17" fill="#ffe169" opacity="0.22" />
    {/* Bulb glass */}
    <path
      d="M24,5 C15.8,5 9.5,11.2 9.5,19 C9.5,24.4 12.6,28.8 16.2,32.2 C17.3,33.3 18,34.8 18,36.5 L30,36.5 C30,34.8 30.7,33.3 31.8,32.2 C35.4,28.8 38.5,24.4 38.5,19 C38.5,11.2 32.2,5 24,5 Z"
      fill="url(#bulbGlow)"
      stroke="#4a2b13"
      strokeWidth="2.4"
    />
    {/* Filament */}
    <path
      d="M20,25 L20,19 L22.5,21.5 L24,18 L25.5,21.5 L28,19 L28,25"
      fill="none"
      stroke="#fffdf2"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Glass shine */}
    <ellipse
      cx="17.5"
      cy="14"
      rx="3.2"
      ry="5.5"
      transform="rotate(-24 17.5 14)"
      fill="#ffffff"
      opacity="0.65"
    />
    {/* Screw base */}
    <rect x="18" y="36" width="12" height="4.5" rx="2" fill="#8b96a8" stroke="#3b2618" strokeWidth="1.8" />
    <rect x="19" y="40.5" width="10" height="3.5" rx="1.8" fill="#6b7585" stroke="#3b2618" strokeWidth="1.8" />
    <path d="M21.5,44 L26.5,44 L25,46 L23,46 Z" fill="#464d59" />
  </svg>
);

interface OrnatePullButtonProps {
  title: string;
  cost: number;
  variant: 'single' | 'ten';
  disabled: boolean;
  onClick: () => void;
}

const OrnatePullButton: React.FC<OrnatePullButtonProps> = ({
  title,
  cost,
  variant,
  disabled,
  onClick,
}) => {
  const isTen = variant === 'ten';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`group relative flex h-[88px] w-[180px] flex-col items-center justify-center transition-transform duration-150 sm:h-[98px] sm:w-[208px] xl:w-[220px] ${
        disabled
          ? 'cursor-not-allowed opacity-50 grayscale-[35%]'
          : 'cursor-pointer hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0.5 active:scale-[0.98]'
      }`}
    >
      {/* Ornate Scalloped Plaque SVG Frame matching mockup */}
      <svg
        viewBox="0 0 220 96"
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_8px_18px_rgba(20,8,34,0.65)]"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`btnGrad-${variant}`} x1="0" y1="0" x2="0" y2="1">
            {isTen ? (
              <>
                <stop offset="0%" stopColor="#ffe587" />
                <stop offset="52%" stopColor="#f8bc48" />
                <stop offset="100%" stopColor="#e59326" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#fae5ce" />
                <stop offset="55%" stopColor="#f0cfb0" />
                <stop offset="100%" stopColor="#ddb38b" />
              </>
            )}
          </linearGradient>
        </defs>
        {/* Outer Scalloped Plaque */}
        <path
          d="M28,12 L94,12 L110,3 L126,12 L192,12 C194,20 202,26 212,26 L212,70 C202,70 194,76 192,84 L122,84 L110,91 L98,84 L28,84 C26,76 18,70 8,70 L8,26 C18,26 26,20 28,12 Z"
          fill={`url(#btnGrad-${variant})`}
          stroke={isTen ? '#fff0a6' : '#a87c54'}
          strokeWidth="3.5"
        />
        {/* Inner Hairline Frame */}
        <path
          d="M32,17 L96,17 L110,9 L124,17 L188,17 C190,23 197,29 206,30 L206,66 C197,67 190,73 188,79 L120,79 L110,85 L100,79 L32,79 C30,73 23,67 14,66 L14,30 C23,29 30,23 32,17 Z"
          fill="none"
          stroke={isTen ? '#b56c18' : '#c49870'}
          strokeWidth="1.5"
          opacity="0.7"
        />
      </svg>

      {/* Button Text & Cost Inset */}
      <span className="relative z-10 text-xl font-extrabold tracking-wide text-[#3b2112] sm:text-2xl">
        {title}
      </span>
      <span
        className={`relative z-10 mt-1 flex items-center gap-1.5 rounded-full px-4.5 py-0.5 font-mono-num text-base font-bold shadow-inner sm:text-lg ${
          isTen
            ? 'bg-[#b36a19]/45 text-[#361d09]'
            : 'bg-[#7d5a42]/28 text-[#3b2112]'
        }`}
      >
        <LightbulbIcon className="h-5 w-5" />
        <span>{cost}</span>
      </span>
    </button>
  );
};

export default function App() {
  const [saveData, setSaveData] = useState<GameSaveData>(() => resetSaveToInitial());
  const [offlineBanner] = useState<string | null>(null);
  const [autoResetNotice, setAutoResetNotice] = useState<'visible' | 'fading' | 'hidden'>('visible');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const [isPulling, setIsPulling] = useState(false);
  const [pullGlowRarity, setPullGlowRarity] = useState<Rarity | null>(null);
  const [pullHasGoldOutfit, setPullHasGoldOutfit] = useState(false);
  const [pullAnimKey, setPullAnimKey] = useState(0);
  const [pullResults, setPullResults] = useState<PullResultItem[] | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTab, setMenuTab] = useState<MenuTab>('food');
  const [wardrobeOpen, setWardrobeOpen] = useState(false);
  const [bgmSettingsOpen, setBgmSettingsOpen] = useState(false);
  const [reactionNonce, setReactionNonce] = useState(0);
  const [secondsToNextTick, setSecondsToNextTick] = useState<number>(60);
  const [secondsToNextSatietyTick, setSecondsToNextSatietyTick] = useState<number>(60);
  const [isDancing, setIsDancing] = useState(false);
  const [activeDanceMode, setActiveDanceMode] = useState<
    'dance_bounce' | 'dance_wave' | 'dance_clap' | null
  >(null);
  const [isDanceLocked, setIsDanceLocked] = useState(false);
  const [isResetAnimating, setIsResetAnimating] = useState(false);
  const [isHappyNoReaction, setIsHappyNoReaction] = useState(false);
  const [witchDialogue, setWitchDialogue] = useState<string | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [isGameClosed, setIsGameClosed] = useState(false);
  const [farewellState, setFarewellState] = useState<'initial' | 'comforted' | 'goodbye'>('initial');
  const [foodBtnWidth, setFoodBtnWidth] = useState<number>(224);
  const [isCatPetted, setIsCatPetted] = useState(false);
  const [catPetNonce, setCatPetNonce] = useState(0);
  const [activeCatAction, setActiveCatAction] = useState<CatActionMode | null>(null);
  const [catActionNonce, setCatActionNonce] = useState(0);
  const [isMiniGameOpen, setIsMiniGameOpen] = useState(false);
  const [diaryOpen, setDiaryOpen] = useState(false);
  const [songMenuOpen, setSongMenuOpen] = useState(false);
  const [tvPowerState, setTvPowerState] = useState<'on' | 'turning_off' | 'off' | 'turning_on'>('off');
  const [isBeachPhotoMode, setIsBeachPhotoMode] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);
  const [deepCloseConfirmOpen, setDeepCloseConfirmOpen] = useState(false);
  const [restDimVisible, setRestDimVisible] = useState(false);
  const [restDimKey, setRestDimKey] = useState(0);
  const [secondsToNextDiary, setSecondsToNextDiary] = useState<number>(
    Math.round(DIARY_INTERVAL_MS / 1000)
  );

  const saveRef = useRef(saveData);
  saveRef.current = saveData;
  const tvPowerStateRef = useRef(tvPowerState);
  tvPowerStateRef.current = tvPowerState;
  const isGameClosedRef = useRef(isGameClosed);
  isGameClosedRef.current = isGameClosed;
  const showWelcomeModalRef = useRef(showWelcomeModal);
  showWelcomeModalRef.current = showWelcomeModal;
  const diaryPersistTickRef = useRef(0);
  const foodBtnRef = useRef<HTMLButtonElement | null>(null);
  const danceTimerRef = useRef<number | null>(null);
  const danceActionTimerRef = useRef<number | null>(null);
  const dialogueTimerRef = useRef<number | null>(null);
  const resetAnimTimerRef = useRef<number | null>(null);
  const happyTimerRef = useRef<number | null>(null);
  const pullTimerRef = useRef<number | null>(null);
  const goldDingTimerRef = useRef<number | null>(null);
  const catPetTimerRef = useRef<number | null>(null);
  const catActionTimerRef = useRef<number | null>(null);
  const restDimTimerRef = useRef<number | null>(null);
  const tvPowerTimerRef = useRef<number | null>(null);

  // Sync saved BGM settings into SoundEngine & unlock BGM on first user gesture
  useEffect(() => {
    soundEngine.setBgmVolume(saveData.bgmVolume);
    soundEngine.setBgmMuted(saveData.bgmMuted);
  }, [saveData.bgmVolume, saveData.bgmMuted]);

  useEffect(() => {
    if (tvPowerStateRef.current === 'off') {
      soundEngine.setTvPowerAudioMuted(true);
    }
    const unlockBgm = () => {
      if (
        tvPowerStateRef.current !== 'off' &&
        saveRef.current.endingPhase !== 'congrats_locked' &&
        !saveRef.current.bgmMuted &&
        saveRef.current.bgmVolume > 0
      ) {
        soundEngine.startBgm();
      }
      window.removeEventListener('pointerdown', unlockBgm);
      window.removeEventListener('keydown', unlockBgm);
    };
    window.addEventListener('pointerdown', unlockBgm, { passive: true });
    window.addEventListener('keydown', unlockBgm);
    return () => {
      window.removeEventListener('pointerdown', unlockBgm);
      window.removeEventListener('keydown', unlockBgm);
      if (restDimTimerRef.current) window.clearTimeout(restDimTimerRef.current);
      if (tvPowerTimerRef.current) window.clearTimeout(tvPowerTimerRef.current);
      soundEngine.stopBgm();
    };
  }, []);

  // Sync square selfie bulletin board width to Food Warehouse button width
  useEffect(() => {
    if (isGameClosed || saveData.currentScene !== 'main') return;
    const el = foodBtnRef.current;
    if (!el) return;
    const syncWidth = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      if (w >= 140) setFoodBtnWidth(w);
    };
    syncWidth();
    const observer = new ResizeObserver(syncWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isGameClosed, saveData.currentScene]);

  // Show auto-reset small reminder popup on game reopen/refresh, then fade away
  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setAutoResetNotice('fading');
    }, 3100);
    const hideTimer = window.setTimeout(() => {
      setAutoResetNotice('hidden');
    }, 3650);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  // Real-time 60-second bulb generator, 60-second satiety decay (-1/min), and 10-minute diary tracker
  useEffect(() => {
    const handleFlushBeforeUnload = () => {
      saveState(saveRef.current);
    };
    window.addEventListener('beforeunload', handleFlushBeforeUnload);

    const interval = window.setInterval(() => {
      const now = Date.now();
      const current = saveRef.current;
      if (current.endingPhase !== 'none' || tvPowerStateRef.current === 'off') return;
      let nextState = current;
      let shouldPersist = false;
      let stateUpdated = false;

      const elapsedBulbs = Math.max(0, now - current.lastTick);
      const completeBulbMins = Math.floor(elapsedBulbs / MINUTE_MS);

      if (completeBulbMins > 0) {
        const added = completeBulbMins * BULBS_PER_MINUTE;
        nextState = {
          ...nextState,
          bulbs: nextState.bulbs + added,
          lastTick: nextState.lastTick + completeBulbMins * MINUTE_MS,
        };
        shouldPersist = true;
        stateUpdated = true;
        setStatusNotice(`定時補充 +${added.toLocaleString()} 燈泡`);
        window.setTimeout(() => setStatusNotice(null), 3200);
      }

      const elapsedSatiety = Math.max(0, now - current.lastSatietyTick);
      const completeSatietyMins = Math.floor(elapsedSatiety / MINUTE_MS);

      if (completeSatietyMins > 0) {
        const deducted = completeSatietyMins * SATIETY_DECAY_PER_MINUTE;
        const newSatiety = Math.max(0, nextState.satiety - deducted);
        const becameStarving = newSatiety === 0;
        nextState = {
          ...nextState,
          satiety: newSatiety,
          isStarving: nextState.isStarving ? newSatiety < SATIETY_RECOVER_THRESHOLD : becameStarving,
          lastSatietyTick: nextState.lastSatietyTick + completeSatietyMins * MINUTE_MS,
        };
        shouldPersist = true;
        stateUpdated = true;
      }

      if (!isGameClosedRef.current && !showWelcomeModalRef.current) {
        const diaryTick = tickDiarySecond(nextState, now);
        nextState = diaryTick.nextState;
        stateUpdated = true;
        diaryPersistTickRef.current += 1;

        if (diaryTick.createdEntry) {
          shouldPersist = true;
          setStatusNotice(`已自動寫入第 ${diaryTick.createdEntry.entryNumber} 篇魔法日記！`);
          window.setTimeout(() => setStatusNotice(null), 3400);
        } else if (diaryPersistTickRef.current % 10 === 0) {
          shouldPersist = true;
        }

        // Increment universal play time (up to 5 minutes) across all active scenes
        if ((nextState.playTimeSeconds ?? 0) < PLAY_TIME_LIMIT_SECONDS) {
          const nextPlaySeconds = Math.min(
            PLAY_TIME_LIMIT_SECONDS,
            (nextState.playTimeSeconds ?? 0) + 1
          );
          nextState = {
            ...nextState,
            playTimeSeconds: nextPlaySeconds,
          };
          if (nextPlaySeconds >= PLAY_TIME_LIMIT_SECONDS) {
            shouldPersist = true;
          }
        }
      }

      if (shouldPersist) {
        saveState(nextState);
      }
      if (stateUpdated) {
        setSaveData(nextState);
      }

      const remBulbMs = MINUTE_MS - ((now - nextState.lastTick) % MINUTE_MS);
      setSecondsToNextTick(Math.max(1, Math.ceil(remBulbMs / 1000)));

      const remSatietyMs = MINUTE_MS - ((now - nextState.lastSatietyTick) % MINUTE_MS);
      setSecondsToNextSatietyTick(Math.max(1, Math.ceil(remSatietyMs / 1000)));

      const periodStart = nextState.diaryTracker?.periodStartTime ?? now;
      const remDiaryMs = DIARY_INTERVAL_MS - (Math.max(0, now - periodStart) % DIARY_INTERVAL_MS);
      setSecondsToNextDiary(Math.max(1, Math.ceil(remDiaryMs / 1000)));
    }, 1000);

    return () => {
      window.removeEventListener('beforeunload', handleFlushBeforeUnload);
      window.clearInterval(interval);
    };
  }, []);

  const equippedOutfit = useMemo(
    () => OUTFIT_MAP[saveData.equippedOutfitId] ?? DEFAULT_OUTFIT,
    [saveData.equippedOutfitId]
  );

  const ownedShopOutfitsCount = useMemo(
    () =>
      SHOP_OUTFITS.filter((o) => (saveData.collection[o.id] ?? 0) > 0).length,
    [saveData.collection]
  );

  const totalFoodCount = useMemo(
    () => FOOD_ITEMS.reduce((sum, f) => sum + (saveData.foodInventory[f.id] ?? 0), 0),
    [saveData.foodInventory]
  );

  const isCatActionLocked = activeCatAction !== null;
  const isUiLocked = isPulling || isDanceLocked || isCatActionLocked;
  const hasEquippedCollar =
    (saveData.petSupplies?.collar ?? 0) > 0 && saveData.collarEquipped;

  const handlePull = useCallback(
    (count: 1 | 10) => {
      if (isPulling || isDanceLocked || isCatActionLocked) return;
      const cost = count === 1 ? SINGLE_COST : TEN_COST;
      if (saveRef.current.bulbs < cost) {
        setStatusNotice(`燈泡不足（需 ${cost} 燈泡），每 60 秒自動補充 1,000 燈泡`);
        window.setTimeout(() => setStatusNotice(null), 3200);
        return;
      }

      soundEngine.playPullCharge();
      const outcome = performGachaPull(saveRef.current, count);
      if (!outcome) return;

      const bestRarity: Rarity = outcome.results.some((r) => r.rarity === 'gold')
        ? 'gold'
        : outcome.results.some((r) => r.rarity === 'purple')
          ? 'purple'
          : outcome.results.some((r) => r.rarity === 'blue')
            ? 'blue'
            : 'common';

      setIsPulling(true);
      setPullGlowRarity(bestRarity);
      setPullHasGoldOutfit(outcome.hasGoldOutfit);
      setPullAnimKey((k) => k + 1);
      setSaveData(outcome.nextState);

      if (pullTimerRef.current) window.clearTimeout(pullTimerRef.current);
      if (goldDingTimerRef.current) window.clearTimeout(goldDingTimerRef.current);

      if (outcome.hasGoldOutfit) {
        goldDingTimerRef.current = window.setTimeout(() => {
          soundEngine.playGoldDing();
        }, GOLD_OUTFIT_FLASH_DELAY_MS);
      }

      pullTimerRef.current = window.setTimeout(() => {
        soundEngine.playReveal(bestRarity);
        setIsPulling(false);
        setPullGlowRarity(null);
        setPullHasGoldOutfit(false);
        setPullResults(outcome.results);
        if (bestRarity === 'gold' || bestRarity === 'purple') {
          setReactionNonce((n) => n + 1);
        }
      }, GACHA_ANIMATION_DURATION_MS);
    },
    [isPulling, isDanceLocked, isCatActionLocked]
  );

  const handleTriggerRandomDance = useCallback(() => {
    if (isPulling || isDanceLocked || isCatActionLocked) return;
    const dancePool = ['dance_bounce', 'dance_wave', 'dance_clap'] as const;
    const picked = dancePool[Math.floor(Math.random() * dancePool.length)];
    const danceLabel =
      picked === 'dance_bounce'
        ? '輕快彈跳舞步'
        : picked === 'dance_wave'
          ? '星光雙手揮舞'
          : '節奏拍手舞步';

    soundEngine.playEquip();
    setActiveDanceMode(picked);
    setIsDanceLocked(true);
    setStatusNotice(`正在展示「${danceLabel}」（3 秒後恢復）`);

    if (danceActionTimerRef.current) window.clearTimeout(danceActionTimerRef.current);
    danceActionTimerRef.current = window.setTimeout(() => {
      setActiveDanceMode(null);
      setIsDanceLocked(false);
      setStatusNotice(null);
    }, DANCE_ACTION_DURATION_MS);
  }, [isPulling, isDanceLocked, isCatActionLocked]);

  const handleFeedFood = useCallback((foodId: FoodId) => {
    if (saveRef.current.satiety >= MAX_SATIETY) {
      setStatusNotice('飽足感已達 100，不可再餵食');
      window.setTimeout(() => setStatusNotice(null), 2600);
      return;
    }
    const res = feedWitchWithFood(saveRef.current, foodId);
    if (!res) return;

    soundEngine.playReveal(res.food.rarity);
    setSaveData(res.nextState);
    setWitchDialogue(res.dialogue);
    setIsDancing(true);

    if (danceTimerRef.current) window.clearTimeout(danceTimerRef.current);
    if (dialogueTimerRef.current) window.clearTimeout(dialogueTimerRef.current);

    danceTimerRef.current = window.setTimeout(() => {
      setIsDancing(false);
    }, 4200);

    dialogueTimerRef.current = window.setTimeout(() => {
      setWitchDialogue(null);
    }, 5200);

    if (res.recoveredFromStarving) {
      setStatusNotice(`飽足感已達 ${res.nextState.satiety}！小魔女恢復精神了`);
    } else {
      setStatusNotice(`餵食「${res.food.name}」飽足感 +${res.gainedSatiety}`);
    }
    window.setTimeout(() => setStatusNotice(null), 3000);
  }, []);

  const handleFeedAllFood = useCallback(() => {
    if (saveRef.current.satiety >= MAX_SATIETY) {
      setStatusNotice('飽足感已達 100，不可再餵食');
      window.setTimeout(() => setStatusNotice(null), 2600);
      return;
    }
    const res = feedWitchAllToFull(saveRef.current);
    if (!res) {
      setStatusNotice('食物倉庫目前暫無食物，請先抽取珍寶獲得食物！');
      window.setTimeout(() => setStatusNotice(null), 2800);
      return;
    }

    soundEngine.playReveal(res.highestRarity);
    setSaveData(res.nextState);
    setWitchDialogue(res.dialogue);
    setIsDancing(true);

    if (danceTimerRef.current) window.clearTimeout(danceTimerRef.current);
    if (dialogueTimerRef.current) window.clearTimeout(dialogueTimerRef.current);

    danceTimerRef.current = window.setTimeout(() => {
      setIsDancing(false);
    }, 4200);

    dialogueTimerRef.current = window.setTimeout(() => {
      setWitchDialogue(null);
    }, 5200);

    const consumedSummary = res.consumedFoods
      .map((c) => `${c.food.name}×${c.count}`)
      .join('、');
    setStatusNotice(
      res.recoveredFromStarving
        ? `一鍵餵食（${consumedSummary}），飽足感恢復至 ${res.nextState.satiety}！`
        : `一鍵餵食（${consumedSummary}），飽足感 +${res.gainedSatiety}`
    );
    window.setTimeout(() => setStatusNotice(null), 3400);
  }, []);

  const handleEquipOutfit = useCallback((outfitId: string) => {
    const target = OUTFIT_MAP[outfitId];
    if (!target) return;
    soundEngine.playEquip();
    setSaveData((prev) => {
      const next = { ...prev, equippedOutfitId: outfitId };
      saveState(next);
      return next;
    });
    setReactionNonce((n) => n + 1);
    setStatusNotice(`已換上「${target.name}」`);
    window.setTimeout(() => setStatusNotice(null), 2600);
  }, []);

  const handleBuyOutfit = useCallback((outfitId: string) => {
    if ((saveRef.current.collection[outfitId] ?? 0) > 0) {
      setStatusNotice('已擁有此服裝，不可再次購買');
      window.setTimeout(() => setStatusNotice(null), 2800);
      return;
    }
    const res = buyShopOutfit(saveRef.current, outfitId);
    if (!res) {
      setStatusNotice(`燈泡不足（需要 ${SHOP_OUTFIT_PRICE.toLocaleString()} 燈泡）`);
      window.setTimeout(() => setStatusNotice(null), 3000);
      return;
    }
    soundEngine.playGoldDing();
    setSaveData(res.nextState);
    setReactionNonce((n) => n + 1);
    setStatusNotice(
      `已預購聖誕服裝「${res.outfit.name}」（-${SHOP_OUTFIT_PRICE.toLocaleString()} 燈泡）`
    );
    window.setTimeout(() => setStatusNotice(null), 3200);
  }, []);

  const handleBuyPetSupply = useCallback((supplyId: PetSupplyId) => {
    const res = buyPetSupply(saveRef.current, supplyId);
    if (!res) {
      const targetItem = PET_SUPPLY_MAP[supplyId];
      const currentOwned = saveRef.current.petSupplies?.[supplyId] ?? 0;
      if (targetItem && currentOwned >= targetItem.maxQuantity) {
        setStatusNotice(`已擁有「${targetItem.name}」（達購買上限），不可再次購買`);
      } else {
        setStatusNotice('燈泡不足，無法購買此寵物用品');
      }
      window.setTimeout(() => setStatusNotice(null), 2800);
      return;
    }
    soundEngine.playEquip();
    setSaveData(res.nextState);
    setStatusNotice(
      `已購買「${res.item.name}」（-${res.item.price.toLocaleString()} 燈泡）`
    );
    window.setTimeout(() => setStatusNotice(null), 3000);
  }, []);

  const handleToggleCollar = useCallback(() => {
    const next = toggleCollarEquipped(saveRef.current);
    if (!next) return;
    soundEngine.playEquip();
    setSaveData(next);
    setStatusNotice(
      next.collarEquipped ? '橘貓已戴上寵物項圈！' : '橘貓已取下寵物項圈'
    );
    window.setTimeout(() => setStatusNotice(null), 2400);
  }, []);

  const handleUsePetSupply = useCallback(
    (supplyId: Exclude<PetSupplyId, 'collar'>) => {
      if (isPulling || isDanceLocked || isCatActionLocked) return;
      if ((saveRef.current.petSupplies?.[supplyId] ?? 0) <= 0) return;

      const actionMap: Record<Exclude<PetSupplyId, 'collar'>, Exclude<CatActionMode, 'idle'>> = {
        cat_food: 'eat_food',
        premium_cat_food: 'eat_premium',
        water: 'drink_water',
        mouse_toy: 'bite_mouse',
        catnip_wand: 'play_wand',
      };
      const nextAction = actionMap[supplyId];
      const supplyItem = PET_SUPPLY_MAP[supplyId];

      soundEngine.playCatActionSound(nextAction);
      setIsCatPetted(false);
      setActiveCatAction(nextAction);
      setCatActionNonce((n) => n + 1);
      setStatusNotice(`橘貓正在享用／玩耍「${supplyItem.name}」…`);

      if (catActionTimerRef.current) window.clearTimeout(catActionTimerRef.current);
      catActionTimerRef.current = window.setTimeout(() => {
        setActiveCatAction(null);
        setStatusNotice(null);
      }, CAT_ACTION_DURATION_MS);
    },
    [isPulling, isDanceLocked, isCatActionLocked]
  );

  const handlePetCat = useCallback(() => {
    if (isPulling || isDanceLocked || isCatActionLocked) return;
    soundEngine.playCatMeow();
    setIsCatPetted(true);
    setCatPetNonce((n) => n + 1);
    if (catPetTimerRef.current) window.clearTimeout(catPetTimerRef.current);
    catPetTimerRef.current = window.setTimeout(() => {
      setIsCatPetted(false);
    }, 2200);
  }, [isPulling, isDanceLocked, isCatActionLocked]);

  const handleSellOutfit = useCallback((outfitId: string) => {
    const res = sellOwnedOutfit(saveRef.current, outfitId);
    if (!res) return;
    soundEngine.playEquip();
    setSaveData(res.nextState);
    setStatusNotice(
      `已售出「${res.outfit.name}」，獲得 +${SELL_OUTFIT_PRICE.toLocaleString()} 燈泡`
    );
    window.setTimeout(() => setStatusNotice(null), 3200);
  }, []);

  const handleClearHistory = useCallback(() => {
    soundEngine.playClick();
    setSaveData((prev) => {
      const next = { ...prev, history: [] };
      saveState(next);
      return next;
    });
  }, []);

  const handleResetAll = useCallback(() => {
    soundEngine.playEquip();
    const fresh = {
      ...createInitialState(Date.now()),
      tvPoweredOn: tvPowerState === 'on' || tvPowerState === 'turning_on',
    };
    saveState(fresh);
    setSaveData(fresh);
    setPullResults(null);
    setIsPulling(false);
    setPullGlowRarity(null);
    setPullHasGoldOutfit(false);
    setResetConfirmOpen(false);
    setIsDancing(false);
    setActiveDanceMode(null);
    setIsDanceLocked(false);
    setActiveCatAction(null);
    setIsMiniGameOpen(false);
    setDiaryOpen(false);
    setSongMenuOpen(false);
    setIsBeachPhotoMode(false);
    setRestDimVisible(false);
    setIsHappyNoReaction(false);

    if (pullTimerRef.current) window.clearTimeout(pullTimerRef.current);
    if (goldDingTimerRef.current) window.clearTimeout(goldDingTimerRef.current);
    if (danceActionTimerRef.current) window.clearTimeout(danceActionTimerRef.current);
    if (catActionTimerRef.current) window.clearTimeout(catActionTimerRef.current);
    if (resetAnimTimerRef.current) window.clearTimeout(resetAnimTimerRef.current);
    if (dialogueTimerRef.current) window.clearTimeout(dialogueTimerRef.current);
    if (restDimTimerRef.current) {
      window.clearTimeout(restDimTimerRef.current);
      restDimTimerRef.current = null;
    }

    setIsResetAnimating(true);
    setWitchDialogue('已重製遊戲，歡迎再次遊玩');
    setReactionNonce((n) => n + 1);

    resetAnimTimerRef.current = window.setTimeout(() => {
      setIsResetAnimating(false);
      setWitchDialogue(null);
    }, 3000);
  }, [tvPowerState]);

  const handleDeclineReset = useCallback(() => {
    soundEngine.playEquip();
    setResetConfirmOpen(false);
    if (happyTimerRef.current) window.clearTimeout(happyTimerRef.current);
    setIsHappyNoReaction(true);
    setReactionNonce((n) => n + 1);
    happyTimerRef.current = window.setTimeout(() => {
      setIsHappyNoReaction(false);
    }, 2600);
  }, []);

  const handleCloseGame = useCallback(() => {
    soundEngine.playClick();
    if (pullTimerRef.current) window.clearTimeout(pullTimerRef.current);
    if (goldDingTimerRef.current) window.clearTimeout(goldDingTimerRef.current);
    if (danceActionTimerRef.current) window.clearTimeout(danceActionTimerRef.current);
    if (catActionTimerRef.current) window.clearTimeout(catActionTimerRef.current);
    if (restDimTimerRef.current) {
      window.clearTimeout(restDimTimerRef.current);
      restDimTimerRef.current = null;
    }
    setIsPulling(false);
    setPullGlowRarity(null);
    setPullHasGoldOutfit(false);
    setActiveDanceMode(null);
    setIsDanceLocked(false);
    setActiveCatAction(null);
    setIsMiniGameOpen(false);
    setDiaryOpen(false);
    setSongMenuOpen(false);
    setIsBeachPhotoMode(false);
    setRestDimVisible(false);
    setMenuOpen(false);
    setPullResults(null);
    setResetConfirmOpen(false);
    setDeepCloseConfirmOpen(false);
    setFarewellState('initial');
    setIsGameClosed(true);
  }, []);

  const handleSwitchScene = useCallback((scene: GameScene) => {
    if (isPulling || isDanceLocked || isCatActionLocked) return;
    soundEngine.playClick();
    if (!saveRef.current.bgmMuted && saveRef.current.bgmVolume > 0) {
      soundEngine.startBgm();
    }
    setMenuOpen(false);
    setWardrobeOpen(false);
    setBgmSettingsOpen(false);
    setDiaryOpen(false);
    setSongMenuOpen(false);
    const next: GameSaveData = { ...saveRef.current, currentScene: scene };
    saveRef.current = next;
    saveState(next);
    setSaveData(next);
  }, [isPulling, isDanceLocked, isCatActionLocked]);

  const handleBeachPhotoTaken = useCallback(() => {
    const next = recordDiaryBeachPhoto(saveRef.current);
    setSaveData(next);
  }, []);

  const handleSyncBeachSave = useCallback(() => {
    const next: GameSaveData = { ...saveRef.current, currentScene: 'beach' };
    saveRef.current = next;
    saveState(next);
    setSaveData(next);
  }, []);

  const handleChangeBgmVolume = useCallback((volume: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(volume)));
    const nextMuted = clamped === 0;
    soundEngine.setBgmVolume(clamped);
    soundEngine.setBgmMuted(nextMuted);
    setSaveData((prev) => {
      const next: GameSaveData = {
        ...prev,
        bgmVolume: clamped,
        bgmMuted: nextMuted,
      };
      saveState(next);
      return next;
    });
  }, []);

  const handleToggleBgmMuted = useCallback(() => {
    soundEngine.playClick();
    setSaveData((prev) => {
      const nextMuted = !prev.bgmMuted;
      const nextVolume = !nextMuted && prev.bgmVolume === 0 ? 50 : prev.bgmVolume;
      soundEngine.setBgmVolume(nextVolume);
      soundEngine.setBgmMuted(nextMuted);
      const next: GameSaveData = {
        ...prev,
        bgmMuted: nextMuted,
        bgmVolume: nextVolume,
      };
      saveState(next);
      return next;
    });
  }, []);

  const handleComfortRestReminder = useCallback(() => {
    soundEngine.playEquip();
    const next = resetPlayTimeSeconds(saveRef.current);
    setSaveData(next);
    setRestDimKey((k) => k + 1);
    setRestDimVisible(true);
    if (restDimTimerRef.current) window.clearTimeout(restDimTimerRef.current);
    restDimTimerRef.current = window.setTimeout(() => {
      setRestDimVisible(false);
      restDimTimerRef.current = null;
    }, 5000);
  }, []);

  const canSingle = saveData.bulbs >= SINGLE_COST && !isUiLocked;
  const canTen = saveData.bulbs >= TEN_COST && !isUiLocked;

  const mainStageAnim: CharacterAnimMode = activeDanceMode
    ? activeDanceMode
    : isDancing
      ? 'dance'
      : isResetAnimating || isHappyNoReaction || isPulling
        ? 'cheer'
        : saveData.isStarving
          ? 'starving'
          : 'idle';

  const stageSpeechText =
    witchDialogue ||
    (saveData.isStarving
      ? `好餓喔……飽足感剩 ${saveData.satiety}，需要吃到 ${SATIETY_RECOVER_THRESHOLD} 以上才會好起來！`
      : null);

  const handleStartFromWelcome = useCallback(() => {
    soundEngine.playEquip();
    if (!saveRef.current.bgmMuted && saveRef.current.bgmVolume > 0) {
      soundEngine.startBgm();
    }
    setShowWelcomeModal(false);
    if (saveRef.current.currentScene !== 'main') {
      setSaveData((prev) => {
        const next: GameSaveData = { ...prev, currentScene: 'main' };
        saveState(next);
        return next;
      });
    }
  }, []);

  const handleToggleTvPower = useCallback(() => {
    if (saveRef.current.endingPhase === 'congrats_locked') return;
    if (tvPowerTimerRef.current) {
      window.clearTimeout(tvPowerTimerRef.current);
      tvPowerTimerRef.current = null;
    }
    const isCurrentlyOn = tvPowerState === 'on' || tvPowerState === 'turning_on';
    if (isCurrentlyOn) {
      soundEngine.playTvPower(false);
      soundEngine.setTvPowerAudioMuted(true);
      const next = setTvPoweredOn(saveRef.current, false);
      saveRef.current = next;
      setSaveData(next);
      setTvPowerState('turning_off');
      tvPowerTimerRef.current = window.setTimeout(() => {
        setTvPowerState('off');
        tvPowerTimerRef.current = null;
      }, 560);
    } else {
      soundEngine.setTvPowerAudioMuted(false);
      soundEngine.playTvPower(true);
      const next = setTvPoweredOn(saveRef.current, true);
      saveRef.current = next;
      setSaveData(next);
      setTvPowerState('turning_on');
      if (!saveRef.current.bgmMuted && saveRef.current.bgmVolume > 0) {
        soundEngine.startBgm();
      }
      tvPowerTimerRef.current = window.setTimeout(() => {
        setTvPowerState('on');
        tvPowerTimerRef.current = null;
      }, 620);
    }
  }, [tvPowerState]);

  const handleConfirmDeepClose = useCallback(() => {
    soundEngine.playEquip();
    if (pullTimerRef.current) window.clearTimeout(pullTimerRef.current);
    if (goldDingTimerRef.current) window.clearTimeout(goldDingTimerRef.current);
    if (danceActionTimerRef.current) window.clearTimeout(danceActionTimerRef.current);
    if (catActionTimerRef.current) window.clearTimeout(catActionTimerRef.current);
    if (restDimTimerRef.current) {
      window.clearTimeout(restDimTimerRef.current);
      restDimTimerRef.current = null;
    }
    setDeepCloseConfirmOpen(false);
    setResetConfirmOpen(false);
    setMenuOpen(false);
    setWardrobeOpen(false);
    setBgmSettingsOpen(false);
    setDiaryOpen(false);
    setSongMenuOpen(false);
    setIsMiniGameOpen(false);
    setIsBeachPhotoMode(false);
    setIsGameClosed(false);
    setRestDimVisible(false);
    setIsPulling(false);
    setPullResults(null);
    setPullGlowRarity(null);
    setPullHasGoldOutfit(false);
    setActiveDanceMode(null);
    setIsDanceLocked(false);
    setActiveCatAction(null);

    const next = setEndingPhase(saveRef.current, 'windows_desktop');
    saveRef.current = next;
    setSaveData(next);
  }, []);

  const handleLeaveWindowsLetter = useCallback(() => {
    const next = setEndingPhase(saveRef.current, 'thank_you_start');
    saveRef.current = next;
    setSaveData(next);
  }, []);

  const handleFinalThankYou = useCallback(() => {
    soundEngine.playEquip();
    soundEngine.stopBgm();
    const next = setEndingPhase(saveRef.current, 'congrats_locked');
    saveRef.current = next;
    setSaveData(next);
  }, []);

  const restReminderNode = (
    <RestReminderOverlay
      equippedOutfit={equippedOutfit}
      playTimeSeconds={saveData.playTimeSeconds}
      hidePeek={
        showWelcomeModal ||
        (saveData.currentScene === 'beach' && !isMiniGameOpen && isBeachPhotoMode)
      }
      placement={isMiniGameOpen ? 'minigame' : 'default'}
      dimNoticeVisible={restDimVisible}
      dimNoticeKey={restDimKey}
      onComfort={handleComfortRestReminder}
    />
  );

  const renderActiveScene = () => {
  // ==================== PERMANENT ENDING / FINAL EASTER EGG PHASES ====================
  if (saveData.endingPhase === 'windows_desktop') {
    return (
      <WindowsScreen
        equippedOutfit={equippedOutfit}
        onLeave={handleLeaveWindowsLetter}
      />
    );
  }

  if (
    saveData.endingPhase === 'thank_you_start' ||
    saveData.endingPhase === 'congrats_locked'
  ) {
    return (
      <WelcomeModal
        isOpen={true}
        equippedOutfit={equippedOutfit}
        endingPhase={saveData.endingPhase}
        onStart={handleStartFromWelcome}
        onThankYou={handleFinalThankYou}
      />
    );
  }

  // ==================== CLOSE GAME FAREWELL SCREEN ====================
  if (isGameClosed) {
    const farewellAnim: CharacterAnimMode =
      farewellState === 'comforted'
        ? 'cheer'
        : farewellState === 'goodbye'
          ? 'crying'
          : 'farewell_teary';

    const farewellSpeech =
      farewellState === 'comforted'
        ? '謝謝你來安慰我，那我就在魔法屋先整理道具等你回來喔！'
        : farewellState === 'goodbye'
          ? '下次再一起來魔法屋玩吧！'
          : '再見了……真的要關掉遊戲嗎？';

    return (
      <main
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-4 py-8 select-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, #3a1f58 0%, #1d0e2f 58%, #10071c 100%)',
        }}
      >
        {/* Subtle Return to Game option in top-right */}
        <button
          onClick={() => {
            soundEngine.playClick();
            setDeepCloseConfirmOpen(false);
            setIsGameClosed(false);
          }}
          className="absolute right-5 top-5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold text-[#e7d6f5] transition-colors hover:bg-white/15"
        >
          返回遊戲
        </button>

        <div className="flex flex-col items-center">
          {/* Speech Bubble */}
          <div className="mb-3 max-w-xs rounded-2xl border border-[#f5c451]/60 bg-[#26143d]/95 px-5 py-3 text-center text-base font-bold leading-snug text-[#fff5e4] shadow-[0_10px_30px_rgba(0,0,0,0.55)] sm:max-w-sm sm:text-lg">
            「{farewellSpeech}」
          </div>

          {/* Centered Little Witch */}
          <ChibiCharacterCanvas
            outfit={equippedOutfit}
            view="front"
            animMode={farewellAnim}
            width={340}
            height={400}
            className="h-[310px] w-[265px] sm:h-[380px] sm:w-[325px]"
          />

          {/* Comfort / Goodbye / Thorough Close Action Buttons inside Close Game */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <button
              onClick={() => {
                soundEngine.playEquip();
                setFarewellState('comforted');
              }}
              className={`flex min-h-12 min-w-[132px] items-center justify-center gap-2 rounded-xl border-2 px-6 py-2.5 text-base font-extrabold shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 ${
                farewellState === 'comforted'
                  ? 'border-[#ff9ec2] bg-gradient-to-b from-[#ff96ba] to-[#e65c8c] text-white'
                  : 'border-[#f4c062] bg-gradient-to-b from-[#ffe28a] to-[#e99a2e] text-[#2f1809]'
              }`}
            >
              <Heart className="h-4 w-4 shrink-0" />
              <span>安慰</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                setFarewellState('goodbye');
              }}
              className={`flex min-h-12 min-w-[132px] items-center justify-center gap-2 rounded-xl border-2 px-6 py-2.5 text-base font-extrabold shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 ${
                farewellState === 'goodbye'
                  ? 'border-sky-300 bg-sky-500/30 text-sky-100'
                  : 'border-[#b58a63] bg-[#2c1a40] text-[#fff2dc] hover:bg-[#3a2354]'
              }`}
            >
              <span>道別</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setDeepCloseConfirmOpen(true);
              }}
              title="徹底關閉迷霧魔女屋並無法再次進入"
              aria-label="徹底關閉遊戲"
              className="flex min-h-12 min-w-[152px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-rose-400/80 bg-[#3a1222]/92 px-6 py-2.5 text-base font-extrabold text-[#ffdce4] shadow-lg transition-all hover:-translate-y-0.5 hover:border-rose-200 active:scale-95"
            >
              <PowerOff className="h-4 w-4 shrink-0 text-rose-300" />
              <span>徹底關閉遊戲</span>
            </button>
          </div>
        </div>

        {/* Deep Close Game Confirmation Modal */}
        {deepCloseConfirmOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#10071c]/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="確定要徹底關閉遊戲嗎"
          >
            <div className="w-full max-w-md rounded-2xl border-2 border-rose-400/65 bg-[#231438] p-6 text-center shadow-[0_24px_70px_rgba(0,0,0,0.88)]">
              <h2 className="font-serif-tc text-xl font-bold text-[#fff3df] sm:text-2xl">
                確定要徹底關閉遊戲嗎？
              </h2>
              <p className="mt-2.5 text-sm font-semibold leading-relaxed text-rose-200 sm:text-base">
                當你關閉遊戲將不可再次進入迷霧魔女屋
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleConfirmDeepClose}
                  className="min-h-11 rounded-xl border border-rose-300/60 bg-gradient-to-b from-rose-500 to-rose-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-md transition-transform hover:scale-105 active:scale-95 sm:text-base"
                >
                  我確定要徹底關閉遊戲
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setDeepCloseConfirmOpen(false);
                  }}
                  className="min-h-11 min-w-[96px] rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-extrabold text-[#fff4e3] transition-colors hover:bg-white/20 sm:text-base"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    );
  }

  // ==================== FRUIT SLICING MINI-GAME VIEW ====================
  if (isMiniGameOpen) {
    return (
      <>
        <FruitSliceGame
          equippedOutfit={equippedOutfit}
          savedHighScore={saveData.fruitGameHighScore}
          currentBulbs={saveData.bulbs}
          playTimeSeconds={saveData.playTimeSeconds}
          onEarnScore={(gainedPoints, newScore) => {
            const next = recordFruitGameScoreAndBulbs(
              saveRef.current,
              gainedPoints,
              newScore
            );
            setSaveData(next);
          }}
          onExitGame={(finalScore) => {
            soundEngine.playClick();
            const next = updateFruitGameHighScore(saveRef.current, finalScore);
            setSaveData(next);
            setIsMiniGameOpen(false);
            setStatusNotice(
              finalScore > 0
                ? `切水果積分已轉為 +${finalScore.toLocaleString()} 燈泡（最高紀錄：${next.fruitGameHighScore.toLocaleString()} 分）`
                : `切水果最高紀錄已保存：${next.fruitGameHighScore.toLocaleString()} 分`
            );
            window.setTimeout(() => setStatusNotice(null), 3400);
          }}
          onOpenBgmSettings={() => {
            soundEngine.playClick();
            setBgmSettingsOpen(true);
          }}
        />

        <BgmSettingsModal
          isOpen={bgmSettingsOpen}
          volume={saveData.bgmVolume}
          muted={saveData.bgmMuted}
          onVolumeChange={handleChangeBgmVolume}
          onToggleMuted={handleToggleBgmMuted}
          onClose={() => {
            soundEngine.playClick();
            setBgmSettingsOpen(false);
          }}
        />

        {restReminderNode}
      </>
    );
  }

  // ==================== BEACH SCENE VIEW ====================
  if (!showWelcomeModal && saveData.currentScene === 'beach') {
    return (
      <>
        <BeachScene
          equippedOutfit={equippedOutfit}
          hasCollar={hasEquippedCollar}
          isCatPetted={isCatPetted}
          catPetNonce={catPetNonce}
          playTimeSeconds={saveData.playTimeSeconds}
          onPetCat={handlePetCat}
          onOpenBgmSettings={() => {
            soundEngine.playClick();
            setBgmSettingsOpen(true);
          }}
          onReturnMain={() => handleSwitchScene('main')}
          onOpenWardrobe={() => {
            soundEngine.playClick();
            setWardrobeOpen(true);
          }}
          reactionNonce={reactionNonce}
          onWitchClick={() => {
            soundEngine.playClick();
            setReactionNonce((n) => n + 1);
          }}
          onPhotoTaken={handleBeachPhotoTaken}
          onPhotoModeChange={setIsBeachPhotoMode}
          onSyncSave={handleSyncBeachSave}
        />

        <OwnedWardrobeModal
          isOpen={wardrobeOpen}
          saveData={saveData}
          onEquipOutfit={handleEquipOutfit}
          onClose={() => {
            soundEngine.playClick();
            setWardrobeOpen(false);
          }}
        />

        <BgmSettingsModal
          isOpen={bgmSettingsOpen}
          volume={saveData.bgmVolume}
          muted={saveData.bgmMuted}
          onVolumeChange={handleChangeBgmVolume}
          onToggleMuted={handleToggleBgmMuted}
          onClose={() => {
            soundEngine.playClick();
            setBgmSettingsOpen(false);
          }}
        />

        {restReminderNode}
      </>
    );
  }

  return (
    <main className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1d102b] select-none">
      {/* Full-viewport atmospheric backdrop matching the mockup */}
      <MistboundBackdrop
        isPulling={isPulling}
        pullGlowRarity={pullGlowRarity}
        pullHasGoldOutfit={pullHasGoldOutfit}
        pullAnimKey={pullAnimKey}
      />

      {/* Top HUD Bar: Top-Left Menu Row & Pre-Sale Ad + Top-Right Shop, Sell, Lightbulb & Menu */}
      <header className="relative z-20 flex flex-wrap items-start justify-between gap-3 px-4 pt-4 sm:px-7 sm:pt-6">
        {/* Top-Left Column: Food Warehouse, Dance, Mini-Game + Compact Christmas Pre-Sale Ad */}
        <div className="flex flex-col items-start gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              ref={foodBtnRef}
              onClick={() => {
                soundEngine.playClick();
                setMenuTab('food');
                setMenuOpen(true);
              }}
              disabled={isUiLocked}
              className={`flex h-12 items-center gap-2.5 rounded-full border-2 px-4 shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform sm:h-[52px] ${
                isUiLocked
                  ? 'cursor-not-allowed opacity-50'
                  : 'hover:scale-[1.03] active:scale-95'
              } ${
                saveData.isStarving
                  ? 'border-rose-400/85 bg-[#3a162d]/90 text-rose-100'
                  : 'border-[#b58a63] bg-[#2a1c36]/88 text-[#fff6e6]'
              }`}
              aria-label="開啟食物倉庫與飽足感選單"
            >
              <Utensils className="h-5 w-5 shrink-0 text-[#ffd873]" />
              <span className="whitespace-nowrap text-sm font-extrabold sm:text-base">
                食物倉庫
              </span>
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              <span className="font-mono-num whitespace-nowrap text-sm font-bold text-[#ffd873] sm:text-base">
                飽足感 {saveData.satiety}/{MAX_SATIETY}
              </span>
              {totalFoodCount > 0 && (
                <span className="font-mono-num hidden text-xs font-bold text-emerald-300 sm:inline sm:text-sm">
                  · {totalFoodCount} 份
                </span>
              )}
            </button>

            {/* Dance Button directly to the right of Food Warehouse */}
            <button
              onClick={handleTriggerRandomDance}
              disabled={isUiLocked}
              className={`flex h-12 items-center gap-2 rounded-full border-2 px-4 shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform sm:h-[52px] ${
                isDanceLocked
                  ? 'border-[#ffd873] bg-[#442362]/95 text-[#ffd873] cursor-not-allowed'
                  : isUiLocked
                    ? 'border-[#b58a63] bg-[#2a1c36]/88 text-[#fff6e6] cursor-not-allowed opacity-50'
                    : 'border-[#b58a63] bg-[#2a1c36]/88 text-[#fff6e6] hover:scale-[1.03] hover:border-[#ffd873] active:scale-95'
              }`}
              aria-label="觸發隨機跳舞動作（3 秒內鎖定其他按鈕）"
            >
              <Music className="h-5 w-5 shrink-0 text-[#ffd873]" />
              <span className="whitespace-nowrap text-sm font-extrabold sm:text-base">
                {isDanceLocked ? '跳舞中...' : '跳舞'}
              </span>
            </button>

            {/* Mini-Game Button directly to the right of Dance (opens Fruit Slicing Mini-Game) */}
            <button
              onClick={() => {
                if (isUiLocked) return;
                soundEngine.playClick();
                if (!saveRef.current.bgmMuted && saveRef.current.bgmVolume > 0) {
                  soundEngine.startBgm();
                }
                setMenuOpen(false);
                setWardrobeOpen(false);
                setDiaryOpen(false);
                setIsMiniGameOpen(true);
              }}
              disabled={isUiLocked}
              title={`進入切水果小遊戲（最高紀錄：${saveData.fruitGameHighScore.toLocaleString()} 分）`}
              aria-label="進入切水果小遊戲"
              className={`flex h-12 items-center gap-2 rounded-full border-2 border-[#c7955b] bg-[#2c1a3e]/90 px-4 text-[#ffe6b3] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform sm:h-[52px] ${
                isUiLocked
                  ? 'cursor-not-allowed opacity-50'
                  : 'hover:scale-[1.03] hover:border-[#ffd873] active:scale-95'
              }`}
            >
              <Gamepad2 className="h-5 w-5 shrink-0 text-[#ffd873]" />
              <span className="whitespace-nowrap text-sm font-extrabold sm:text-base">
                小遊戲
              </span>
            </button>
          </div>

          {/* Top-Left Remaining Space: Square Selfie Bulletin Board + Enlarged Christmas Pre-Sale Ad & Diary Book on its right */}
          <div className="flex flex-wrap items-start gap-2.5">
            <div className="flex flex-col items-start gap-2">
              <WitchSelfieBoard
                disabled={isUiLocked}
                boardSize={Math.min(foodBtnWidth, 218)}
              />

              {/* Dynamic Witch Dialogue Box anchored below the bulletin board so it is never obscured */}
              {stageSpeechText && (
                <div
                  role="status"
                  aria-live="polite"
                  style={{ width: `${Math.min(foodBtnWidth, 218)}px` }}
                  className="relative z-30 rounded-xl border border-[#f5c451]/75 bg-[#24133a]/95 px-3.5 py-2.5 text-left text-sm font-semibold leading-snug text-[#fff5e4] shadow-[0_8px_24px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:text-base"
                >
                  「{stageSpeechText}」
                </div>
              )}
            </div>

            <div className="flex flex-col items-start gap-2.5">
              {/* Proportionally Enlarged Christmas Pre-Sale Ad */}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setMenuTab('shop');
                  setMenuOpen(true);
                }}
                disabled={isUiLocked}
                className={`group relative flex w-[258px] items-center gap-3 overflow-hidden rounded-xl border-2 border-[#f5c451]/65 bg-gradient-to-br from-[#63172b]/92 via-[#3d1128]/92 to-[#240f2c]/92 px-4 py-3 text-left shadow-[0_8px_24px_rgba(0,0,0,0.52)] backdrop-blur-sm transition-all sm:w-[264px] 2xl:w-[298px] ${
                  isUiLocked
                    ? 'cursor-not-allowed opacity-50'
                    : 'hover:-translate-y-0.5 hover:border-[#ffe28a] hover:brightness-110 active:scale-[0.98]'
                }`}
                aria-label="聖誕節全新服裝預售廣告，點擊前往商店街"
              >
                {/* Subtle festive gold top hairline */}
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#ffd86b] to-transparent opacity-80"
                  aria-hidden="true"
                />

                {/* Proportionally Enlarged Festive Holly + Gift SVG Emblem */}
                <svg viewBox="0 0 36 36" className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" aria-hidden="true">
                  <rect x="6" y="13" width="24" height="17" rx="3" fill="#c82337" stroke="#ffd86b" strokeWidth="1.6" />
                  <rect x="4.5" y="10" width="27" height="5" rx="2" fill="#e03148" stroke="#ffd86b" strokeWidth="1.4" />
                  <rect x="16" y="10" width="4" height="20" fill="#ffd86b" />
                  <path d="M18 10 C13 4, 9 7, 13 10 Z" fill="#2b9348" stroke="#fff3d1" strokeWidth="1" />
                  <path d="M18 10 C23 4, 27 7, 23 10 Z" fill="#2b9348" stroke="#fff3d1" strokeWidth="1" />
                  <circle cx="18" cy="10" r="2.2" fill="#ffe27a" />
                </svg>

                <div className="flex min-w-0 flex-1 flex-col leading-tight">
                  <div className="truncate text-[15px] font-extrabold tracking-wide text-[#ffe494] sm:text-base">
                    聖誕節全新服裝預售
                  </div>
                  <div className="truncate font-mono-num text-xs font-semibold text-[#fff1dc]/95 sm:text-sm">
                    {SHOP_OUTFITS.length} 款新品 · {SHOP_OUTFIT_PRICE.toLocaleString()} 元
                  </div>
                  <div className="truncate text-xs font-bold text-emerald-300 sm:text-sm">
                    已擁有 {ownedShopOutfitsCount}/{SHOP_OUTFITS.length} · 前往商店街 →
                  </div>
                </div>
              </button>

              {/* Proportionally Enlarged Diary Book Trigger directly below Christmas Pre-Sale Ad */}
              <button
                onClick={() => {
                  if (isUiLocked) return;
                  soundEngine.playClick();
                  setDiaryOpen(true);
                }}
                disabled={isUiLocked}
                aria-label="開啟小魔女的日記簿"
                className={`group relative flex w-[258px] items-center gap-3 overflow-hidden rounded-xl border-2 border-[#f5c451]/60 bg-gradient-to-br from-[#3d235b]/92 via-[#2b1742]/92 to-[#1f0f33]/92 px-4 py-3 text-left shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-all sm:w-[264px] 2xl:w-[298px] ${
                  isUiLocked
                    ? 'cursor-not-allowed opacity-50'
                    : 'hover:-translate-y-0.5 hover:border-[#ffe28a] hover:brightness-110 active:scale-[0.98]'
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#ffd873]/60 bg-[#4d2c70]/90 text-[#ffd873] shadow-inner sm:h-12 sm:w-12">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col leading-tight">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate text-[15px] font-extrabold tracking-wide text-[#fff2d6] sm:text-base">
                      日記簿
                    </span>
                    <span className="font-mono-num shrink-0 text-xs font-bold text-[#ffd873] sm:text-sm">
                      {saveData.diaryEntries.length} 篇
                    </span>
                  </div>
                  <div className="truncate text-xs font-semibold text-[#e1ccf2]/95 sm:text-sm">
                    每 10 分鐘記錄日常與拍照 →
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Top-Right Cluster: Wardrobe + Shop + Sell + Lightbulb Counter + Menu + TaiwanTime + PlayTimeBadge */}
        <div className="flex flex-col items-end gap-2.5">
          <div className="flex flex-wrap items-center justify-end gap-2.5 sm:gap-3">
          <button
            onClick={() => {
              soundEngine.playClick();
              setWardrobeOpen(true);
            }}
            disabled={isUiLocked}
            className={`flex h-12 items-center gap-1.5 rounded-full border-2 border-[#b58a63] bg-[#2a1c36]/88 px-4 text-sm font-extrabold text-[#fff4e0] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform sm:h-[52px] sm:text-base ${
              isUiLocked
                ? 'cursor-not-allowed opacity-50'
                : 'hover:scale-[1.03] hover:border-[#ffd873] active:scale-95'
            }`}
            aria-label="開啟角色衣櫃（僅顯示已擁有服裝）"
          >
            <Shirt className="h-5 w-5 shrink-0 text-[#ffd873]" />
            <span className="whitespace-nowrap">衣櫃</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setMenuTab('shop');
              setMenuOpen(true);
            }}
            disabled={isUiLocked}
            className={`flex h-12 items-center gap-1.5 rounded-full border-2 border-[#b58a63] bg-[#2a1c36]/88 px-4 text-sm font-extrabold text-[#ffd873] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform sm:h-[52px] sm:text-base ${
              isUiLocked
                ? 'cursor-not-allowed opacity-50'
                : 'hover:scale-[1.03] hover:border-[#ffd873] active:scale-95'
            }`}
            aria-label="開啟商店（商店街）"
          >
            <ShoppingBag className="h-5 w-5 shrink-0 text-[#ffd873]" />
            <span className="whitespace-nowrap">商店</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setMenuTab('sell');
              setMenuOpen(true);
            }}
            disabled={isUiLocked}
            className={`flex h-12 items-center gap-1.5 rounded-full border-2 border-[#b58a63] bg-[#2a1c36]/88 px-4 text-sm font-extrabold text-[#fff4e0] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform sm:h-[52px] sm:text-base ${
              isUiLocked
                ? 'cursor-not-allowed opacity-50'
                : 'hover:scale-[1.03] hover:border-[#f0c783] active:scale-95'
            }`}
            aria-label="開啟售出衣物選單"
          >
            <Coins className="h-5 w-5 shrink-0 text-emerald-300" />
            <span className="whitespace-nowrap">售出</span>
          </button>

          {/* Lightbulb Counter Capsule */}
          <div
            className="relative flex h-12 min-w-[146px] items-center justify-end rounded-full border-2 border-[#b58a63] bg-[#2a1c36]/88 pl-12 pr-4 shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:h-[52px] sm:min-w-[180px] sm:pr-5"
            title={`每 60 秒產生 1,000 燈泡（下次補充：${secondsToNextTick} 秒）`}
          >
            <div className="absolute -left-2.5 top-1/2 -translate-y-1/2">
              <LightbulbIcon className="h-12 w-12 drop-shadow-[0_2px_8px_rgba(255,212,80,0.65)] sm:h-[54px] sm:w-[54px]" />
            </div>
            <span className="font-mono-num text-xl font-extrabold tracking-wide text-[#fff9ed] sm:text-[26px]">
              {saveData.bulbs.toLocaleString()}
            </span>
          </div>

          {/* Circular Hamburger Menu Button (opens 迷霧珍寶手冊) */}
          <button
            onClick={() => {
              soundEngine.playClick();
              setMenuTab('food');
              setMenuOpen(true);
            }}
            disabled={isUiLocked}
            className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#b58a63] bg-[#2e1e38]/90 shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-transform sm:h-[56px] sm:w-[56px] ${
              isUiLocked
                ? 'cursor-not-allowed opacity-50'
                : 'hover:scale-105 hover:border-[#f0c783] active:scale-95'
            }`}
            aria-label="開啟迷霧珍寶手冊"
          >
            <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
              <rect x="6" y="8" width="20" height="3.2" rx="1.6" fill="#f7dca4" />
              <rect x="6" y="14.4" width="20" height="3.2" rx="1.6" fill="#f7dca4" />
              <rect x="6" y="20.8" width="20" height="3.2" rx="1.6" fill="#f7dca4" />
            </svg>
          </button>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <TaiwanTimeBadge />
            <PlayTimeBadge playTimeSeconds={saveData.playTimeSeconds} />
          </div>
        </div>
      </header>

      {/* Transient Toast Notice (Offline catchup / Equip / Insufficient bulbs) */}
      {(offlineBanner || statusNotice) && (
        <div className="pointer-events-none fixed left-1/2 top-20 z-30 -translate-x-1/2 rounded-xl border border-[#f5c451]/45 bg-[#201133]/92 px-4.5 py-2 text-sm font-bold text-[#ffe5a3] shadow-lg backdrop-blur-md sm:text-base">
          {statusNotice || offlineBanner}
        </div>
      )}

      {/* Flying Little Witch Sky Reminder when Lightbulbs < 960 (disappears when >= 960) */}
      <FlyingWitchReminder
        visible={saveData.bulbs < 960 && !isPulling}
        equippedOutfit={equippedOutfit}
      />

      {/* Main Stage Layer: Live Chibi Character on Left & Screen-Centered Ornate Pull Controls */}
      <div className="relative z-10 flex flex-1 flex-col justify-end pb-5 sm:pb-7">
        {/* Live Animated Character + Non-Overlapping Orange Cat beside her legs */}
        <div className="pointer-events-auto relative mx-auto mb-2 flex items-end justify-center md:absolute md:bottom-[5%] md:left-[3%] md:mb-0 xl:left-[3.5%]">
          <div className="group relative flex flex-col items-center">
            {/* Desktop & Mobile Live Chibi Canvas + Left-side Satiety-0 One-Click Feed + Non-Overlapping Orange Cat beside her legs */}
            <div className="relative flex items-end justify-center">
              {saveData.satiety === 0 && (
                <button
                  type="button"
                  onClick={handleFeedAllFood}
                  disabled={isUiLocked}
                  aria-label="飽足感為 0，點擊一鍵餵食同步食物倉庫扣除對應食物"
                  className={`animate-gentle-pop z-30 mb-3 mr-1 flex items-center gap-1.5 rounded-full border-2 border-[#ffe28a] bg-gradient-to-b from-[#ffd977] to-[#eb9e2e] px-4 py-2.5 text-sm font-extrabold text-[#2e1809] shadow-[0_8px_22px_rgba(0,0,0,0.62)] transition-transform md:absolute md:bottom-[26%] md:left-0 md:mb-0 md:mr-0 lg:-left-2 sm:text-base ${
                    isUiLocked
                      ? 'cursor-not-allowed opacity-50'
                      : 'cursor-pointer hover:scale-105 active:scale-95'
                  }`}
                >
                  <Utensils className="h-4.5 w-4.5 shrink-0" />
                  <span className="whitespace-nowrap">
                    {totalFoodCount > 0 ? '一鍵餵食' : '一鍵餵食（無食物）'}
                  </span>
                </button>
              )}

              <ChibiCharacterCanvas
                outfit={equippedOutfit}
                view="gacha"
                animMode={mainStageAnim}
                width={320}
                height={390}
                reactionNonce={reactionNonce}
                onClick={() => {
                  if (isUiLocked) return;
                  soundEngine.playClick();
                  setReactionNonce((n) => n + 1);
                }}
                className="h-[268px] w-[220px] shrink-0 sm:h-[330px] sm:w-[272px] md:h-[378px] md:w-[310px] xl:h-[404px] xl:w-[332px] 2xl:h-[420px] 2xl:w-[345px]"
              />

              {/* Normal Orange Tabby Cat placed beside her legs with zero overlap during all animations */}
              <OrangeCatCanvas
                hasCollar={hasEquippedCollar}
                isPetted={isCatPetted}
                petNonce={catPetNonce}
                actionMode={activeCatAction ?? 'idle'}
                actionNonce={catActionNonce}
                disabled={isUiLocked}
                onPet={handlePetCat}
                sizeClassName="h-[132px] w-[130px] sm:h-[148px] sm:w-[144px] xl:h-[160px] xl:w-[156px]"
                className="-ml-10 mb-5 shrink-0 sm:-ml-11 sm:mb-6 md:-ml-12 md:mb-6"
              />
            </div>

            {/* Subtle interactive wardrobe trigger under character */}
            <button
              onClick={() => {
                soundEngine.playClick();
                setWardrobeOpen(true);
              }}
              disabled={isUiLocked}
              className={`relative z-10 -mt-3 rounded-lg px-4 py-1.5 text-xs font-bold text-[#f7dfb8]/90 transition-colors sm:text-sm md:text-[15px] ${
                isUiLocked
                  ? 'cursor-not-allowed opacity-50'
                  : 'hover:bg-black/35 hover:text-[#ffe49e]'
              }`}
            >
              穿戴中：{equippedOutfit.name} · 點擊開啟衣櫃
            </button>

            {/* Purchased Pet Supplies placed cleanly along bottom center below pull controls without overlap */}
            <PetSuppliesStage
              petSupplies={saveData.petSupplies}
              petSupplyOrder={saveData.petSupplyOrder}
              activeSupplyAction={activeCatAction}
              disabled={isUiLocked}
              onUseSupply={handleUsePetSupply}
              className="mt-2 flex-wrap justify-center md:mt-0 md:flex-nowrap md:justify-center md:fixed md:bottom-3 md:left-1/2 md:-translate-x-1/2 md:z-20"
            />
          </div>
        </div>

        {/* Screen-Centered Ornate Pull Buttons & Metadata Line */}
        <div className="relative z-20 mx-auto flex flex-col items-center px-4 md:mb-[68px] lg:mb-[72px]">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <OrnatePullButton
              title="抽一次"
              cost={SINGLE_COST}
              variant="single"
              disabled={!canSingle}
              onClick={() => handlePull(1)}
            />
            <OrnatePullButton
              title="抽十次"
              cost={TEN_COST}
              variant="ten"
              disabled={!canTen}
              onClick={() => handlePull(10)}
            />
          </div>

          {/* Unboxed clean metadata line for pity & resource rate (zero pills) */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-center text-sm font-medium text-[#e9d8f4]/90 sm:text-base">
            <span className="font-mono-num">
              限定金保底 {saveData.pity}/{PITY_LIMIT}
            </span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="font-mono-num">
              每 60 秒 +1,000 燈泡（{secondsToNextTick}s）
            </span>
            {saveData.bulbs < SINGLE_COST && (
              <>
                <span aria-hidden="true" className="text-white/35">
                  ·
                </span>
                <span className="font-bold text-amber-300">
                  燈泡不足，請等待補充
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Gacha Result Modal */}
      <GachaResultModal
        results={pullResults}
        equippedOutfitId={saveData.equippedOutfitId}
        pity={saveData.pity}
        onEquip={handleEquipOutfit}
        onOpenFoodWarehouse={() => {
          setMenuTab('food');
          setMenuOpen(true);
        }}
        onClose={() => {
          soundEngine.playClick();
          setPullResults(null);
        }}
      />

      {/* System Menu Modal (Food Warehouse, Shop, Pet Supplies, Sell, Collection, History) */}
      <MenuModal
        isOpen={menuOpen}
        activeTab={menuTab}
        onTabChange={(t) => {
          soundEngine.playClick();
          setMenuTab(t);
        }}
        saveData={saveData}
        secondsToNextTick={secondsToNextTick}
        secondsToNextSatietyTick={secondsToNextSatietyTick}
        isDancing={isDancing}
        witchDialogue={witchDialogue}
        onFeedFood={handleFeedFood}
        onFeedAllFood={handleFeedAllFood}
        onEquipOutfit={handleEquipOutfit}
        onBuyOutfit={handleBuyOutfit}
        onBuyPetSupply={handleBuyPetSupply}
        onToggleCollar={handleToggleCollar}
        onSellOutfit={handleSellOutfit}
        onClearHistory={handleClearHistory}
        onClose={() => {
          soundEngine.playClick();
          setMenuOpen(false);
        }}
      />

      {/* Shared Owned-Only Wardrobe Modal (Identical on Main Screen & Beach Scene) */}
      <OwnedWardrobeModal
        isOpen={wardrobeOpen}
        saveData={saveData}
        onEquipOutfit={handleEquipOutfit}
        onClose={() => {
          soundEngine.playClick();
          setWardrobeOpen(false);
        }}
      />

      {/* BGM Settings Modal */}
      <BgmSettingsModal
        isOpen={bgmSettingsOpen}
        volume={saveData.bgmVolume}
        muted={saveData.bgmMuted}
        onVolumeChange={handleChangeBgmVolume}
        onToggleMuted={handleToggleBgmMuted}
        onClose={() => {
          soundEngine.playClick();
          setBgmSettingsOpen(false);
        }}
      />

      {/* Little Witch 10-Minute Adventure Diary Modal */}
      <DiaryModal
        isOpen={diaryOpen}
        diaryEntries={saveData.diaryEntries}
        diaryTracker={saveData.diaryTracker}
        equippedOutfitId={saveData.equippedOutfitId}
        secondsToNextDiary={secondsToNextDiary}
        onClose={() => {
          soundEngine.playClick();
          setDiaryOpen(false);
        }}
      />

      {/* Little Witch Debut Song Menu Modal (3 x 1-minute songs) */}
      <SongMenuModal
        isOpen={songMenuOpen}
        bgmVolume={saveData.bgmVolume}
        bgmMuted={saveData.bgmMuted}
        onUnmuteIfNeeded={() => {
          if (saveData.bgmMuted || saveData.bgmVolume === 0) {
            handleChangeBgmVolume(saveData.bgmVolume === 0 ? 50 : saveData.bgmVolume);
          }
        }}
        onClose={() => {
          soundEngine.playClick();
          setSongMenuOpen(false);
        }}
      />

      {/* Global Interaction Lock Overlay while Orange Cat pet-supply animation is playing */}
      {isCatActionLocked && (
        <div
          className="fixed inset-0 z-40 cursor-wait bg-transparent"
          aria-hidden="true"
        />
      )}

      {/* Bottom-Right Corner Menu Cluster: 歌曲選單 (above 切換場景) + 切換場景 (above 關閉遊戲 with subtle orange glow) + BGM設定 + 重製遊戲 + 關閉遊戲 */}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setSongMenuOpen(true);
          }}
          disabled={isUiLocked}
          title="開啟小魔女出道曲歌單（3 首溫柔慢板鋼琴與歌聲）"
          aria-label="開啟歌曲選單"
          className={`flex h-11 items-center gap-1.5 rounded-full border-2 border-[#f4c062]/80 bg-[#2d1844]/92 px-4 text-sm font-extrabold text-[#fff2d6] shadow-[0_6px_18px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-transform sm:h-12 sm:px-5 sm:text-base ${
            isUiLocked
              ? 'cursor-not-allowed opacity-50'
              : 'hover:scale-105 hover:border-[#ffe28a] active:scale-95'
          }`}
        >
          <Disc3 className="h-4 w-4 shrink-0 text-[#ffd873] sm:h-5 sm:w-5" />
          <span className="whitespace-nowrap">歌曲選單</span>
        </button>

        <button
          onClick={() => handleSwitchScene('beach')}
          disabled={isUiLocked}
          title="切換至月夜海灘場景並同步保存進度"
          aria-label="切換場景前往海灘場景"
          className={`flex h-11 items-center gap-1.5 rounded-full border-2 border-[#ea9644]/85 bg-[#2f1a33]/92 px-4 text-sm font-extrabold text-[#ffe4bd] backdrop-blur-sm transition-transform sm:h-12 sm:px-5 sm:text-base ${
            isUiLocked
              ? 'cursor-not-allowed opacity-50 shadow-[0_6px_18px_rgba(0,0,0,0.5)]'
              : 'animate-subtle-orange-glow hover:scale-105 hover:border-[#ffb668] active:scale-95'
          }`}
        >
          <Palmtree className="h-4 w-4 shrink-0 text-[#ffad5c] sm:h-5 sm:w-5" />
          <span className="whitespace-nowrap">切換場景</span>
        </button>

        <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-2.5">
          <button
            onClick={() => {
              soundEngine.playClick();
              setBgmSettingsOpen(true);
            }}
            disabled={isUiLocked}
            className={`flex h-11 items-center gap-1.5 rounded-full border-2 border-[#b58a63] bg-[#2a1c36]/90 px-4 text-sm font-extrabold text-[#ffe7b8] shadow-[0_6px_18px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-transform sm:h-12 sm:px-5 sm:text-base ${
              isUiLocked
                ? 'cursor-not-allowed opacity-50'
                : 'hover:scale-105 hover:border-[#ffd873] active:scale-95'
            }`}
            aria-label="開啟 BGM 設定"
          >
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#ffd873] sm:h-5 sm:w-5" />
            <span className="whitespace-nowrap">BGM設定</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setResetConfirmOpen(true);
            }}
            disabled={isUiLocked}
            className={`flex h-11 items-center gap-1.5 rounded-full border-2 border-[#b58a63] bg-[#2a1c36]/90 px-4 text-sm font-extrabold text-[#fff4e0] shadow-[0_6px_18px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-transform sm:h-12 sm:px-5 sm:text-base ${
              isUiLocked
                ? 'cursor-not-allowed opacity-50'
                : 'hover:scale-105 hover:border-[#ffd873] active:scale-95'
            }`}
          >
            <RotateCcw className="h-4 w-4 shrink-0 text-[#ffd873] sm:h-5 sm:w-5" />
            <span className="whitespace-nowrap">重製遊戲</span>
          </button>

          <button
            onClick={handleCloseGame}
            disabled={isUiLocked}
            className={`flex h-11 items-center gap-1.5 rounded-full border-2 border-[#b58a63] bg-[#2a1c36]/90 px-4 text-sm font-extrabold text-[#ffd6dc] shadow-[0_6px_18px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-transform sm:h-12 sm:px-5 sm:text-base ${
              isUiLocked
                ? 'cursor-not-allowed opacity-50'
                : 'hover:scale-105 hover:border-rose-300 active:scale-95'
            }`}
          >
            <Power className="h-4 w-4 shrink-0 text-rose-300 sm:h-5 sm:w-5" />
            <span className="whitespace-nowrap">關閉遊戲</span>
          </button>
        </div>
      </div>

      {/* Reset Game Confirmation Modal (是 / 否) */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10071c]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="確認是否重製遊戲"
        >
          <div className="w-full max-w-sm rounded-2xl border-2 border-[#d6ab6d]/60 bg-[#231438] p-6 text-center shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
            <h2 className="font-serif-tc text-xl font-bold text-[#fff3df] sm:text-2xl">
              確認是否重製遊戲？
            </h2>
            <p className="mt-2 text-sm leading-snug text-[#d7c2e8] sm:text-base">
              重製後將清空所有食物倉庫、抽取紀錄、抽取服裝與限定金保底次數，燈泡恢復為 5,000 並換回南瓜見習魔女。
            </p>
            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                onClick={handleResetAll}
                className="min-h-11 min-w-[104px] rounded-xl bg-gradient-to-b from-[#ffd977] to-[#eb9e2e] px-6 py-2 text-base font-extrabold text-[#2f1809] shadow-md transition-transform hover:scale-105 active:scale-95"
              >
                是
              </button>
              <button
                onClick={handleDeclineReset}
                className="min-h-11 min-w-[104px] rounded-xl border border-white/20 bg-white/10 px-6 py-2 text-base font-extrabold text-[#fff4e3] transition-colors hover:bg-white/20"
              >
                否
              </button>
            </div>
          </div>
        </div>
      )}

      {restReminderNode}

      {/* Game Opening Welcome Modal */}
      <WelcomeModal
        isOpen={showWelcomeModal}
        equippedOutfit={equippedOutfit}
        endingPhase={saveData.endingPhase}
        onStart={handleStartFromWelcome}
        onThankYou={handleFinalThankYou}
      />
    </main>
  );
  };

  const isFinalLocked = saveData.endingPhase === 'congrats_locked';
  const isTvLit = isFinalLocked || tvPowerState === 'on' || tvPowerState === 'turning_on';

  return (
    <div
      className={`fixed inset-0 flex flex-col items-center justify-center overflow-hidden bg-[#020105] px-2 py-2 sm:px-5 sm:py-4 lg:px-10 lg:py-6 ${
        isFinalLocked ? 'pointer-events-none select-none' : ''
      }`}
    >
      {/* Dimly lit dark room atmosphere: only the TV screen casts soft ambient light onto the room */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 bg-[radial-gradient(ellipse_62%_56%_at_50%_48%,rgba(148,108,224,0.22)_0%,rgba(68,42,108,0.1)_38%,rgba(5,3,10,0.96)_76%,#020105_100%)] ${
          isTvLit ? 'opacity-100' : 'opacity-15'
        }`}
        aria-hidden="true"
      />
      {/* Faint low TV console shelf in the dark room */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[12%] border-t border-white/[0.04] bg-gradient-to-b from-[#110c17]/90 via-[#08050c] to-[#020104]"
        aria-hidden="true"
      >
        <div
          className={`mx-auto h-full w-3/4 bg-[radial-gradient(ellipse_at_50%_0%,rgba(214,174,255,0.14)_0%,transparent_65%)] transition-opacity duration-500 ${
            isTvLit ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Auto-Reset Small Reminder Popup on Game Reopen / Page Refresh */}
      {autoResetNotice !== 'hidden' && (
        <div
          role="status"
          aria-live="polite"
          className={`pointer-events-none fixed left-1/2 top-4 z-[120] flex -translate-x-1/2 items-center gap-2.5 rounded-xl border border-[#f5c451]/65 bg-[#221338]/95 px-4 py-2.5 text-sm font-bold text-[#ffe9b3] shadow-[0_14px_36px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-500 sm:top-6 sm:px-5 sm:text-base ${
            autoResetNotice === 'fading'
              ? '-translate-y-2 opacity-0'
              : 'translate-y-0 opacity-100'
          }`}
        >
          <RotateCcw className="h-4 w-4 shrink-0 text-[#ffd873]" />
          <span className="whitespace-nowrap">
            偵測到重新整理或重開遊戲，已同步重製遊戲資料
          </span>
        </div>
      )}

      {/* Television Set Model Framing the Game Screen */}
      <div className="relative z-10 flex h-full w-full max-w-[1402px] max-h-[868px] flex-col items-center justify-center">
        {/* Soft backlight spill directly behind the TV chassis */}
        <div
          className={`pointer-events-none absolute inset-4 rounded-[44px] bg-[radial-gradient(ellipse_at_center,rgba(196,158,255,0.28)_0%,rgba(244,192,98,0.09)_46%,transparent_76%)] blur-2xl transition-opacity duration-500 ${
            isTvLit ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />

        {/* TV Outer Bezel & Chassis */}
        <div className="relative flex min-h-0 w-full flex-1 flex-col items-center justify-center rounded-[18px] border border-[#3a3346]/90 bg-gradient-to-b from-[#272230] via-[#17131e] to-[#0f0c14] p-2 shadow-[0_0_85px_rgba(166,125,245,0.2),0_26px_70px_rgba(0,0,0,0.96),inset_0_1px_0_rgba(255,255,255,0.12)] sm:rounded-[24px] sm:p-3.5 lg:rounded-[28px] lg:p-4">
          {/* Inner TV Glass Screen (fixed 1366x768 max stage, traps fixed overlays cleanly inside the screen) */}
          <div
            className={`relative min-h-0 w-full flex-1 max-w-[1366px] max-h-[768px] overflow-hidden rounded-[10px] border-2 border-[#07050a] bg-[#060409] transition-shadow duration-500 sm:rounded-[14px] ${
              isTvLit
                ? 'shadow-[0_0_42px_rgba(214,178,255,0.26),inset_0_0_18px_rgba(0,0,0,0.75)]'
                : 'shadow-[inset_0_0_60px_rgba(0,0,0,0.96)]'
            }`}
            style={{ transform: 'translate3d(0, 0, 0)' }}
          >
            {/* Powered-off dark glass reflection & subtle standby hint */}
            {!isFinalLocked && tvPowerState === 'off' ? (
              <div
                className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.035)_0%,rgba(12,8,18,0.95)_48%,#030205_100%)] select-none"
                aria-label="電視待機中"
              >
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rotate-12 rounded-full bg-white/[0.018] blur-2xl" />
                <p className="font-display text-sm font-bold tracking-[0.22em] text-white/25 sm:text-base">
                  電視待機中 · 點擊右下角開關「開啟電視」
                </p>
              </div>
            ) : (
              <div
                className={`relative h-full w-full origin-center ${
                  isFinalLocked
                    ? 'pointer-events-none'
                    : tvPowerState === 'turning_off'
                      ? 'pointer-events-none animate-tv-off'
                      : tvPowerState === 'turning_on'
                        ? 'animate-tv-on'
                        : ''
                }`}
              >
                {renderActiveScene()}
              </div>
            )}
          </div>

          {/* TV Bottom Chin: Speaker Micro-Perforations, Metallic Trim Badge & Large Interactive Power Switch */}
          <div className="mt-2 flex h-9 w-full shrink-0 items-center justify-between px-3 sm:mt-2.5 sm:h-10 sm:px-5">
            {/* Left recessed speaker grille dots */}
            <div className="flex items-center gap-1.5 opacity-45" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9286a6]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#9286a6]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#9286a6]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#9286a6]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#9286a6]" />
            </div>

            {/* Center brushed metallic TV chin accent */}
            <div
              className="h-1.5 w-16 rounded-full bg-gradient-to-r from-[#4b4358] via-[#b7acc7] to-[#4b4358] opacity-65 shadow-[0_1px_2px_rgba(0,0,0,0.85)] sm:w-24"
              aria-hidden="true"
            />

            {/* Right Larger Interactive TV Power Switch Button */}
            <button
              type="button"
              onClick={handleToggleTvPower}
              disabled={isFinalLocked}
              tabIndex={isFinalLocked ? -1 : undefined}
              aria-label={isTvLit ? '關閉電視電源' : '開啟電視電源'}
              title={
                isFinalLocked
                  ? undefined
                  : isTvLit
                    ? '點擊關閉電視（觸發關機動畫）'
                    : '點擊開啟電視（觸發開機動畫並同步保存狀態）'
              }
              className={`flex h-8 items-center gap-2 rounded-full border-2 px-3.5 text-xs font-extrabold tracking-wide shadow-md transition-all sm:h-9 sm:px-4 sm:text-sm ${
                isFinalLocked
                  ? 'cursor-default border-[#4ade80]/50 bg-[#1a2923] text-[#d8ffe7]/70 opacity-75'
                  : isTvLit
                    ? 'cursor-pointer border-[#4ade80]/70 bg-[#1a2923] text-[#d8ffe7] shadow-[0_0_16px_rgba(74,222,128,0.28)] hover:scale-105 hover:border-[#86efac] active:scale-95'
                    : 'cursor-pointer border-rose-400/75 bg-[#2c151c] text-rose-200 hover:scale-105 hover:border-rose-300 active:scale-95'
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  isTvLit
                    ? 'bg-[#4ade80] shadow-[0_0_8px_#4ade80]'
                    : 'bg-rose-500'
                }`}
              />
              <Power className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">
                {isTvLit ? '關閉電視' : '開啟電視'}
              </span>
            </button>
          </div>
        </div>

        {/* TV Neck & Dual Stand Base */}
        <div className="hidden shrink-0 flex-col items-center sm:flex" aria-hidden="true">
          <div className="h-2.5 w-20 bg-gradient-to-b from-[#0b090f] via-[#1c1824] to-[#262030] shadow-inner lg:h-3.5 lg:w-28" />
          <div className="h-2 w-60 rounded-t-full border-t border-white/10 bg-gradient-to-b from-[#302a3b] via-[#1a1622] to-[#0c0910] shadow-[0_10px_28px_rgba(0,0,0,0.98)] lg:h-2.5 lg:w-72" />
        </div>
      </div>
    </div>
  );
}
