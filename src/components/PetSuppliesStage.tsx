import React from 'react';
import { PET_SUPPLIES, PET_SUPPLY_MAP, PetSupplyIcon, PetSupplyId } from '../data/petSupplies';
import { CatActionMode } from './OrangeCatCanvas';

interface PetSuppliesStageProps {
  petSupplies: Record<PetSupplyId, number>;
  petSupplyOrder: PetSupplyId[];
  activeSupplyAction?: CatActionMode | null;
  disabled?: boolean;
  onUseSupply: (supplyId: Exclude<PetSupplyId, 'collar'>) => void;
  className?: string;
}

const DISPLAYABLE_DEFAULT_ORDER: PetSupplyId[] = PET_SUPPLIES.filter(
  (p) => p.displayOnStage
).map((p) => p.id);

const SUPPLY_TO_ACTION: Record<Exclude<PetSupplyId, 'collar'>, CatActionMode> = {
  cat_food: 'eat_food',
  premium_cat_food: 'eat_premium',
  water: 'drink_water',
  mouse_toy: 'bite_mouse',
  catnip_wand: 'play_wand',
};

export const PetSuppliesStage: React.FC<PetSuppliesStageProps> = ({
  petSupplies,
  petSupplyOrder,
  activeSupplyAction = null,
  disabled = false,
  onUseSupply,
  className = '',
}) => {
  const orderedIds: Array<Exclude<PetSupplyId, 'collar'>> = [];
  for (const id of petSupplyOrder) {
    if (
      id !== 'collar' &&
      (petSupplies[id] ?? 0) > 0 &&
      !orderedIds.includes(id)
    ) {
      orderedIds.push(id);
    }
  }
  for (const id of DISPLAYABLE_DEFAULT_ORDER) {
    if (id !== 'collar' && (petSupplies[id] ?? 0) > 0 && !orderedIds.includes(id)) {
      orderedIds.push(id);
    }
  }

  if (orderedIds.length === 0) return null;

  return (
    <div
      className={`pointer-events-auto flex flex-nowrap items-end gap-1.5 sm:gap-2 ${className}`}
      aria-label="已購買的橘貓寵物用品（點擊即可互動）"
    >
      {orderedIds.map((id) => {
        const item = PET_SUPPLY_MAP[id];
        const count = petSupplies[id] ?? 0;
        if (!item || count <= 0) return null;

        const isPlayingThis = activeSupplyAction === SUPPLY_TO_ACTION[id];

        return (
          <button
            key={id}
            type="button"
            disabled={disabled}
            onClick={(e) => {
              e.stopPropagation();
              if (disabled) return;
              onUseSupply(id);
            }}
            title={`點擊使用「${item.name}」（目前擁有 ${count}/${item.maxQuantity}）`}
            aria-label={`點擊使用${item.name}`}
            className={`group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-[#241338]/82 p-1 shadow-[0_6px_14px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform sm:h-14 sm:w-14 ${
              isPlayingThis
                ? 'border-[#ffe27a] ring-2 ring-[#ffe27a]/80 -translate-y-1'
                : disabled
                  ? 'border-[#f5c451]/30 opacity-60 cursor-not-allowed'
                  : 'border-[#f5c451]/45 cursor-pointer hover:-translate-y-0.5 hover:border-[#ffd873] active:scale-95'
            }`}
          >
            <PetSupplyIcon id={id} className="h-10 w-10 sm:h-11 sm:w-11" />
            {count > 1 && (
              <span className="pointer-events-none absolute -right-1.5 -top-1.5 rounded-md border border-[#ffd873]/60 bg-[#2d1845] px-1.5 font-mono-num text-xs font-extrabold leading-tight text-[#ffe399] shadow">
                ×{count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
