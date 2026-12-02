import React from 'react';
import { Rarity } from '../data/outfits';

interface MistboundBackdropProps {
  isPulling: boolean;
  pullGlowRarity: Rarity | null;
  pullHasGoldOutfit?: boolean;
  pullAnimKey?: number;
}

export const MistboundBackdrop: React.FC<MistboundBackdropProps> = ({
  isPulling,
  pullGlowRarity,
  pullHasGoldOutfit = false,
  pullAnimKey = 0,
}) => {
  const orbGlowColor =
    pullGlowRarity === 'gold'
      ? 'rgba(255, 212, 82, 0.92)'
      : pullGlowRarity === 'purple'
        ? 'rgba(206, 132, 255, 0.92)'
        : pullGlowRarity === 'blue'
          ? 'rgba(92, 196, 255, 0.88)'
          : 'rgba(199, 114, 255, 0.78)';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Twilight Sky Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 80% 34%, rgba(255, 224, 158, 0.22) 0%, rgba(114, 65, 134, 0.38) 28%, rgba(44, 24, 66, 0.96) 72%, #1d102b 100%), linear-gradient(180deg, #27153c 0%, #4d2c69 54%, #6a3e7d 80%, #2c193f 100%)',
        }}
      />

      {/* Full Moon (Top Right behind Castle) */}
      <div
        className="animate-float-slow absolute right-[8%] top-[10%] h-44 w-44 rounded-full sm:h-56 sm:w-56 md:h-64 md:w-64"
        style={{
          background:
            'radial-gradient(circle at 42% 42%, #fff8dc 0%, #ffdf9a 58%, rgba(255, 200, 115, 0.15) 85%, transparent 100%)',
          boxShadow: '0 0 90px 24px rgba(255, 215, 130, 0.32)',
        }}
      />

      {/* Twinkling Stars */}
      <svg
        viewBox="0 0 1440 810"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <g fill="#f6d8ff" opacity="0.65">
          <circle cx="180" cy="110" r="1.8" />
          <circle cx="320" cy="70" r="2.2" />
          <circle cx="490" cy="140" r="1.6" />
          <circle cx="660" cy="95" r="2" />
          <circle cx="880" cy="78" r="2.2" />
          <circle cx="1010" cy="160" r="1.5" />
          <circle cx="440" cy="240" r="1.8" />
        </g>

        {/* Left Gnarled Silhouette Branch */}
        <path
          d="M-20,0 L160,0 C130,38 92,72 52,118 C110,96 168,82 232,92 C170,115 118,142 64,174 C105,180 148,195 190,224 C132,216 86,210 38,225 C12,250 -10,290 -20,330 Z"
          fill="#221233"
          opacity="0.92"
        />
        <path
          d="M110,118 C154,104 198,108 242,130"
          stroke="#221233"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Haunted Gothic Castle Silhouette (Right) */}
        <g fill="#3a2154" opacity="0.95">
          <path d="M980,540 L980,410 L1020,390 L1020,335 L1045,270 L1070,335 L1070,390 L1105,390 L1105,305 L1140,210 L1175,305 L1175,360 L1210,360 L1210,270 L1238,175 L1266,270 L1266,380 L1305,355 L1335,280 L1365,355 L1365,540 Z" />
          {/* Roof Spires */}
          <polygon points="1140,165 1134,215 1146,215" />
          <polygon points="1238,125 1232,180 1244,180" />
          <polygon points="1045,235 1040,275 1050,275" />
        </g>

        {/* Glowing Amber Castle Windows */}
        <g fill="#ffd074">
          <path d="M1133,315 A7,9 0 0 1 1147,315 L1147,335 L1133,335 Z" />
          <path d="M1226,285 A12,14 0 0 1 1250,285 L1250,318 L1226,318 Z" />
          <path d="M1230,365 A9,12 0 0 1 1248,365 L1248,395 L1230,395 Z" />
          <path d="M1185,410 A8,11 0 0 1 1201,410 L1201,435 L1185,435 Z" />
          <path d="M1275,415 A8,11 0 0 1 1291,415 L1291,442 L1275,442 Z" />
        </g>

        {/* Distant Iron Fence & Tombstone Silhouettes */}
        <g fill="#38204f" opacity="0.85">
          <rect x="460" y="555" width="980" height="8" />
          <rect x="460" y="520" width="980" height="4" />
          {Array.from({ length: 22 }).map((_, idx) => {
            const x = 480 + idx * 44;
            return (
              <path
                key={idx}
                d={`M${x},580 L${x},496 L${x + 4},485 L${x + 8},496 L${x + 8},580 Z`}
              />
            );
          })}
          {/* Left gravestones */}
          <path d="M510,565 L510,515 Q526,498 542,515 L542,565 Z" />
          <path d="M565,565 L565,528 Q576,515 587,528 L587,565 Z" />
        </g>

        {/* Flying Bats */}
        <g fill="#2b1742" className="animate-bat" style={{ transformOrigin: '1080px 180px' }}>
          <path d="M1040,175 Q1058,158 1072,172 Q1076,164 1080,170 Q1084,164 1088,172 Q1102,158 1120,175 Q1098,180 1088,188 Q1080,182 1072,188 Q1062,180 1040,175 Z" />
          <path d="M1115,216 Q1128,205 1138,214 Q1142,208 1146,214 Q1156,205 1170,216 Q1154,220 1146,226 Q1140,221 1134,226 Q1126,220 1115,216 Z" />
        </g>

        {/* Drifting Purple Mist Clouds */}
        <g className="animate-mist" fill="#6b3e82" opacity="0.45">
          <ellipse cx="260" cy="595" rx="220" ry="42" />
          <ellipse cx="720" cy="560" rx="280" ry="50" />
          <ellipse cx="1180" cy="585" rx="260" ry="46" />
        </g>

        {/* Cobblestone Ground Floor */}
        <path
          d="M0,620 Q420,575 780,605 Q1140,632 1440,590 L1440,810 L0,810 Z"
          fill="#4a3154"
        />
        <path
          d="M0,660 Q450,618 900,645 Q1220,664 1440,632 L1440,810 L0,810 Z"
          fill="#372242"
        />
        {/* Subtle stone paving lines */}
        <g stroke="#2a1935" strokeWidth="2" opacity="0.55" fill="none">
          <path d="M120,730 Q260,715 390,735" />
          <path d="M440,700 Q590,690 730,712" />
          <path d="M980,720 Q1140,708 1310,735" />
          <path d="M220,775 Q410,758 610,782" />
          <path d="M840,780 Q1050,762 1280,788" />
        </g>

        {/* Foreground Silhouette Grass Tufts */}
        <path
          d="M0,810 L0,760 L24,790 L38,742 L56,792 L82,764 L96,810 Z M1290,810 L1315,758 L1338,795 L1365,738 L1392,792 L1420,752 L1440,785 L1440,810 Z"
          fill="#1b0e29"
        />
      </svg>

      {/* Bottom-Left Glowing Carved Jack-o'-Lantern Pumpkins */}
      <svg
        viewBox="0 0 240 200"
        className="animate-pumpkin-glow absolute bottom-[4%] left-[0.5%] w-40 sm:w-48 md:w-56"
      >
        {/* Big Pumpkin */}
        <ellipse cx="74" cy="128" rx="60" ry="48" fill="#d9621c" stroke="#2c1424" strokeWidth="4" />
        <ellipse cx="74" cy="128" rx="34" ry="47" fill="#ea7726" stroke="#2c1424" strokeWidth="3" />
        <path d="M68,82 Q72,62 84,58 Q90,68 82,82 Z" fill="#5e3a1c" stroke="#2c1424" strokeWidth="3" />
        {/* Glowing Face */}
        <polygon points="48,118 64,114 58,130" fill="#ffe77a" />
        <polygon points="88,114 104,118 94,130" fill="#ffe77a" />
        <path d="M46,142 Q76,162 104,140 Q94,152 84,146 L78,154 L70,146 L62,153 Z" fill="#ffe77a" />

        {/* Small Pumpkin */}
        <ellipse cx="144" cy="158" rx="32" ry="26" fill="#e66b22" stroke="#2c1424" strokeWidth="3.5" />
        <ellipse cx="144" cy="158" rx="17" ry="25" fill="#f3842f" stroke="#2c1424" strokeWidth="2.5" />
        <path d="M141,134 Q143,124 149,122 L147,134 Z" fill="#5e3a1c" stroke="#2c1424" strokeWidth="2.5" />
        <polygon points="131,152 139,150 136,158" fill="#ffe77a" />
        <polygon points="150,150 158,152 153,158" fill="#ffe77a" />
        <path d="M130,165 Q144,175 158,165" stroke="#ffe77a" strokeWidth="4" strokeLinecap="round" fill="none" />
      </svg>

      {/* Local Scene Dimming Overlay during 3s Gacha Pull to Highlight Orb & Light FX */}
      {isPulling && (
        <div
          className="absolute inset-0 z-10 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(18, 6, 36, 0.18) 0%, rgba(10, 4, 22, 0.68) 38%, rgba(5, 2, 12, 0.88) 100%)',
          }}
        />
      )}

      {/* Screen-Centered Stepped Stone Pedestal & Glowing Crystal Orb (珍寶) */}
      <div className="absolute left-1/2 top-[37%] z-10 -translate-x-1/2 -translate-y-1/2 sm:top-[38%] md:top-[39%]">
        <div className="relative flex flex-col items-center">
          {/* Crystal Ball Container */}
          <div
            className={`relative flex h-44 w-44 items-center justify-center rounded-full transition-transform duration-500 sm:h-52 sm:w-52 md:h-60 md:w-60 xl:h-64 xl:w-64 ${
              isPulling ? 'scale-110' : 'scale-100'
            }`}
          >
            {/* Outer Swirling Energy Rings */}
            <div
              className={`animate-orb-spin absolute -inset-5 rounded-full border-2 border-purple-300/45 ${
                isPulling ? 'animate-burst' : ''
              }`}
              style={{
                boxShadow: `0 0 42px 12px ${orbGlowColor}`,
                transform: 'rotateX(68deg)',
              }}
            />
            <div
              className="animate-orb-spin absolute -inset-3 rounded-full border border-fuchsia-200/35"
              style={{
                animationDirection: 'reverse',
                animationDuration: '11s',
              }}
            />

            {/* Main Crystal Sphere */}
            <div
              className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2 border-purple-200/65"
              style={{
                background:
                  pullGlowRarity === 'gold'
                    ? 'radial-gradient(circle at 38% 30%, #fff7d6 0%, #f5b942 42%, #753887 82%, #3a1954 100%)'
                    : 'radial-gradient(circle at 38% 30%, #ffe6ff 0%, #c96ff2 36%, #7d3ab0 72%, #3d1d61 100%)',
                boxShadow: `0 0 55px 14px ${orbGlowColor}, inset 0 0 28px rgba(255,255,255,0.45)`,
              }}
            >
              {/* Gloss Highlight */}
              <div className="absolute left-[14%] top-[10%] h-12 w-24 -rotate-12 rounded-full bg-white/35 blur-[2px]" />

              {/* Framed Mysterious Phantom Silhouette inside Crystal Ball (matching mockup) */}
              <svg viewBox="0 0 180 180" className="h-[84%] w-[84%] opacity-90">
                <defs>
                  <linearGradient id="silGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#35194a" />
                    <stop offset="100%" stopColor="#210d33" />
                  </linearGradient>
                </defs>
                {/* Ornate Inner Wreath */}
                <circle
                  cx="90"
                  cy="94"
                  r="58"
                  fill="none"
                  stroke="#e7b3ff"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                  opacity="0.7"
                />
                {/* Top-hat phantom figure silhouette */}
                <g fill="url(#silGrad)">
                  {/* Hat brim & crown */}
                  <ellipse cx="90" cy="64" rx="34" ry="7" />
                  <path d="M68,62 L72,30 Q90,26 108,30 L112,62 Z" />
                  {/* Face & collar */}
                  <path d="M71,68 Q71,94 90,96 Q109,94 109,68 Z" fill="#f7d5ff" opacity="0.65" />
                  {/* Suit & cape shoulders */}
                  <path d="M54,142 Q56,104 90,100 Q124,104 126,142 Z" />
                  {/* Rose in hand */}
                  <circle cx="57" cy="108" r="7" />
                  <path d="M57,114 L63,134" stroke="#2c1242" strokeWidth="4" />
                </g>
              </svg>
            </div>

            {/* Twinkling 4-point sparkles around the orb */}
            <svg
              viewBox="0 0 280 280"
              className="pointer-events-none absolute -inset-8 h-[calc(100%+4rem)] w-[calc(100%+4rem)]"
            >
              <path
                d="M36,92 L40,80 L44,92 L56,96 L44,100 L40,112 L36,100 L24,96 Z"
                fill="#ffe9ff"
                className="animate-star-twinkle"
              />
              <path
                d="M232,68 L235,59 L238,68 L247,71 L238,74 L235,83 L232,74 L223,71 Z"
                fill="#ffe5a3"
                className="animate-star-twinkle"
                style={{ animationDelay: '0.8s' }}
              />
              <path
                d="M244,195 L247,187 L250,195 L258,198 L250,201 L247,209 L244,201 L236,198 Z"
                fill="#f6c7ff"
                className="animate-star-twinkle"
                style={{ animationDelay: '1.4s' }}
              />
            </svg>
          </div>

          {/* Bronze Cradle, Golden Bow & Stepped Stone Pedestal */}
          <svg
            viewBox="0 0 380 185"
            className="-mt-10 w-60 sm:-mt-11 sm:w-[19rem] md:w-[21rem] xl:w-[22.5rem]"
          >
            {/* Cradle Wings */}
            <path
              d="M112,24 C85,18 68,2 62,14 C72,38 98,52 135,56 L245,56 C282,52 308,38 318,14 C312,2 295,18 268,24 Q190,46 112,24 Z"
              fill="#7d584b"
              stroke="#2e1828"
              strokeWidth="3.5"
            />
            {/* Stone Pedestal Steps */}
            <rect
              x="92"
              y="54"
              width="196"
              height="24"
              rx="4"
              fill="#5d3f61"
              stroke="#2e1828"
              strokeWidth="3"
            />
            <rect
              x="68"
              y="78"
              width="244"
              height="28"
              rx="4"
              fill="#513556"
              stroke="#2e1828"
              strokeWidth="3"
            />
            <rect
              x="44"
              y="106"
              width="292"
              height="34"
              rx="5"
              fill="#462d4c"
              stroke="#2e1828"
              strokeWidth="3"
            />
            <rect
              x="22"
              y="140"
              width="336"
              height="36"
              rx="5"
              fill="#3c2642"
              stroke="#2e1828"
              strokeWidth="3"
            />
            {/* Ornate Golden Ribbon Bow on Pedestal Center */}
            <g transform="translate(190, 56)">
              <path
                d="M-6,4 L-32,36 L-12,32 L-2,10 Z"
                fill="#dba056"
                stroke="#2e1828"
                strokeWidth="2.8"
              />
              <path
                d="M6,4 L32,36 L12,32 L2,10 Z"
                fill="#dba056"
                stroke="#2e1828"
                strokeWidth="2.8"
              />
              <path
                d="M-4,0 C-36,-28 -52,14 -8,14 Z"
                fill="#f0be6e"
                stroke="#2e1828"
                strokeWidth="2.8"
              />
              <path
                d="M4,0 C36,-28 52,14 8,14 Z"
                fill="#f0be6e"
                stroke="#2e1828"
                strokeWidth="2.8"
              />
              <circle cx="0" cy="4" r="10" fill="#ffd87d" stroke="#2e1828" strokeWidth="2.8" />
            </g>
          </svg>
        </div>
      </div>

      {/* 3-Second Gacha Light Effects: Bright Purple Light Streak + Gold Sparkling Flash */}
      {isPulling && (
        <div key={pullAnimKey} className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {/* Ambient Bright Purple Orb Aura for full 3s */}
          <div
            className="animate-burst absolute left-1/2 top-[37%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:top-[38%] sm:h-[460px] sm:w-[460px] md:top-[39%]"
            style={{
              background:
                'radial-gradient(circle, rgba(245, 210, 255, 0.72) 0%, rgba(192, 108, 255, 0.45) 38%, transparent 74%)',
              mixBlendMode: 'screen',
            }}
          />

          {/* 3 秒且更亮的紫光一閃而過 */}
          <div
            className="animate-purple-slash absolute -left-1/3 top-1/4 h-36 w-[170%] sm:h-44"
            style={{ mixBlendMode: 'screen' }}
          >
            <div
              className="h-full w-full blur-md"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(192,102,255,0.5) 20%, rgba(244,162,255,1) 48%, rgba(255,255,255,1) 52%, rgba(216,150,255,0.95) 58%, rgba(168,85,247,0.45) 80%, transparent 100%)',
                boxShadow: '0 0 90px 28px rgba(216, 150, 255, 0.95)',
              }}
            />
            <div
              className="absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 blur-[1px]"
              style={{
                background:
                  'linear-gradient(90deg, transparent 8%, rgba(255,255,255,1) 50%, transparent 92%)',
                boxShadow: '0 0 36px 10px rgba(255, 240, 255, 0.98)',
              }}
            />
          </div>

          {/* 當抽取物品內有金色稀有度服裝時：閃亮的金光 */}
          {pullHasGoldOutfit && (
            <>
              <div
                className="animate-gold-screen absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 40%, rgba(255, 252, 220, 0.98) 0%, rgba(255, 224, 102, 0.74) 30%, rgba(245, 178, 42, 0.34) 60%, transparent 86%)',
                  mixBlendMode: 'screen',
                }}
              />
              <div
                className="animate-gold-burst absolute left-1/2 top-[37%] -translate-x-1/2 -translate-y-1/2 sm:top-[38%] md:top-[39%]"
                style={{ mixBlendMode: 'screen' }}
              >
                <div className="relative flex h-[480px] w-[480px] items-center justify-center sm:h-[640px] sm:w-[640px]">
                  <div
                    className="animate-orb-spin absolute inset-0 rounded-full opacity-95"
                    style={{
                      background:
                        'conic-gradient(from 0deg, transparent 0deg, rgba(255,248,185,0.92) 18deg, transparent 36deg, transparent 72deg, rgba(255,230,115,0.95) 90deg, transparent 108deg, transparent 144deg, rgba(255,252,216,0.92) 162deg, transparent 180deg, transparent 216deg, rgba(255,224,95,0.95) 234deg, transparent 252deg, transparent 288deg, rgba(255,248,185,0.92) 306deg, transparent 324deg)',
                      filter: 'blur(2px)',
                    }}
                  />
                  <div
                    className="h-52 w-52 rounded-full sm:h-72 sm:w-72"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,255,250,1) 0%, rgba(255,230,120,0.95) 45%, rgba(245,184,48,0.4) 78%, transparent 100%)',
                      boxShadow: '0 0 120px 44px rgba(255, 232, 128, 0.98)',
                    }}
                  />
                  <svg viewBox="0 0 320 320" className="absolute inset-0 h-full w-full">
                    <path
                      d="M160,12 L168,140 L296,160 L168,180 L160,308 L152,180 L24,160 L152,140 Z"
                      fill="#ffffff"
                      opacity="0.96"
                    />
                    <path
                      d="M58,58 L148,148 L262,58 L172,155 L262,262 L160,172 L58,262 L148,160 Z"
                      fill="#ffe98a"
                      opacity="0.78"
                    />
                  </svg>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
