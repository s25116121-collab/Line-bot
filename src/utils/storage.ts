import { FOOD_ITEMS, FOOD_MAP, FoodId, FoodItem } from '../data/foods';
import {
  PET_SUPPLIES,
  PET_SUPPLY_MAP,
  PetSupplyId,
  PetSupplyItem,
} from '../data/petSupplies';
import {
  DEFAULT_OUTFIT,
  OUTFITS,
  OUTFIT_MAP,
  OutfitItem,
  RARITY_CONFIG,
  Rarity,
} from '../data/outfits';

export const STORAGE_KEY = 'mistbound_treasure_mvp_v1';
export const INITIAL_BULBS = 5000;
export const BULBS_PER_MINUTE = 1000;
export const MINUTE_MS = 60_000;
export const SINGLE_COST = 96;
export const TEN_COST = 960;
export const PITY_LIMIT = 100;

export const INITIAL_SATIETY = 50;
export const MAX_SATIETY = 100;
export const SATIETY_DECAY_PER_MINUTE = 1;
export const SATIETY_RECOVER_THRESHOLD = 50;

export const GACHA_ANIMATION_DURATION_MS = 3000;
export const GOLD_OUTFIT_FLASH_DELAY_MS = 950;
export const GACHA_PURPLE_FLASH_ENABLED = true;
export const GOLD_CARD_CONTINUOUS_GLOW = true;
export const DANCE_ACTION_DURATION_MS = 3000;
export const CAT_ACTION_DURATION_MS = 3400;
export const SHOP_OUTFIT_PRICE = 2999;
export const SELL_OUTFIT_PRICE = 1000;
export const DUPLICATE_OUTFIT_SELL_BULBS = 1299;
export const DIARY_INTERVAL_MS = 10 * 60_000;
export const PLAY_TIME_LIMIT_SECONDS = 5 * 60;
export const BEACH_EXPRESSION_DURATION_MS = 5000;

export type RewardKind = 'outfit' | 'bulbs' | 'food';
export type GameScene = 'main' | 'beach';
export type EndingPhase =
  | 'none'
  | 'windows_desktop'
  | 'thank_you_start'
  | 'congrats_locked';

export interface DiaryEntry {
  id: string;
  entryNumber: number;
  startTime: number;
  endTime: number;
  topOutfitId: string;
  topOutfitName: string;
  bulbsSpent: number;
  beachPhotoCount: number;
}

export interface DiaryTracker {
  periodStartTime: number;
  outfitWearSeconds: Record<string, number>;
  bulbsSpent: number;
  beachPhotosTaken: number;
}

export interface HistoryEntry {
  id: string;
  pullIndex: number;
  kind: RewardKind;
  // Outfit fields
  outfitId?: string;
  outfitNumber?: string;
  outfitName?: string;
  // Food / Bulbs fields
  foodId?: FoodId;
  bulbAmount?: number;
  title: string;
  rarity: Rarity;
  timestamp: number;
  isNew: boolean;
  isPityGold: boolean;
  convertedBulbs: number;
  convertedThreads: number;
}

export interface GameSaveData {
  bulbs: number;
  threads: number;
  pity: number; // 0..99, 99 means next pull is guaranteed gold
  totalPulls: number;
  goldCount: number;
  purpleCount: number;
  blueCount: number;
  commonCount: number;
  duplicateCount: number;
  supplyPullCount: number;
  lastTick: number;
  satiety: number;
  isStarving: boolean;
  lastSatietyTick: number;
  foodInventory: Record<FoodId, number>;
  petSupplies: Record<PetSupplyId, number>;
  collection: Record<string, number>;
  history: HistoryEntry[];
  equippedOutfitId: string;
  currentScene: GameScene;
  collarEquipped: boolean;
  petSupplyOrder: PetSupplyId[];
  bgmVolume: number; // 0..100
  bgmMuted: boolean;
  fruitGameHighScore: number;
  diaryEntries: DiaryEntry[];
  diaryTracker: DiaryTracker;
  playTimeSeconds: number;
  endingPhase: EndingPhase;
  tvPoweredOn: boolean;
  qaCheckedIds: string[];
}

export interface PullResultItem {
  kind: RewardKind;
  rarity: Rarity;
  pullNumber: number;
  outfit?: OutfitItem;
  food?: FoodItem;
  bulbAmount?: number;
  isNew: boolean;
  isPityGold: boolean;
  isGoldCard: boolean;
  convertedBulbs: number;
  convertedThreads: number;
}

export function createEmptyFoodInventory(): Record<FoodId, number> {
  return {
    milk: 0,
    bread: 0,
    carrot: 0,
    veggies: 0,
    burger: 0,
    fries: 0,
    drumstick: 0,
  };
}

export function createEmptyPetSupplies(): Record<PetSupplyId, number> {
  return {
    collar: 0,
    cat_food: 0,
    premium_cat_food: 0,
    water: 0,
    mouse_toy: 0,
    catnip_wand: 0,
  };
}

