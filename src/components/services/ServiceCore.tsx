import { useId } from 'react';
import { motion, useReducedMotion, type MotionValue } from 'framer-motion';
import {
  AudioLines, Boxes, BrickWall, Cloud, CloudCog, DatabaseBackup, HardDrive,
  Headset, MonitorCheck, Network, Radar, ScanSearch, Server, ShieldCheck,
  Wifi, Workflow,
} from 'lucide-react';
import type { ServiceId } from '@/data/serviceGuides';

export const serviceIcons = {
  fwaas: BrickWall, edr: MonitorCheck, ndr: Network, waf: ShieldCheck,
  'cybersoc-mdr': Radar, 'va-pentest': ScanSearch, 'lv-cloud': Cloud,
  'aws-azure': CloudCog, 'onprem-hci': Server, baas: DatabaseBackup,
  'backup-storage': HardDrive, 'lan-wifi': Wifi, ucaas: AudioLines,
  workplace: Boxes, polizas: Headset, noc: Workflow,
};

const plate = 'M-207 -8 L-16 -109 Q0 -117 16 -109 L207 -8 Q221 0 207 8 L16 109 Q0 117 -16 109 L-207 8 Q-221 0 -207 -8Z';
const edge = 'M-214 0 Q-214 4 -207 8 L-16 109 Q0 117 16 109 L207 8 Q214 4 214 0 V21 Q214 25 207 29 L16 130 Q0 138 -16 130 L-207 29 Q-214 25 -214 21Z';
const lanes = [-84, -56, -28, 0, 28, 56, 84];

export function ServiceCore({ id, separation }: { id: ServiceId; separation: MotionValue<number> }) {
  const prefix = useId().replace(/:/g, '');
  const paint = (key: string) => `url(#${prefix}${key})`;
  const Glyph = serviceIcons[id];
  const reduce = useReducedMotion();

  return (
    <svg viewBox="0 0 620 490" className="block w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={prefix + 'rim'}>
          <stop stopColor="#9aeaff" /><stop offset=".06" stopColor="#19347b" />
          <stop offset=".47" stopColor="#276be3" /><stop offset=".495" stopColor="#72d4ff" />
          <stop offset=".52" stopColor="#1840ab" /><stop offset=".88" stopColor="#081c58" />
          <stop offset="1" stopColor="#49baff" />
        </linearGradient>
        <linearGradient id={prefix + 'surface'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#96e2ff" /><stop offset=".32" stopColor="#367dff" />
          <stop offset=".68" stopColor="#123dbe" /><stop offset="1" stopColor="#051250" />
        </linearGradient>
        <radialGradient id={prefix + 'halo'}>
          <stop stopColor="#32dfff" /><stop offset=".4" stopColor="#1366ff" stopOpacity=".6" />
          <stop offset="1" stopColor="#134bff" stopOpacity="0" />
        </radialGradient>
        <pattern id={prefix + 'mesh'} width="36" height="19" patternUnits="userSpaceOnUse">
          <path d="M0 0L36 19M36 0L0 19" stroke="#9fdbff" strokeWidth=".7" opacity=".36" />
        </pattern>
        <filter id={prefix + 'light'} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <g transform="translate(310 0)">
        <ellipse cy="296" rx="320" ry="199" fill={paint('halo')} opacity=".42" />
        {[1.22, 1.4].map((s) => (
          <path key={s} d={plate} transform={`translate(0 319) scale(${s})`} fill="none"
            stroke="#7eccff" opacity=".32" strokeDasharray={s > 1.3 ? '3 7' : 'none'} />
        ))}
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(0 319) scale(${d} 1)`}>
            {lanes.map((y, i) => {
              const x = 210 - Math.abs(y);
              const track = `M${x} ${y / 2}l76 40h${135 + 8 * i}l90 -49`;
              return (
                <g key={y}>
                  <path d={track} stroke="#518ce9" opacity=".5" fill="none" />
                  <path d={track} className="service-data-line" style={{ animationDelay: `-${i * .62}s` }}
                    stroke="#9feaff" strokeWidth="2.2" strokeDasharray="9 360" fill="none" />
                </g>
              );
            })}
          </g>
        ))}
        {[0, 1, 2].map((level) => (
          <g key={level} transform={`translate(0 ${320 - level * 91}) scale(${1 - level * .09})`}>
            <motion.g style={{ y: level === 2 && !reduce ? separation : 0 }}>
              <g className={level === 2 ? 'service-float' : ''}>
                {level > 0 && [-1, 1].map((sign) => (
                  <g key={sign}>
                    {[-1, 1].map((side) => (
                      <g key={side} transform={`translate(${sign * 125} ${side * 27})`}>
                        <path d="M0 10v99" stroke="#2c99ff" strokeWidth="11" filter={paint('light')} />
                        <path d="M0 10v99" stroke="#83e9ff" strokeWidth="2" />
                        <ellipse cy="109" rx="9" ry="4" fill="#bffaff" opacity=".8" />
                      </g>
                    ))}
                  </g>
                ))}
                <path d={edge} fill={paint('rim')} stroke="#7dafff" strokeWidth="1" />
                <path d={plate} transform="translate(0 16)" fill="none" stroke="#71dfff" opacity=".8" />
                <path d={plate} fill="#052264" />
                <path d={plate} fill={paint('surface')} opacity={level === 2 ? 1 : .58} stroke="#adefff" strokeWidth="2" />
                <path d={plate} fill={paint('mesh')} opacity={level === 2 ? .35 : 1} />
                <path d={plate} transform="scale(.91)" fill="none" stroke="#cff9ff" opacity=".64" />
                {[-1, 1].map((side) => (
                  <g key={side} transform={`scale(${side} 1)`}>
                    {Array.from({length: 10}, (_, i) => (
                      <path key={i} d={`M${38 + i * 8} ${102 - i * 4.2}v8`} stroke={i < 2 ? '#a9ffff' : '#051945'} strokeWidth="4" />
                    ))}
                    <path d="M135 51l46 -24" stroke="#96fdff" strokeWidth="3" strokeLinecap="round" />
                    <ellipse cx="180" rx="5" ry="2.7" fill="#e2f7ff" />
                  </g>
                ))}
                {level === 2 ? (
                  <>
                    <ellipse rx="115" ry="62" fill="#0a2d97" opacity=".72" stroke="#7dceff" strokeWidth="1.5" />
                    <ellipse rx="128" ry="69" fill="none" stroke="#affbff" strokeWidth="3" strokeDasharray="90 221" className="service-cycle" />
                    <g transform="translate(-64 -52) scale(1 .8)">
                      <Glyph size={128} strokeWidth={1.85} color="#b8fbff" filter={paint('light')} />
                      <Glyph size={128} strokeWidth={1.4} color="#fff" />
                    </g>
                  </>
                ) : (
                  <ellipse rx="180" ry="85" fill={paint('halo')} />
                )}
              </g>
            </motion.g>
          </g>
        ))}
      </g>
    </svg>
  );
}
