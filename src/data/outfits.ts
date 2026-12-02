export type Rarity = 'gold' | 'purple' | 'blue' | 'common';

export type HatStyle =
  | 'witch_bow'
  | 'witch_star'
  | 'pumpkin_crown'
  | 'butterfly_veil'
  | 'macaron_bonnet'
  | 'forest_antler'
  | 'crystal_witch'
  | 'fox_festival'
  | 'mini_tophat'
  | 'nightcap'
  | 'academy_beret'
  | 'rose_fascinator'
  | 'cat_witch'
  | 'moon_tiara'
  | 'candy_ribbon'
  | 'snow_hood'
  | 'travel_witch'
  | 'straw_hat'
  | 'bat_hood'
  | 'chef_toque'
  | 'rain_hood'
  | 'lily_crown'
  | 'postman_cap'
  | 'garden_sunhat'
  | 'doll_bonnet'
  | 'goggle_beret'
  | 'hairclip'
  | 'headband'
  | 'pumpkin_beanie'
  | 'star_clips'
  | 'hoodie_ears'
  | 'angel_halo'
  | 'phoenix_crest'
  | 'opera_mask_hat'
  | 'sailor_beret'
  | 'imperial_kanzashi'
  | 'clockwork_tophat'
  | 'peacock_crown'
  | 'cloud_hairbun'
  | 'santa_hat'
  | 'reindeer_antlers'
  | 'xmas_tree_hat'
  | 'holly_beret';

export type DressStyle =
  | 'witch_cape'
  | 'star_gown'
  | 'royal_ballgown'
  | 'butterfly_sheer'
  | 'frosting_cake'
  | 'forest_cloak'
  | 'amethyst_witch'
  | 'festival_yukata'
  | 'butler_tailcoat'
  | 'star_pajama'
  | 'academy_pleat'
  | 'gothic_rose'
  | 'cat_cape'
  | 'ballet_tutu'
  | 'candy_puff'
  | 'snow_fur'
  | 'explorer_skirt'
  | 'farm_overalls'
  | 'bat_capelet'
  | 'patissier_apron'
  | 'raincoat'
  | 'lake_tunic'
  | 'postman_coat'
  | 'floral_dress'
  | 'doll_pinafore'
  | 'research_coat'
  | 'simple_black'
  | 'purple_casual'
  | 'pumpkin_tee'
  | 'star_sundress'
  | 'halloween_hoodie'
  | 'angelic_robe'
  | 'imperial_kimono'
  | 'mermaid_gown'
  | 'opera_bustle'
  | 'sailor_admiral'
  | 'celestial_hanfu'
  | 'santa_dress'
  | 'xmas_tree_dress';

export type BackAccessory =
  | 'none'
  | 'star_cloak'
  | 'royal_mantle'
  | 'butterfly_wings'
  | 'giant_ribbon'
  | 'leaf_cape'
  | 'crystal_shards'
  | 'obi_bow'
  | 'coat_tails'
  | 'cat_tail'
  | 'moon_halo'
  | 'bat_wings'
  | 'windup_key'
  | 'backpack'
  | 'angel_wings'
  | 'sun_wheel'
  | 'floating_lanterns'
  | 'music_ribbons'
  | 'peacock_fan'
  | 'gift_sack'
  | 'xmas_wreath';

export type FrontBrooch =
  | 'pumpkin'
  | 'star'
  | 'crown'
  | 'butterfly'
  | 'macaron'
  | 'leaf'
  | 'crystal'
  | 'bell'
  | 'bowtie'
  | 'moon'
  | 'crest'
  | 'rose'
  | 'candy'
  | 'snowflake'
  | 'compass'
  | 'satchel'
  | 'potion'
  | 'ribbon'
  | 'anchor'
  | 'harp'
  | 'fan'
  | 'key'
  | 'gem'
  | 'holly'
  | 'candy_cane';

export type SockStyle = 'striped' | 'solid' | 'lace' | 'sheer' | 'short';

export interface OutfitPalette {
  primary: string;
  secondary: string;
  accent: string;
  trim: string;
  petticoat: string;
  hatMain: string;
  hatRibbon: string;
  sockA: string;
  sockB: string;
  shoe: string;
  eyeTint?: string;
}

export interface OutfitDesignSpec {
  mainColor: string;
  dress: string;
  hat: string;
  accessory: string;
  footwear: string;
}

export interface OutfitItem {
  id: string;
  number: string;
  name: string;
  rarity: Rarity;
  styleTag: string;
  hatStyle: HatStyle;
  dressStyle: DressStyle;
  backAccessory: BackAccessory;
  frontBrooch: FrontBrooch;
  sockStyle: SockStyle;
  palette: OutfitPalette;
  spec: OutfitDesignSpec;
  isDefault?: boolean;
  isShopExclusive?: boolean;
}

export const RARITY_CONFIG: Record<
  Rarity,
  {
    label: string;
    shortLabel: string;
    ratePercent: number;
    color: string;
    borderClass: string;
    bgClass: string;
    textClass: string;
    cardGradient: string;
    rowGradient: string;
    slotBgClass: string;
    titleTextClass: string;
    subTextClass: string;
    badgeTextClass: string;
    glowShadow: string;
    glowRgba: string;
    cardTheme: 'gold-glow' | 'standard';
    continuousGlow: boolean;
    dingSfx: boolean;
    duplicateBulbs: number;
    duplicateThreads: number;
    craftCost: number;
  }