export function createInitialState(now = Date.now()): GameSaveData {
  return {
    bulbs: INITIAL_BULBS,
    threads: 0,
    pity: 0,
    totalPulls: 0,
    goldCount: 0,
    purpleCount: 0,
    blueCount: 0,
    commonCount: 0,
    duplicateCount: 0,
    supplyPullCount: 0,
    lastTick: now,
    satiety: INITIAL_SATIETY,
    isStarving: false,
    lastSatietyTick: now,
    foodInventory: createEmptyFoodInventory(),
    petSupplies: createEmptyPetSupplies(),
    collection: {},
    history: [],
    equippedOutfitId: DEFAULT_OUTFIT.id,
    currentScene: 'main',
    collarEquipped: false,
    petSupplyOrder: [],
    bgmVolume: 50,
    bgmMuted: false,
    fruitGameHighScore: 0,
    diaryEntries: [],
    diaryTracker: {
      periodStartTime: now,
      outfitWearSeconds: {},
      bulbsSpent: 0,
      beachPhotosTaken: 0,
    },
    playTimeSeconds: 0,
    endingPhase: 'none',
    tvPoweredOn: false,
    qaCheckedIds: [],
  };
}

export function loadSaveState(now = Date.now()): {
  state: GameSaveData;
  offlineMinutesCredited: number;
  offlineBulbsCredited: number;
} {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = createInitialState(now);
      saveState(fresh);
      return { state: fresh, offlineMinutesCredited: 0, offlineBulbsCredited: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<GameSaveData>;
    const base = createInitialState(now);

    const parsedFoods = parsed.foodInventory as Partial<Record<FoodId, number>> | undefined;
    const foodInventory = createEmptyFoodInventory();
    if (parsedFoods && typeof parsedFoods === 'object') {
      for (const f of FOOD_ITEMS) {
        const val = parsedFoods[f.id];
        if (typeof val === 'number' && Number.isFinite(val)) {
          foodInventory[f.id] = Math.max(0, Math.floor(val));
        }
      }
    }

    const parsedPetSupplies = parsed.petSupplies as Partial<Record<PetSupplyId, number>> | undefined;
    const petSupplies = createEmptyPetSupplies();
    if (parsedPetSupplies && typeof parsedPetSupplies === 'object') {
      for (const item of PET_SUPPLIES) {
        const val = parsedPetSupplies[item.id];
        if (typeof val === 'number' && Number.isFinite(val)) {
          const floored = Math.max(0, Math.floor(val));
          petSupplies[item.id] = Math.min(item.maxQuantity, floored);
        }
      }
    }

    const displayableIds = PET_SUPPLIES.filter((p) => p.displayOnStage).map((p) => p.id);
    const rawOrder = Array.isArray(parsed.petSupplyOrder) ? parsed.petSupplyOrder : [];
    const petSupplyOrder: PetSupplyId[] = [];
    for (const id of rawOrder) {
      if (
        displayableIds.includes(id) &&
        (petSupplies[id] ?? 0) > 0 &&
        !petSupplyOrder.includes(id)
      ) {
        petSupplyOrder.push(id);
      }
    }
    for (const id of displayableIds) {
      if ((petSupplies[id] ?? 0) > 0 && !petSupplyOrder.includes(id)) {
        petSupplyOrder.push(id);
      }
    }

    const rawHistory = Array.isArray(parsed.history) ? parsed.history.slice(0, 120) : [];
    const normalizedHistory: HistoryEntry[] = rawHistory.map((h) => ({
      ...h,
      kind: h.kind || 'outfit',
      title: h.title || (h.outfitNumber && h.outfitName ? `${h.outfitNumber} · ${h.outfitName}` : '珍寶獎勵'),
    }));

    const merged: GameSaveData = {
      bulbs:
        typeof parsed.bulbs === 'number' && Number.isFinite(parsed.bulbs)
          ? Math.max(0, Math.floor(parsed.bulbs))
          : base.bulbs,
      threads:
        typeof parsed.threads === 'number' && Number.isFinite(parsed.threads)
          ? Math.max(0, Math.floor(parsed.threads))
          : 0,
      pity:
        typeof parsed.pity === 'number' && Number.isFinite(parsed.pity)
          ? Math.max(0, Math.min(99, Math.floor(parsed.pity)))
          : 0,
      totalPulls: typeof parsed.totalPulls === 'number' ? Math.max(0, Math.floor(parsed.totalPulls)) : 0,
      goldCount: typeof parsed.goldCount === 'number' ? Math.max(0, Math.floor(parsed.goldCount)) : 0,
      purpleCount: typeof parsed.purpleCount === 'number' ? Math.max(0, Math.floor(parsed.purpleCount)) : 0,
      blueCount: typeof parsed.blueCount === 'number' ? Math.max(0, Math.floor(parsed.blueCount)) : 0,
      commonCount: typeof parsed.commonCount === 'number' ? Math.max(0, Math.floor(parsed.commonCount)) : 0,
      duplicateCount: typeof parsed.duplicateCount === 'number' ? Math.max(0, Math.floor(parsed.duplicateCount)) : 0,
      supplyPullCount: typeof parsed.supplyPullCount === 'number' ? Math.max(0, Math.floor(parsed.supplyPullCount)) : 0,
      lastTick: typeof parsed.lastTick === 'number' && Number.isFinite(parsed.lastTick) ? parsed.lastTick : now,
      satiety:
        typeof parsed.satiety === 'number' && Number.isFinite(parsed.satiety)
          ? Math.max(0, Math.min(MAX_SATIETY, Math.floor(parsed.satiety)))
          : INITIAL_SATIETY,
      isStarving: typeof parsed.isStarving === 'boolean' ? parsed.isStarving : false,
      lastSatietyTick:
        typeof parsed.lastSatietyTick === 'number' && Number.isFinite(parsed.lastSatietyTick)
          ? parsed.lastSatietyTick
          : typeof parsed.lastTick === 'number' && Number.isFinite(parsed.lastTick)
            ? parsed.lastTick
            : now,
      foodInventory,
      petSupplies,
      collection:
        parsed.collection && typeof parsed.collection === 'object'
          ? Object.fromEntries(
              Object.entries(parsed.collection).filter(
                ([id, count]) => Boolean(OUTFIT_MAP[id]) && typeof count === 'number' && count > 0
              )
            )
          : {},
      history: normalizedHistory,
      equippedOutfitId:
        parsed.equippedOutfitId && OUTFIT_MAP[parsed.equippedOutfitId]
          ? parsed.equippedOutfitId
          : DEFAULT_OUTFIT.id,
      currentScene: parsed.currentScene === 'beach' ? 'beach' : 'main',
      collarEquipped:
        (petSupplies.collar ?? 0) > 0
          ? typeof parsed.collarEquipped === 'boolean'
            ? parsed.collarEquipped
            : true
          : false,
      petSupplyOrder,
      bgmVolume:
        typeof parsed.bgmVolume === 'number' && Number.isFinite(parsed.bgmVolume)
          ? Math.max(0, Math.min(100, Math.round(parsed.bgmVolume)))
          : 50,
      bgmMuted: typeof parsed.bgmMuted === 'boolean' ? parsed.bgmMuted : false,
      fruitGameHighScore:
        typeof parsed.fruitGameHighScore === 'number' &&
        Number.isFinite(parsed.fruitGameHighScore)
          ? Math.max(0, Math.floor(parsed.fruitGameHighScore))
          : 0,
      diaryEntries: Array.isArray(parsed.diaryEntries)
        ? parsed.diaryEntries
            .filter(
              (entry): entry is DiaryEntry =>
                Boolean(entry) &&
                typeof entry.id === 'string' &&
                typeof entry.entryNumber === 'number' &&
                typeof entry.topOutfitName === 'string'
            )
            .slice(0, 60)
        : [],
      diaryTracker: {
        periodStartTime:
          parsed.diaryTracker &&
          typeof parsed.diaryTracker.periodStartTime === 'number' &&
          Number.isFinite(parsed.diaryTracker.periodStartTime)
            ? Math.min(now, parsed.diaryTracker.periodStartTime)
            : now,
        outfitWearSeconds:
          parsed.diaryTracker?.outfitWearSeconds &&
          typeof parsed.diaryTracker.outfitWearSeconds === 'object'
            ? Object.fromEntries(
                Object.entries(parsed.diaryTracker.outfitWearSeconds).filter(
                  ([id, sec]) =>
                    Boolean(OUTFIT_MAP[id]) &&
                    typeof sec === 'number' &&
                    Number.isFinite(sec) &&
                    sec > 0
                )
              )
            : {},
        bulbsSpent:
          parsed.diaryTracker &&
          typeof parsed.diaryTracker.bulbsSpent === 'number' &&
          Number.isFinite(parsed.diaryTracker.bulbsSpent)
            ? Math.max(0, Math.floor(parsed.diaryTracker.bulbsSpent))
            : 0,
        beachPhotosTaken:
          parsed.diaryTracker &&
          typeof parsed.diaryTracker.beachPhotosTaken === 'number' &&
          Number.isFinite(parsed.diaryTracker.beachPhotosTaken)
            ? Math.max(0, Math.floor(parsed.diaryTracker.beachPhotosTaken))
            : 0,
      },
      playTimeSeconds:
        typeof parsed.playTimeSeconds === 'number' &&
        Number.isFinite(parsed.playTimeSeconds)
          ? Math.max(0, Math.min(PLAY_TIME_LIMIT_SECONDS, Math.floor(parsed.playTimeSeconds)))
          : 0,
      endingPhase: 'none',
      tvPoweredOn: typeof parsed.tvPoweredOn === 'boolean' ? parsed.tvPoweredOn : false,
      qaCheckedIds: Array.isArray(parsed.qaCheckedIds) ? parsed.qaCheckedIds : [],
    };

    if (merged.satiety === 0) {
      merged.isStarving = true;
    }

    // Offline catch-up for Bulbs (+1000 / min)
    const elapsedBulbs = Math.max(0, now - merged.lastTick);
    const completeMinutes = Math.floor(elapsedBulbs / MINUTE_MS);
    let offlineBulbsCredited = 0;

    if (completeMinutes > 0) {
      offlineBulbsCredited = completeMinutes * BULBS_PER_MINUTE;
      merged.bulbs += offlineBulbsCredited;
      merged.lastTick += completeMinutes * MINUTE_MS;
    }

    // Offline catch-up for Satiety (-1 / min)
    const elapsedSatiety = Math.max(0, now - merged.lastSatietyTick);
    const satietyMinutes = Math.floor(elapsedSatiety / MINUTE_MS);
    if (satietyMinutes > 0) {
      merged.satiety = Math.max(0, merged.satiety - satietyMinutes * SATIETY_DECAY_PER_MINUTE);
      if (merged.satiety === 0) {
        merged.isStarving = true;
      }
      merged.lastSatietyTick += satietyMinutes * MINUTE_MS;
    }

    // Finalize any completed 10-minute diary intervals
    const finalizedState = finalizeDiaryIntervals(merged, now).nextState;

    saveState(finalizedState);
    return {
      state: finalizedState,
      offlineMinutesCredited: completeMinutes,
      offlineBulbsCredited,
    };
  } catch {
    const fresh = createInitialState(now);
    saveState(fresh);
    return { state: fresh, offlineMinutesCredited: 0, offlineBulbsCredited: 0 };
  }
}

