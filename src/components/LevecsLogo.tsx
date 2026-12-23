import React from 'react';

interface LevecsLogoProps {
  theme?: 'dark' | 'light';
  layout?: 'horizontal' | 'stacked';
  showTagline?: boolean;
  className?: string;
}

/**
 * Vectorización fiel del isotipo orbital y logotipo arquitectónico de LEVECS
 * (Esfera geodésica con 5 nodos Azul Cobalto #0057E1 + tipografía geométrica monolineal con punto en la segunda E).
 */
export const LevecsLogo: React.FC<LevecsLogoProps> = ({
  theme = 'dark',
  layout = 'horizontal',
  showTagline = false,
  className = '',
}) => {
  const strokeColor = theme === 'dark' ? '#FFFFFF' : '#080D1A';
  const nodeBlue = '#0057E1';
  const nodeStroke = theme === 'dark' ? '#7FB3FF' : '#080D1A';

  const OrbitalMark = ({ size = 40 }: { size?: number }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      {/* Outer telemetry partial arcs */}
      <path
        d="M 46 11 A 50 50 0 0 1 108 73"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M 13 78 A 50 50 0 0 1 32 18"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M 98 92 A 50 50 0 0 1 56 110"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Outer orbital satellite micro-dots */}
      <circle cx="38" cy="14" r="2.5" fill={strokeColor} />
      <circle cx="15" cy="68" r="2.4" fill={strokeColor} />
      <circle cx="104" cy="60" r="2.3" fill={strokeColor} />
      <circle cx="50" cy="108" r="2.3" fill={strokeColor} />
      <circle cx="84" cy="103" r="2.5" fill={strokeColor} />

      {/* Main sphere boundary */}
      <circle cx="60" cy="60" r="41" stroke={strokeColor} strokeWidth="2.6" />

      {/* Internal geodesic network arcs */}
      <path
        d="M 23 44 Q 48 33 63 21"
        stroke={strokeColor}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M 47 36 Q 40 62 49 85"
        stroke={strokeColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M 47 36 Q 78 39 90 66"
        stroke={strokeColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M 49 85 Q 76 81 90 66"
        stroke={strokeColor}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M 49 85 Q 58 95 69 100"
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M 90 66 Q 97 55 95 43"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 90 66 L 96 80"
        stroke={strokeColor}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M 35 86 L 49 85"
        stroke={strokeColor}
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* 5 Signature Cobalt Blue Nodes */}
      <circle cx="63" cy="21" r="4.5" fill={nodeBlue} stroke={nodeStroke} strokeWidth="1.8" />
      <circle cx="95" cy="43" r="4.2" fill={nodeBlue} stroke={nodeStroke} strokeWidth="1.8" />
      <circle cx="47" cy="36" r="7.2" fill={nodeBlue} stroke={nodeStroke} strokeWidth="2" />
      <circle cx="90" cy="66" r="7.4" fill={nodeBlue} stroke={nodeStroke} strokeWidth="2" />
      <circle cx="49" cy="85" r="7.2" fill={nodeBlue} stroke={nodeStroke} strokeWidth="2" />
    </svg>
  );

  const Wordmark = ({ height = 24 }: { height?: number }) => (
    <svg
      height={height}
      viewBox="0 0 232 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="LEVECS"
    >
      {/* L */}
      <path
        d="M 6 6 H 10 M 8 6 V 45 L 13 50 H 33 V 43"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* E */}
      <path
        d="M 45 6 V 50 H 71 V 43 M 45 6 H 71 V 12 M 45 35 H 69 V 30"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="square"
      />
      {/* V */}
      <path
        d="M 81 6 H 87 M 109 6 H 115 M 84 6 L 98 50 L 112 6"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="bevel"
      />
      {/* E (with signature internal dot) */}
      <path
        d="M 126 6 V 50 H 152 V 43 M 126 6 H 152 V 12 M 126 35 H 150 V 30"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="square"
      />
      <circle cx="139" cy="19.5" r="3.1" fill={nodeBlue} />
      {/* C */}
      <path
        d="M 190 12 V 6 H 165 V 50 H 190 V 43"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="square"
      />
      {/* S */}
      <path
        d="M 226 11 V 6 H 202 V 35 L 226 46 V 50 H 202 V 45"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );

  if (layout === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center gap-3 ${className}`}>
        <OrbitalMark size={58} />
        <Wordmark height={28} />
        {showTagline && (
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.26em] ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Construyendo tus defensas digitales
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <OrbitalMark size={38} />
      <div className="flex flex-col">
        <Wordmark height={21} />
        {showTagline && (
          <span
            className={`mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.22em] ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Defensas Digitales
          </span>
        )}
      </div>
    </div>
  );
};
