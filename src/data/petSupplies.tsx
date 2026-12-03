import React from 'react';

export type PetSupplyId =
  | 'collar'
  | 'cat_food'
  | 'premium_cat_food'
  | 'water'
  | 'mouse_toy'
  | 'catnip_wand';

export interface PetSupplyItem {
  id: PetSupplyId;
  name: string;
  price: number;
  maxQuantity: number;
  oneTimeOnly: boolean;
  displayOnStage: boolean;
  categoryLabel: string;
  description: string;
  accentColor: string;
}

export const PET_SUPPLIES: PetSupplyItem[] = [
  {
    id: 'collar',
    name: '寵物項圈',
    price: 680,
    maxQuantity: 1,
    oneTimeOnly: true,
    displayOnStage: false,
    categoryLabel: '限購 1 個 · 穿戴飾品',
    description:
      '柔軟紅絲絨搭配金色小鈴鐺的橘貓專屬項圈；購買後橘貓會戴上項圈，可隨時切換配戴或取下（主畫面與海灘場景同步）。',
    accentColor: '#e63946',
  },
  {
    id: 'cat_food',
    name: '貓糧',
    price: 120,
    maxQuantity: 1,
    oneTimeOnly: true,
    displayOnStage: true,
    categoryLabel: '限購 1 份 · 日常主食',
    description:
      '香酥可口的小魚造型營養貓咪乾糧，限購買 1 份且購買後不可再次購買；點擊主畫面上的貓糧即可讓橘貓大口享用。',
    accentColor: '#f4a261',
  },
  {
    id: 'premium_cat_food',
    name: '高級貓糧',
    price: 350,
    maxQuantity: 1,
    oneTimeOnly: true,
    displayOnStage: true,
    categoryLabel: '限購 1 份 · 頂級主食',
    description:
      '嚴選深海鮭魚與干貝製成的奢華無穀貓咪饗宴罐頭，限購買 1 份且購買後不可再次購買；點擊主畫面上的高級貓糧可欣賞橘貓幸福進食！',
    accentColor: '#ffd166',
  },
  {
    id: 'water',
    name: '寵物飲用水',
    price: 60,
    maxQuantity: 1,
    oneTimeOnly: true,
    displayOnStage: true,
    categoryLabel: '限購 1 份 · 清爽補水',
    description:
      '低礦物質純淨山泉水，溫和呵護貓咪健康，限購買 1 份且購買後不可再次購買；點擊主畫面上的飲用水即可看橘貓低頭喝水。',
    accentColor: '#72d5ff',
  },
  {
    id: 'mouse_toy',
    name: '老鼠玩具',
    price: 240,
    maxQuantity: 1,
    oneTimeOnly: true,
    displayOnStage: true,
    categoryLabel: '限購 1 個 · 互動玩具',
    description:
      '毛絨柔軟又耐咬的經典發條小老鼠玩具，限購買 1 個；點擊主畫面上的老鼠玩具即可看橘貓開心叼著它散步！',
    accentColor: '#d7a8e8',
  },
  {
    id: 'catnip_wand',
    name: '貓薄荷逗貓棒',
    price: 280,
    maxQuantity: 1,
    oneTimeOnly: true,
    displayOnStage: true,
    categoryLabel: '限購 1 支 · 逗貓神器',
    description:
      '綴有羽毛與天然貓薄荷香包的手持逗貓棒，購買後即為已擁有且不可再次購買；點擊主畫面逗貓棒即可陪橘貓玩耍！',
    accentColor: '#80ed99',
  },
];

export const PET_SUPPLY_MAP: Record<PetSupplyId, PetSupplyItem> = Object.fromEntries(
  PET_SUPPLIES.map((item) => [item.id, item])
) as Record<PetSupplyId, PetSupplyItem>;

