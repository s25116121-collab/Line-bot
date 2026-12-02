// Gentle synthesized audio feedback, soothing Lo-Fi BGM, and 3 1-minute Little Witch Debut Songs
// with warm felt-piano arrangements inspired by "The Name Of Life - Spirited Away (Piano)"
// and a gentle, slow formant-filtered singing voice.

const MIDI_TO_FREQ = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

export type DebutSongId = 'starlight_promise' | 'mist_cradle' | 'twilight_breeze';
export type MusicTrackId = 'default' | DebutSongId;

type VowelKind = 'a' | 'o' | 'u' | 'e' | 'i' | 'm';

interface VocalNote {
  midi: number;
  durSteps: number; // in eighth-note steps (1 step = 0.46875s at 64 BPM)
  vowel: VowelKind;
}

interface SongBar {
  arp: number[]; // 4 gentle left-hand piano arpeggio MIDI notes (played on steps 0,2,4,6)
  padChord: number[]; // warm sustained mid piano notes
  pianoTop?: Array<{ step: number; midi: number; durSteps: number }>;
  vocal?: Array<{ step: number; note: VocalNote }>;
  lyric?: string;
}

export interface DebutSongMeta {
  id: DebutSongId;
  number: string;
  title: string;
  subtitle: string;
  durationSeconds: number;
  keyLabel: string;
  moodTags: string;
  bars: SongBar[];
}