> = {
  gold: {
    label: '金色限定',
    shortLabel: '金色',
    ratePercent: 0.5,
    color: '#F5C451',
    borderClass: 'border-[#fff6c4]',
    bgClass: 'bg-gradient-to-br from-[#fff2ad] via-[#f3b63d] to-[#b56a0e]',
    textClass: 'text-[#ffd873]',
    cardGradient:
      'linear-gradient(150deg, #fff5b8 0%, #f5c143 45%, #d18012 88%, #a65806 100%)',
    rowGradient:
      'linear-gradient(90deg, rgba(255, 240, 160, 0.94) 0%, rgba(242, 185, 52, 0.92) 55%, rgba(196, 118, 16, 0.94) 100%)',
    slotBgClass:
      'border border-[#fff7c8]/85 bg-[radial-gradient(circle_at_50%_45%,rgba(255,253,230,0.92),rgba(235,171,52,0.52))]',
    titleTextClass: 'text-[#261102]',
    subTextClass: 'text-[#572905]',
    badgeTextClass: 'text-[#3d1b02]',
    glowShadow: '0 0 18px rgba(255, 214, 92, 0.45)',
    glowRgba: 'rgba(245, 196, 81, 0.85)',
    cardTheme: 'gold-glow',
    continuousGlow: true,
    dingSfx: true,
    duplicateBulbs: 480,
    duplicateThreads: 300,
    craftCost: 1200,
  },
  purple: {
    label: '紫色珍稀',
    shortLabel: '紫色',
    ratePercent: 2.0,
    color: '#B67CFF',
    borderClass: 'border-[#cfa1ff]',
    bgClass: 'bg-[#6b35a3]/85',
    textClass: 'text-[#e7c9ff]',
    cardGradient:
      'linear-gradient(150deg, #6b35a3 0%, #4b2078 52%, #2f1250 100%)',
    rowGradient:
      'linear-gradient(90deg, rgba(107, 53, 163, 0.86) 0%, rgba(71, 29, 117, 0.88) 60%, rgba(47, 18, 80, 0.92) 100%)',
    slotBgClass: 'border border-[#cfa1ff]/35 bg-[#311452]/80',
    titleTextClass: 'text-[#fff5ff]',
    subTextClass: 'text-[#e6ccff]',
    badgeTextClass: 'text-[#f0dcff]',
    glowShadow: '0 0 16px rgba(182, 124, 255, 0.3)',
    glowRgba: 'rgba(182, 124, 255, 0.65)',
    cardTheme: 'standard',
    continuousGlow: false,
    dingSfx: false,
    duplicateBulbs: 120,
    duplicateThreads: 80,
    craftCost: 400,
  },
  blue: {
    label: '藍色奇珍',
    shortLabel: '藍色',
    ratePercent: 3.5,
    color: '#5CB8FF',
    borderClass: 'border-[#7ccaff]',
    bgClass: 'bg-[#1f5c9e]/85',
    textClass: 'text-[#bfe5ff]',
    cardGradient:
      'linear-gradient(150deg, #1f5c9e 0%, #164175 52%, #0e294e 100%)',
    rowGradient:
      'linear-gradient(90deg, rgba(31, 92, 158, 0.86) 0%, rgba(22, 65, 117, 0.88) 60%, rgba(14, 41, 78, 0.92) 100%)',
    slotBgClass: 'border border-[#7ccaff]/35 bg-[#113159]/80',
    titleTextClass: 'text-[#f0f9ff]',
    subTextClass: 'text-[#bfe3ff]',
    badgeTextClass: 'text-[#d4ecff]',
    glowShadow: '0 0 15px rgba(92, 184, 255, 0.26)',
    glowRgba: 'rgba(92, 184, 255, 0.6)',
    cardTheme: 'standard',
    continuousGlow: false,
    dingSfx: false,
    duplicateBulbs: 40,
    duplicateThreads: 25,
    craftCost: 150,
  },
  common: {
    label: '一般服裝',
    shortLabel: '一般',
    ratePercent: 4.0,
    color: '#B8B0C8',
    borderClass: 'border-[#c4bcd6]/80',
    bgClass: 'bg-[#4b455d]/85',
    textClass: 'text-[#e7e1f2]',
    cardGradient:
      'linear-gradient(150deg, #564f69 0%, #3d374e 54%, #292536 100%)',
    rowGradient:
      'linear-gradient(90deg, rgba(86, 79, 105, 0.84) 0%, rgba(61, 55, 78, 0.88) 60%, rgba(41, 37, 54, 0.92) 100%)',
    slotBgClass: 'border border-[#c4bcd6]/25 bg-[#2a2538]/80',
    titleTextClass: 'text-[#f7f4fc]',
    subTextClass: 'text-[#d5cee3]',
    badgeTextClass: 'text-[#eae5f4]',
    glowShadow: 'none',
    glowRgba: 'rgba(184, 176, 200, 0.45)',
    cardTheme: 'standard',
    continuousGlow: false,
    dingSfx: false,
    duplicateBulbs: 15,
    duplicateThreads: 10,
    craftCost: 60,
  },
};

export const DEFAULT_OUTFIT: OutfitItem = {
  id: '00',
  number: '00',
  name: '南瓜見習魔女',
  rarity: 'common',
  styleTag: '經典正背原裝',
  hatStyle: 'witch_bow',
  dressStyle: 'witch_cape',
  backAccessory: 'none',
  frontBrooch: 'pumpkin',
  sockStyle: 'striped',
  isDefault: true,
  palette: {
    primary: '#3e293c',
    secondary: '#ea7a24',
    accent: '#f7b24c',
    trim: '#eb802b',
    petticoat: '#f8eff4',
    hatMain: '#412b3f',
    hatRibbon: '#ea7a24',
    sockA: '#3b2639',
    sockB: '#e67824',
    shoe: '#322030',
  },
  spec: {
    mainColor: '暮紫黑（#3E293C）搭配南瓜暖橘（#EA7A24）',
    dress: '菱格綁帶馬甲、橙裡黑面短斗篷與白色荷葉襯裙',
    hat: '尖頂寬簷魔女帽，帽側綴有大型亮橘緞帶蝴蝶結',
    accessory: '領口微笑南瓜胸針與金色四角星芒刺繡',
    footwear: '紫橘橫紋及膝長襪配橘色蝴蝶結瑪麗珍鞋',
  },
};

