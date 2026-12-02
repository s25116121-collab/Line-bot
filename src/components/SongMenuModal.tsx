import React, { useEffect, useState } from 'react';
import { Disc3, Music2, Pause, Play, RotateCcw, Sparkles, X } from 'lucide-react';
import { DEBUT_SONGS, DebutSongId, MusicPlaybackState, soundEngine } from '../utils/sound';

interface SongMenuModalProps {
  isOpen: boolean;
  bgmVolume: number;
  bgmMuted: boolean;
  onUnmuteIfNeeded: () => void;
  onClose: () => void;
}

function formatTrackTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const SongMenuModal: React.FC<SongMenuModalProps> = ({
  isOpen,
  bgmVolume,
  bgmMuted,
  onUnmuteIfNeeded,
  onClose,
}) => {
  const [playback, setPlayback] = useState<MusicPlaybackState>(() =>
    soundEngine.getMusicPlaybackState()
  );

  useEffect(() => {
    const unsub = soundEngine.subscribeMusicState(setPlayback);
    return unsub;
  }, []);

  if (!isOpen) return null;

  const activeSong = DEBUT_SONGS.find((s) => s.id === playback.activeTrackId) ?? null;

  const handleSelectSong = (songId: DebutSongId) => {
    onUnmuteIfNeeded();
    if (playback.activeTrackId === songId && playback.isPlaying) {
      soundEngine.stopBgm();
      return;
    }
    soundEngine.playDebutSong(songId);
  };

  const handleRestartSong = (songId: DebutSongId) => {
    onUnmuteIfNeeded();
    soundEngine.playDebutSong(songId);
  };

  const handleRestoreDefaultBgm = () => {
    onUnmuteIfNeeded();
    soundEngine.switchToDefaultBgm();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10071c]/82 p-3 backdrop-blur-md sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="小魔女出道曲歌曲選單"
    >
      <div className="relative flex max-h-[90%] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-2 border-[#f4c062]/75 bg-[#201233] shadow-[0_26px_90px_rgba(0,0,0,0.88)]">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#170c26] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ffd873]/50 bg-[#361f54] text-[#ffd873]">
              <Music2 className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-serif-tc text-xl font-bold text-[#fff4de] sm:text-2xl">
                小魔女出道曲歌單
              </h2>
              <p className="text-xs font-medium text-[#cbb8de] sm:text-sm">
                溫柔鋼琴與慢板吟唱 · 3 首完整 1 分鐘療癒曲目
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#f4e6ff] transition-colors hover:bg-white/15"
            aria-label="關閉歌曲選單"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Now Playing Banner */}
        <div className="border-b border-white/10 bg-gradient-to-r from-[#2c1946] via-[#26153c] to-[#2c1946] px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Disc3
                className={`h-5 w-5 text-[#ffd873] ${
                  activeSong && playback.isPlaying ? 'animate-spin' : ''
                }`}
                style={{ animationDuration: '4s' }}
              />
              <span className="text-sm font-extrabold text-[#fff4de] sm:text-base">
                {activeSong
                  ? `播放中：《${activeSong.title}》`
                  : '目前播放：迷霧魔女屋預設輕音樂'}
              </span>
            </div>

            {activeSong ? (
              <span className="font-mono-num text-xs font-bold text-[#ffd873] sm:text-sm">
                {formatTrackTime(playback.elapsedSeconds)} / {formatTrackTime(activeSong.durationSeconds)}
              </span>
            ) : (
              <span className="font-mono-num text-xs font-semibold text-[#cbb8de] sm:text-sm">
                音量 {bgmMuted ? '靜音' : `${bgmVolume}%`}
              </span>
            )}
          </div>

          {activeSong && (
            <>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#f4c062] to-[#ffe699] transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (playback.elapsedSeconds / activeSong.durationSeconds) * 100)}%`,
                  }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between gap-3 text-xs sm:text-sm">
                <span className="truncate font-bold text-[#ffe5ad]">
                  {playback.currentLyric}
                </span>
                <button
                  type="button"
                  onClick={handleRestoreDefaultBgm}
                  className="shrink-0 cursor-pointer rounded-lg border border-white/20 bg-white/8 px-2.5 py-1 text-xs font-bold text-[#f3e6ff] transition-colors hover:bg-white/15"
                >
                  切回預設輕音樂
                </button>
              </div>
            </>
          )}
        </div>

        {/* 3 Debut Songs List */}
        <div className="custom-scroll flex-1 space-y-3 overflow-y-auto p-5 sm:p-6">
          {DEBUT_SONGS.map((song) => {
            const isSelected = playback.activeTrackId === song.id;
            const isPlayingThis = isSelected && playback.isPlaying;

            return (
              <div
                key={song.id}
                className={`flex flex-col gap-3 rounded-2xl border-2 p-4 transition-all sm:flex-row sm:items-center sm:justify-between ${
                  isSelected
                    ? 'border-[#ffd873] bg-gradient-to-r from-[#3a2057] to-[#291642] shadow-[0_8px_24px_rgba(244,192,98,0.2)]'
                    : 'border-white/12 bg-[#160b26]/90 hover:border-[#f4c062]/50 hover:bg-[#231339]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-mono-num text-base font-extrabold ${
                      isSelected
                        ? 'border-[#ffe48f] bg-[#f4c062] text-[#2b1708]'
                        : 'border-[#f4c062]/35 bg-[#2a1742] text-[#ffd873]'
                    }`}
                  >
                    {song.number}
                  </div>
                  <div className="min-w-0 flex-1 leading-tight">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate font-serif-tc text-lg font-bold text-[#fff4de]">
                        {song.title}
                      </h3>
                      {isPlayingThis && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-300">
                          <Sparkles className="h-3 w-3" />
                          吟唱中
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs font-semibold text-[#e6d5f6] sm:text-sm">
                      {song.subtitle}
                    </p>
                    <p className="mt-0.5 font-mono-num text-xs text-[#cbb8de]">
                      {song.keyLabel} · 時長 01:00 · {song.moodTags}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                  {isSelected && (
                    <button
                      type="button"
                      onClick={() => handleRestartSong(song.id)}
                      title="重新從頭播放"
                      aria-label={`從頭播放${song.title}`}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/8 text-[#f4e6ff] transition-colors hover:bg-white/18"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleSelectSong(song.id)}
                    className={`flex h-10 min-w-[104px] cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-extrabold transition-transform active:scale-95 ${
                      isPlayingThis
                        ? 'border border-[#ffe28a]/70 bg-[#4e2a74] text-[#ffe9ad] hover:bg-[#5e348a]'
                        : 'bg-gradient-to-b from-[#ffe28a] to-[#e99a2e] text-[#2e1809] shadow-md hover:brightness-105'
                    }`}
                  >
                    {isPlayingThis ? (
                      <>
                        <Pause className="h-4 w-4 shrink-0" />
                        <span>暫停</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 shrink-0" />
                        <span>{isSelected ? '繼續播放' : '播放曲目'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
