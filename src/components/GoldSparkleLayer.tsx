import React from 'react';

interface GoldSparkleLayerProps {
  intense?: boolean;
}

export const GoldSparkleLayer: React.FC<GoldSparkleLayerProps> = ({
  intense = false,
}) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
    {/* Soft Sweeping Golden Micro-Shimmer */}
    <div
      className={`animate-gold-sheen h-full w-1/2 bg-gradient-to-r from-transparent ${
        intense ? 'via-white/50' : 'via-white/32'
      } to-transparent`}
    />

    {/* Twinkling 4-Point Sparkling Stars */}
    <svg
      viewBox="0 0 120 120"
      className="absolute right-1.5 top-1.5 h-5 w-5 animate-gold-sparkle"
      aria-hidden="true"
    >
      <path
        d="M60,10 L68,48 L108,60 L68,72 L60,110 L52,72 L12,60 L52,48 Z"
        fill="#fffef0"
        opacity="0.92"
      />
    </svg>
    <svg
      viewBox="0 0 120 120"
      className="absolute bottom-2 left-2 h-3.5 w-3.5 animate-gold-sparkle"
      style={{ animationDelay: '0.85s' }}
      aria-hidden="true"
    >
      <path
        d="M60,10 L68,48 L108,60 L68,72 L60,110 L52,72 L12,60 L52,48 Z"
        fill="#fff8c4"
        opacity="0.88"
      />
    </svg>
    {intense && (
      <svg
        viewBox="0 0 120 120"
        className="absolute left-2.5 top-3 h-3 w-3 animate-gold-sparkle"
        style={{ animationDelay: '0.4s' }}
        aria-hidden="true"
      >
        <path
          d="M60,10 L68,48 L108,60 L68,72 L60,110 L52,72 L12,60 L52,48 Z"
          fill="#ffffff"
          opacity="0.85"
        />
      </svg>
    )}
  </div>
);