export const OUTFITS: OutfitItem[] = [
  // ==================== 金色服裝｜5 款 ====================
  {
    id: '01',
    number: '01',
    name: '月夜星術師',
    rarity: 'gold',
    styleTag: '星穹占星礼裝',
    hatStyle: 'witch_star',
    dressStyle: 'star_gown',
    backAccessory: 'star_cloak',
    frontBrooch: 'star',
    sockStyle: 'sheer',
    palette: {
      primary: '#19214d',
      secondary: '#f6cb5e',
      accent: '#9bd8ff',
      trim: '#f9d876',
      petticoat: '#e4ecff',
      hatMain: '#171d45',
      hatRibbon: '#f5c451',
      sockA: '#232e66',
      sockB: '#f5c451',
      shoe: '#1a214a',
      eyeTint: '#4f78d8',
    },
    spec: {
      mainColor: '深邃星夜藍（#19214D）與鎏金星輝（#F6CB5E）',
      dress: '層疊星紗拖尾長裙，內襯星軌銀河圖騰薄紗',
      hat: '鑲金星象寬簷巫師帽，帽尖懸垂細緻新月星鍊',
      accessory: '半透明星空斗篷與胸前八芒星羅盤胸針',
      footwear: '星紗透膚長襪搭配金扣尖頭小皮鞋',
    },
  },
  {
    id: '02',
    number: '02',
    name: '南瓜王室禮裝',
    rarity: 'gold',
    styleTag: '宮廷華麗南瓜',
    hatStyle: 'pumpkin_crown',
    dressStyle: 'royal_ballgown',
    backAccessory: 'royal_mantle',
    frontBrooch: 'crown',
    sockStyle: 'lace',
    palette: {
      primary: '#562138',
      secondary: '#f28b29',
      accent: '#ffd86b',
      trim: '#f7c95c',
      petticoat: '#fff3df',
      hatMain: '#f7c95c',
      hatRibbon: '#ea7224',
      sockA: '#fff3df',
      sockB: '#f28b29',
      shoe: '#562138',
    },
    spec: {
      mainColor: '酒紅絨紫（#562138）融合御用金橘（#F28B29）',
      dress: '蓬鬆南瓜瓣宮廷澎裙配金線滾邊泡泡袖與蕾絲領',
      hat: '迷你南瓜金冠頭飾，鑲嵌琥珀寶石與羽毛',
      accessory: '皇家絨面短披風與金雕王冠權杖胸飾',
      footwear: '白蕾絲緹花長襪配金橘緞帶宮廷高跟鞋',
    },
  },
  {
    id: '03',
    number: '03',
    name: '幽光蝶夢',
    rarity: 'gold',
    styleTag: '幻夜螢光蝶翼',
    hatStyle: 'butterfly_veil',
    dressStyle: 'butterfly_sheer',
    backAccessory: 'butterfly_wings',
    frontBrooch: 'butterfly',
    sockStyle: 'sheer',
    palette: {
      primary: '#2d2459',
      secondary: '#7cf2e6',
      accent: '#d6a4ff',
      trim: '#9efcf0',
      petticoat: '#e6f9ff',
      hatMain: '#382c6b',
      hatRibbon: '#7cf2e6',
      sockA: '#43387d',
      sockB: '#7cf2e6',
      shoe: '#2c2357',
      eyeTint: '#55c7c2',
    },
    spec: {
      mainColor: '暮影靛紫（#2D2459）與冷冽螢光青（#7CF2E6）',
      dress: '漸層薄翼剪裁花瓣裙，裙擺點綴微光鱗粉',
      hat: '幻彩蝶翼側冠搭配半透明夜霧頭紗',
      accessory: '背後展翼的幽藍水晶蝴蝶雙翼與蝶形頸飾',
      footwear: '漸層微光絲襪配銀線纏繞芭蕾舞鞋',
    },
  },
  {
    id: '04',
    number: '04',
    name: '糖霜夜宴',
    rarity: 'gold',
    styleTag: '甜夢糕點華服',
    hatStyle: 'macaron_bonnet',
    dressStyle: 'frosting_cake',
    backAccessory: 'giant_ribbon',
    frontBrooch: 'macaron',
    sockStyle: 'striped',
    palette: {
      primary: '#f6a6c1',
      secondary: '#fff5e4',
      accent: '#f7c552',
      trim: '#ffdfea',
      petticoat: '#ffffff',
      hatMain: '#ffd4e3',
      hatRibbon: '#f7c552',
      sockA: '#ffffff',
      sockB: '#f6a6c1',
      shoe: '#c45b82',
    },
    spec: {
      mainColor: '草莓馬卡龍粉（#F6A6C1）與鮮奶油象牙白（#FFF5E4）',
      dress: '三層蛋糕擠花荷葉裙，點綴金箔糖珠與緞帶結',
      hat: '糖霜波浪甜心軟帽，綴以草莓與馬卡龍裝飾',
      accessory: '背後巨型奶油緞帶蝴蝶結與金箔糖果胸針',
      footwear: '粉白螺旋條紋長襪配莓果漆皮蝴蝶結鞋',
    },
  },
  {
    id: '05',
    number: '05',
    name: '魔法森林守護者',
    rarity: 'gold',
    styleTag: '秘境精靈聖裝',
    hatStyle: 'forest_antler',
    dressStyle: 'forest_cloak',
    backAccessory: 'leaf_cape',
    frontBrooch: 'leaf',
    sockStyle: 'lace',
    palette: {
      primary: '#1f4e43',
      secondary: '#d8b25c',
      accent: '#8ef0a7',
      trim: '#e4c97d',
      petticoat: '#eef7e6',
      hatMain: '#286051',
      hatRibbon: '#8ef0a7',
      sockA: '#eef7e6',
      sockB: '#2a6b58',
      shoe: '#4f3524',
      eyeTint: '#3da678',
    },
    spec: {
      mainColor: '翡翠松林綠（#1F4E43）與古銅金葉（#D8B25C）',
      dress: '交疊葉片流蘇長裙，腰際纏繞藤蔓與螢光露珠',
      hat: '新芽枝角花環頭冠，點綴發光森之精靈花朵',
      accessory: '雙層葉脈紋理森林披風與生命葉片金飾',
      footwear: '米白藤編花紋長襪配復古棕繫帶精靈短靴',
    },
  },

  // ==================== 紫色服裝｜10 款 ====================
  {
    id: '06',
    number: '06',
    name: '紫晶魔女',
    rarity: 'purple',
    styleTag: '水晶秘術風格',
    hatStyle: 'crystal_witch',
    dressStyle: 'amethyst_witch',
    backAccessory: 'crystal_shards',
    frontBrooch: 'crystal',
    sockStyle: 'solid',
    palette: {
      primary: '#4b256d',
      secondary: '#c88cff',
      accent: '#f0dcff',
      trim: '#d2a1ff',
      petticoat: '#f2e8ff',
      hatMain: '#3e1e5c',
      hatRibbon: '#c88cff',
      sockA: '#351a4f',
      sockB: '#c88cff',
      shoe: '#2b1340',
    },
    spec: {
      mainColor: '曜石紫（#4B256D）配透亮紫水晶（#C88CFF）',
      dress: '不對稱尖擺魔女裙，袖口垂掛多面切割晶石',
      hat: '斜戴尖頂晶石魔女帽，帽緣鑲嵌紫晶簇',
      accessory: '懸浮紫水晶碎片與胸口六角魔石墜飾',
      footwear: '深紫絨面長筒襪配銀扣魔導短靴',
    },
  },
  {
    id: '07',
    number: '07',
    name: '橘月祭典',
    rarity: 'purple',
    styleTag: '和風萬聖夜祭',
    hatStyle: 'fox_festival',
    dressStyle: 'festival_yukata',
    backAccessory: 'obi_bow',
    frontBrooch: 'bell',
    sockStyle: 'short',
    palette: {
      primary: '#d94f26',
      secondary: '#2d1c3a',
      accent: '#ffd059',
      trim: '#ffad42',
      petticoat: '#fff4e3',
      hatMain: '#fff4e3',
      hatRibbon: '#d94f26',
      sockA: '#fff8ef',
      sockB: '#d94f26',
      shoe: '#40211c',
    },
    spec: {
      mainColor: '赤橘晚霞（#D94F26）與暗夜紫墨（#2D1C3A）',
      dress: '改良短款振袖祭典服，繪有滿月與彼岸花紋',
      hat: '側掛彩繪小狐狸面具與橙菊流蘇髮飾',
      accessory: '背後立體和風大腰帶結與金色祈福鈴鐺',
      footwear: '白色二趾短襪搭配紅繩木屐',
    },
  },
  {
    id: '08',
    number: '08',
    name: '古堡管家',
    rarity: 'purple',
    styleTag: '暗黑紳士執事',
    hatStyle: 'mini_tophat',
    dressStyle: 'butler_tailcoat',
    backAccessory: 'coat_tails',
    frontBrooch: 'bowtie',
    sockStyle: 'striped',
    palette: {
      primary: '#23202e',
      secondary: '#8f2d48',
      accent: '#e2c078',
      trim: '#c9a660',
      petticoat: '#f5f2f7',
      hatMain: '#201d2b',
      hatRibbon: '#8f2d48',
      sockA: '#23202e',
      sockB: '#5a536b',
      shoe: '#17151f',
    },
    spec: {
      mainColor: '黑曜石炭（#23202E）配勃艮第酒紅（#8F2D48）',
      dress: '雙排金釦修身燕尾馬甲搭配俐落百褶短裙',
      hat: '斜戴絲絨迷你禮帽，帽帶飾以酒紅緞帶與金徽',
      accessory: '硬挺立領領結與古堡懷錶金鍊掛飾',
      footwear: '黑灰直紋及膝襪配亮面金扣紳士樂福鞋',
    },
  },
  {
    id: '09',
    number: '09',
    name: '星星睡衣',
    rarity: 'purple',
    styleTag: '軟綿夜空居家',
    hatStyle: 'nightcap',
    dressStyle: 'star_pajama',
    backAccessory: 'none',
    frontBrooch: 'moon',
    sockStyle: 'solid',
    palette: {
      primary: '#5963a8',
      secondary: '#ffe384',
      accent: '#ffd2e4',
      trim: '#fff6d1',
      petticoat: '#eef1ff',
      hatMain: '#636eb8',
      hatRibbon: '#ffe384',
      sockA: '#fff8ea',
      sockB: '#ffe384',
      shoe: '#7a83c7',
    },
    spec: {
      mainColor: '雲朵靛藍（#5963A8）點綴奶黃星辰（#FFE384）',
      dress: '寬鬆絨毛星星印花娃娃裙，領口滾白絨邊',
      hat: '尖尾垂墜毛球睡帽，帽尾掛著小月亮毛絨球',
      accessory: '領口笑臉新月徽章與毛絨雲朵袖口',
      footwear: '軟綿奶油泡泡襪搭配小熊星星室內拖鞋',
    },
  },
  {
    id: '10',
    number: '10',
    name: '魔法學院制服',
    rarity: 'purple',
    styleTag: '古典菁英校服',
    hatStyle: 'academy_beret',
    dressStyle: 'academy_pleat',
    backAccessory: 'none',
    frontBrooch: 'crest',
    sockStyle: 'solid',
    palette: {
      primary: '#2c3d63',
      secondary: '#b83b52',
      accent: '#e8c468',
      trim: '#e8c468',
      petticoat: '#ffffff',
      hatMain: '#2c3d63',
      hatRibbon: '#e8c468',
      sockA: '#222c47',
      sockB: '#e8c468',
      shoe: '#4a2b25',
    },
    spec: {
      mainColor: '學院深藍（#2C3D63）搭配紅寶石領帶（#B83B52）',
      dress: '金線鑲邊西裝披肩外套配雙層格紋百褶裙',
      hat: '繡有貓頭鷹校徽的深藍羊毛貝雷帽',
      accessory: '胸前魔法學院金盾徽章與紅金條紋領結',
      footwear: '深藍滾金邊及膝校襪配焦糖棕皮鞋',
    },
  },
  {
    id: '11',
    number: '11',
    name: '玫瑰暗夜',
    rarity: 'purple',
    styleTag: '哥德薔薇蕾絲',
    hatStyle: 'rose_fascinator',
    dressStyle: 'gothic_rose',
    backAccessory: 'giant_ribbon',
    frontBrooch: 'rose',
    sockStyle: 'lace',
    palette: {
      primary: '#241822',
      secondary: '#b52242',
      accent: '#f0b8c5',
      trim: '#8f1b35',
      petticoat: '#3d1c2a',
      hatMain: '#1f141d',
      hatRibbon: '#b52242',
      sockA: '#241822',
      sockB: '#b52242',
      shoe: '#1a1018',
    },
    spec: {
      mainColor: '絲絨黑（#241822）與深紅薔薇（#B52242）',
      dress: '馬甲綁帶哥德魚尾短裙，裙擺覆有黑玫瑰蕾絲網紗',
      hat: '立體黑紅玫瑰網紗頭飾配垂墜珍珠鏈',
      accessory: '背後深紅綢緞蝶結與荊棘玫瑰胸針',
      footwear: '黑蕾絲網格長襪搭配綁帶厚底小皮靴',
    },
  },
  {
    id: '12',
    number: '12',
    name: '貓咪魔法師',
    rarity: 'purple',
    styleTag: '靈動黑貓奇譚',
    hatStyle: 'cat_witch',
    dressStyle: 'cat_cape',
    backAccessory: 'cat_tail',
    frontBrooch: 'bell',
    sockStyle: 'striped',
    palette: {
      primary: '#2c2536',
      secondary: '#9c6be6',
      accent: '#ffd257',
      trim: '#b88cff',
      petticoat: '#f2ebff',
      hatMain: '#2c2536',
      hatRibbon: '#ffd257',
      sockA: '#2c2536',
      sockB: '#9c6be6',
      shoe: '#211c29',
    },
    spec: {
      mainColor: '暗夜貓黑（#2C2536）搭配薰衣草紫（#9C6BE6）',
      dress: '貓耳連帽短披風搭配肉球印花蓬蓬百褶裙',
      hat: '雙貓耳造型小巫師帽，耳尖繫著金鈴鐺',
      accessory: '靈活擺動的黑貓尾巴與金色項圈鈴鐺',
      footwear: '紫黑間條過膝襪配貓爪肉墊軟底靴',
    },
  },
  {
    id: '13',
    number: '13',
    name: '月光舞者',
    rarity: 'purple',
    styleTag: '夜湖芭蕾輕紗',
    hatStyle: 'moon_tiara',
    dressStyle: 'ballet_tutu',
    backAccessory: 'moon_halo',
    frontBrooch: 'moon',
    sockStyle: 'sheer',
    palette: {
      primary: '#46528a',
      secondary: '#dce7ff',
      accent: '#f5dc84',
      trim: '#c3d5ff',
      petticoat: '#ffffff',
      hatMain: '#f5dc84',
      hatRibbon: '#dce7ff',
      sockA: '#eef3ff',
      sockB: '#f5dc84',
      shoe: '#dce7ff',
    },
    spec: {
      mainColor: '月影銀藍（#46528A）與皎潔珍珠白（#DCE7FF）',
      dress: '多層輕盈芭蕾短紗裙，腰際綴有銀絲月桂葉',
      hat: '纖細彎月銀冠頭飾，鑲嵌微閃月光石',
      accessory: '背後懸浮微光新月光環與腕間流蘇飄帶',
      footwear: '透白絲襪搭配緞帶交叉綁腳芭蕾舞鞋',
    },
  },
  {
    id: '14',
    number: '14',
    name: '糖果小精靈',
    rarity: 'purple',
    styleTag: '繽紛萬聖糖屋',
    hatStyle: 'candy_ribbon',
    dressStyle: 'candy_puff',
    backAccessory: 'giant_ribbon',
    frontBrooch: 'candy',
    sockStyle: 'striped',
    palette: {
      primary: '#ff7096',
      secondary: '#ffcf56',
      accent: '#7ce0d3',
      trim: '#ffffff',
      petticoat: '#fff3f7',
      hatMain: '#ff7096',
      hatRibbon: '#7ce0d3',
      sockA: '#ffffff',
      sockB: '#ff7096',
      shoe: '#e05379',
    },
    spec: {
      mainColor: '覆盆子粉（#FF7096）撞色薄荷糖青（#7CE0D3）',
      dress: '糖紙般蓬鬆燈籠短裙，裙身綴滿彩糖鈕扣',
      hat: '雙側糖果包裝造型大蝴蝶結頭箍',
      accessory: '領口棒棒糖徽章與彩色糖果飄帶',
      footwear: '粉白彩條糖果襪配亮漆圓頭瑪麗珍鞋',
    },
  },
  {
    id: '15',
    number: '15',
    name: '冬夜雪魔女',
    rarity: 'purple',
    styleTag: '凜冬毛絨雪國',
    hatStyle: 'snow_hood',
    dressStyle: 'snow_fur',
    backAccessory: 'none',
    frontBrooch: 'snowflake',
    sockStyle: 'solid',
    palette: {
      primary: '#6798c9',
      secondary: '#ffffff',
      accent: '#b8e8ff',
      trim: '#ffffff',
      petticoat: '#eef7ff',
      hatMain: '#6798c9',
      hatRibbon: '#ffffff',
      sockA: '#ffffff',
      sockB: '#8ec0eb',
      shoe: '#5882ad',
    },
    spec: {
      mainColor: '冰晶天藍（#6798C9）配純淨雪絨白（#FFFFFF）',
      dress: '雪花刺繡斗篷連身裙，領口與裙擺包覆蓬鬆白毛邊',
      hat: '白毛絨滾邊冬季雪帽，雙側垂掛毛球耳罩繩',
      accessory: '冰晶六角雪花胸針與暖呼呼雪花袖套',
      footwear: '純白針織長襪配毛邊雪地小短靴',
    },
  },

  // ==================== 藍色服裝｜10 款 ====================
  {
    id: '16',
    number: '16',
    name: '旅行魔女',
    rarity: 'blue',
    styleTag: '異鄉冒險行裝',
    hatStyle: 'travel_witch',
    dressStyle: 'explorer_skirt',
    backAccessory: 'backpack',
    frontBrooch: 'compass',
    sockStyle: 'solid',
    palette: {
      primary: '#6b4738',
      secondary: '#457063',
      accent: '#e0a958',
      trim: '#d49a4a',
      petticoat: '#f2e8dc',
      hatMain: '#593b2f',
      hatRibbon: '#457063',
      sockA: '#4a3c35',
      sockB: '#e0a958',
      shoe: '#4d2f22',
    },
    spec: {
      mainColor: '皮革暖棕（#6B4738）配旅人墨綠（#457063）',
      dress: '耐磨風衣斗篷搭多口袋百褶旅行短裙',
      hat: '微舊寬簷旅行尖帽，帽帶別著黃銅羽毛',
      accessory: '迷你皮質旅行雙肩包與黃銅羅盤掛飾',
      footwear: '炭褐棉質長襪配綁帶冒險皮革短靴',
    },
  },
  {
    id: '17',
    number: '17',
    name: '南瓜田農裝',
    rarity: 'blue',
    styleTag: '秋日豐收田園',
    hatStyle: 'straw_hat',
    dressStyle: 'farm_overalls',
    backAccessory: 'none',
    frontBrooch: 'pumpkin',
    sockStyle: 'short',
    palette: {
      primary: '#4f6d96',
      secondary: '#e88835',
      accent: '#f0cf65',
      trim: '#d6a44b',
      petticoat: '#fff6e8',
      hatMain: '#e8c474',
      hatRibbon: '#e88835',
      sockA: '#fff4e0',
      sockB: '#e88835',
      shoe: '#6e472d',
    },
    spec: {
      mainColor: '丹寧藍（#4F6D96）配秋實麥穗橘（#E88835）',
      dress: '格紋荷葉襯衫搭配寬鬆牛仔吊帶裙與大口袋',
      hat: '編織寬簷草帽，帽帶綁著橘色格紋小蝴蝶結',
      accessory: '胸前迷你笑臉南瓜別針與秋葉束帶',
      footwear: '米白棉短襪配耐磨棕色園藝小短靴',
    },
  },
  {
    id: '18',
    number: '18',
    name: '小蝙蝠披肩',
    rarity: 'blue',
    styleTag: '夜空俏皮小惡魔',
    hatStyle: 'bat_hood',
    dressStyle: 'bat_capelet',
    backAccessory: 'bat_wings',
    frontBrooch: 'ribbon',
    sockStyle: 'striped',
    palette: {
      primary: '#322947',
      secondary: '#b34b8a',
      accent: '#82d1f5',
      trim: '#d16ba5',
      petticoat: '#e8e2f5',
      hatMain: '#322947',
      hatRibbon: '#b34b8a',
      sockA: '#322947',
      sockB: '#b34b8a',
      shoe: '#261f36',
    },
    spec: {
      mainColor: '蝙蝠夜紫（#322947）搭莓紅內裡（#B34B8A）',
      dress: '鋸齒狀蝙蝠翼擺短披肩搭配蓬鬆A字小短裙',
      hat: '立體尖蝙蝠耳連帽頭飾',
      accessory: '背後可愛小蝠翼與雙層莓紅絲帶領結',
      footwear: '紫莓橫條過膝襪配尖頭蝠翼扣小鞋',
    },
  },
  {
    id: '19',
    number: '19',
    name: '夜市甜點師',
    rarity: 'blue',
    styleTag: '烘焙工坊日常',
    hatStyle: 'chef_toque',
    dressStyle: 'patissier_apron',
    backAccessory: 'none',
    frontBrooch: 'macaron',
    sockStyle: 'short',
    palette: {
      primary: '#fff7eb',
      secondary: '#d96b52',
      accent: '#8c533e',
      trim: '#f2b880',
      petticoat: '#ffedd6',
      hatMain: '#ffffff',
      hatRibbon: '#d96b52',
      sockA: '#ffffff',
      sockB: '#d96b52',
      shoe: '#7a4532',
    },
    spec: {
      mainColor: '奶霜白（#FFF7EB）搭焦糖肉桂紅（#D96B52）',
      dress: '條紋襯衫裙外罩雙口袋荷葉邊甜點師圍裙',
      hat: '蓬鬆可愛的法式小廚師高帽配紅緞帶',
      accessory: '胸前餅乾小徽章與迷你奶油抹刀裝飾',
      footwear: '純白條紋中筒襪配焦糖色圓頭扣帶鞋',
    },
  },
  {
    id: '20',
    number: '20',
    name: '星星雨衣',
    rarity: 'blue',
    styleTag: '雨夜清透童趣',
    hatStyle: 'rain_hood',
    dressStyle: 'raincoat',
    backAccessory: 'none',
    frontBrooch: 'star',
    sockStyle: 'solid',
    palette: {
      primary: '#f5c842',
      secondary: '#4fa3e3',
      accent: '#ffffff',
      trim: '#72bfff',
      petticoat: '#e3f4ff',
      hatMain: '#f5c842',
      hatRibbon: '#4fa3e3',
      sockA: '#ffffff',
      sockB: '#4fa3e3',
      shoe: '#f5c842',
    },
    spec: {
      mainColor: '晴朗檸檬黃（#F5C842）配雨滴晴空藍（#4FA3E3）',
      dress: '半透明滾邊星星連帽雨衣罩在藍白短裙外',
      hat: '黃色防水尖尖雨帽，綴有雲朵小貼布',
      accessory: '閃亮小星星扣子與雨滴造型胸針',
      footwear: '水藍長襪配亮黃色防水小雨靴',
    },
  },
  {
    id: '21',
    number: '21',
    name: '湖畔精靈',
    rarity: 'blue',
    styleTag: '水色清蓮輕裝',
    hatStyle: 'lily_crown',
    dressStyle: 'lake_tunic',
    backAccessory: 'leaf_cape',
    frontBrooch: 'crystal',
    sockStyle: 'sheer',
    palette: {
      primary: '#48a8a6',
      secondary: '#c4f0e8',
      accent: '#f7b8d0',
      trim: '#9de0d8',
      petticoat: '#eefcfa',
      hatMain: '#77c79d',
      hatRibbon: '#f7b8d0',
      sockA: '#e4faf6',
      sockB: '#48a8a6',
      shoe: '#3a8c8a',
      eyeTint: '#369997',
    },
    spec: {
      mainColor: '湖水青碧（#48A8A6）與荷葉柔粉（#F7B8D0）',
      dress: '波浪荷葉領輕紗短洋裝，腰部繫水草緞帶',
      hat: '粉白睡蓮花環頭冠',
      accessory: '荷葉邊肩披與透藍水滴胸墜',
      footwear: '水色透紗襪配荷葉繫帶涼鞋',
    },
  },
  {
    id: '22',
    number: '22',
    name: '小小郵差',
    rarity: 'blue',
    styleTag: '復古信使制服',
    hatStyle: 'postman_cap',
    dressStyle: 'postman_coat',
    backAccessory: 'backpack',
    frontBrooch: 'satchel',
    sockStyle: 'solid',
    palette: {
      primary: '#355c7d',
      secondary: '#c94c4c',
      accent: '#f2d06b',
      trim: '#f2d06b',
      petticoat: '#f7f3eb',
      hatMain: '#355c7d',
      hatRibbon: '#f2d06b',
      sockA: '#f7f3eb',
      sockB: '#355c7d',
      shoe: '#5c3b28',
    },
    spec: {
      mainColor: '郵務海軍藍（#355C7D）配火漆郵戳紅（#C94C4C）',
      dress: '雙排銅扣小風衣外套搭卡其摺裙',
      hat: '金徽圓頂小郵差帽，帽簷俐落有型',
      accessory: '斜背棕色信件郵包與火漆信封胸針',
      footwear: '米白過膝襪配復古牛津棕色皮鞋',
    },
  },
  {
    id: '23',
    number: '23',
    name: '花園洋裝',
    rarity: 'blue',
    styleTag: '春日碎花淑女',
    hatStyle: 'garden_sunhat',
    dressStyle: 'floral_dress',
    backAccessory: 'none',
    frontBrooch: 'rose',
    sockStyle: 'lace',
    palette: {
      primary: '#8ac482',
      secondary: '#fff5da',
      accent: '#f28ca6',
      trim: '#f5ccd8',
      petticoat: '#ffffff',
      hatMain: '#f5dfa6',
      hatRibbon: '#8ac482',
      sockA: '#ffffff',
      sockB: '#8ac482',
      shoe: '#8c6244',
    },
    spec: {
      mainColor: '嫩葉草綠（#8AC482）搭配奶油碎花（#FFF5DA）',
      dress: '方領泡泡袖碎花連身洋裝配蕾絲圍裙邊',
      hat: '寬簷田園遮陽草帽，繞著青綠蝴蝶結絲帶',
      accessory: '粉紅小花胸飾與花邊手袖',
      footwear: '蕾絲白襪配駝色瑪麗珍平底鞋',
    },
  },
  {
    id: '24',
    number: '24',
    name: '復古玩偶服',
    rarity: 'blue',
    styleTag: '洋館發條人偶',
    hatStyle: 'doll_bonnet',
    dressStyle: 'doll_pinafore',
    backAccessory: 'windup_key',
    frontBrooch: 'ribbon',
    sockStyle: 'striped',
    palette: {
      primary: '#7d4e57',
      secondary: '#f0dfc8',
      accent: '#d4a656',
      trim: '#e6cfb1',
      petticoat: '#fffaf0',
      hatMain: '#f0dfc8',
      hatRibbon: '#7d4e57',
      sockA: '#fffaf0',
      sockB: '#7d4e57',
      shoe: '#4f2f35',
    },
    spec: {
      mainColor: '古董玫瑰褐（#7D4E57）與羊皮米（#F0DFC8）',
      dress: '維多利亞褶皺圍裙洋裝配精緻荷葉立領',
      hat: '蕾絲折邊復古人偶軟帽（Bonnet）',
      accessory: '背後大型金色發條鑰匙與雙層絲帶結',
      footwear: '雙色條紋長襪配復古扣環娃娃鞋',
    },
  },
  {
    id: '25',
    number: '25',
    name: '魔法研究員',
    rarity: 'blue',
    styleTag: '煉金實驗室',
    hatStyle: 'goggle_beret',
    dressStyle: 'research_coat',
    backAccessory: 'none',
    frontBrooch: 'potion',
    sockStyle: 'solid',
    palette: {
      primary: '#ebeef5',
      secondary: '#458985',
      accent: '#7bf0d1',
      trim: '#356b68',
      petticoat: '#dce3f0',
      hatMain: '#458985',
      hatRibbon: '#d49a4a',
      sockA: '#354052',
      sockB: '#7bf0d1',
      shoe: '#2d3442',
    },
    spec: {
      mainColor: '白袍素白（#EBEEF5）搭煉金青綠（#458985）',
      dress: '及膝煉金白袍外罩，內搭深綠百褶研究服',
      hat: '青色貝雷帽上佩戴黃銅鏡框護目鏡',
      accessory: '發光螢青魔藥瓶胸飾與皮革工具腰帶',
      footwear: '深灰研究員長襪配耐磨橡膠厚底靴',
    },
  },

  // ==================== 一般服裝｜5 款 ====================
  {
    id: '26',
    number: '26',
    name: '簡約黑裙',
    rarity: 'common',
    styleTag: '俐落黑白經典',
    hatStyle: 'hairclip',
    dressStyle: 'simple_black',
    backAccessory: 'none',
    frontBrooch: 'ribbon',
    sockStyle: 'solid',
    palette: {
      primary: '#26242b',
      secondary: '#f2eff7',
      accent: '#d6cedf',
      trim: '#ffffff',
      petticoat: '#ffffff',
      hatMain: '#26242b',
      hatRibbon: '#ffffff',
      sockA: '#26242b',
      sockB: '#f2eff7',
      shoe: '#1b1a1f',
    },
    spec: {
      mainColor: '沉穩純黑（#26242B）配潔白襯領（#F2EFF7）',
      dress: '俐落圓領純黑傘狀連身裙搭配白色翻領',
      hat: '左側別上雙枚黑色簡約蝴蝶結髮夾',
      accessory: '胸前白色細絲帶領結',
      footwear: '黑色過膝襪配素面黑圓頭小皮鞋',
    },
  },
  {
    id: '27',
    number: '27',
    name: '紫色日常套裝',
    rarity: 'common',
    styleTag: '街頭溫柔針織',
    hatStyle: 'headband',
    dressStyle: 'purple_casual',
    backAccessory: 'none',
    frontBrooch: 'star',
    sockStyle: 'short',
    palette: {
      primary: '#8e6bb8',
      secondary: '#f3ebff',
      accent: '#ffd466',
      trim: '#d8c2f5',
      petticoat: '#ffffff',
      hatMain: '#8e6bb8',
      hatRibbon: '#f3ebff',
      sockA: '#ffffff',
      sockB: '#8e6bb8',
      shoe: '#5f4482',
    },
    spec: {
      mainColor: '芋香紫（#8E6BB8）搭配柔霧白（#F3EBFF）',
      dress: '軟綿紫色針織開襟小外套配米白直筒褶裙',
      hat: '素色紫色布面寬版髮箍',
      accessory: '領口簡約小星星別針',
      footwear: '白色羅紋短襪配薰衣草紫帆布鞋',
    },
  },
  {
    id: '28',
    number: '28',
    name: '南瓜T恤',
    rarity: 'common',
    styleTag: '秋日輕便上衣',
    hatStyle: 'pumpkin_beanie',
    dressStyle: 'pumpkin_tee',
    backAccessory: 'none',
    frontBrooch: 'pumpkin',
    sockStyle: 'short',
    palette: {
      primary: '#eb7d2d',
      secondary: '#3c3847',
      accent: '#ffe073',
      trim: '#ffae52',
      petticoat: '#fff4e6',
      hatMain: '#eb7d2d',
      hatRibbon: '#3c3847',
      sockA: '#fff4e6',
      sockB: '#eb7d2d',
      shoe: '#3c3847',
    },
    spec: {
      mainColor: '南瓜活力橘（#EB7D2D）配深炭灰（#3C3847）',
      dress: '印有微笑南瓜圖案的寬鬆長T恤配深灰短裙',
      hat: '橘色羅紋毛線南瓜小圓帽',
      accessory: '衣角小南瓜刺繡布章',
      footwear: '橘邊白短襪配深灰休閒運動鞋',
    },
  },
  {
    id: '29',
    number: '29',
    name: '小星星連身裙',
    rarity: 'common',
    styleTag: '清新星點洋裝',
    hatStyle: 'star_clips',
    dressStyle: 'star_sundress',
    backAccessory: 'none',
    frontBrooch: 'star',
    sockStyle: 'short',
    palette: {
      primary: '#5a78b8',
      secondary: '#ffdf6b',
      accent: '#ffffff',
      trim: '#a4bef5',
      petticoat: '#f2f6ff',
      hatMain: '#ffdf6b',
      hatRibbon: '#5a78b8',
      sockA: '#ffffff',
      sockB: '#5a78b8',
      shoe: '#455f96',
    },
    spec: {
      mainColor: '晴空丹寧藍（#5A78B8）點綴小金星（#FFDF6B）',
      dress: '無袖背心裙搭配內搭白T恤，裙擺點綴小星星',
      hat: '兩枚黃色五角星糖果髮夾',
      accessory: '領口金色迷你星芒墜飾',
      footwear: '純白中筒襪配藍白撞色平底鞋',
    },
  },
  {
    id: '30',
    number: '30',
    name: '萬聖夜休閒服',
    rarity: 'common',
    styleTag: '舒適街頭連帽',
    hatStyle: 'hoodie_ears',
    dressStyle: 'halloween_hoodie',
    backAccessory: 'none',
    frontBrooch: 'candy',
    sockStyle: 'striped',
    palette: {
      primary: '#473659',
      secondary: '#f08232',
      accent: '#ffe270',
      trim: '#f08232',
      petticoat: '#efe8f7',
      hatMain: '#473659',
      hatRibbon: '#f08232',
      sockA: '#473659',
      sockB: '#f08232',
      shoe: '#2f233d',
    },
    spec: {
      mainColor: '灰紫帽T（#473659）搭配南瓜橘抽繩（#F08232）',
      dress: '寬鬆萬聖字母印花連帽衛衣搭配百褶運動短裙',
      hat: '衛衣小惡魔尖角連帽（微戴於髮後）',
      accessory: '橘色抽繩結與小糖果別針',
      footwear: '橘紫雙間條短襪配高筒帆布鞋',
    },
  },
];