// Each bar has 8 eighth-note steps at 64 BPM (0.46875s/step).
// 16 bars × 8 steps = 128 steps × 0.46875s = exact 60.00 seconds (1 minute).
const DEBUT_SONGS_DATA: DebutSongMeta[] = [
  {
    id: 'starlight_promise',
    number: '01',
    title: '星屑與月光的約定',
    subtitle: '小魔女出道首曲 · 溫柔鋼琴與慢板吟唱',
    durationSeconds: 60,
    keyLabel: 'F 大調 · 64 BPM',
    moodTags: '溫柔慢板鋼琴 · 輕聲吟唱',
    bars: [
      // Bars 1-2: Nostalgic Felt-Piano Intro (Name of Life style add9 arpeggios)
      {
        arp: [53, 60, 64, 69],
        padChord: [60, 64, 69],
        pianoTop: [
          { step: 0, midi: 76, durSteps: 4 },
          { step: 4, midi: 77, durSteps: 2 },
          { step: 6, midi: 79, durSteps: 2 },
        ],
        lyric: '♪ 溫柔的鋼琴前奏緩緩響起…',
      },
      {
        arp: [52, 59, 64, 67],
        padChord: [59, 64, 67],
        pianoTop: [
          { step: 0, midi: 76, durSteps: 4 },
          { step: 4, midi: 74, durSteps: 4 },
        ],
        lyric: '♪ 月光灑落在寧靜的魔女屋屋簷…',
      },
      // Bars 3-6: Tender Verse 1 with slow Little Witch singing
      {
        arp: [53, 60, 64, 69],
        padChord: [60, 64, 69],
        vocal: [
          { step: 0, note: { midi: 69, durSteps: 3, vowel: 'a' } },
          { step: 3, note: { midi: 72, durSteps: 3, vowel: 'o' } },
          { step: 6, note: { midi: 74, durSteps: 2, vowel: 'u' } },
        ],
        lyric: '「在微風輕拂的夜裡～ 哼著小小的旋律～」',
      },
      {
        arp: [52, 59, 64, 67],
        padChord: [59, 64, 67],
        vocal: [
          { step: 0, note: { midi: 72, durSteps: 5, vowel: 'a' } },
          { step: 5, note: { midi: 71, durSteps: 3, vowel: 'e' } },
        ],
        lyric: '「將星光折成溫柔的羽翼～」',
      },
      {
        arp: [50, 57, 62, 65],
        padChord: [57, 62, 65],
        vocal: [
          { step: 0, note: { midi: 69, durSteps: 3, vowel: 'o' } },
          { step: 3, note: { midi: 67, durSteps: 3, vowel: 'u' } },
          { step: 6, note: { midi: 69, durSteps: 2, vowel: 'a' } },
        ],
        lyric: '「不必急著長大也沒關係～」',
      },
      {
        arp: [48, 55, 60, 64],
        padChord: [55, 60, 64],
        pianoTop: [{ step: 4, midi: 76, durSteps: 4 }],
        vocal: [{ step: 0, note: { midi: 67, durSteps: 6, vowel: 'o' } }],
        lyric: '「我會一直陪在你身旁喔～」',
      },
      // Bars 7-10: Flowing Chorus
      {
        arp: [46, 53, 58, 62],
        padChord: [58, 62, 65],
        vocal: [
          { step: 0, note: { midi: 74, durSteps: 3, vowel: 'a' } },
          { step: 3, note: { midi: 76, durSteps: 3, vowel: 'i' } },
          { step: 6, note: { midi: 77, durSteps: 2, vowel: 'a' } },
        ],
        lyric: '「啦～ 閃爍在雲端上的約定～」',
      },
      {
        arp: [48, 55, 60, 64],
        padChord: [57, 60, 64],
        vocal: [
          { step: 0, note: { midi: 76, durSteps: 4, vowel: 'o' } },
          { step: 4, note: { midi: 72, durSteps: 4, vowel: 'u' } },
        ],
        lyric: '「乘著月光輕輕地飛行～」',
      },
      {
        arp: [50, 57, 62, 65],
        padChord: [57, 62, 65],
        vocal: [
          { step: 0, note: { midi: 74, durSteps: 3, vowel: 'a' } },
          { step: 3, note: { midi: 72, durSteps: 3, vowel: 'e' } },
          { step: 6, note: { midi: 69, durSteps: 2, vowel: 'o' } },
        ],
        lyric: '「把心底所有的寂寞與嘆息～」',
      },
      {
        arp: [48, 55, 60, 64],
        padChord: [55, 60, 62],
        pianoTop: [{ step: 5, midi: 79, durSteps: 3 }],
        vocal: [{ step: 0, note: { midi: 67, durSteps: 6, vowel: 'u' } }],
        lyric: '「都化作溫熱的晨曦～」',
      },
      // Bars 11-14: Emotional Piano & Soaring Gentle Vocal Bridge
      {
        arp: [53, 60, 65, 69],
        padChord: [60, 65, 69],
        vocal: [
          { step: 0, note: { midi: 72, durSteps: 3, vowel: 'a' } },
          { step: 3, note: { midi: 74, durSteps: 3, vowel: 'o' } },
          { step: 6, note: { midi: 77, durSteps: 2, vowel: 'a' } },
        ],
        lyric: '「願明天醒來時 依然晴朗溫暖～」',
      },
      {
        arp: [52, 59, 64, 67],
        padChord: [59, 64, 67],
        vocal: [
          { step: 0, note: { midi: 76, durSteps: 5, vowel: 'o' } },
          { step: 5, note: { midi: 74, durSteps: 3, vowel: 'e' } },
        ],
        lyric: '「把這段記憶輕輕珍藏～」',
      },
      {
        arp: [50, 57, 62, 65],
        padChord: [57, 62, 65],
        vocal: [
          { step: 0, note: { midi: 72, durSteps: 4, vowel: 'u' } },
          { step: 4, note: { midi: 69, durSteps: 4, vowel: 'a' } },
        ],
        lyric: '「啦～ 嗚～ 像風一樣輕柔～」',
      },
      {
        arp: [48, 55, 60, 62],
        padChord: [55, 60, 62],
        vocal: [{ step: 0, note: { midi: 67, durSteps: 7, vowel: 'o' } }],
        lyric: '「呼喚著彼此的名字～」',
      },
      // Bars 15-16: Hushed Piano & Humming Outro
      {
        arp: [53, 60, 64, 69],
        padChord: [60, 64, 69],
        pianoTop: [
          { step: 0, midi: 77, durSteps: 4 },
          { step: 4, midi: 76, durSteps: 4 },
        ],
        vocal: [{ step: 0, note: { midi: 69, durSteps: 7, vowel: 'm' } }],
        lyric: '「嗯～ 晚安，願你有個好夢…」',
      },
      {
        arp: [53, 60, 65, 69],
        padChord: [53, 60, 65, 69],
        pianoTop: [{ step: 0, midi: 77, durSteps: 8 }],
        lyric: '♪ 尾奏鋼琴餘韻悠悠散開…',
      },
    ],
  },
  {
    id: 'mist_cradle',
    number: '02',
    title: '迷霧森林的微光搖籃',
    subtitle: '小魔女出道二曲 · 懷舊鋼琴與氣聲吟唱',
    durationSeconds: 60,
    keyLabel: 'a 小調 · 64 BPM',
    moodTags: '抒情慢板 · 森林搖籃曲',
    bars: [
      {
        arp: [45, 52, 57, 60],
        padChord: [57, 60, 64],
        pianoTop: [
          { step: 0, midi: 76, durSteps: 4 },
          { step: 4, midi: 74, durSteps: 4 },
        ],
        lyric: '♪ 森林深處傳來靜謐的琴音…',
      },
      {
        arp: [41, 48, 53, 57],
        padChord: [53, 57, 60],
        pianoTop: [
          { step: 0, midi: 72, durSteps: 4 },
          { step: 4, midi: 71, durSteps: 4 },
        ],
        lyric: '♪ 霧氣之間亮起點點微光…',
      },
      {
        arp: [45, 52, 57, 60],
        padChord: [57, 60, 64],
        vocal: [
          { step: 0, note: { midi: 69, durSteps: 4, vowel: 'u' } },
          { step: 4, note: { midi: 72, durSteps: 4, vowel: 'o' } },
        ],
        lyric: '「嗚～ 閉上眼睛聽霧裡的風～」',
      },
      {
        arp: [43, 50, 55, 59],
        padChord: [55, 59, 62],
        vocal: [
          { step: 0, note: { midi: 71, durSteps: 5, vowel: 'a' } },
          { step: 5, note: { midi: 67, durSteps: 3, vowel: 'e' } },
        ],
        lyric: '「樹葉正替我們數著時間～」',
      },
      {
        arp: [41, 48, 53, 57],
        padChord: [53, 57, 60],
        vocal: [
          { step: 0, note: { midi: 69, durSteps: 3, vowel: 'o' } },
          { step: 3, note: { midi: 67, durSteps: 3, vowel: 'u' } },
          { step: 6, note: { midi: 64, durSteps: 2, vowel: 'a' } },
        ],
        lyric: '「就算迷路了也不用害怕喔～」',
      },
      {
        arp: [48, 55, 60, 64],
        padChord: [55, 60, 64],
        pianoTop: [{ step: 4, midi: 72, durSteps: 4 }],
        vocal: [{ step: 0, note: { midi: 67, durSteps: 6, vowel: 'm' } }],
        lyric: '「微弱的燈火會指引歸途…」',
      },
      {
        arp: [50, 57, 62, 65],
        padChord: [57, 62, 65],
        vocal: [
          { step: 0, note: { midi: 74, durSteps: 4, vowel: 'a' } },
          { step: 4, note: { midi: 76, durSteps: 4, vowel: 'o' } },
        ],
        lyric: '「啊～ 當鐘聲越過遠方山谷～」',
      },
      {
        arp: [48, 55, 60, 64],
        padChord: [55, 60, 64],
        vocal: [
          { step: 0, note: { midi: 72, durSteps: 5, vowel: 'i' } },
          { step: 5, note: { midi: 71, durSteps: 3, vowel: 'e' } },
        ],
        lyric: '「銀色露珠輕輕落在肩頭～」',
      },
      {
        arp: [41, 48, 53, 57],
        padChord: [53, 57, 60],
        vocal: [
          { step: 0, note: { midi: 69, durSteps: 3, vowel: 'u' } },
          { step: 3, note: { midi: 72, durSteps: 3, vowel: 'a' } },
          { step: 6, note: { midi: 71, durSteps: 2, vowel: 'o' } },
        ],
        lyric: '「輕輕搖晃著夢的搖籃～」',
      },
      {
        arp: [43, 50, 55, 59],
        padChord: [55, 59, 62],
        vocal: [{ step: 0, note: { midi: 67, durSteps: 7, vowel: 'a' } }],
        lyric: '「把疲憊都交給這片夜空吧～」',
      },
      {
        arp: [45, 52, 57, 60],
        padChord: [57, 60, 64],
        vocal: [
          { step: 0, note: { midi: 72, durSteps: 4, vowel: 'o' } },
          { step: 4, note: { midi: 74, durSteps: 4, vowel: 'a' } },
        ],
        lyric: '「喔～ 啦～ 星星在屋頂眨眼～」',
      },
      {
        arp: [41, 48, 53, 57],
        padChord: [53, 57, 60],
        vocal: [
          { step: 0, note: { midi: 76, durSteps: 4, vowel: 'a' } },
          { step: 4, note: { midi: 72, durSteps: 4, vowel: 'u' } },
        ],
        lyric: '「願溫柔的夜擁抱你入眠～」',
      },
      {
        arp: [50, 57, 62, 65],
        padChord: [57, 62, 65],
        vocal: [
          { step: 0, note: { midi: 71, durSteps: 4, vowel: 'e' } },
          { step: 4, note: { midi: 69, durSteps: 4, vowel: 'o' } },
        ],
        lyric: '「直到朝陽染亮窗台邊～」',
      },
      {
        arp: [43, 50, 55, 59],
        padChord: [55, 59, 62],
        vocal: [{ step: 0, note: { midi: 67, durSteps: 7, vowel: 'm' } }],
        lyric: '「嗯～ 一起微笑著迎接清晨～」',
      },
      {
        arp: [45, 52, 57, 60],
        padChord: [57, 60, 64],
        pianoTop: [{ step: 0, midi: 72, durSteps: 6 }],
        vocal: [{ step: 0, note: { midi: 69, durSteps: 7, vowel: 'u' } }],
        lyric: '「嗚～ 靜靜地沉入甜美夢鄉…」',
      },
      {
        arp: [48, 55, 60, 64],
        padChord: [48, 55, 60, 64],
        pianoTop: [{ step: 0, midi: 76, durSteps: 8 }],
        lyric: '♪ 最後一顆琴音在夜風中消散…',
      },
    ],
  },
  {
    id: 'twilight_breeze',
    number: '03',
    title: '白晝盡頭的風聲',
    subtitle: '小魔女出道三曲 · 暮色鋼琴與輕聲歌詠',
    durationSeconds: 60,
    keyLabel: 'G 大調 · 64 BPM',
    moodTags: '治癒系鋼琴 · 柔和舒緩',
    bars: [
      {
        arp: [48, 55, 59, 62],
        padChord: [55, 59, 62],
        pianoTop: [
          { step: 0, midi: 74, durSteps: 4 },
          { step: 4, midi: 76, durSteps: 4 },
        ],
        lyric: '♪ 夕陽落下後的海岸邊響起鋼琴…',
      },
      {
        arp: [50, 57, 62, 66],
        padChord: [57, 62, 66],
        pianoTop: [
          { step: 0, midi: 74, durSteps: 4 },
          { step: 4, midi: 71, durSteps: 4 },
        ],
        lyric: '♪ 橘貓也在身旁安靜地打著盹…',
      },
      {
        arp: [43, 50, 55, 59],
        padChord: [55, 59, 62],
        vocal: [
          { step: 0, note: { midi: 71, durSteps: 3, vowel: 'a' } },
          { step: 3, note: { midi: 74, durSteps: 3, vowel: 'o' } },
          { step: 6, note: { midi: 76, durSteps: 2, vowel: 'a' } },
        ],
        lyric: '「白晝的盡頭 晚風輕輕吹過～」',
      },
      {
        arp: [47, 54, 59, 62],
        padChord: [54, 59, 62],
        vocal: [
          { step: 0, note: { midi: 74, durSteps: 5, vowel: 'u' } },
          { step: 5, note: { midi: 71, durSteps: 3, vowel: 'e' } },
        ],
        lyric: '「吹散了心裡所有的不安與匆忙～」',
      },
      {
        arp: [48, 55, 59, 64],
        padChord: [55, 59, 64],
        vocal: [
          { step: 0, note: { midi: 72, durSteps: 4, vowel: 'o' } },
          { step: 4, note: { midi: 71, durSteps: 4, vowel: 'a' } },
        ],
        lyric: '「海浪反覆寫著溫柔的詩行～」',
      },
      {
        arp: [50, 57, 62, 66],
        padChord: [57, 62, 66],
        pianoTop: [{ step: 4, midi: 78, durSteps: 4 }],
        vocal: [{ step: 0, note: { midi: 69, durSteps: 6, vowel: 'u' } }],
        lyric: '「只為了唱給此刻的你聽喔～」',
      },
      {
        arp: [48, 55, 59, 62],
        padChord: [55, 59, 64],
        vocal: [
          { step: 0, note: { midi: 76, durSteps: 3, vowel: 'a' } },
          { step: 3, note: { midi: 74, durSteps: 3, vowel: 'i' } },
          { step: 6, note: { midi: 71, durSteps: 2, vowel: 'o' } },
        ],
        lyric: '「啦～ 每一個平凡又珍貴的傍晚～」',
      },
      {
        arp: [47, 54, 59, 62],
        padChord: [54, 59, 62],
        vocal: [
          { step: 0, note: { midi: 74, durSteps: 4, vowel: 'o' } },
          { step: 4, note: { midi: 71, durSteps: 4, vowel: 'u' } },
        ],
        lyric: '「只要回過頭 就能看見微光～」',
      },
      {
        arp: [45, 52, 57, 60],
        padChord: [52, 57, 60],
        vocal: [
          { step: 0, note: { midi: 72, durSteps: 3, vowel: 'e' } },
          { step: 3, note: { midi: 71, durSteps: 3, vowel: 'a' } },
          { step: 6, note: { midi: 69, durSteps: 2, vowel: 'o' } },
        ],
        lyric: '「把微笑留在每一張相片裡～」',
      },
      {
        arp: [50, 57, 62, 66],
        padChord: [57, 62, 66],
        vocal: [{ step: 0, note: { midi: 69, durSteps: 7, vowel: 'a' } }],
        lyric: '「慢慢走也沒關係呀～」',
      },
      {
        arp: [48, 55, 59, 64],
        padChord: [55, 59, 64],
        vocal: [
          { step: 0, note: { midi: 74, durSteps: 4, vowel: 'a' } },
          { step: 4, note: { midi: 76, durSteps: 4, vowel: 'o' } },
        ],
        lyric: '「啊～ 喔～ 風吹過彩霞的天邊～」',
      },
      {
        arp: [50, 57, 62, 66],
        padChord: [57, 62, 66],
        vocal: [
          { step: 0, note: { midi: 78, durSteps: 4, vowel: 'a' } },
          { step: 4, note: { midi: 76, durSteps: 4, vowel: 'u' } },
        ],
        lyric: '「我們會帶著歌聲繼續向前～」',
      },
      {
        arp: [43, 50, 55, 59],
        padChord: [55, 59, 62],
        vocal: [
          { step: 0, note: { midi: 74, durSteps: 4, vowel: 'o' } },
          { step: 4, note: { midi: 71, durSteps: 4, vowel: 'a' } },
        ],
        lyric: '「無論夜有多深 琴聲仍會陪伴～」',
      },
      {
        arp: [45, 52, 57, 60],
        padChord: [52, 57, 60],
        vocal: [{ step: 0, note: { midi: 69, durSteps: 7, vowel: 'm' } }],
        lyric: '「嗯～ 直到下一道晨光出現～」',
      },
      {
        arp: [50, 57, 62, 66],
        padChord: [57, 62, 66],
        pianoTop: [
          { step: 0, midi: 74, durSteps: 4 },
          { step: 4, midi: 71, durSteps: 4 },
        ],
        vocal: [{ step: 0, note: { midi: 67, durSteps: 7, vowel: 'o' } }],
        lyric: '「喔～ 謝謝你的每一次聆聽…」',
      },
      {
        arp: [43, 50, 55, 59],
        padChord: [43, 50, 55, 59, 62],
        pianoTop: [{ step: 0, midi: 79, durSteps: 8 }],
        lyric: '♪ 溫柔尾奏伴隨海風慢慢落幕…',
      },
    ],
  },
];

