import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Cloud,
  Radar,
  ShieldCheck,
  Users,
  Wifi,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { COMPARISON_ROWS } from '../data/levecsContent';

interface Defense360ExplorerProps {
  onOpenContact: (topic?: string) => void;
}

interface RowVisualMeta {
  icon: React.FC<{ className?: string }>;
  traditionalScore: number; // % visual bar of friction / limitation
  levecsScore: number; // % visual bar of coverage / performance
  impactHeadline: string;
  impactBadge: string;
}

const ROW_VISUAL_META: RowVisualMeta[] = [
  {
    icon: Radar,
    traditionalScore: 28,
    levecsScore: 100,
    impactBadge: '−99.4% RUIDO OPERATIVO',
    impactHeadline:
      'Correlación humana y automatizada los 365 días: eliminamos puntos ciegos nocturnos y fines de semana.',
  },
  {
    icon: ShieldCheck,
    traditionalScore: 18,
    levecsScore: 98,
    impactBadge: 'CONTENCIÓN < 1.8 SEG',
    impactHeadline:
      'Aislamiento quirúrgico del host o sesión maliciosa antes de que exista movimiento lateral.',
  },
  {
    icon: Cloud,
    traditionalScore: 34,
    levecsScore: 100,
    impactBadge: 'BÓVEDA INMUTABLE BAAS',
    impactHeadline:
      'Gobierno unificado entre LV-CLOUD, AWS, Azure y servidores locales con copias selladas anti-ransomware.',
  },
  {
    icon: Wifi,
    traditionalScore: 42,
    levecsScore: 99,
    impactBadge: '99.98% SLA CONTINUIDAD',
    impactHeadline:
      'Sedes, plantas, telefonía cloud UCaaS y colaboradores remotos vigilados proactivamente desde nuestro NOC.',
  },
  {
    icon: Users,
    traditionalScore: 25,
    levecsScore: 100,
    impactBadge: 'SQUAD SENIOR DÍA 1',
    impactHeadline:
      'Especialistas certificados en ciberseguridad, nube y redes integrados a tu operación sin fricción de contratación.',
  },
];

/**
 * Mini isotipo orbital LEVECS para coronar la columna destacada "Con LEVECS 360°"
 */
const LevecsCrestIcon: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="60" cy="60" r="44" stroke="#FFFFFF" strokeWidth="5" opacity="0.9" />
    <path
      d="M 47 36 Q 40 62 49 85 M 47 36 Q 78 39 90 66 M 49 85 Q 76 81 90 66"
      stroke="#FFFFFF"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <circle cx="47" cy="36" r="10" fill="#38BDF8" />
    <circle cx="90" cy="66" r="10" fill="#38BDF8" />
    <circle cx="49" cy="85" r="10" fill="#38BDF8" />
  </svg>
);

/**
 * Micro-visualización viva personalizada para cada una de las 5 filas dentro de la columna LEVECS 360°
 */