export const PetSupplyIcon: React.FC<{ id: PetSupplyId; className?: string }> = ({
  id,
  className = 'h-12 w-12',
}) => {
  switch (id) {
    case 'collar':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse
            cx="32"
            cy="28"
            rx="21"
            ry="13"
            fill="none"
            stroke="#331c2c"
            strokeWidth="10"
          />
          <ellipse
            cx="32"
            cy="28"
            rx="21"
            ry="13"
            fill="none"
            stroke="#d92b3a"
            strokeWidth="6.5"
          />
          <ellipse
            cx="32"
            cy="27"
            rx="21"
            ry="13"
            fill="none"
            stroke="#ff6b78"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Gold buckle */}
          <rect
            x="28"
            y="12"
            width="8"
            height="7"
            rx="2"
            fill="#ffd15c"
            stroke="#331c2c"
            strokeWidth="2"
          />
          {/* Bell */}
          <circle
            cx="32"
            cy="46"
            r="8"
            fill="#ffe066"
            stroke="#331c2c"
            strokeWidth="2.4"
          />
          <path d="M25,46 L39,46" stroke="#331c2c" strokeWidth="1.8" />
          <circle cx="32" cy="49.5" r="2" fill="#331c2c" />
        </svg>
      );

    case 'cat_food':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Bag */}
          <path
            d="M17,14 L47,14 L50,52 C50,55 47,57 44,57 L20,57 C17,57 14,55 14,52 Z"
            fill="#e8873a"
            stroke="#331c2c"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M16,14 L20,9 L44,9 L48,14 Z"
            fill="#ffd089"
            stroke="#331c2c"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Label */}
          <rect
            x="20"
            y="24"
            width="24"
            height="20"
            rx="4"
            fill="#fff4de"
            stroke="#331c2c"
            strokeWidth="1.8"
          />
          {/* Fish icon on bag */}
          <ellipse cx="33" cy="34" rx="7" ry="4.2" fill="#f27a30" />
          <polygon points="24,34 20,30 20,38" fill="#f27a30" />
          <circle cx="36.5" cy="33.2" r="1" fill="#331c2c" />
        </svg>
      );

    case 'premium_cat_food':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Luxury gold-rimmed tin can */}
          <rect
            x="14"
            y="20"
            width="36"
            height="32"
            rx="6"
            fill="#ffcf56"
            stroke="#331c2c"
            strokeWidth="2.4"
          />
          <ellipse
            cx="32"
            cy="20"
            rx="18"
            ry="6.5"
            fill="#fff0b8"
            stroke="#331c2c"
            strokeWidth="2.2"
          />
          {/* Label band */}
          <rect
            x="15"
            y="28"
            width="34"
            height="16"
            fill="#9b2242"
            stroke="#331c2c"
            strokeWidth="1.6"
          />
          {/* Crown emblem */}
          <path
            d="M25,39 L25,32 L29,35 L32,30 L35,35 L39,32 L39,39 Z"
            fill="#ffe27a"
          />
          {/* Pull tab */}
          <circle
            cx="36"
            cy="19.5"
            r="2.5"
            fill="none"
            stroke="#331c2c"
            strokeWidth="1.8"
          />
        </svg>
      );

    case 'water':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Water bowl & crystal bottle drop */}
          <path
            d="M32,8 C32,8 21,21 21,28 C21,34 26,39 32,39 C38,39 43,34 43,28 C43,21 32,8 32,8 Z"
            fill="#70d6ff"
            stroke="#331c2c"
            strokeWidth="2.2"
          />
          <ellipse cx="28.5" cy="25" rx="2.5" ry="5" fill="#ffffff" opacity="0.65" />
          {/* Pet bowl */}
          <path
            d="M14,42 L50,42 L54,54 C54,56 52,57 49,57 L15,57 C12,57 10,56 10,54 Z"
            fill="#56b2e8"
            stroke="#331c2c"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse
            cx="32"
            cy="42"
            rx="18"
            ry="4"
            fill="#b8eeff"
            stroke="#331c2c"
            strokeWidth="2"
          />
        </svg>
      );

    case 'mouse_toy':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Tail */}
          <path
            d="M46,40 C56,38 58,28 50,24 C45,22 48,16 54,15"
            fill="none"
            stroke="#ff8fab"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Mouse plush body */}
          <ellipse
            cx="31"
            cy="39"
            rx="17"
            ry="12"
            fill="#d9cbe8"
            stroke="#331c2c"
            strokeWidth="2.4"
          />
          {/* Ears */}
          <circle
            cx="24"
            cy="24"
            r="6.5"
            fill="#d9cbe8"
            stroke="#331c2c"
            strokeWidth="2.2"
          />
          <circle cx="24" cy="24" r="3.4" fill="#ff9ebb" />
          <circle
            cx="33"
            cy="25"
            r="5.5"
            fill="#c3b1d6"
            stroke="#331c2c"
            strokeWidth="2"
          />
          {/* Eye & pink nose */}
          <circle cx="21" cy="36" r="2" fill="#331c2c" />
          <circle cx="14" cy="40" r="2.8" fill="#ff6b98" stroke="#331c2c" strokeWidth="1.5" />
          {/* Windup key */}
          <circle cx="43" cy="34" r="3.5" fill="#ffd15c" stroke="#331c2c" strokeWidth="1.6" />
        </svg>
      );

    case 'catnip_wand':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Wand stick */}
          <path
            d="M12,54 L42,16"
            stroke="#b57445"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* String */}
          <path
            d="M42,16 Q48,26 44,36"
            fill="none"
            stroke="#ffd873"
            strokeWidth="2"
            strokeDasharray="3 2"
          />
          {/* Feathers & leaf pouch */}
          <ellipse
            cx="45"
            cy="41"
            rx="6"
            ry="10"
            transform="rotate(15 45 41)"
            fill="#6ee7b7"
            stroke="#331c2c"
            strokeWidth="2"
          />
          <ellipse
            cx="49"
            cy="43"
            rx="4.5"
            ry="8.5"
            transform="rotate(-18 49 43)"
            fill="#ff9ebb"
            stroke="#331c2c"
            strokeWidth="2"
          />
          <circle cx="44" cy="34" r="3.5" fill="#ffe066" stroke="#331c2c" strokeWidth="1.8" />
        </svg>
      );
  }
};