export const DEBUT_SONGS: DebutSongMeta[] = DEBUT_SONGS_DATA;

const VOWEL_FORMANTS: Record<VowelKind, [number, number]> = {
  a: [730, 1180],
  o: [490, 860],
  u: [345, 760],
  e: [515, 1680],
  i: [320, 2120],
  m: [280, 620],
};

// Default 8-bar C Major chill progression
const BGM_BARS: Array<{
  bass: number;
  chord: number[];
  melody: Array<number | null>;
}> = [
  { bass: 48, chord: [60, 64, 67, 71], melody: [76, null, 79, null, 81, 79, 76, null] },
  { bass: 41, chord: [57, 60, 64, 69], melody: [74, null, 76, null, 72, null, 69, null] },
  { bass: 45, chord: [57, 60, 64, 67], melody: [72, null, 76, 79, 81, null, 79, null] },
  { bass: 43, chord: [55, 59, 62, 64], melody: [77, null, 76, null, 74, null, 71, null] },
  { bass: 40, chord: [55, 59, 62, 67], melody: [76, null, 79, null, 83, null, 79, null] },
  { bass: 41, chord: [57, 60, 64, 69], melody: [81, null, 79, 76, 74, null, 72, null] },
  { bass: 50, chord: [57, 60, 65, 69], melody: [74, null, 76, null, 77, 76, 74, null] },
  { bass: 43, chord: [55, 59, 62, 67], melody: [72, null, 74, null, 76, null, 72, null] },
];

