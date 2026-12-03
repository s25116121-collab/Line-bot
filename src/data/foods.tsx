import React from 'react';
import { Rarity } from './outfits';

export type FoodId =
  | 'milk'
  | 'bread'
  | 'carrot'
  | 'veggies'
  | 'burger'
  | 'fries'
  | 'drumstick';

export interface FoodItem {
  id: FoodId;
  name: string;
  rarity: Rarity;
  satietyRestore: number;
  weight: number;
  description: string;
  dialogues: string[];
  accentColor: string;
}

export const FOOD_ITEMS: FoodItem[] = [
  {
    id: 'veggies',
    name: '青菜',
    rarity: 'common',
    satietyRestore: 8,
    weight: 22,
    description: '清脆鮮嫩的魔法田園青菜，清爽無負擔。',
    dialogues: [
      '脆脆的青菜！雖然不是甜食，但補充維他命也很重要呢～',
      '嚼嚼……吃了青菜覺得眼睛都變亮了！',
    ],
    accentColor: '#6ad17a',
  },
  {
    id: 'carrot',
    name: '胡蘿蔔',
    rarity: 'common',
    satietyRestore: 10,
    weight: 20,
    description: '橘紅香甜的秋收胡蘿蔔，連小兔精靈都喜歡。',
    dialogues: [
      '咔滋咔滋！這根胡蘿蔔好甜呀，像秋天的陽光一樣～',
      '橘澄澄的胡蘿蔔，跟我的南瓜蝴蝶結好搭呢！',
    ],
    accentColor: '#ff9642',
  },
  {
    id: 'milk',
    name: '牛奶',
    rarity: 'common',
    satietyRestore: 12,
    weight: 18,
    description: '溫熱濃醇的玻璃瓶裝鮮奶，散發淡淡奶香。',
    dialogues: [
      '咕嚕咕嚕～熱呼呼的鮮奶喝完肚子好暖和！',
      '嘴巴沾到一圈白鬍子了嗎？嘻嘻，牛奶好好喝～',
    ],
    accentColor: '#e8f5ff',
  },
  {
    id: 'fries',
    name: '薯條',
    rarity: 'blue',
    satietyRestore: 15,
    weight: 15,
    description: '金黃酥脆的現炸薯條，撒上微鹹魔法海鹽。',
    dialogues: [
      '一根接一根停不下來！剛炸好的脆薯條最棒了～',
      '外酥內軟的黃金薯條！跳舞都更有節奏了♪',
    ],
    accentColor: '#ffd454',
  },
  {
    id: 'bread',
    name: '麵包',
    rarity: 'blue',
    satietyRestore: 18,
    weight: 12,
    description: '剛出爐的鬆軟金黃奶油吐司麵包，香氣四溢。',
    dialogues: [
      '軟綿綿的現烤麵包～咬下去滿滿的奶油香氣！',
      '好幸福的烘焙香味呀，感覺又能多施幾個魔法了！',
    ],
    accentColor: '#f2b866',
  },
  {
    id: 'drumstick',
    name: '雞腿',
    rarity: 'purple',
    weight: 8,
    satietyRestore: 25,
    description: '焦糖色酥烤多汁大雞腿，令人垂涎的夜宴佳餚。',
    dialogues: [
      '哇啊！油亮亮的大雞腿！大口咬下去太滿足啦～',
      '香噴噴的烤雞腿！這份美味值得跳一首慶祝之舞♪',
    ],
    accentColor: '#e67c3e',
  },
  {
    id: 'burger',
    name: '漢堡',
    rarity: 'purple',
    weight: 5,
    satietyRestore: 32,
    description: '夾滿厚實肉排、起司與生菜的豪華雙層漢堡。',
    dialogues: [
      '超級豪華的大漢堡！！吃一口飽足感瞬間爆棚啦～',
      '起司和肉汁在嘴裡化開了！今天是最幸福的小魔女♪',
    ],
    accentColor: '#f7a940',
  },
];

export const FOOD_MAP: Record<FoodId, FoodItem> = Object.fromEntries(
  FOOD_ITEMS.map((f) => [f.id, f])
) as Record<FoodId, FoodItem>;