const RowLiveMicroWidget: React.FC<{ rowIndex: number; active: boolean }> = ({
  rowIndex,
  active,
}) => {
  switch (rowIndex) {
    // 01: Live 24/7 Telemetry Equalizer
    case 0:
      return (
        <div className="flex items-center gap-1 rounded-lg border border-[#0057E1]/15 bg-white/90 px-2 py-1 shadow-sm">
          <div className="flex h-3.5 items-end gap-[2.5px]">
            {[45, 90, 65, 100, 55, 85].map((h, i) => (
              <motion.span
                key={i}
                animate={
                  active
                    ? { height: [`${h * 0.45}%`, `${h}%`, `${h * 0.5}%`] }
                    : { height: `${h * 0.55}%` }
                }
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: 'easeInOut',
                }}
                className={cn(
                  'w-[2.5px] rounded-full transition-colors',
                  active ? 'bg-[#0057E1]' : 'bg-slate-300'
                )}
              />
            ))}
          </div>
          <span
            className={cn(
              'ml-1 font-mono text-[9.5px] font-semibold tracking-tight',
              active ? 'text-[#0057E1]' : 'text-slate-500'
            )}
          >
            24/7
          </span>
        </div>
      );

    // 02: < 1.8s Surgical Containment Gauge
    case 1:
      return (
        <div className="flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-white/90 px-2 py-1 shadow-sm">
          <span className="relative flex size-2">
            {active && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-65" />
            )}
            <span
              className={cn(
                'relative inline-flex size-2 rounded-full',
                active ? 'bg-emerald-500' : 'bg-slate-300'
              )}
            />
          </span>
          <span
            className={cn(
              'font-mono text-[9.5px] font-semibold tracking-tight',
              active ? 'text-emerald-700' : 'text-slate-500'
            )}
          >
            &lt; 1.8s
          </span>
        </div>
      );

    // 03: Hybrid Cloud <-> Immutable BaaS Optical Sync
    case 2:
      return (
        <div className="flex items-center gap-1.5 rounded-lg border border-[#0057E1]/15 bg-white/90 px-2 py-1 shadow-sm">
          <span className="font-mono text-[9px] font-semibold text-slate-600">
            CLD
          </span>
          <div className="relative h-[3px] w-6 overflow-hidden rounded-full bg-slate-200">
            <motion.span
              animate={active ? { x: ['-100%', '180%'] } : { x: '0%' }}
              transition={{ duration: 1.25, repeat: Infinity, ease: 'linear' }}
              className={cn(
                'absolute inset-y-0 left-0 w-3 rounded-full',
                active ? 'bg-[#0057E1]' : 'bg-slate-400'
              )}
            />
          </div>
          <span
            className={cn(
              'font-mono text-[9px] font-semibold',
              active ? 'text-emerald-600' : 'text-slate-500'
            )}
          >
            BaaS
          </span>
        </div>
      );

    // 04: 99.98% Multisite Uptime Blocks
    case 3:
      return (
        <div className="flex items-center gap-1 rounded-lg border border-emerald-500/20 bg-white/90 px-2 py-1 shadow-sm">
          <div className="flex items-center gap-[2px]">
            {[0, 1, 2, 3, 4].map((b) => (
              <motion.span
                key={b}
                animate={
                  active ? { opacity: [0.65, 1, 0.65] } : { opacity: 0.45 }
                }
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  delay: b * 0.12,
                }}
                className={cn(
                  'h-2.5 w-1 rounded-[1.5px]',
                  active ? 'bg-emerald-500' : 'bg-slate-300'
                )}
              />
            ))}
          </div>
          <span
            className={cn(
              'ml-0.5 font-mono text-[9.5px] font-semibold',
              active ? 'text-emerald-700' : 'text-slate-500'
            )}
          >
            99.98%
          </span>
        </div>
      );

    // 05: Multidisciplinary Senior Squad Medallions
    default:
      return (
        <div className="flex items-center gap-1.5 rounded-lg border border-[#0057E1]/15 bg-white/90 px-2 py-1 shadow-sm">
          <div className="flex -space-x-1">
            {['S', 'N', 'C'].map((tag, idx) => (
              <span
                key={tag}
                className={cn(
                  'flex size-4 items-center justify-center rounded-full font-mono text-[7.5px] font-bold ring-1 ring-white transition-colors',
                  active
                    ? idx === 1
                      ? 'bg-[#0057E1] text-white'
                      : 'bg-[#070B14] text-white'
                    : 'bg-slate-200 text-slate-600'
                )}
              >
                {tag}
              </span>
            ))}
          </div>
          <span
            className={cn(
              'font-mono text-[9.5px] font-semibold',
              active ? 'text-[#0057E1]' : 'text-slate-500'
            )}
          >
            Aliado
          </span>
        </div>
      );
  }
};

/**
 * Cuadro Comparativo Arquitectónico 360° en Sticky Scroll (Estilo Raycast / Vercel / Resend).
 * - Columna destacada "Con LEVECS 360°" elevada con cresta oscura/zafiro y micro-visualizaciones vivas por fila.
 * - Spotlight con física de resorte (`layoutId`) que recorre las 5 dimensiones al hacer scroll o clic/hover.
 * - Barra inferior sincronizada con medidor comparativo de eficiencia y acceso directo a diagnóstico.
 */
