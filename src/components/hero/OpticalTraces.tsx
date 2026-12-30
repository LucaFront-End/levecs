import { memo } from 'react';
import { Fingerprint, RectangleEllipsis } from 'lucide-react';

export const OpticalTraces = memo(function OpticalTraces() {
  return (
    <svg viewBox="0 0 600 600" className="hero-traces" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="levecs-ring" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#003dcc" />
          <stop offset=".54" stopColor="#0078f4" />
          <stop offset="1" stopColor="#003abd" />
        </linearGradient>
      </defs>
      <g stroke="url(#levecs-ring)" strokeLinecap="round">
        <circle cx="300" cy="300" r="246" strokeWidth="5" pathLength="360"
          strokeDasharray="66 14 46 6 82 6 48 13 72 7" transform="rotate(-22 300 300)" />
        <circle cx="300" cy="300" r="225" strokeWidth="3" pathLength="360"
          strokeDasharray="45 108 69 67 38 33" transform="rotate(84 300 300)" />
        <circle cx="300" cy="300" r="256" strokeWidth="1.5" pathLength="360"
          strokeDasharray="55 117 96 92" opacity=".46" />
      </g>
      <g fill="#0057df">
        <circle cx="300" cy="54" r="8" />
        <circle cx="77" cy="404" r="8" />
        <circle cx="543" cy="338" r="5" />
        <circle cx="284" cy="546" r="5" />
      </g>
      <g className="hero-ray">
        <circle cx="300" cy="300" r="246" pathLength="360" stroke="#55ddff"
          strokeWidth="5" strokeLinecap="round" strokeDasharray="12 348" transform="rotate(10 300 300)" />
        <circle cx="542" cy="342" r="8" fill="#0057e1" stroke="white" strokeWidth="2" />
      </g>
      <g transform="translate(135 118)">
        <circle r="36" fill="#f8fbff" />
        <circle r="31" fill="url(#levecs-ring)" />
        <RectangleEllipsis x="-18" y="-18" size={36} color="white" strokeWidth={1.65} />
      </g>
      <g transform="translate(485 462)">
        <circle r="52" fill="#f8fbff" />
        <circle r="46" fill="url(#levecs-ring)" />
        <Fingerprint x="-37" y="-37" size={74} color="white" strokeWidth={1.4} />
      </g>
    </svg>
  );
});
