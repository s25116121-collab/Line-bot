import React, { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';

function getTaiwanTimeParts(date: Date): {
  shortDate: string;
  time: string;
  fullTitle: string;
} {
  const formatter = new Intl.DateTimeFormat('zh-TW', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    map[part.type] = part.value;
  }

  const year = map.year ?? '2026';
  const month = map.month ?? '01';
  const day = map.day ?? '01';
  const hour = map.hour === '24' ? '00' : (map.hour ?? '00');
  const minute = map.minute ?? '00';
  const second = map.second ?? '00';

  return {
    shortDate: `${month}/${day}`,
    time: `${hour}:${minute}:${second}`,
    fullTitle: `目前台灣時間 ${year}/${month}/${day} ${hour}:${minute}:${second}`,
  };
}

export const TaiwanTimeBadge: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const { shortDate, time, fullTitle } = getTaiwanTimeParts(now);

  return (
    <div
      className={`pointer-events-none flex items-center gap-1.5 rounded-xl border border-[#f4c062]/25 bg-[#1b0e2e]/35 px-3.5 py-2 text-xs font-bold text-[#fff6e6]/90 opacity-65 shadow-sm backdrop-blur-[2px] select-none sm:text-sm ${className}`}
      title={fullTitle}
      aria-label={fullTitle}
    >
      <Globe className="h-4 w-4 shrink-0 text-[#ffd873]/85" />
      <span className="whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
        台灣時間
      </span>
      <span className="font-mono-num whitespace-nowrap text-[#ffe9bd]/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
        {shortDate} {time}
      </span>
    </div>
  );
};