export const Defense360Explorer: React.FC<Defense360ExplorerProps> = ({
  onOpenContact,
}) => {
  const trackRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const clamped = Math.max(0, Math.min(0.999, (v - 0.06) / 0.88));
    const idx = Math.min(
      COMPARISON_ROWS.length - 1,
      Math.max(0, Math.floor(clamped * COMPARISON_ROWS.length))
    );
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const activeMeta = ROW_VISUAL_META[activeIndex] ?? ROW_VISUAL_META[0];
  const activeRow = COMPARISON_ROWS[activeIndex] ?? COMPARISON_ROWS[0];

  return (
    <section
      id="defensa-360"
      ref={trackRef}
      className="relative bg-[#FAFBFD] text-[#070B14] lg:h-[275vh]"
    >
      {/* Sticky Viewport Container on Desktop / Natural Flow on Mobile */}
      <div className="py-20 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:pt-14 lg:pb-4">
        {/* Subtle top hairline divider */}
        <div className="mx-auto mb-10 h-px w-full max-w-7xl bg-gradient-to-r from-transparent via-slate-200/80 to-transparent lg:mb-6" />

        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
          {/* Compact Editorial Header + Scroll Progress */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#0057E1]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                  Ventaja Operativa 360°
                </span>
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-4xl lg:text-[2.5rem]">
                Operar en solitario frente a{' '}
                <span className="font-serif italic font-normal text-[#0057E1]">
                  operar con LEVECS.
                </span>
              </h2>
            </div>

            {/* Minimalist Sticky Scroll Progress & Step Selector (Desktop) */}
            <div className="hidden items-center gap-4 lg:flex">
              <div className="flex items-center gap-1.5">
                {COMPARISON_ROWS.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={cn(
                      'rounded-full px-2 py-0.5 font-mono text-[10px] transition-all',
                      activeIndex === i
                        ? 'bg-[#070B14] font-semibold text-white'
                        : 'text-slate-400 hover:text-slate-700'
                    )}
                  >
                    {r.index}
                  </button>
                ))}
              </div>
              <div className="h-1 w-24 overflow-hidden rounded-full bg-slate-200/80">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="h-full w-full origin-left bg-[#0057E1]"
                />
              </div>
            </div>
          </div>

          {/* =================================================================
              SCULPTED ARCHITECTURAL COMPARISON BOARD (Raycast / Vercel Craft)
             ================================================================= */}
          <div className="relative mt-7 overflow-hidden rounded-[28px] border border-slate-200/85 bg-white/80 p-2.5 shadow-[0_28px_70px_-28px_rgba(7,11,20,0.09),0_1px_3px_rgba(7,11,20,0.04)] backdrop-blur-md sm:p-3.5 lg:mt-5">
            {/* Subtle radial dot texture behind the matrix */}
            <div
              aria-hidden="true"
              className="bg-dots-light pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]"
            />

            {/* Matrix Inner Grid Area (with pixel-locked elevated LEVECS column on Desktop) */}
            <div className="relative">
              {/* Continuous Architectural Pillar Backdrop for "Con LEVECS 360°" locked to exact 12-col grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden grid-cols-12 gap-4 px-4 lg:grid"
              >
                <div className="col-span-7" />
                <div className="col-span-5 -mx-2.5 rounded-[20px] border border-[#0057E1]/20 bg-gradient-to-b from-[#EBF3FF]/70 via-white/95 to-[#EBF3FF]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_16px_40px_-20px_rgba(0,87,225,0.18)]" />
              </div>

              {/* Desktop Architectural Column Headers */}
              <div className="relative z-10 hidden grid-cols-12 items-center gap-4 px-4 pb-2.5 pt-2 lg:grid">
                <div className="col-span-3">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-slate-400">
                    Dimensión Crítica
                  </span>
                </div>

                <div className="col-span-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-100/80 px-3 py-1">
                    <AlertTriangle className="size-3 text-slate-400" />
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                      Gestión Tradicional
                    </span>
                  </div>
                </div>

                <div className="col-span-5">
                  <div className="flex items-center justify-between rounded-xl bg-[#070B14] px-3.5 py-2 text-white shadow-[0_12px_26px_-10px_rgba(0,87,225,0.45)]">
                    <div className="flex items-center gap-2">
                      <LevecsCrestIcon />
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white">
                        Con LEVECS 360°
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0057E1]/25 px-2.5 py-0.5 font-mono text-[9px] font-medium tracking-[0.14em] text-[#93C5FD] ring-1 ring-[#0057E1]/50">
                      <span className="size-1.5 animate-pulse rounded-full bg-[#38BDF8]" />
                      LLAVE EN MANO
                    </span>
                  </div>
                </div>
              </div>

              {/* 5 Interactive Comparison Rows */}
              <div className="relative z-10 space-y-2.5 lg:space-y-1">
                {COMPARISON_ROWS.map((row, idx) => {
                  const isActive = activeIndex === idx;
                  const meta = ROW_VISUAL_META[idx] ?? ROW_VISUAL_META[0];
                  const Icon = meta.icon;

                  return (
                    <motion.div
                      key={row.id}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      onViewportEnter={() => {
                        if (
                          typeof window !== 'undefined' &&
                          window.innerWidth < 1024
                        ) {
                          setActiveIndex(idx);
                        }
                      }}
                      viewport={{ margin: '-32% 0px -32% 0px' }}
                      className={cn(
                        'group relative cursor-pointer rounded-2xl px-4 py-4 transition-all duration-300 lg:py-3',
                        isActive
                          ? 'opacity-100'
                          : 'opacity-80 hover:opacity-100 lg:opacity-60'
                      )}
                    >
                      {/* Gliding Spring Spotlight Card Across Active Row */}
                      {isActive && (
                        <motion.div
                          layoutId="activeComparisonSpotlight"
                          transition={{
                            type: 'spring',
                            stiffness: 290,
                            damping: 30,
                          }}
                          className="pointer-events-none absolute inset-0 rounded-2xl border border-[#0057E1]/35 bg-white/95 shadow-[0_18px_44px_-18px_rgba(0,87,225,0.22)] lg:bg-gradient-to-r lg:from-white lg:via-white/95 lg:to-[#EBF3FF]/60"
                        >
                          {/* Cobalt laser bar on active row left edge */}
                          <span className="absolute bottom-2.5 left-0 top-2.5 w-[3.5px] rounded-r-full bg-[#0057E1] shadow-[0_0_12px_rgba(0,87,225,0.6)]" />
                        </motion.div>
                      )}

                      {/* Subtle divider line on inactive rows (desktop) */}
                      {!isActive && idx < COMPARISON_ROWS.length - 1 && (
                        <div className="pointer-events-none absolute inset-x-4 -bottom-0.5 hidden h-px bg-slate-200/55 lg:block" />
                      )}

                      <div className="relative z-10 grid grid-cols-1 items-center gap-3.5 lg:grid-cols-12 lg:gap-4">
                        {/* COL 1 (Cols 1..3): Icon Medallion + Dimension + Module Tag */}
                        <div className="flex items-center justify-between gap-3 lg:col-span-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={cn(
                                'flex size-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300',
                                isActive
                                  ? 'border-[#0057E1] bg-[#0057E1] text-white shadow-[0_8px_18px_-6px_rgba(0,87,225,0.55)]'
                                  : 'border-slate-200/90 bg-white text-slate-500 group-hover:border-slate-300 group-hover:text-[#070B14]'
                              )}
                            >
                              <Icon className="size-4" />
                            </div>

                            <div>
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={cn(
                                    'font-mono text-[10px] font-semibold transition-colors',
                                    isActive
                                      ? 'text-[#0057E1]'
                                      : 'text-slate-400'
                                  )}
                                >
                                  {row.index}
                                </span>
                                <h3 className="font-display text-[15px] font-medium tracking-[-0.015em] text-[#070B14]">
                                  {row.dimension}
                                </h3>
                              </div>
                              <span className="block font-mono text-[9.5px] tracking-[0.08em] text-slate-400">
                                {row.moduleTag}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* COL 2 (Cols 4..7): Gestión Tradicional + Muted Friction Tag */}
                        <div className="relative flex flex-col justify-center rounded-xl bg-slate-50/90 p-3 ring-1 ring-slate-200/70 lg:col-span-4 lg:bg-transparent lg:p-0 lg:pr-5 lg:ring-0">
                          <div className="mb-1 flex items-center justify-between lg:hidden">
                            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">
                              Gestión Tradicional
                            </span>
                            <span className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-[9px] text-slate-500 line-through">
                              {row.beforeMetric}
                            </span>
                          </div>

                          <div className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-slate-200/75 text-slate-500">
                              <X className="size-2.5 stroke-[2.4]" />
                            </span>
                            <div className="space-y-1">
                              <p className="text-[12.5px] font-light leading-[1.5] text-slate-500">
                                {row.traditional}
                              </p>
                              <div className="hidden items-center gap-2 lg:flex">
                                <span className="inline-flex items-center rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[9px] text-slate-400 line-through decoration-slate-300">
                                  {row.beforeMetric}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Animated Directional Transformation Bridge on Desktop */}
                          <div
                            aria-hidden="true"
                            className={cn(
                              'pointer-events-none absolute -right-2.5 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full border p-1 transition-all duration-300 lg:flex',
                              isActive
                                ? 'scale-105 border-[#0057E1]/35 bg-[#0057E1] text-white shadow-[0_0_14px_rgba(0,87,225,0.45)]'
                                : 'border-slate-200 bg-white text-slate-300'
                            )}
                          >
                            <ArrowRight className="size-2.5" />
                          </div>
                        </div>

                        {/* COL 3 (Cols 8..12): Con LEVECS 360° + Bespoke Live Micro-Widget */}
                        <div className="flex flex-col justify-between gap-2.5 rounded-xl border border-[#0057E1]/20 bg-[#EBF3FF]/45 p-3 sm:flex-row sm:items-center lg:col-span-5 lg:border-0 lg:bg-transparent lg:py-0 lg:pl-4 lg:pr-1">
                          <div className="flex items-start gap-2.5">
                            <span
                              className={cn(
                                'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full transition-all duration-300',
                                isActive
                                  ? 'bg-[#0057E1] text-white shadow-[0_0_12px_rgba(0,87,225,0.45)]'
                                  : 'bg-[#0057E1]/15 text-[#0057E1]'
                              )}
                            >
                              <Check className="size-2.5 stroke-[2.6]" />
                            </span>

                            <div>
                              <span className="mb-0.5 block font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#0057E1] lg:hidden">
                                Con LEVECS 360°
                              </span>
                              <p
                                className={cn(
                                  'text-[12.5px] leading-[1.5] transition-colors',
                                  isActive
                                    ? 'font-medium text-[#070B14]'
                                    : 'font-normal text-slate-700'
                                )}
                              >
                                {row.withLevecs}
                              </p>
                            </div>
                          </div>

                          {/* Right End of LEVECS Cell: Live Animated Micro-Widget + Outcome Pill */}
                          <div className="flex shrink-0 items-center justify-between gap-2 pl-6 sm:flex-col sm:items-end sm:pl-2">
                            <RowLiveMicroWidget
                              rowIndex={idx}
                              active={isActive}
                            />
                            <span
                              className={cn(
                                'font-mono text-[9.5px] font-medium tracking-[0.06em] transition-colors',
                                isActive ? 'text-[#0057E1]' : 'text-slate-400'
                              )}
                            >
                              {row.afterMetric}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* ===============================================================
                SYNCHRONIZED LIVE BENCHMARK & ACTION BAR (Board Footer)
               =============================================================== */}
            <div className="relative z-10 mt-3 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-[#FAFBFD]/95 px-4 py-3.5 sm:px-5 lg:mt-2.5 lg:flex-row lg:items-center">
              {/* Left: Dynamic Before vs After Coverage Meter + Active Row Insight */}
              <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-5">
                {/* Dual Mini Telemetry Bars */}
                <div className="w-full shrink-0 space-y-1.5 sm:w-44">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-400">
                      Tradicional
                    </span>
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200/80">
                      <motion.div
                        animate={{ width: `${activeMeta.traditionalScore}%` }}
                        transition={{
                          type: 'spring',
                          stiffness: 220,
                          damping: 26,
                        }}
                        className="h-full rounded-full bg-slate-400"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#0057E1]">
                      LEVECS 360°
                    </span>
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[#EBF3FF]">
                      <motion.div
                        animate={{ width: `${activeMeta.levecsScore}%` }}
                        transition={{
                          type: 'spring',
                          stiffness: 220,
                          damping: 26,
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-[#0057E1] to-[#38BDF8]"
                      />
                    </div>
                  </div>
                </div>

                <div className="hidden h-8 w-px bg-slate-200/80 sm:block" />

                {/* Active Row Live Takeaway */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRow.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-0.5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#EBF3FF] px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#0057E1] ring-1 ring-[#0057E1]/20">
                        {activeMeta.impactBadge}
                      </span>
                      <span className="font-mono text-[9.5px] text-slate-400">
                        Dimensión {activeRow.index} · {activeRow.dimension}
                      </span>
                    </div>
                    <p className="text-xs font-light leading-relaxed text-slate-600">
                      {activeMeta.impactHeadline}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right: High-Contrast Magnetic Action Capsule */}
              <button
                type="button"
                onClick={() =>
                  onOpenContact(`Evaluación Comparativa · ${activeRow.dimension}`)
                }
                className="group inline-flex shrink-0 items-center justify-between gap-2.5 self-start rounded-full bg-[#070B14] py-2 pl-5 pr-2 text-xs font-medium text-white transition-all duration-300 hover:bg-[#0057E1] hover:shadow-[0_12px_28px_-8px_rgba(0,87,225,0.45)] lg:self-center"
              >
                <span>Evaluar mi operación</span>
                <span className="flex size-6 items-center justify-center rounded-full bg-white text-[#070B14] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#0057E1]">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