export interface MusicPlaybackState {
  activeTrackId: MusicTrackId;
  isPlaying: boolean;
  elapsedSeconds: number;
  durationSeconds: number;
  currentLyric: string;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  // BGM & Song Player state
  public bgmMuted = false;
  public bgmVolume = 50; // 0..100
  private tvMutedOverride = false;
  private bgmRunning = false;
  private activeTrackId: MusicTrackId = 'default';
  private bgmGain: GainNode | null = null;
  private bgmEchoIn: GainNode | null = null;
  private bgmTimerId: number | null = null;
  private bgmNextStepTime = 0;
  private bgmStep = 0;
  private currentLyric = '';
  private noiseBuffer: AudioBuffer | null = null;
  private listeners = new Set<(state: MusicPlaybackState) => void>();

  private getEffectiveBgmGain(): number {
    if (this.bgmMuted || this.muted || this.tvMutedOverride || this.bgmVolume <= 0) return 0;
    return (Math.max(0, Math.min(100, this.bgmVolume)) / 100) * 0.44;
  }

  private emitPlaybackState() {
    const snap = this.getMusicPlaybackState();
    this.listeners.forEach((cb) => cb(snap));
  }

  subscribeMusicState(cb: (state: MusicPlaybackState) => void): () => void {
    this.listeners.add(cb);
    cb(this.getMusicPlaybackState());
    return () => {
      this.listeners.delete(cb);
    };
  }