export function saveState(state: GameSaveData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors cleanly
  }
}

const OUTFITS_BY_RARITY: Record<Rarity, OutfitItem[]> = {
  gold: OUTFITS.filter((o) => o.rarity === 'gold'),
  purple: OUTFITS.filter((o) => o.rarity === 'purple'),
  blue: OUTFITS.filter((o) => o.rarity === 'blue'),
  common: OUTFITS.filter((o) => o.rarity === 'common'),
};

function pickOutfit(rarity: Rarity, collection: Record<string, number>): OutfitItem {
  const pool = OUTFITS_BY_RARITY[rarity];
  const unowned = pool.filter((item) => !collection[item.id]);
  if (unowned.length > 0 && Math.random() < 0.72) {
    return unowned[Math.floor(Math.random() * unowned.length)];
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

function rollOutfitRarity(): Rarity {
  // Within the 10% (0.1) outfit pool:
  // Gold = 5% of outfits (= 0.5% overall)
  // Purple = 20% of outfits (= 2.0% overall)
  // Blue = 35% of outfits (= 3.5% overall)
  // Common = 40% of outfits (= 4.0% overall)
  const r = Math.random() * 100;
  if (r < 5) return 'gold';
  if (r < 25) return 'purple';
  if (r < 60) return 'blue';
  return 'common';
}

function rollFoodItem(): FoodItem {
  const totalWeight = FOOD_ITEMS.reduce((acc, f) => acc + f.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const item of FOOD_ITEMS) {
    roll -= item.weight;
    if (roll <= 0) return item;
  }
  return FOOD_ITEMS[0];
}

function rollBulbReward(): { amount: number; rarity: Rarity } {
  // Range: 10 ~ 1000 bulbs
  const r = Math.random();
  if (r < 0.08) {
    // Grand lantern: 500 ~ 1000
    const amount = Math.floor(500 + Math.random() * 501);
    return { amount, rarity: 'purple' };
  }
  if (r < 0.38) {
    // Medium lamp: 120 ~ 480
    const amount = Math.floor(120 + Math.random() * 361);
    return { amount, rarity: 'blue' };
  }
  // Small bulb pouch: 10 ~ 115
  const amount = Math.floor(10 + Math.random() * 106);
  return { amount, rarity: 'common' };
}

export function performGachaPull(
  prev: GameSaveData,
  count: 1 | 10
): { nextState: GameSaveData; results: PullResultItem[]; hasGoldOutfit: boolean } | null {
  const cost = count === 1 ? SINGLE_COST : TEN_COST;
  if (prev.bulbs < cost) return null;

  const nextCollection = { ...prev.collection };
  const nextFoods: Record<FoodId, number> = { ...prev.foodInventory };
  const results: PullResultItem[] = [];
  const newHistoryEntries: HistoryEntry[] = [];

  let bulbs = prev.bulbs - cost;
  let threads = prev.threads;
  let pity = prev.pity;
  let totalPulls = prev.totalPulls;
  let goldCount = prev.goldCount;
  let purpleCount = prev.purpleCount;
  let blueCount = prev.blueCount;
  let commonCount = prev.commonCount;
  let duplicateCount = prev.duplicateCount;
  let supplyPullCount = prev.supplyPullCount;
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    totalPulls += 1;

    // Pity guarantee at 100th pull OR 10% (0.1) outfit chance
    const hitPity = pity >= PITY_LIMIT - 1;
    const isOutfitRoll = hitPity || Math.random() < 0.1;

    if (isOutfitRoll) {
      const rarity: Rarity = hitPity ? 'gold' : rollOutfitRarity();
      const outfit = pickOutfit(rarity, nextCollection);
      const prevOwnedCount = nextCollection[outfit.id] ?? 0;
      const isNew = prevOwnedCount === 0;

      if (isNew) {
        nextCollection[outfit.id] = 1;
      }

      if (rarity === 'gold') {
        goldCount += 1;
        pity = 0;
      } else {
        pity += 1;
        if (rarity === 'purple') purpleCount += 1;
        else if (rarity === 'blue') blueCount += 1;
        else commonCount += 1;
      }

      let convertedBulbs = 0;
      const convertedThreads = 0;
      if (!isNew) {
        duplicateCount += 1;
        convertedBulbs = DUPLICATE_OUTFIT_SELL_BULBS;
        bulbs += convertedBulbs;
      }

      results.push({
        kind: 'outfit',
        rarity,
        pullNumber: totalPulls,
        outfit,
        isNew,
        isPityGold: hitPity,
        isGoldCard: rarity === 'gold',
        convertedBulbs,
        convertedThreads,
      });

      newHistoryEntries.unshift({
        id: `${now}-${i}-${Math.random().toString(36).slice(2, 7)}`,
        pullIndex: totalPulls,
        kind: 'outfit',
        outfitId: outfit.id,
        outfitNumber: outfit.number,
        outfitName: outfit.name,
        title: `${outfit.number} · ${outfit.name}`,
        rarity,
        timestamp: now,
        isNew,
        isPityGold: hitPity,
        convertedBulbs,
        convertedThreads,
      });
    } else {
      // 90% (0.9) non-outfit pool: Food (~58%) or 10~1000 Bulbs (~42%)
      pity += 1;
      supplyPullCount += 1;

      if (Math.random() < 0.58) {
        const food = rollFoodItem();
        nextFoods[food.id] = (nextFoods[food.id] ?? 0) + 1;

        results.push({
          kind: 'food',
          rarity: food.rarity,
          pullNumber: totalPulls,
          food,
          isNew: false,
          isPityGold: false,
          isGoldCard: false,
          convertedBulbs: 0,
          convertedThreads: 0,
        });

        newHistoryEntries.unshift({
          id: `${now}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          pullIndex: totalPulls,
          kind: 'food',
          foodId: food.id,
          title: `食物 · ${food.name}（飽足感 +${food.satietyRestore}）`,
          rarity: food.rarity,
          timestamp: now,
          isNew: false,
          isPityGold: false,
          convertedBulbs: 0,
          convertedThreads: 0,
        });
      } else {
        const bulbDrop = rollBulbReward();
        bulbs += bulbDrop.amount;

        results.push({
          kind: 'bulbs',
          rarity: bulbDrop.rarity,
          pullNumber: totalPulls,
          bulbAmount: bulbDrop.amount,
          isNew: false,
          isPityGold: false,
          isGoldCard: false,
          convertedBulbs: 0,
          convertedThreads: 0,
        });

        newHistoryEntries.unshift({
          id: `${now}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          pullIndex: totalPulls,
          kind: 'bulbs',
          bulbAmount: bulbDrop.amount,
          title: `珍寶燈泡 +${bulbDrop.amount.toLocaleString()}`,
          rarity: bulbDrop.rarity,
          timestamp: now,
          isNew: false,
          isPityGold: false,
          convertedBulbs: 0,
          convertedThreads: 0,
        });
      }
    }
  }

  const nextState: GameSaveData = {
    ...prev,
    bulbs,
    threads,
    pity,
    totalPulls,
    goldCount,
    purpleCount,
    blueCount,
    commonCount,
    duplicateCount,
    supplyPullCount,
    foodInventory: nextFoods,
    collection: nextCollection,
    history: [...newHistoryEntries, ...prev.history].slice(0, 120),
    diaryTracker: {
      ...prev.diaryTracker,
      bulbsSpent: (prev.diaryTracker?.bulbsSpent ?? 0) + cost,
    },
  };

  saveState(nextState);
  const hasGoldOutfit = results.some((r) => r.kind === 'outfit' && r.rarity === 'gold');
  return { nextState, results, hasGoldOutfit };
}

export function feedWitchWithFood(
  prev: GameSaveData,
  foodId: FoodId
): {
  nextState: GameSaveData;
  food: FoodItem;
  gainedSatiety: number;
  recoveredFromStarving: boolean;
  dialogue: string;
} | null {
  if (prev.satiety >= MAX_SATIETY) return null;
  const count = prev.foodInventory[foodId] ?? 0;
  const food = FOOD_MAP[foodId];
  if (!food || count <= 0) return null;

  const nextSatiety = Math.min(MAX_SATIETY, prev.satiety + food.satietyRestore);
  const gainedSatiety = nextSatiety - prev.satiety;
  const recoveredFromStarving = prev.isStarving && nextSatiety >= SATIETY_RECOVER_THRESHOLD;
  const nextIsStarving = prev.isStarving
    ? nextSatiety < SATIETY_RECOVER_THRESHOLD
    : nextSatiety === 0;

  const nextState: GameSaveData = {
    ...prev,
    satiety: nextSatiety,
    isStarving: nextIsStarving,
    foodInventory: {
      ...prev.foodInventory,
      [foodId]: count - 1,
    },
  };

  saveState(nextState);

  const dialoguePool = food.dialogues;
  const dialogue = dialoguePool[Math.floor(Math.random() * dialoguePool.length)];

  return {
    nextState,
    food,
    gainedSatiety,
    recoveredFromStarving,
    dialogue,
  };
}

export function feedWitchAllToFull(prev: GameSaveData): {
  nextState: GameSaveData;
  consumedFoods: { food: FoodItem; count: number }[];
  gainedSatiety: number;
  recoveredFromStarving: boolean;
  dialogue: string;
  highestRarity: Rarity;
} | null {
  if (prev.satiety >= MAX_SATIETY) return null;
  const needed = MAX_SATIETY - prev.satiety;

  const ownedItems = FOOD_ITEMS.filter((f) => (prev.foodInventory[f.id] ?? 0) > 0);
  if (ownedItems.length === 0) return null;

  const totalAvailable = ownedItems.reduce(
    (sum, f) => sum + (prev.foodInventory[f.id] ?? 0) * f.satietyRestore,
    0
  );
  if (totalAvailable <= 0) return null;

  let chosenCounts: Partial<Record<FoodId, number>> = {};

  if (totalAvailable <= needed) {
    for (const f of ownedItems) {
      chosenCounts[f.id] = prev.foodInventory[f.id] ?? 0;
    }
  } else {
    // Bounded DP to pick owned foods reaching >= needed with minimum excess & minimum item count
    const maxRestore = Math.max(...ownedItems.map((f) => f.satietyRestore));
    const maxTarget = needed + maxRestore;
    type DpNode = { count: number; chosen: Partial<Record<FoodId, number>> };
    const dp: Array<DpNode | null> = Array(maxTarget + 1).fill(null);
    dp[0] = { count: 0, chosen: {} };

    const units: FoodItem[] = [];
    for (const f of ownedItems) {
      const owned = prev.foodInventory[f.id] ?? 0;
      const cap = Math.min(owned, Math.ceil(needed / f.satietyRestore));
      for (let k = 0; k < cap; k++) {
        units.push(f);
      }
    }

    for (const unit of units) {
      const val = unit.satietyRestore;
      for (let s = maxTarget; s >= val; s--) {
        const prevNode = dp[s - val];
        if (!prevNode) continue;
        const candCount = prevNode.count + 1;
        const existing = dp[s];
        if (!existing || candCount < existing.count) {
          dp[s] = {
            count: candCount,
            chosen: {
              ...prevNode.chosen,
              [unit.id]: (prevNode.chosen[unit.id] ?? 0) + 1,
            },
          };
        }
      }
    }

    for (let s = needed; s <= maxTarget; s++) {
      if (dp[s]) {
        chosenCounts = dp[s]!.chosen;
        break;
      }
    }
  }

  const nextFoodInventory = { ...prev.foodInventory };
  const consumedFoods: { food: FoodItem; count: number }[] = [];
  let rawRestored = 0;

  for (const f of FOOD_ITEMS) {
    const used = chosenCounts[f.id] ?? 0;
    if (used > 0) {
      nextFoodInventory[f.id] = Math.max(0, (nextFoodInventory[f.id] ?? 0) - used);
      consumedFoods.push({ food: f, count: used });
      rawRestored += used * f.satietyRestore;
    }
  }

  if (consumedFoods.length === 0) return null;

  const nextSatiety = Math.min(MAX_SATIETY, prev.satiety + rawRestored);
  const gainedSatiety = nextSatiety - prev.satiety;
  const recoveredFromStarving = prev.isStarving && nextSatiety >= SATIETY_RECOVER_THRESHOLD;
  const nextIsStarving = prev.isStarving
    ? nextSatiety < SATIETY_RECOVER_THRESHOLD
    : nextSatiety === 0;

  const nextState: GameSaveData = {
    ...prev,
    satiety: nextSatiety,
    isStarving: nextIsStarving,
    foodInventory: nextFoodInventory,
  };

  saveState(nextState);

  const highestRarity: Rarity = consumedFoods.some((c) => c.food.rarity === 'purple')
    ? 'purple'
    : consumedFoods.some((c) => c.food.rarity === 'blue')
      ? 'blue'
      : 'common';

  const summaryNames = consumedFoods
    .map((c) => `${c.food.name}×${c.count}`)
    .join('、');
  const dialogue =
    nextSatiety >= MAX_SATIETY
      ? `一口氣享用了 ${summaryNames}，肚子吃得圓滾滾的好幸福♪`
      : `吃掉了 ${summaryNames}！飽足感恢復了 ${gainedSatiety} 點喔～`;

  return {
    nextState,
    consumedFoods,
    gainedSatiety,
    recoveredFromStarving,
    dialogue,
    highestRarity,
  };
}

export function buyShopOutfit(
  prev: GameSaveData,
  outfitId: string
): { nextState: GameSaveData; outfit: OutfitItem } | null {
  const outfit = OUTFIT_MAP[outfitId];
  if (!outfit || !outfit.isShopExclusive) return null;
  if ((prev.collection[outfit.id] ?? 0) > 0) return null;
  if (prev.bulbs < SHOP_OUTFIT_PRICE) return null;

  const nextCollection = {
    ...prev.collection,
    [outfit.id]: 1,
  };

  const nextState: GameSaveData = {
    ...prev,
    bulbs: prev.bulbs - SHOP_OUTFIT_PRICE,
    collection: nextCollection,
    diaryTracker: {
      ...prev.diaryTracker,
      bulbsSpent: (prev.diaryTracker?.bulbsSpent ?? 0) + SHOP_OUTFIT_PRICE,
    },
  };

  saveState(nextState);
  return { nextState, outfit };
}

export function sellOwnedOutfit(
  prev: GameSaveData,
  outfitId: string
): { nextState: GameSaveData; outfit: OutfitItem; unequippedToDefault: boolean } | null {
  const outfit = OUTFIT_MAP[outfitId];
  if (!outfit || outfit.isDefault) return null;

  const ownedCount = prev.collection[outfit.id] ?? 0;
  if (ownedCount <= 0) return null;

  const nextCollection = { ...prev.collection };
  const remaining = ownedCount - 1;
  if (remaining > 0) {
    nextCollection[outfit.id] = remaining;
  } else {
    delete nextCollection[outfit.id];
  }

  const unequippedToDefault = remaining === 0 && prev.equippedOutfitId === outfit.id;

  const nextState: GameSaveData = {
    ...prev,
    bulbs: prev.bulbs + SELL_OUTFIT_PRICE,
    collection: nextCollection,
    equippedOutfitId: unequippedToDefault ? DEFAULT_OUTFIT.id : prev.equippedOutfitId,
  };

  saveState(nextState);
  return { nextState, outfit, unequippedToDefault };
}

export function buyPetSupply(
  prev: GameSaveData,
  supplyId: PetSupplyId
): { nextState: GameSaveData; item: PetSupplyItem } | null {
  const item = PET_SUPPLY_MAP[supplyId];
  if (!item) return null;
  const currentOwned = prev.petSupplies?.[supplyId] ?? 0;
  if (currentOwned >= item.maxQuantity) return null;
  if (prev.bulbs < item.price) return null;

  const nextPetSupplies: Record<PetSupplyId, number> = {
    ...createEmptyPetSupplies(),
    ...prev.petSupplies,
    [supplyId]: Math.min(item.maxQuantity, currentOwned + 1),
  };

  const existingOrder = Array.isArray(prev.petSupplyOrder) ? prev.petSupplyOrder : [];
  const nextOrder: PetSupplyId[] =
    item.displayOnStage && !existingOrder.includes(supplyId)
      ? [...existingOrder, supplyId]
      : existingOrder;

  const nextState: GameSaveData = {
    ...prev,
    bulbs: prev.bulbs - item.price,
    petSupplies: nextPetSupplies,
    collarEquipped: supplyId === 'collar' ? true : prev.collarEquipped,
    petSupplyOrder: nextOrder,
    diaryTracker: {
      ...prev.diaryTracker,
      bulbsSpent: (prev.diaryTracker?.bulbsSpent ?? 0) + item.price,
    },
  };

  saveState(nextState);
  return { nextState, item };
}

export function toggleCollarEquipped(prev: GameSaveData): GameSaveData | null {
  if ((prev.petSupplies?.collar ?? 0) <= 0) return null;
  const nextState: GameSaveData = {
    ...prev,
    collarEquipped: !prev.collarEquipped,
  };
  saveState(nextState);
  return nextState;
}

export function updateFruitGameHighScore(
  prev: GameSaveData,
  score: number
): GameSaveData {
  const best = Math.max(prev.fruitGameHighScore ?? 0, Math.max(0, Math.floor(score)));
  const nextState: GameSaveData = {
    ...prev,
    fruitGameHighScore: best,
  };
  saveState(nextState);
  return nextState;
}

export function recordFruitGameScoreAndBulbs(
  prev: GameSaveData,
  gainedPoints: number,
  currentScore: number
): GameSaveData {
  const safeGained = Math.max(0, Math.floor(gainedPoints));
  const best = Math.max(
    prev.fruitGameHighScore ?? 0,
    Math.max(0, Math.floor(currentScore))
  );
  const nextState: GameSaveData = {
    ...prev,
    bulbs: prev.bulbs + safeGained,
    fruitGameHighScore: best,
  };
  saveState(nextState);
  return nextState;
}

export function resetPlayTimeSeconds(prev: GameSaveData): GameSaveData {
  const nextState: GameSaveData = {
    ...prev,
    playTimeSeconds: 0,
  };
  saveState(nextState);
  return nextState;
}

export function getTopWornOutfit(
  outfitWearSeconds: Record<string, number>,
  fallbackOutfitId: string
): OutfitItem {
  const fallback = OUTFIT_MAP[fallbackOutfitId] ?? DEFAULT_OUTFIT;
  let bestId = fallback.id;
  let bestSeconds = outfitWearSeconds[fallback.id] ?? 0;

  for (const [id, seconds] of Object.entries(outfitWearSeconds)) {
    if (OUTFIT_MAP[id] && seconds > bestSeconds) {
      bestId = id;
      bestSeconds = seconds;
    }
  }

  return OUTFIT_MAP[bestId] ?? fallback;
}

export function finalizeDiaryIntervals(
  prev: GameSaveData,
  now = Date.now()
): { nextState: GameSaveData; createdEntries: DiaryEntry[] } {
  const tracker = prev.diaryTracker ?? {
    periodStartTime: now,
    outfitWearSeconds: {},
    bulbsSpent: 0,
    beachPhotosTaken: 0,
  };

  const elapsed = Math.max(0, now - tracker.periodStartTime);
  if (elapsed < DIARY_INTERVAL_MS) {
    return { nextState: prev, createdEntries: [] };
  }

  const totalIntervals = Math.floor(elapsed / DIARY_INTERVAL_MS);
  const maxCaughtUp = 12;
  let cursorStart = tracker.periodStartTime;
  if (totalIntervals > maxCaughtUp) {
    cursorStart += (totalIntervals - maxCaughtUp) * DIARY_INTERVAL_MS;
  }

  const intervalsToCreate = Math.min(totalIntervals, maxCaughtUp);
  const baseEntryNumber =
    prev.diaryEntries.length > 0
      ? Math.max(...prev.diaryEntries.map((e) => e.entryNumber))
      : 0;

  const createdEntries: DiaryEntry[] = [];
  for (let i = 0; i < intervalsToCreate; i++) {
    const startTime = cursorStart + i * DIARY_INTERVAL_MS;
    const endTime = startTime + DIARY_INTERVAL_MS;
    const isFirstActivePeriod = i === 0;
    const topOutfit = getTopWornOutfit(
      isFirstActivePeriod ? tracker.outfitWearSeconds : {},
      prev.equippedOutfitId
    );
    const entryNumber = baseEntryNumber + i + 1;

    createdEntries.push({
      id: `diary-${endTime}-${entryNumber}`,
      entryNumber,
      startTime,
      endTime,
      topOutfitId: topOutfit.id,
      topOutfitName: topOutfit.name,
      bulbsSpent: isFirstActivePeriod ? tracker.bulbsSpent : 0,
      beachPhotoCount: isFirstActivePeriod ? tracker.beachPhotosTaken : 0,
    });
  }

  const nextStartTime = cursorStart + intervalsToCreate * DIARY_INTERVAL_MS;
  const nextState: GameSaveData = {
    ...prev,
    diaryEntries: [...createdEntries.reverse(), ...prev.diaryEntries].slice(0, 60),
    diaryTracker: {
      periodStartTime: nextStartTime,
      outfitWearSeconds: {},
      bulbsSpent: 0,
      beachPhotosTaken: 0,
    },
  };

  return { nextState, createdEntries: [...createdEntries].reverse() };
}

export function tickDiarySecond(
  prev: GameSaveData,
  now = Date.now()
): { nextState: GameSaveData; createdEntry: DiaryEntry | null } {
  const tracker = prev.diaryTracker ?? {
    periodStartTime: now,
    outfitWearSeconds: {},
    bulbsSpent: 0,
    beachPhotosTaken: 0,
  };

  const outfitId = OUTFIT_MAP[prev.equippedOutfitId]
    ? prev.equippedOutfitId
    : DEFAULT_OUTFIT.id;

  const incremented: GameSaveData = {
    ...prev,
    diaryTracker: {
      ...tracker,
      outfitWearSeconds: {
        ...tracker.outfitWearSeconds,
        [outfitId]: (tracker.outfitWearSeconds[outfitId] ?? 0) + 1,
      },
    },
  };

  const { nextState, createdEntries } = finalizeDiaryIntervals(incremented, now);
  return {
    nextState,
    createdEntry:
      createdEntries.length > 0
        ? createdEntries[createdEntries.length - 1]
        : null,
  };
}

export function recordDiaryBeachPhoto(prev: GameSaveData): GameSaveData {
  const tracker = prev.diaryTracker ?? {
    periodStartTime: Date.now(),
    outfitWearSeconds: {},
    bulbsSpent: 0,
    beachPhotosTaken: 0,
  };
  const nextState: GameSaveData = {
    ...prev,
    diaryTracker: {
      ...tracker,
      beachPhotosTaken: (tracker.beachPhotosTaken ?? 0) + 1,
    },
  };
  saveState(nextState);
  return nextState;
}

export function setEndingPhase(
  prev: GameSaveData,
  endingPhase: EndingPhase
): GameSaveData {
  const nextState: GameSaveData = {
    ...prev,
    endingPhase,
  };
  saveState(nextState);
  return nextState;
}

export function setTvPoweredOn(
  prev: GameSaveData,
  tvPoweredOn: boolean
): GameSaveData {
  const nextState: GameSaveData = {
    ...prev,
    tvPoweredOn,
  };
  saveState(nextState);
  return nextState;
}

export function resetSaveToInitial(now = Date.now()): GameSaveData {
  const fresh = createInitialState(now);
  saveState(fresh);
  return fresh;
}