export const SHOP_OUTFITS: OutfitItem[] = [
  {
    id: '31',
    number: '31',
    name: '紅絲絨聖誕見習生',
    rarity: 'gold',
    styleTag: '聖誕預售 · 經典紅絨',
    isShopExclusive: true,
    hatStyle: 'santa_hat',
    dressStyle: 'santa_dress',
    backAccessory: 'gift_sack',
    frontBrooch: 'holly',
    sockStyle: 'lace',
    palette: {
      primary: '#b81d2c',
      secondary: '#ffffff',
      accent: '#ffd86b',
      trim: '#fff7eb',
      petticoat: '#fffaf5',
      hatMain: '#c82032',
      hatRibbon: '#ffffff',
      sockA: '#fff8f2',
      sockB: '#c82032',
      shoe: '#6e1620',
      eyeTint: '#b81d2c',
    },
    spec: {
      mainColor: '聖誕正紅（#B81D2C）配雪白毛絨邊（#FFFFFF）與金鈴（#FFD86B）',
      dress: '毛絨滾邊聖誕短斗篷與紅絲絨百褶蓬蓬裙',
      hat: '經典雪球垂尾聖誕尖頂帽',
      accessory: '背後裝滿禮物的聖誕布袋與冬青葉胸針',
      footwear: '雪白蕾絲邊長襪配酒紅蝴蝶結瑪麗珍鞋',
    },
  },
  {
    id: '32',
    number: '32',
    name: '雪橇馴鹿小鈴鐺',
    rarity: 'gold',
    styleTag: '聖誕預售 · 馴鹿暖絨',
    isShopExclusive: true,
    hatStyle: 'reindeer_antlers',
    dressStyle: 'santa_dress',
    backAccessory: 'giant_ribbon',
    frontBrooch: 'bell',
    sockStyle: 'striped',
    palette: {
      primary: '#9e5c34',
      secondary: '#e63946',
      accent: '#ffe078',
      trim: '#fff2dd',
      petticoat: '#fff4e6',
      hatMain: '#7d4422',
      hatRibbon: '#e63946',
      sockA: '#fff4e6',
      sockB: '#9e5c34',
      shoe: '#5c3118',
      eyeTint: '#b05c2e',
    },
    spec: {
      mainColor: '焦糖馴鹿棕（#9E5C34）配聖誕紅緞帶（#E63946）',
      dress: '暖絨滾邊焦糖色冬日短斗篷配奶油襯裙',
      hat: '立體馴鹿雙角頭箍點綴紅絲絨蝴蝶結',
      accessory: '背後巨型紅緞帶結與閃亮金鈴鐺胸針',
      footwear: '焦糖奶油雙條紋過膝襪配棕色雪靴',
    },
  },
  {
    id: '33',
    number: '33',
    name: '松綠聖誕樹星願',
    rarity: 'gold',
    styleTag: '聖誕預售 · 星輝樹裙',
    isShopExclusive: true,
    hatStyle: 'xmas_tree_hat',
    dressStyle: 'xmas_tree_dress',
    backAccessory: 'xmas_wreath',
    frontBrooch: 'star',
    sockStyle: 'striped',
    palette: {
      primary: '#1f6e43',
      secondary: '#e63946',
      accent: '#ffe26a',
      trim: '#ffd452',
      petticoat: '#eefbf2',
      hatMain: '#237a4b',
      hatRibbon: '#ffe26a',
      sockA: '#1f6e43',
      sockB: '#d92b3a',
      shoe: '#402616',
      eyeTint: '#1f7a49',
    },
    spec: {
      mainColor: '冷杉松綠（#1F6E43）配彩燈鎏金（#FFE26A）與紅彩球',
      dress: '層疊聖誕樹型彩帶裙擺綴滿閃亮星芒裝飾',
      hat: '迷你發光伯利恆之星聖誕樹尖帽',
      accessory: '背後冬青聖誕花環與金色八芒星胸針',
      footwear: '紅綠聖誕條紋長襪配深棕短靴',
    },
  },
  {
    id: '34',
    number: '34',
    name: '平安夜聖詩天使',
    rarity: 'gold',
    styleTag: '聖誕預售 · 聖潔金雪',
    isShopExclusive: true,
    hatStyle: 'angel_halo',
    dressStyle: 'angelic_robe',
    backAccessory: 'angel_wings',
    frontBrooch: 'holly',
    sockStyle: 'lace',
    palette: {
      primary: '#f8f2e7',
      secondary: '#e6b84c',
      accent: '#fff9eb',
      trim: '#d9a43b',
      petticoat: '#ffffff',
      hatMain: '#ffe285',
      hatRibbon: '#d93848',
      sockA: '#ffffff',
      sockB: '#e6b84c',
      shoe: '#b88428',
      eyeTint: '#c9882c',
    },
    spec: {
      mainColor: '聖夜象牙白（#F8F2E7）配聖詠金邊（#E6B84C）',
      dress: '金色垂墜披肩搭配純白聖詩蓬蓬禮裙',
      hat: '雙翼金絲聖誕天使光環與冬青點綴',
      accessory: '背後雪白羽翼與冬青漿果胸針',
      footwear: '金邊純白蕾絲長襪配香檳金高跟鞋',
    },
  },
  {
    id: '35',
    number: '35',
    name: '薑餅屋糖霜甜心',
    rarity: 'gold',
    styleTag: '聖誕預售 · 烘焙糖霜',
    isShopExclusive: true,
    hatStyle: 'holly_beret',
    dressStyle: 'frosting_cake',
    backAccessory: 'giant_ribbon',
    frontBrooch: 'candy_cane',
    sockStyle: 'striped',
    palette: {
      primary: '#b36b39',
      secondary: '#fff5ea',
      accent: '#ff5c77',
      trim: '#ffffff',
      petticoat: '#fffaf2',
      hatMain: '#b36b39',
      hatRibbon: '#ff5c77',
      sockA: '#fff5ea',
      sockB: '#ff5c77',
      shoe: '#6e3b1b',
      eyeTint: '#9c4e24',
    },
    spec: {
      mainColor: '烘焙薑餅棕（#B36B39）配糖霜雪白（#FFF5EA）與莓果紅',
      dress: '波浪白糖霜花邊薑餅烘培澎裙',
      hat: '糖霜滾邊薑餅貝雷帽綴冬青葉',
      accessory: '背後大蝴蝶結與薄荷紅白拐杖糖胸針',
      footwear: '粉紅白糖果條紋長襪配巧克力小皮鞋',
    },
  },
  {
    id: '36',
    number: '36',
    name: '槲寄生冬青伯爵',
    rarity: 'gold',
    styleTag: '聖誕預售 · 古堡禮服',
    isShopExclusive: true,
    hatStyle: 'mini_tophat',
    dressStyle: 'butler_tailcoat',
    backAccessory: 'xmas_wreath',
    frontBrooch: 'holly',
    sockStyle: 'solid',
    palette: {
      primary: '#1b4738',
      secondary: '#c42736',
      accent: '#f5cb5c',
      trim: '#f5cb5c',
      petticoat: '#f4f0e8',
      hatMain: '#16382c',
      hatRibbon: '#c42736',
      sockA: '#16382c',
      sockB: '#f5cb5c',
      shoe: '#1b141c',
      eyeTint: '#1f634c',
    },
    spec: {
      mainColor: '深墨冬青綠（#1B4738）配緋紅絲絨（#C42736）與燙金線',
      dress: '金色雙排扣聖誕貴族燕尾短禮服',
      hat: '斜戴冬青絲絨迷你高禮帽',
      accessory: '背後聖誕松枝花環與紅果冬青胸針',
      footwear: '深綠金邊過膝長襪配漆皮搭扣短靴',
    },
  },
  {
    id: '37',
    number: '37',
    name: '拐杖糖派對小精靈',
    rarity: 'gold',
    styleTag: '聖誕預售 · 糖果精靈',
    isShopExclusive: true,
    hatStyle: 'santa_hat',
    dressStyle: 'candy_puff',
    backAccessory: 'gift_sack',
    frontBrooch: 'candy_cane',
    sockStyle: 'striped',
    palette: {
      primary: '#e03148',
      secondary: '#ffffff',
      accent: '#63e6be',
      trim: '#ffffff',
      petticoat: '#e6fcf5',
      hatMain: '#e03148',
      hatRibbon: '#63e6be',
      sockA: '#ffffff',
      sockB: '#e03148',
      shoe: '#a61e30',
      eyeTint: '#d62840',
    },
    spec: {
      mainColor: '拐杖糖莓紅（#E03148）配雪白（#FFFFFF）與薄荷綠（#63E6BE）',
      dress: '雙層糖果派對蓬蓬短裙與薄荷綠滾邊',
      hat: '薄荷緞帶紅白條紋精靈聖誕尖帽',
      accessory: '背後派對禮物袋與紅白拐杖糖胸針',
      footwear: '紅白拐杖糖斜紋過膝襪配莓紅舞鞋',
    },
  },
  {
    id: '38',
    number: '38',
    name: '冰霜雪人毛絨冬裝',
    rarity: 'gold',
    styleTag: '聖誕預售 · 冰雪絨球',
    isShopExclusive: true,
    hatStyle: 'snow_hood',
    dressStyle: 'snow_fur',
    backAccessory: 'xmas_wreath',
    frontBrooch: 'snowflake',
    sockStyle: 'lace',
    palette: {
      primary: '#6bb8e8',
      secondary: '#ffffff',
      accent: '#ff6b78',
      trim: '#ffffff',
      petticoat: '#f0f9ff',
      hatMain: '#7cc5f2',
      hatRibbon: '#ff6b78',
      sockA: '#ffffff',
      sockB: '#6bb8e8',
      shoe: '#3d7ba8',
      eyeTint: '#2b82bd',
    },
    spec: {
      mainColor: '晴空冰藍（#6BB8E8）配雪人純白（#FFFFFF）與圍巾紅',
      dress: '雪球毛領冰藍冬裝斗篷與純白澎裙',
      hat: '雙絨球冰雪連帽兜帽',
      accessory: '背後雪霜聖誕花環與冰晶雪花胸針',
      footwear: '雪白蕾絲長襪配冰藍毛絨冬靴',
    },
  },
  {
    id: '39',
    number: '39',
    name: '胡桃鉗皇家小隊長',
    rarity: 'gold',
    styleTag: '聖誕預售 · 皇家樂隊',
    isShopExclusive: true,
    hatStyle: 'mini_tophat',
    dressStyle: 'sailor_admiral',
    backAccessory: 'music_ribbons',
    frontBrooch: 'crown',
    sockStyle: 'solid',
    palette: {
      primary: '#c92a35',
      secondary: '#ffd447',
      accent: '#1d3557',
      trim: '#ffd447',
      petticoat: '#fff9eb',
      hatMain: '#1d3557',
      hatRibbon: '#ffd447',
      sockA: '#ffffff',
      sockB: '#1d3557',
      shoe: '#1d3557',
      eyeTint: '#1d3557',
    },
    spec: {
      mainColor: '衛兵緋紅（#C92A35）配皇家海軍藍（#1D3557）與金穗',
      dress: '金色肩章水手海軍領胡桃鉗儀仗短裙',
      hat: '海軍藍鑲金羽飾儀仗高禮帽',
      accessory: '背後聖誕進行曲音符光帶與小皇冠胸針',
      footwear: '純白海軍條紋長襪配深藍皇家短靴',
    },
  },
  {
    id: '40',
    number: '40',
    name: '極地星夜聖誕女神',
    rarity: 'gold',
    styleTag: '聖誕預售 · 壓軸極光',
    isShopExclusive: true,
    hatStyle: 'xmas_tree_hat',
    dressStyle: 'royal_ballgown',
    backAccessory: 'star_cloak',
    frontBrooch: 'star',
    sockStyle: 'sheer',
    palette: {
      primary: '#23326b',
      secondary: '#ffe27a',
      accent: '#7bf2d2',
      trim: '#ffe27a',
      petticoat: '#eef7ff',
      hatMain: '#2d3f85',
      hatRibbon: '#ffe27a',
      sockA: '#23326b',
      sockB: '#7bf2d2',
      shoe: '#1a244f',
      eyeTint: '#4876e0',
    },
    spec: {
      mainColor: '極地午夜藍（#23326B）配聖星鎏金（#FFE27A）與極光青',
      dress: '金色刺繡禮服斗篷搭配極光漸層公主禮裙',
      hat: '星辰聖誕樹鎏金皇冠帽',
      accessory: '背後流動星海披風與極光八芒星胸針',
      footwear: '極光青細閃透紗長襪配午夜藍鎏金舞鞋',
    },
  },
];

export const ALL_COLLECTIBLE_OUTFITS: OutfitItem[] = [...OUTFITS, ...SHOP_OUTFITS];

export const OUTFIT_MAP: Record<string, OutfitItem> = Object.fromEntries(
  [DEFAULT_OUTFIT, ...OUTFITS, ...SHOP_OUTFITS].map((item) => [item.id, item])
);