  getMusicPlaybackState(): MusicPlaybackState {
    const song = DEBUT_SONGS_DATA.find((s) => s.id === this.activeTrackId);
    const stepDur = 60 / 64 / 2; // 0.46875s
    const elapsedSeconds = song
      ? Math.min(song.durationSeconds, Math.floor(this.bgmStep * stepDur))
      : 0;
    return {
      activeTrackId: this.activeTrackId,
      isPlaying: this.bgmRunning && !this.bgmMuted && !this.tvMutedOverride,
      elapsedSeconds,
      durationSeconds: song?.durationSeconds ?? 0,
      currentLyric: song ? this.currentLyric || song.bars[0]?.lyric || '' : '',
    };
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private ensureBgmGraph(ctx: AudioContext) {
    if (this.bgmGain) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(this.getEffectiveBgmGain(), ctx.currentTime);
    master.connect(ctx.destination);
    this.bgmGain = master;

    // Warm hall delay / echo bus for dreamy piano & gentle voice resonance
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.38, ctx.currentTime);
    const echoFilter = ctx.createBiquadFilter();
    echoFilter.type = 'lowpass';
    echoFilter.frequency.setValueAtTime(1450, ctx.currentTime);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.24, ctx.currentTime);
    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.32, ctx.currentTime);

    const echoIn = ctx.createGain();
    echoIn.gain.setValueAtTime(1, ctx.currentTime);

    echoIn.connect(delay);
    delay.connect(echoFilter);
    echoFilter.connect(feedback);
    feedback.connect(delay);
    echoFilter.connect(wetGain);
    wetGain.connect(master);

    this.bgmEchoIn = echoIn;

    const bufLen = Math.floor(ctx.sampleRate * 0.16);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
  }

  /** Warm felt-piano voice modeled for "The Name Of Life"-style nostalgic ballads */
  private scheduleFeltPianoNote(
    ctx: AudioContext,
    midi: number,
    when: number,
    duration: number,
    peakGain: number
  ) {
    if (!this.bgmGain) return;
    const freq = MIDI_TO_FREQ(midi);

    const oscBody = ctx.createOscillator();
    oscBody.type = 'triangle';
    oscBody.frequency.setValueAtTime(freq, when);

    const oscWarm = ctx.createOscillator();
    oscWarm.type = 'sine';
    oscWarm.frequency.setValueAtTime(freq * 2, when);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(2600, freq * 3.4), when);
    lp.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.35), when + duration);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.0004, when);
    bodyGain.gain.linearRampToValueAtTime(peakGain, when + 0.024);
    bodyGain.gain.exponentialRampToValueAtTime(peakGain * 0.38, when + duration * 0.45);
    bodyGain.gain.exponentialRampToValueAtTime(0.0005, when + duration);

    const warmGain = ctx.createGain();
    warmGain.gain.setValueAtTime(0.0004, when);
    warmGain.gain.linearRampToValueAtTime(peakGain * 0.24, when + 0.015);
    warmGain.gain.exponentialRampToValueAtTime(0.0004, when + Math.min(0.45, duration * 0.5));

    oscBody.connect(lp);
    oscWarm.connect(warmGain);
    warmGain.connect(lp);
    lp.connect(bodyGain);
    bodyGain.connect(this.bgmGain);
    if (this.bgmEchoIn) {
      bodyGain.connect(this.bgmEchoIn);
    }

    oscBody.start(when);
    oscWarm.start(when);
    oscBody.stop(when + duration + 0.05);
    oscWarm.stop(when + duration + 0.05);
  }

  /** Gentle, slow Little Witch singing voice with soft vowel formants, airiness, & tender vibrato */
  private scheduleGentleWitchVoice(
    ctx: AudioContext,
    note: VocalNote,
    when: number,
    duration: number
  ) {
    if (!this.bgmGain) return;
    const targetFreq = MIDI_TO_FREQ(note.midi);
    const [f1Freq, f2Freq] = VOWEL_FORMANTS[note.vowel];

    // Glottal source: warm triangle core + gentle harmonic sawtooth
    const oscCore = ctx.createOscillator();
    oscCore.type = 'triangle';
    oscCore.frequency.setValueAtTime(targetFreq * 0.985, when);
    oscCore.frequency.exponentialRampToValueAtTime(targetFreq, when + 0.12);

    const oscHarm = ctx.createOscillator();
    oscHarm.type = 'sawtooth';
    oscHarm.frequency.setValueAtTime(targetFreq * 0.985, when);
    oscHarm.frequency.exponentialRampToValueAtTime(targetFreq, when + 0.12);

    // Subtle slow tender vibrato fading in gently after attack
    const vibratoOsc = ctx.createOscillator();
    vibratoOsc.type = 'sine';
    vibratoOsc.frequency.setValueAtTime(4.5, when);
    const vibratoDepth = ctx.createGain();
    vibratoDepth.gain.setValueAtTime(0, when);
    vibratoDepth.gain.linearRampToValueAtTime(targetFreq * 0.0065, when + Math.min(0.45, duration * 0.5));
    vibratoOsc.connect(vibratoDepth);
    vibratoDepth.connect(oscCore.frequency);
    vibratoDepth.connect(oscHarm.frequency);

    const sourceMix = ctx.createGain();
    const harmScale = ctx.createGain();
    harmScale.gain.setValueAtTime(note.vowel === 'm' ? 0.18 : 0.34, when);
    oscCore.connect(sourceMix);
    oscHarm.connect(harmScale);
    harmScale.connect(sourceMix);

    // Dual parallel vowel formant filters
    const formant1 = ctx.createBiquadFilter();
    formant1.type = 'bandpass';
    formant1.frequency.setValueAtTime(f1Freq, when);
    formant1.Q.setValueAtTime(4.2, when);

    const formant2 = ctx.createBiquadFilter();
    formant2.type = 'bandpass';
    formant2.frequency.setValueAtTime(f2Freq, when);
    formant2.Q.setValueAtTime(5.4, when);

    const f1Gain = ctx.createGain();
    f1Gain.gain.setValueAtTime(0.88, when);
    const f2Gain = ctx.createGain();
    f2Gain.gain.setValueAtTime(note.vowel === 'm' ? 0.16 : 0.42, when);

    // Warm anti-harshness smoothing filter
    const vocalSmooth = ctx.createBiquadFilter();
    vocalSmooth.type = 'lowpass';
    vocalSmooth.frequency.setValueAtTime(2250, when);

    const envGain = ctx.createGain();
    const peak = note.vowel === 'm' ? 0.095 : 0.125;
    const attack = Math.min(0.22, duration * 0.25);
    const release = Math.min(0.38, duration * 0.35);
    envGain.gain.setValueAtTime(0.0005, when);
    envGain.gain.linearRampToValueAtTime(peak, when + attack);
    envGain.gain.setValueAtTime(peak * 0.9, when + Math.max(attack, duration - release));
    envGain.gain.exponentialRampToValueAtTime(0.0006, when + duration);

    sourceMix.connect(formant1);
    sourceMix.connect(formant2);
    formant1.connect(f1Gain);
    formant2.connect(f2Gain);
    f1Gain.connect(vocalSmooth);
    f2Gain.connect(vocalSmooth);

    // Also blend subtle fundamental warmth so the singing tone feels cozy & present
    const warmthFund = ctx.createGain();
    warmthFund.gain.setValueAtTime(0.26, when);
    oscCore.connect(warmthFund);
    warmthFund.connect(vocalSmooth);

    vocalSmooth.connect(envGain);
    envGain.connect(this.bgmGain);
    if (this.bgmEchoIn) {
      envGain.connect(this.bgmEchoIn);
    }

    // Whisper-soft vocal air breath on phrase onset
    if (this.noiseBuffer && note.vowel !== 'm') {
      const airSrc = ctx.createBufferSource();
      airSrc.buffer = this.noiseBuffer;
      const airFilter = ctx.createBiquadFilter();
      airFilter.type = 'bandpass';
      airFilter.frequency.setValueAtTime(2100, when);
      airFilter.Q.setValueAtTime(1.8, when);
      const airGain = ctx.createGain();
      airGain.gain.setValueAtTime(0.0004, when);
      airGain.gain.linearRampToValueAtTime(0.011, when + 0.045);
      airGain.gain.exponentialRampToValueAtTime(0.0003, when + 0.15);
      airSrc.connect(airFilter);
      airFilter.connect(airGain);
      airGain.connect(this.bgmGain);
      airSrc.start(when);
      airSrc.stop(when + 0.16);
    }

    oscCore.start(when);
    oscHarm.start(when);
    vibratoOsc.start(when);
    oscCore.stop(when + duration + 0.06);
    oscHarm.stop(when + duration + 0.06);
    vibratoOsc.stop(when + duration + 0.06);
  }

  private runBgmLoop() {
    const ctx = this.ctx;
    if (!ctx) return;

    this.stopBgmTimerOnly();
    this.bgmRunning = true;
    this.bgmNextStepTime = ctx.currentTime + 0.08;

    const getStepDuration = () => (this.activeTrackId === 'default' ? 60 / 84 / 2 : 60 / 64 / 2);

    const scheduleDefaultStep = (stepIndex: number, when: number, eighthDur: number) => {
      if (!this.bgmGain || this.bgmMuted || this.muted || this.tvMutedOverride) return;
      const barIdx = Math.floor(stepIndex / 8) % BGM_BARS.length;
      const stepInBar = stepIndex % 8;
      const bar = BGM_BARS[barIdx];

      if (stepInBar === 0 || stepInBar === 4) {
        const chordPeak = stepInBar === 0 ? 0.036 : 0.022;
        const chordDur = stepInBar === 0 ? eighthDur * 4.2 : eighthDur * 3.8;
        bar.chord.forEach((midi, idx) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(MIDI_TO_FREQ(midi), when + idx * 0.015);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(980, when);
          gain.gain.setValueAtTime(0.0005, when + idx * 0.015);
          gain.gain.linearRampToValueAtTime(chordPeak, when + idx * 0.015 + 0.09);
          gain.gain.exponentialRampToValueAtTime(0.0008, when + chordDur);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.bgmGain!);
          osc.start(when + idx * 0.015);
          osc.stop(when + chordDur + 0.05);
        });
      }

      if (stepInBar === 0 || stepInBar === 5) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const dur = stepInBar === 0 ? eighthDur * 3.5 : eighthDur * 2.2;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(MIDI_TO_FREQ(bar.bass), when);
        gain.gain.setValueAtTime(0.0005, when);
        gain.gain.linearRampToValueAtTime(stepInBar === 0 ? 0.055 : 0.034, when + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0008, when + dur);
        osc.connect(gain);
        gain.connect(this.bgmGain!);
        osc.start(when);
        osc.stop(when + dur + 0.04);
      }

      const melodyMidi = bar.melody[stepInBar];
      if (melodyMidi !== null) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const dur = eighthDur * 2.4;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(MIDI_TO_FREQ(melodyMidi), when);
        gain.gain.setValueAtTime(0.0005, when);
        gain.gain.linearRampToValueAtTime(0.052, when + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0006, when + dur);
        osc.connect(gain);
        gain.connect(this.bgmGain!);
        if (this.bgmEchoIn) gain.connect(this.bgmEchoIn);
        osc.start(when);
        osc.stop(when + dur + 0.05);
      }

      if (stepInBar === 0 || stepInBar === 4) {
        const kickOsc = ctx.createOscillator();
        const kickGain = ctx.createGain();
        kickOsc.type = 'sine';
        kickOsc.frequency.setValueAtTime(105, when);
        kickOsc.frequency.exponentialRampToValueAtTime(42, when + 0.09);
        kickGain.gain.setValueAtTime(0.001, when);
        kickGain.gain.linearRampToValueAtTime(0.042, when + 0.006);
        kickGain.gain.exponentialRampToValueAtTime(0.0008, when + 0.14);
        kickOsc.connect(kickGain);
        kickGain.connect(this.bgmGain!);
        kickOsc.start(when);
        kickOsc.stop(when + 0.16);
      } else if ((stepInBar === 2 || stepInBar === 6) && this.noiseBuffer) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const hp = ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.setValueAtTime(2400, when);
        hp.Q.setValueAtTime(1.4, when);
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.012, when);
        nGain.gain.exponentialRampToValueAtTime(0.0005, when + 0.055);
        src.connect(hp);
        hp.connect(nGain);
        nGain.connect(this.bgmGain!);
        src.start(when);
        src.stop(when + 0.06);
      }
    };

    const scheduleDebutSongStep = (song: DebutSongMeta, stepIndex: number, when: number, stepDur: number) => {
      if (!this.bgmGain || this.bgmMuted || this.muted || this.tvMutedOverride) return;
      const barIdx = Math.floor(stepIndex / 8) % song.bars.length;
      const stepInBar = stepIndex % 8;
      const bar = song.bars[barIdx];

      if (stepInBar === 0 && bar.lyric) {
        this.currentLyric = bar.lyric;
      }

      // 1. Flowing left-hand Spirited Away-inspired piano arpeggios
      if (stepInBar % 2 === 0) {
        const arpIdx = Math.floor(stepInBar / 2) % bar.arp.length;
        this.scheduleFeltPianoNote(
          ctx,
          bar.arp[arpIdx],
          when,
          stepDur * (stepInBar === 0 ? 5.2 : 3.4),
          stepInBar === 0 ? 0.055 : 0.036
        );
      }

      // 2. Soft sustained inner piano harmony on bar start & beat 3
      if (stepInBar === 0) {
        bar.padChord.forEach((midi, idx) => {
          this.scheduleFeltPianoNote(ctx, midi, when + idx * 0.025, stepDur * 7.2, 0.024);
        });
      }

      // 3. Expressive upper piano counterpoint notes
      bar.pianoTop?.forEach((pNote) => {
        if (pNote.step === stepInBar) {
          this.scheduleFeltPianoNote(ctx, pNote.midi, when, stepDur * pNote.durSteps * 1.15, 0.044);
        }
      });

      // 4. Gentle, slow Little Witch singing voice
      bar.vocal?.forEach((vEntry) => {
        if (vEntry.step === stepInBar) {
          this.scheduleGentleWitchVoice(ctx, vEntry.note, when, stepDur * vEntry.note.durSteps * 0.96);
        }
      });
    };

    const tickScheduler = () => {
      if (!this.ctx || !this.bgmRunning) return;
      if (this.ctx.state !== 'running') return;
      const stepDur = getStepDuration();
      const horizon = this.ctx.currentTime + 0.25;
      if (this.bgmNextStepTime < this.ctx.currentTime - 0.5) {
        this.bgmNextStepTime = this.ctx.currentTime + 0.05;
      }
      while (this.bgmNextStepTime < horizon) {
        if (this.activeTrackId === 'default') {
          scheduleDefaultStep(this.bgmStep, this.bgmNextStepTime, stepDur);
          this.bgmStep = (this.bgmStep + 1) % (BGM_BARS.length * 8);
        } else {
          const song = DEBUT_SONGS_DATA.find((s) => s.id === this.activeTrackId);
          if (song) {
            scheduleDebutSongStep(song, this.bgmStep, this.bgmNextStepTime, stepDur);
            this.bgmStep = (this.bgmStep + 1) % (song.bars.length * 8);
          }
        }
        this.bgmNextStepTime += stepDur;
      }
      this.emitPlaybackState();
    };

    this.bgmTimerId = window.setInterval(tickScheduler, 95);
    tickScheduler();
  }

  private stopBgmTimerOnly() {
    if (this.bgmTimerId !== null) {
      window.clearInterval(this.bgmTimerId);
      this.bgmTimerId = null;
    }
  }

  /** Start the current BGM track (default Lo-Fi or active Debut Song) */
  startBgm() {
    const ctx = this.getContext();
    if (!ctx) return;
    this.ensureBgmGraph(ctx);

    if (this.bgmGain) {
      this.bgmGain.gain.setTargetAtTime(this.getEffectiveBgmGain(), ctx.currentTime, 0.15);
    }

    if (this.bgmRunning) {
      this.emitPlaybackState();
      return;
    }
    this.runBgmLoop();
  }

  playDebutSong(songId: DebutSongId) {
    const song = DEBUT_SONGS_DATA.find((s) => s.id === songId);
    if (!song) return;
    const ctx = this.getContext();
    if (!ctx) return;
    this.ensureBgmGraph(ctx);

    this.activeTrackId = songId;
    this.bgmStep = 0;
    this.currentLyric = song.bars[0]?.lyric ?? '';
    if (this.bgmGain) {
      this.bgmGain.gain.setTargetAtTime(this.getEffectiveBgmGain(), ctx.currentTime, 0.12);
    }
    this.runBgmLoop();
    this.emitPlaybackState();
  }

  switchToDefaultBgm() {
    this.activeTrackId = 'default';
    this.bgmStep = 0;
    this.currentLyric = '';
    if (!this.bgmMuted && !this.tvMutedOverride && this.bgmVolume > 0) {
      const ctx = this.getContext();
      if (ctx) {
        this.ensureBgmGraph(ctx);
        this.runBgmLoop();
      }
    }
    this.emitPlaybackState();
  }

  setTvPowerAudioMuted(isOff: boolean) {
    this.tvMutedOverride = isOff;
    if (this.ctx && this.bgmGain) {
      this.bgmGain.gain.setTargetAtTime(
        this.getEffectiveBgmGain(),
        this.ctx.currentTime,
        0.06
      );
    }
    this.emitPlaybackState();
  }

  setBgmMuted(muted: boolean) {
    this.bgmMuted = muted;
    if (this.ctx && this.bgmGain) {
      this.bgmGain.gain.setTargetAtTime(
        this.getEffectiveBgmGain(),
        this.ctx.currentTime,
        0.1
      );
    }
    if (!muted && this.bgmVolume > 0) {
      this.startBgm();
    } else {
      this.emitPlaybackState();
    }
  }

  setBgmVolume(volume: number) {
    this.bgmVolume = Math.max(0, Math.min(100, Math.round(volume)));
    if (this.ctx && this.bgmGain) {
      this.bgmGain.gain.setTargetAtTime(
        this.getEffectiveBgmGain(),
        this.ctx.currentTime,
        0.08
      );
    }
    if (!this.bgmMuted && this.bgmVolume > 0) {
      this.startBgm();
    } else {
      this.emitPlaybackState();
    }
  }

  stopBgm() {
    this.bgmRunning = false;
    this.stopBgmTimerOnly();
    this.emitPlaybackState();
  }

  /** Tactile TV hardware power switch click & CRT tube power-down/up hum */
  playTvPower(powerOn: boolean) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Mechanical switch click
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(powerOn ? 460 : 320, now);
    clickOsc.frequency.exponentialRampToValueAtTime(powerOn ? 780 : 140, now + 0.05);
    clickGain.gain.setValueAtTime(0.11, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    clickOsc.connect(clickGain);
    clickGain.connect(ctx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.07);

    // Subtle CRT sweep sound
    const sweepOsc = ctx.createOscillator();
    const sweepGain = ctx.createGain();
    sweepOsc.type = 'sine';
    sweepOsc.frequency.setValueAtTime(powerOn ? 240 : 1120, now + 0.02);
    sweepOsc.frequency.exponentialRampToValueAtTime(powerOn ? 920 : 120, now + 0.34);
    sweepGain.gain.setValueAtTime(0.001, now + 0.02);
    sweepGain.gain.linearRampToValueAtTime(0.055, now + 0.08);
    sweepGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.38);
    sweepOsc.connect(sweepGain);
    sweepGain.connect(ctx.destination);
    sweepOsc.start(now + 0.02);
    sweepOsc.stop(now + 0.4);
  }

  playClick() {
    if (this.tvMutedOverride) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  playPullCharge() {
    if (this.tvMutedOverride) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [392, 440, 493.88, 587.33, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + idx * 0.22;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.07, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }

  /** Crisp crystal chime ("叮") triggered when a Gold-rarity outfit appears */
  playGoldDing() {
    if (this.tvMutedOverride) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const partials = [
      { freq: 1567.98, gain: 0.16, duration: 1.35 },
      { freq: 3135.96, gain: 0.08, duration: 0.95 },
      { freq: 2349.32, gain: 0.05, duration: 0.7 },
    ];

    partials.forEach(({ freq, gain: peak, duration }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    });
  }

  playReveal(rarity: 'gold' | 'purple' | 'blue' | 'common') {
    if (this.tvMutedOverride) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const chords: Record<'gold' | 'purple' | 'blue' | 'common', number[]> = {
      gold: [523.25, 659.25, 783.99, 1046.5, 1318.5],
      purple: [440, 554.37, 659.25, 880],
      blue: [392, 493.88, 587.33],
      common: [349.23, 440],
    };
    const freqs = chords[rarity];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = rarity === 'gold' ? 'sine' : 'triangle';
      const t = now + i * 0.075;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(rarity === 'gold' ? 0.11 : 0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.46);
    });
    if (rarity === 'gold') {
      this.playGoldDing();
    }
  }

  playEquip() {
    if (this.tvMutedOverride) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.06;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.07, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.2);
    });
  }

  /** Cute synthesized two-part cat "meow" when petting the orange cat */
  playCatMeow() {
    if (this.tvMutedOverride) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const playSyllable = (start: number, peakFreq: number, endFreq: number, dur: number) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(peakFreq * 0.72, start);
      osc.frequency.exponentialRampToValueAtTime(peakFreq, start + dur * 0.28);
      osc.frequency.exponentialRampToValueAtTime(endFreq, start + dur);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1900, start);
      filter.Q.setValueAtTime(2.2, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + dur * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    };

    playSyllable(now, 740, 510, 0.22);
    playSyllable(now + 0.24, 820, 560, 0.26);
  }

  /** Playful audio feedback for cat food, drinking, mouse toy, and catnip wand animations */
  playCatActionSound(
    action: 'eat_food' | 'eat_premium' | 'drink_water' | 'bite_mouse' | 'play_wand'
  ) {
    if (this.tvMutedOverride) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (action === 'eat_food' || action === 'eat_premium') {
      const notes =
        action === 'eat_premium'
          ? [587.33, 739.99, 880, 1046.5]
          : [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.11;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.08, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.24);
      });
    } else if (action === 'drink_water') {
      [540, 720, 620, 840].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.14;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 0.8, t);
        osc.frequency.exponentialRampToValueAtTime(freq, t + 0.08);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.075, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.15);
      });
    } else if (action === 'bite_mouse') {
      [980, 1240, 1080].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.12;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.18, t + 0.06);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.065, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.1);
      });
      this.playCatMeow();
    } else {
      [880, 1174.66, 1318.5, 1567.98].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.09;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.07, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.27);
      });
      this.playCatMeow();
    }
  }

  /** Crisp camera shutter click when taking a photo at the beach */
  playCameraShutter() {
    if (this.tvMutedOverride) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2200, now);
      bp.Q.setValueAtTime(1.1, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      src.connect(bp);
      bp.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.07);
    }

    const osc = ctx.createOscillator();
    const g2 = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1100, now + 0.03);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.09);
    g2.gain.setValueAtTime(0.07, now + 0.03);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(g2);
    g2.connect(ctx.destination);
    osc.start(now + 0.03);
    osc.stop(now + 0.11);
  }

  /** Celebratory sparkle chime when fireworks launch */
  playFireworkBurst() {
    if (this.tvMutedOverride) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + idx * 0.055;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  }

  /** Crisp juicy swipe chime when slicing a fruit in the mini-game */
  playFruitSlice() {
    if (this.tvMutedOverride) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(1420, now + 0.09);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }
}

export const soundEngine = new SoundEngine();