export const FoodIcon: React.FC<{ id: FoodId; className?: string }> = ({
  id,
  className = 'h-12 w-12',
}) => {
  switch (id) {
    case 'milk':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M24,10 L40,10 L42,18 L46,24 L46,52 C46,55 44,57 40,57 L24,57 C20,57 18,55 18,52 L18,24 L22,18 Z"
            fill="#f4fbff"
            stroke="#321d33"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="23" y="8" width="18" height="5" rx="2" fill="#63a8e8" stroke="#321d33" strokeWidth="2.5" />
          <path d="M19,32 L45,32 L45,51 C45,54 43,55 40,55 L24,55 C21,55 19,54 19,51 Z" fill="#dff0ff" />
          <circle cx="32" cy="41" r="6" fill="#7fc0f7" opacity="0.55" />
          <path d="M23,25 L23,48" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        </svg>
      );
    case 'bread':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M14,28 C10,18 20,11 32,11 C44,11 54,18 50,28 L50,49 C50,53 47,55 43,55 L21,55 C17,55 14,53 14,49 Z"
            fill="#d9893d"
            stroke="#321d33"
            strokeWidth="3"
          />
          <path
            d="M19,30 C16,22 23,16 32,16 C41,16 48,22 45,30 L45,48 C45,50 43,51 41,51 L23,51 C21,51 19,50 19,48 Z"
            fill="#ffe5b4"
          />
          <rect x="26" y="29" width="12" height="10" rx="2" fill="#ffd257" transform="rotate(-12 32 34)" />
        </svg>
      );
    case 'carrot':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M42,18 C46,10 52,10 52,16 C56,14 58,20 50,24 C56,26 52,32 45,28 Z"
            fill="#57b857"
            stroke="#321d33"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M36,20 C44,16 49,22 45,30 L21,54 C17,57 12,53 14,48 L30,24 C32,21 34,21 36,20 Z"
            fill="#ff872e"
            stroke="#321d33"
            strokeWidth="3"
          />
          <path d="M31,29 L37,33 M25,38 L31,42" stroke="#b84b14" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'veggies':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M16,38 C10,28 16,14 28,15 C34,9 46,12 48,22 C56,26 54,40 44,44 L36,54 L26,54 L20,44 Z"
            fill="#56bf65"
            stroke="#321d33"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M24,48 L32,24 L40,48" fill="none" stroke="#c8f7ca" strokeWidth="3" strokeLinecap="round" />
          <path d="M32,34 L23,27 M32,38 L42,31" stroke="#c8f7ca" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'burger':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Top bun */}
          <path
            d="M12,28 C12,14 52,14 52,28 Z"
            fill="#f2a846"
            stroke="#321d33"
            strokeWidth="3"
          />
          {/* Sesame seeds */}
          <ellipse cx="24" cy="21" rx="2" ry="1" fill="#fff2c9" />
          <ellipse cx="34" cy="19" rx="2" ry="1" fill="#fff2c9" />
          <ellipse cx="42" cy="22" rx="2" ry="1" fill="#fff2c9" />
          {/* Lettuce */}
          <path
            d="M10,32 Q16,27 22,32 Q28,37 34,32 Q40,27 46,32 Q51,36 54,31"
            fill="none"
            stroke="#5ccf68"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Cheese & Patty */}
          <rect x="11" y="34" width="42" height="8" rx="4" fill="#7a3b23" stroke="#321d33" strokeWidth="2.5" />
          <polygon points="18,34 32,42 44,34" fill="#ffd645" />
          {/* Bottom bun */}
          <path
            d="M13,43 L51,43 C51,50 47,53 42,53 L22,53 C17,53 13,50 13,43 Z"
            fill="#eba03d"
            stroke="#321d33"
            strokeWidth="3"
          />
        </svg>
      );
    case 'fries':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g fill="#ffd447" stroke="#321d33" strokeWidth="2.4">
            <rect x="18" y="13" width="6" height="24" rx="2" transform="rotate(-10 21 25)" />
            <rect x="26" y="10" width="6" height="26" rx="2" />
            <rect x="34" y="11" width="6" height="25" rx="2" transform="rotate(6 37 24)" />
            <rect x="41" y="15" width="6" height="22" rx="2" transform="rotate(14 44 26)" />
          </g>
          <path
            d="M15,28 L49,28 L45,54 C44,56 42,57 40,57 L24,57 C22,57 20,56 19,54 Z"
            fill="#d94141"
            stroke="#321d33"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="43" r="6" fill="#ffd447" />
        </svg>
      );
    case 'drumstick':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M38,40 L48,50 C51,53 55,51 54,47 C57,46 57,41 53,40 L42,32 Z"
            fill="#fff4e3"
            stroke="#321d33"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M14,22 C10,30 15,42 26,44 C34,45 43,41 44,34 C45,27 38,18 30,15 C23,12 17,15 14,22 Z"
            fill="#d96c2b"
            stroke="#321d33"
            strokeWidth="3"
          />
          <ellipse cx="24" cy="23" rx="6" ry="3.5" transform="rotate(-24 24 23)" fill="#f59a56" />
        </svg>
      );
  }
};
