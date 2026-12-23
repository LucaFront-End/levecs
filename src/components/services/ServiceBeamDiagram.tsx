import React, { forwardRef, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Building2,
  Check,
  Cloud,
  Cpu,
  Database,
  HardDrive,
  Headphones,
  Laptop,
  Lock,
  Network,
  PhoneCall,
  Radar,
  Server,
  Shield,
  ShieldAlert,
  Wifi,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatedBeam } from '@/components/ui/animated-beam';
import type { ServiceBeamNode } from '@/data/servicesData';

const ICON_MAP: Record<
  ServiceBeamNode['iconKey'],
  React.FC<{ className?: string }>
> = {
  shield: Shield,
  network: Network,
  laptop: Laptop,
  lock: Lock,
  server: Server,
  radar: Radar,
  cpu: Cpu,
  hardDrive: HardDrive,
  database: Database,
  cloud: Cloud,
  wifi: Wifi,
  building: Building2,
  phone: PhoneCall,
  headphones: Headphones,
  activity: Activity,
};

export type TopologyVariant = 'cyber' | 'cloud' | 'network' | 'unified';
type FlowPhase = 'all' | 'ingest' | 'core' | 'deliver';

export interface ControlledStepHighlight {
  /** Indices 0..5 (0..2 = leftNodes, 3..5 = rightNodes) active in this step */
  activeNodeIndices: number[];
  badge: string;
  caption: string;
  emerald?: boolean;
}

export interface ServiceBeamDiagramProps {
  badge: string;
  headerMetric?: string;
  hubTitle: string;
  hubSubtitle: string;
  leftNodes: [ServiceBeamNode, ServiceBeamNode, ServiceBeamNode];
  rightNodes: [ServiceBeamNode, ServiceBeamNode, ServiceBeamNode];
  footerCaption: string;
  accentHex?: string;
  variant?: TopologyVariant;
  /** Compact sizing when mounted inside Home's 7-column sticky stage */
  compact?: boolean;
  /** Optional 4-step sync mode for Home's 24h Sticky Ecosystems */
  activeStep?: number;
  stepHighlights?: ControlledStepHighlight[];
  nodeStepTargets?: [number, number, number, number, number, number];
  onSelectStep?: (stepIndex: number) => void;
}

function resolveVariant(
  explicit: TopologyVariant | undefined,
  hubTitle: string
): TopologyVariant {
  if (explicit) return explicit;
  const lower = hubTitle.toLowerCase();
  if (lower.includes('cyber') || lower.includes('soc')) return 'cyber';
  if (lower.includes('cloud')) return 'cloud';
  if (lower.includes('noc')) return 'network';
  return 'unified';
}

/**
 * Conector físico de puerto óptico anclado exactamente al borde del módulo
 * (horizontal o vertical según la topología!).
 */
const OpticalPortSocket = forwardRef<
  HTMLSpanElement,
  {
    active: boolean;
    edge: 'left' | 'right' | 'top' | 'bottom';
    emerald?: boolean;
    style?: React.CSSProperties;
  }
>(({ active, edge, emerald = false, style }, ref) => {
  const edgePos =
    edge === 'right'
      ? '-right-1.5 top-1/2 -translate-y-1/2'
      : edge === 'left'
        ? '-left-1.5 top-1/2 -translate-y-1/2'
        : edge === 'top'
          ? '-top-1.5 left-1/2 -translate-x-1/2'
          : '-bottom-1.5 left-1/2 -translate-x-1/2';

  return (
    <span
      ref={ref}
      style={style}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute z-20 flex size-2.5 items-center justify-center rounded-full border bg-white transition-all duration-300',
        edgePos,
        active
          ? emerald
            ? 'scale-110 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.7)]'
            : 'scale-110 border-[#0057E1] shadow-[0_0_10px_rgba(0,87,225,0.7)]'
          : 'border-slate-300'
      )}
    >
      <span
        className={cn(
          'size-1 rounded-full transition-colors',
          active
            ? emerald
              ? 'bg-emerald-500'
              : 'bg-[#0057E1]'
            : 'bg-slate-300'
        )}
      />
    </span>
  );
});
OpticalPortSocket.displayName = 'OpticalPortSocket';

/**
 * Micro-ilustración funcional 100% reconocible del equipo/sistema de cada nodo.
 */
const RecognizableHardwarePreview: React.FC<{
  iconKey: ServiceBeamNode['iconKey'];
  active: boolean;
  compact?: boolean;
}> = ({ iconKey, active, compact = false }) => {
  const mt = compact ? 'mt-2' : 'mt-2.5';

  switch (iconKey) {
    case 'network':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-slate-200/90 bg-[#0F172A] px-2 py-1.5 text-white'
          )}
        >
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3].map((port) => (
              <div
                key={port}
                className="flex flex-col items-center rounded-[2px] border border-slate-600 bg-slate-800 px-1 py-0.5"
              >
                <motion.span
                  animate={active ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.7 }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: port * 0.16,
                  }}
                  className={cn(
                    'size-1 rounded-full',
                    port === 3 ? 'bg-amber-400' : 'bg-emerald-400'
                  )}
                />
                <span className="mt-0.5 h-1 w-1.5 rounded-[1px] bg-slate-950" />
              </div>
            ))}
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#38BDF8]">
            NGFW
          </span>
        </div>
      );

    case 'shield':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-slate-200/80 bg-[#FAFBFD] px-2 py-1.5'
          )}
        >
          <div className="flex items-center gap-1 min-w-0">
            <Lock className="size-2.5 shrink-0 text-emerald-600" />
            <span className="truncate font-mono text-[8.5px] text-slate-600">
              https://api
            </span>
          </div>
          <span className="shrink-0 rounded bg-[#EBF3FF] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#0057E1]">
            WAF ✓
          </span>
        </div>
      );

    case 'radar':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-slate-200/80 bg-[#0F172A] px-2 py-1.5 text-white'
          )}
        >
          <div className="flex items-center gap-1.5">
            <div className="relative flex size-3.5 items-center justify-center rounded-full border border-[#38BDF8]/60">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                className="h-1/2 w-[1.5px] origin-bottom -translate-y-1/2 bg-[#38BDF8]"
              />
            </div>
            <span className="font-mono text-[8px] text-slate-300">Sonar NDR</span>
          </div>
          <span className="font-mono text-[8px] font-semibold text-emerald-400">
            0 C2
          </span>
        </div>
      );

    case 'laptop':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-slate-200/80 bg-[#FAFBFD] px-2 py-1.5'
          )}
        >
          <div className="flex items-center gap-1.5">
            <div className="flex flex-col items-center">
              <div className="flex h-2.5 w-[16px] items-center justify-center rounded-t-[2px] border border-slate-700 bg-slate-900">
                <span className="size-1 rounded-full bg-emerald-400" />
              </div>
              <div className="h-[2px] w-5 rounded-b-full bg-slate-400" />
            </div>
            <span className="font-mono text-[8px] text-slate-600">Host</span>
          </div>
          <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
            OK ✓
          </span>
        </div>
      );

    case 'server':
      return (
        <div
          className={cn(
            mt,
            'space-y-1 rounded-lg border border-slate-200/90 bg-[#0F172A] px-2 py-1.5'
          )}
        >
          {[0, 1].map((u) => (
            <div
              key={u}
              className="flex items-center justify-between rounded-[2px] border border-slate-700 bg-slate-800/90 px-1.5 py-0.5"
            >
              <div className="flex gap-1">
                <span className="h-1 w-2.5 rounded-[1px] bg-slate-600" />
                <span className="h-1 w-2.5 rounded-[1px] bg-slate-600" />
              </div>
              <div className="flex items-center gap-1">
                <motion.span
                  animate={active ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.85 }}
                  transition={{ duration: 1, repeat: Infinity, delay: u * 0.25 }}
                  className="size-1 rounded-full bg-emerald-400"
                />
                <span className="size-1 rounded-full bg-[#38BDF8]" />
              </div>
            </div>
          ))}
        </div>
      );

    case 'cpu':
    case 'hardDrive':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-slate-200/80 bg-[#FAFBFD] px-2 py-1.5'
          )}
        >
          <div className="flex items-center gap-1">
            {['N1', 'N2', 'N3'].map((n, i) => (
              <span
                key={n}
                className={cn(
                  'rounded px-1 py-0.5 font-mono text-[7.5px] font-bold',
                  active && i === 1
                    ? 'bg-[#0057E1] text-white'
                    : 'bg-slate-200/85 text-slate-700'
                )}
              >
                {n}
              </span>
            ))}
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#0057E1]">
            HCI HA
          </span>
        </div>
      );

    case 'cloud':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-[#0057E1]/15 bg-[#F5F9FF] px-2.5 py-1.5'
          )}
        >
          <div className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#0057E1]" />
            <span className="font-mono text-[8px] font-medium text-slate-600">
              Multi-AZ
            </span>
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#0057E1]">
            Auto-Scale ⇄
          </span>
        </div>
      );

    case 'database':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-emerald-500/25 bg-emerald-50/70 px-2 py-1.5'
          )}
        >
          <div className="flex items-center gap-1">
            <Lock className="size-2.5 text-emerald-600" />
            <span className="font-mono text-[8px] font-medium text-emerald-900">
              WORM
            </span>
          </div>
          <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[7.5px] font-bold text-emerald-700 ring-1 ring-emerald-200">
            Inmutable ✓
          </span>
        </div>
      );

    case 'wifi':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-slate-200/80 bg-[#FAFBFD] px-2 py-1.5'
          )}
        >
          <span className="font-mono text-[8px] text-slate-600">WiFi 6E</span>
          <div className="flex h-2.5 items-end gap-[2px]">
            {[40, 60, 80, 100].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={cn(
                  'w-1 rounded-[1px]',
                  active ? 'bg-[#0057E1]' : 'bg-emerald-500'
                )}
              />
            ))}
          </div>
        </div>
      );

    case 'building':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-slate-200/80 bg-[#FAFBFD] px-2 py-1.5'
          )}
        >
          <span className="font-mono text-[8px] text-slate-600">
            Matriz ⇄ Planta
          </span>
          <span className="font-mono text-[8px] font-semibold text-emerald-600">
            Fibra
          </span>
        </div>
      );

    case 'phone':
    case 'headphones':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-slate-200/80 bg-[#FAFBFD] px-2 py-1.5'
          )}
        >
          <span className="font-mono text-[8px] text-slate-600">Voz HD</span>
          <div className="flex h-2.5 items-center gap-[2px]">
            {[45, 95, 65, 100, 55, 85].map((v, i) => (
              <motion.span
                key={i}
                animate={
                  active
                    ? { height: [`${v * 0.4}%`, `${v}%`, `${v * 0.4}%`] }
                    : { height: `${v * 0.65}%` }
                }
                transition={{ duration: 0.85, repeat: Infinity, delay: i * 0.1 }}
                className="w-[2px] rounded-full bg-[#0057E1]"
              />
            ))}
          </div>
        </div>
      );

    case 'lock':
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-slate-200/80 bg-[#FAFBFD] px-2 py-1.5'
          )}
        >
          <span className="font-mono text-[8px] text-slate-600">Red Team</span>
          <span className="inline-flex items-center gap-0.5 font-mono text-[8px] font-semibold text-emerald-600">
            <Check className="size-2.5" /> Blindado
          </span>
        </div>
      );

    default:
      return (
        <div
          className={cn(
            mt,
            'flex items-center justify-between rounded-lg border border-slate-200/80 bg-[#FAFBFD] px-2 py-1.5'
          )}
        >
          <svg viewBox="0 0 64 16" className="h-3 w-12">
            <path
              d="M 1 10 L 14 10 L 20 2 L 26 14 L 32 6 L 38 10 L 63 10"
              fill="none"
              stroke="#10B981"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-mono text-[8px] font-semibold text-emerald-700">
            99.98%
          </span>
        </div>
      );
  }
};

const LevecsCoreEmblem: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="60" cy="60" r="43" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.9" />
    <path
      d="M 23 44 Q 48 33 63 21 M 47 36 Q 40 62 49 85 M 47 36 Q 78 39 90 66 M 49 85 Q 76 81 90 66"
      stroke="#FFFFFF"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <circle cx="63" cy="21" r="6" fill="#38BDF8" />
    <circle cx="47" cy="36" r="8.5" fill="#0057E1" stroke="#93C5FD" strokeWidth="2.4" />
    <circle cx="90" cy="66" r="8.5" fill="#0057E1" stroke="#93C5FD" strokeWidth="2.4" />
    <circle cx="49" cy="85" r="8.5" fill="#0057E1" stroke="#93C5FD" strokeWidth="2.4" />
  </svg>
);

export const ServiceBeamDiagram: React.FC<ServiceBeamDiagramProps> = ({
  badge,
  headerMetric,
  hubTitle,
  hubSubtitle,
  leftNodes,
  rightNodes,
  footerCaption,
  variant: explicitVariant,
  compact = false,
  activeStep,
  stepHighlights,
  nodeStepTargets,
  onSelectStep,
}) => {
  const variant = resolveVariant(explicitVariant, hubTitle);
  const containerRef = useRef<HTMLDivElement>(null);

  // Port Refs for the 6 peripheral hardware cards
  const p0Ref = useRef<HTMLSpanElement>(null);
  const p1Ref = useRef<HTMLSpanElement>(null);
  const p2Ref = useRef<HTMLSpanElement>(null);
  const p3Ref = useRef<HTMLSpanElement>(null);
  const p4Ref = useRef<HTMLSpanElement>(null);
  const p5Ref = useRef<HTMLSpanElement>(null);

  // Port Refs on the Central Core Console
  const c0Ref = useRef<HTMLSpanElement>(null);
  const c1Ref = useRef<HTMLSpanElement>(null);
  const c2Ref = useRef<HTMLSpanElement>(null);
  const c3Ref = useRef<HTMLSpanElement>(null);
  const c4Ref = useRef<HTMLSpanElement>(null);
  const c5Ref = useRef<HTMLSpanElement>(null);

  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const [flowPhase, setFlowPhase] = useState<FlowPhase>('all');

  const nodePortRefs = [p0Ref, p1Ref, p2Ref, p3Ref, p4Ref, p5Ref];
  const allNodes = [...leftNodes, ...rightNodes];
  const focusedNodeSpec = focusedIdx !== null ? allNodes[focusedIdx] : null;

  const isControlled =
    typeof activeStep === 'number' &&
    Array.isArray(stepHighlights) &&
    stepHighlights.length > 0;

  const currentStepData = isControlled
    ? stepHighlights[activeStep] ?? stepHighlights[0]
    : null;

  const isNodeHighlighted = (idx: number) => {
    if (focusedIdx !== null) return focusedIdx === idx;
    if (currentStepData) return currentStepData.activeNodeIndices.includes(idx);
    if (flowPhase === 'all') return true;
    if (flowPhase === 'ingest') return idx < 3;
    if (flowPhase === 'deliver') return idx >= 3;
    return false;
  };

  const renderHardwareCard = (
    node: ServiceBeamNode,
    globalIdx: number,
    portEdge: 'left' | 'right' | 'top' | 'bottom'
  ) => {
    const Icon = ICON_MAP[node.iconKey] ?? Shield;
    const isFocused = focusedIdx === globalIdx;
    const highlighted = isNodeHighlighted(globalIdx);
    const isEmerald =
      node.iconKey === 'database' || Boolean(currentStepData?.emerald && highlighted);

    return (
      <button
        key={`${globalIdx}-${node.label}`}
        type="button"
        onMouseEnter={() => setFocusedIdx(globalIdx)}
        onMouseLeave={() => setFocusedIdx(null)}
        onClick={() => {
          if (isControlled && onSelectStep && nodeStepTargets) {
            onSelectStep(nodeStepTargets[globalIdx]);
          } else {
            setFocusedIdx((prev) => (prev === globalIdx ? null : globalIdx));
          }
        }}
        className={cn(
          'group relative z-10 w-full rounded-2xl border bg-white text-left transition-all duration-300 focus:outline-none',
          compact ? 'p-2.5 sm:p-3' : 'p-3.5',
          isFocused
            ? 'scale-[1.02] border-[#0057E1] shadow-[0_18px_38px_-14px_rgba(0,87,225,0.28)] ring-4 ring-[#0057E1]/10'
            : highlighted
              ? 'border-[#0057E1]/35 shadow-[0_12px_28px_-16px_rgba(0,87,225,0.18)] hover:border-[#0057E1]/60'
              : 'border-slate-200/70 bg-white/80 opacity-60 hover:opacity-100'
        )}
      >
        <div className="hidden md:block">
          <OpticalPortSocket
            ref={nodePortRefs[globalIdx]}
            active={highlighted}
            edge={portEdge}
            emerald={isEmerald}
          />
        </div>

        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={cn(
                'flex shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                compact ? 'size-7' : 'size-8',
                isFocused || (isControlled && highlighted)
                  ? isEmerald
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#0057E1] text-white shadow-[0_6px_14px_-4px_rgba(0,87,225,0.5)]'
                  : 'bg-[#FAFBFD] text-[#070B14] ring-1 ring-slate-200/90 group-hover:text-[#0057E1]'
              )}
            >
              <Icon className={compact ? 'size-3.5' : 'size-4'} />
            </span>

            <div className="min-w-0">
              <span
                className={cn(
                  'block truncate font-medium tracking-[-0.01em] text-[#070B14]',
                  compact ? 'text-[12px]' : 'text-[13px]'
                )}
              >
                {node.label}
              </span>
              <span className="block truncate font-mono text-[9px] text-slate-400">
                {node.sublabel}
              </span>
            </div>
          </div>

          {node.partnerLogo && (
            <img
              src={node.partnerLogo}
              alt={node.label}
              className={cn(
                'mt-0.5 w-auto shrink-0 object-contain opacity-90',
                compact ? 'h-3 max-w-[54px]' : 'h-3.5 max-w-[68px]'
              )}
            />
          )}
        </div>

        <RecognizableHardwarePreview
          iconKey={node.iconKey}
          active={isFocused || highlighted}
          compact={compact}
        />
      </button>
    );
  };

  const beamProps = (idx: number, delay: number, reverse = false) => {
    const isFocused = focusedIdx === idx;
    const highlighted = isNodeHighlighted(idx) || (!isControlled && flowPhase === 'core');
    const isEmerald =
      allNodes[idx]?.iconKey === 'database' ||
      Boolean(currentStepData?.emerald && highlighted);

    return {
      pathColor: isFocused ? '#64748B' : highlighted ? '#94A3B8' : '#E2E8F0',
      pathWidth: isFocused ? 3 : highlighted ? 2.4 : 1.5,
      pathOpacity: isFocused ? 0.45 : highlighted ? 0.32 : 0.14,
      gradientStartColor: isEmerald ? '#10B981' : '#0057E1',
      gradientStopColor: isEmerald ? '#34D399' : '#38BDF8',
      duration: isFocused ? 1.8 : highlighted ? 2.5 : 4.6,
      delay,
      reverse,
    };
  };

  // ===========================================================================
  // RENDER 3 RADICALLY DISTINCT ARCHITECTURAL TOPOLOGIES BY VARIANT
  // ===========================================================================
  const renderTopologyCanvas = () => {
    // -------------------------------------------------------------------------
    // TOPOLOGY A · CLOUD & INFRAESTRUCTURA: Vertical 3-Stratum Hybrid Cloud Stack
    // (Top Public Clouds AWS & Azure ⇅ Center Wide LV-CLOUD Hypervisor ⇅ Bottom Local/HCI/BaaS)
    // -------------------------------------------------------------------------
    if (variant === 'cloud') {
      // Top Cloud Canopy: rightNodes[0] (AWS) & rightNodes[1] (Azure)
      // Bottom Physical & Vault Base: leftNodes[0], leftNodes[1], leftNodes[2] + rightNodes[2] (BaaS Vault!)
      // Let's place 2 Public Clouds on TOP (`p3Ref`=idx 3 AWS, `p4Ref`=idx 4 Azure),
      // Wide LV-CLOUD Hypervisor Chassis in MIDDLE,
      // and 4 Base Foundation Cards on BOTTOM (`idx 0, 1, 2` + `idx 5` Bóveda BaaS)!
      return (
        <>
          <div className="relative z-10 flex flex-col items-stretch gap-5 md:gap-9">
            {/* TOP STRATUM: Public Multicloud Canopy (AWS & Microsoft Azure) */}
            <div className="mx-auto w-full max-w-xl">
              <div className="mb-1.5 flex items-center justify-between px-1">
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#0057E1]">
                  Estrato Superior · Nubes Públicas &amp; Desborde Elástico
                </span>
                <span className="font-mono text-[8.5px] text-slate-400">
                  MULTICLOUD ⇅
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {renderHardwareCard(rightNodes[0], 3, 'bottom')}
                {renderHardwareCard(rightNodes[1], 4, 'bottom')}
              </div>
            </div>

            {/* MIDDLE STRATUM: Wide Horizontal LV-CLOUD Hypervisor Blade Core */}
            <div className="relative mx-auto w-full max-w-lg py-1">
              <div className="relative z-10 rounded-[24px] border-2 border-[#0057E1]/65 bg-[#070B14] px-5 py-4 text-white shadow-[0_24px_60px_-16px_rgba(0,87,225,0.42)]">
                {/* 2 Top Ports (to AWS & Azure) + 4 Bottom Ports (from Local/HCI/Sedes & to BaaS) */}
                <div className="hidden md:block">
                  <OpticalPortSocket
                    ref={c3Ref}
                    active={isNodeHighlighted(3)}
                    edge="top"
                    style={{ left: '30%' }}
                  />
                  <OpticalPortSocket
                    ref={c4Ref}
                    active={isNodeHighlighted(4)}
                    edge="top"
                    style={{ left: '70%' }}
                  />

                  <OpticalPortSocket
                    ref={c0Ref}
                    active={isNodeHighlighted(0)}
                    edge="bottom"
                    style={{ left: '16%' }}
                  />
                  <OpticalPortSocket
                    ref={c1Ref}
                    active={isNodeHighlighted(1)}
                    edge="bottom"
                    style={{ left: '39%' }}
                  />
                  <OpticalPortSocket
                    ref={c2Ref}
                    active={isNodeHighlighted(2)}
                    edge="bottom"
                    style={{ left: '62%' }}
                  />
                  <OpticalPortSocket
                    ref={c5Ref}
                    active={isNodeHighlighted(5)}
                    edge="bottom"
                    emerald
                    style={{ left: '85%' }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#0057E1]/60 bg-[#0057E1]/20">
                      <LevecsCoreEmblem size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-display text-sm font-medium text-white sm:text-base">
                          {hubTitle}
                        </h4>
                        <span className="rounded-full bg-[#0057E1]/30 px-2 py-0.5 font-mono text-[8px] font-semibold text-[#93C5FD]">
                          1.2 ms IaaS
                        </span>
                      </div>
                      <p className="font-mono text-[9px] text-slate-400">
                        {hubSubtitle}
                      </p>
                    </div>
                  </div>

                  {/* 3 Virtual Hypervisor Segments (PROD / QA / FinOps) */}
                  <div className="flex items-center gap-1.5">
                    {['PROD', 'QA', 'DRP'].map((vlan, i) => (
                      <div
                        key={vlan}
                        className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-center"
                      >
                        <span className="block font-mono text-[7.5px] text-slate-400">
                          {vlan}
                        </span>
                        <motion.span
                          animate={{ opacity: [0.45, 1, 0.45] }}
                          transition={{
                            duration: 1.4,
                            repeat: Infinity,
                            delay: i * 0.25,
                          }}
                          className="mx-auto mt-0.5 block h-1 w-5 rounded-full bg-[#38BDF8]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* BOTTOM STRATUM: Physical Infrastructure + Air-Gapped Emerald BaaS Vault */}
            <div>
              <div className="mb-1.5 flex items-center justify-between px-1">
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Estrato Base · Plataformas Locales &amp; Bóveda Anti-Ransomware
                </span>
                <span className="font-mono text-[8.5px] text-emerald-600">
                  WORM INMUTABLE ✓
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-4">
                {renderHardwareCard(leftNodes[0], 0, 'top')}
                {renderHardwareCard(leftNodes[1], 1, 'top')}
                {renderHardwareCard(leftNodes[2], 2, 'top')}
                {renderHardwareCard(rightNodes[2], 5, 'top')}
              </div>
            </div>
          </div>

          {/* Vertical & Parabolic Optical Beams for Cloud 3-Stratum Topology */}
          <div className="hidden md:block">
            {/* Core -> Top AWS & Azure (upward = reverse true in vertical mode) */}
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={c3Ref}
              toRef={p3Ref}
              curvature={-28}
              {...beamProps(3, 0.15, true)}
            />
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={c4Ref}
              toRef={p4Ref}
              curvature={28}
              {...beamProps(4, 0.35, true)}
            />

            {/* Bottom Local/HCI/Sedes -> Core (upward = reverse true) */}
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={p0Ref}
              toRef={c0Ref}
              curvature={-25}
              {...beamProps(0, 0, true)}
            />
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={p1Ref}
              toRef={c1Ref}
              curvature={-10}
              {...beamProps(1, 0.2, true)}
            />
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={p2Ref}
              toRef={c2Ref}
              curvature={10}
              {...beamProps(2, 0.4, true)}
            />

            {/* Core -> Bottom Immutable BaaS Vault (downward emerald seal!) */}
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={c5Ref}
              toRef={p5Ref}
              curvature={25}
              {...beamProps(5, 0.55, false)}
            />
          </div>
        </>
      );
    }

    // -------------------------------------------------------------------------
    // TOPOLOGY B · REDES, TELECOM & NOC 24×7: 360° Radial Star Constellation
    // (Circular NOC 24×7 Radar Hub in exact center radiating out to 6 surrounding nodes!)
    // -------------------------------------------------------------------------
    if (variant === 'network') {
      return (
        <>
          <div className="relative z-10 flex flex-col gap-5 md:gap-7">
            {/* Top Trio of Constellation Satellites: LAN/WiFi (0) · Cloud UCaaS (3) · Pólizas SLA (4) */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {renderHardwareCard(leftNodes[0], 0, 'bottom')}
              {renderHardwareCard(rightNodes[0], 3, 'bottom')}
              {renderHardwareCard(rightNodes[1], 4, 'bottom')}
            </div>

            {/* Centerpiece: Circular NOC 24×7 Heartbeat & SLA Ring Hub */}
            <div className="relative my-1 flex items-center justify-center py-2">
              <div className="relative z-10 flex flex-col items-center rounded-full border-2 border-[#38BDF8]/60 bg-[#070B14] px-7 py-5 text-center text-white shadow-[0_0_50px_-10px_rgba(0,87,225,0.45),0_18px_36px_-14px_rgba(7,11,20,0.5)]">
                {/* Rotating Outer Telemetry Ring */}
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-[#0057E1]/35"
                />

                {/* 6 Radial Optical Ports Around the Circular NOC Hub */}
                <div className="hidden md:block">
                  <OpticalPortSocket
                    ref={c0Ref}
                    active={isNodeHighlighted(0)}
                    edge="top"
                    style={{ left: '24%' }}
                  />
                  <OpticalPortSocket
                    ref={c3Ref}
                    active={isNodeHighlighted(3)}
                    edge="top"
                    style={{ left: '50%' }}
                  />
                  <OpticalPortSocket
                    ref={c4Ref}
                    active={isNodeHighlighted(4)}
                    edge="top"
                    style={{ left: '76%' }}
                  />
                  <OpticalPortSocket
                    ref={c1Ref}
                    active={isNodeHighlighted(1)}
                    edge="bottom"
                    style={{ left: '24%' }}
                  />
                  <OpticalPortSocket
                    ref={c2Ref}
                    active={isNodeHighlighted(2)}
                    edge="bottom"
                    style={{ left: '50%' }}
                  />
                  <OpticalPortSocket
                    ref={c5Ref}
                    active={isNodeHighlighted(5)}
                    edge="bottom"
                    style={{ left: '76%' }}
                  />
                </div>

                <div className="flex items-center gap-2.5">
                  <LevecsCoreEmblem size={26} />
                  <div className="text-left">
                    <span className="block font-display text-sm font-medium text-white sm:text-base">
                      {hubTitle}
                    </span>
                    <span className="block font-mono text-[8.5px] uppercase tracking-[0.14em] text-emerald-400">
                      ● 99.98% SLA EN LÍNEA
                    </span>
                  </div>
                </div>

                {/* Live Multisite ECG Pulse Inside Circular NOC Hub */}
                <svg viewBox="0 0 140 22" className="mt-2 h-4 w-32">
                  <motion.path
                    d="M 2 13 L 34 13 L 44 4 L 52 19 L 60 8 L 68 13 L 100 13 L 108 5 L 116 18 L 124 13 L 138 13"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="36 140"
                    animate={{ strokeDashoffset: [176, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                  />
                </svg>
              </div>
            </div>

            {/* Bottom Trio of Constellation Satellites: Sedes & Plantas (1) · Voz & Video IP (2) · Workplace (5) */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {renderHardwareCard(leftNodes[1], 1, 'top')}
              {renderHardwareCard(leftNodes[2], 2, 'top')}
              {renderHardwareCard(rightNodes[2], 5, 'top')}
            </div>
          </div>

          {/* 6 Star-Constellation Radial Optical Beams */}
          <div className="hidden md:block">
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={p0Ref}
              toRef={c0Ref}
              curvature={-30}
              {...beamProps(0, 0)}
            />
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={c3Ref}
              toRef={p3Ref}
              curvature={0}
              {...beamProps(3, 0.2, true)}
            />
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={c4Ref}
              toRef={p4Ref}
              curvature={30}
              {...beamProps(4, 0.4, true)}
            />
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={p1Ref}
              toRef={c1Ref}
              curvature={-30}
              {...beamProps(1, 0.25, true)}
            />
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={p2Ref}
              toRef={c2Ref}
              curvature={0}
              {...beamProps(2, 0.45, true)}
            />
            <AnimatedBeam
              containerRef={containerRef}
              fromRef={c5Ref}
              toRef={p5Ref}
              curvature={30}
              {...beamProps(5, 0.65)}
            />
          </div>
        </>
      );
    }

    // -------------------------------------------------------------------------
    // TOPOLOGY C · CIBERSEGURIDAD MSSP ('cyber') & UNIFIED ('unified'):
    // Left-to-Right Laser Firewall Barrier & Sonar Inspection Pipeline
    // -------------------------------------------------------------------------
    const isCyber = variant === 'cyber';

    return (
      <>
        <div
          className={cn(
            'relative z-10 grid grid-cols-1 items-center gap-6',
            compact
              ? 'md:grid-cols-[minmax(162px,196px)_1fr_minmax(162px,196px)] md:gap-2'
              : 'md:grid-cols-[minmax(195px,255px)_1fr_minmax(195px,255px)] md:gap-4'
          )}
        >
          {/* Left Column: 3 Inspected Attack Surfaces / Inputs */}
          <div className="space-y-3">
            <div className="mb-1 flex items-center justify-between px-1">
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                {isCyber ? '01 · Superficie' : '01 · Ecosistemas'}
              </span>
              <span className="font-mono text-[8.5px] text-[#0057E1]">IN →</span>
            </div>
            {leftNodes.map((node, i) => renderHardwareCard(node, i, 'right'))}
          </div>

          {/* Centerpiece: Laser Shield & Sonar Core (Cyber) OR Unified 3-Layer Core */}
          <div className="relative flex items-center justify-center py-3 md:py-0">
            <div
              className={cn(
                'relative z-10 w-full rounded-[26px] border-2 border-[#0057E1]/65 bg-[#070B14] text-white shadow-[0_26px_65px_-16px_rgba(0,87,225,0.45)]',
                compact ? 'max-w-[196px] p-3.5' : 'max-w-[255px] p-5'
              )}
            >
              {/* Animated Vertical Laser Firewall Barrier on Left Rim for Cyber! */}
              {isCyber && (
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.45, 1, 0.45] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="pointer-events-none absolute bottom-4 left-0 top-4 w-[3px] rounded-r-full bg-gradient-to-b from-[#38BDF8] via-[#0057E1] to-emerald-400 shadow-[0_0_14px_#38BDF8]"
                />
              )}

              {/* 3 Input Ports (Left) + 3 Output Ports (Right) */}
              <div className="hidden md:block">
                <OpticalPortSocket
                  ref={c0Ref}
                  active={isNodeHighlighted(0)}
                  edge="left"
                  style={{ top: '24%' }}
                />
                <OpticalPortSocket
                  ref={c1Ref}
                  active={isNodeHighlighted(1)}
                  edge="left"
                  style={{ top: '50%' }}
                />
                <OpticalPortSocket
                  ref={c2Ref}
                  active={isNodeHighlighted(2)}
                  edge="left"
                  style={{ top: '76%' }}
                />

                <OpticalPortSocket
                  ref={c3Ref}
                  active={isNodeHighlighted(3)}
                  edge="right"
                  style={{ top: '24%' }}
                />
                <OpticalPortSocket
                  ref={c4Ref}
                  active={isNodeHighlighted(4)}
                  edge="right"
                  emerald={isCyber}
                  style={{ top: '50%' }}
                />
                <OpticalPortSocket
                  ref={c5Ref}
                  active={isNodeHighlighted(5)}
                  edge="right"
                  emerald
                  style={{ top: '76%' }}
                />
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-emerald-400">
                  <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
                  24×7 ACTIVO
                </span>
                {isCyber && (
                  <span className="inline-flex items-center gap-1 rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-amber-300">
                    <ShieldAlert className="size-2.5" /> FILTRO
                  </span>
                )}
              </div>

              {/* Rotating Sonar Radar Ring for Cyber vs Geodesic Emblem for Unified */}
              <div className="my-3.5 flex flex-col items-center text-center">
                <div className="relative flex size-14 items-center justify-center rounded-full border border-[#0057E1]/60 bg-[#0057E1]/15">
                  {isCyber && (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                      className="pointer-events-none absolute inset-0.5 rounded-full border-t-2 border-[#38BDF8]"
                    />
                  )}
                  <LevecsCoreEmblem size={26} />
                </div>
                <h4 className="mt-2.5 font-display text-sm font-medium text-white sm:text-[15px]">
                  {hubTitle}
                </h4>
                <p className="mt-0.5 font-mono text-[8.5px] text-[#93C5FD]">
                  {hubSubtitle}
                </p>
              </div>

              {/* Distinct Bottom Widget Inside Hub */}
              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2">
                {isCyber ? (
                  <div className="flex items-center justify-between font-mono text-[8px]">
                    <span className="text-amber-300">✕ Exploit Frenado</span>
                    <span className="font-semibold text-emerald-400">
                      1.8s MDR ✓
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between font-mono text-[8px]">
                    <span className="text-slate-300">MSSP · Cloud · Red</span>
                    <span className="font-semibold text-[#38BDF8]">360°</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: 3 Protected / Verified Assets */}
          <div className="space-y-3">
            <div className="mb-1 flex items-center justify-between px-1">
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#0057E1]">
                {isCyber ? '03 · Blindados' : '03 · Continuidad'}
              </span>
              <span className="font-mono text-[8.5px] text-emerald-600">
                LIMPIO ✓
              </span>
            </div>
            {rightNodes.map((node, i) =>
              renderHardwareCard(node, i + 3, 'left')
            )}
          </div>
        </div>

        {/* 6 Horizontal Port-to-Port Animated Optical Beams */}
        <div className="hidden md:block">
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={p0Ref}
            toRef={c0Ref}
            curvature={-34}
            {...beamProps(0, 0)}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={p1Ref}
            toRef={c1Ref}
            curvature={0}
            {...beamProps(1, 0.22)}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={p2Ref}
            toRef={c2Ref}
            curvature={34}
            {...beamProps(2, 0.44)}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={c3Ref}
            toRef={p3Ref}
            curvature={-34}
            {...beamProps(3, 0.35)}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={c4Ref}
            toRef={p4Ref}
            curvature={0}
            {...beamProps(4, 0.57)}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={c5Ref}
            toRef={p5Ref}
            curvature={34}
            {...beamProps(5, 0.78)}
          />
        </div>
      </>
    );
  };

  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200/90 bg-white shadow-[0_28px_75px_-28px_rgba(7,11,20,0.1)]">
      {/* Top Chrome Bar */}
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-100',
          compact ? 'px-5 py-3.5' : 'px-6 py-4 sm:px-8'
        )}
      >
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0057E1] opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-[#0057E1]" />
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            {badge}
          </span>
        </div>

        {isControlled ? (
          headerMetric ? (
            <span className="rounded-full border border-slate-200/85 bg-[#FAFBFD] px-2.5 py-0.5 font-mono text-[9.5px] font-medium tracking-[0.1em] text-[#070B14]">
              {headerMetric}
            </span>
          ) : null
        ) : (
          <div className="flex flex-wrap items-center gap-1 rounded-full border border-slate-200/85 bg-[#FAFBFD] p-1">
            {[
              { id: 'all' as const, label: 'Completa' },
              { id: 'ingest' as const, label: '01 · Origen' },
              { id: 'core' as const, label: '02 · Núcleo' },
              { id: 'deliver' as const, label: '03 · Destinos' },
            ].map((tab) => {
              const active = flowPhase === tab.id && focusedIdx === null;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFocusedIdx(null);
                    setFlowPhase(tab.id);
                  }}
                  className={cn(
                    'rounded-full px-2.5 py-1 font-mono text-[9px] transition-all sm:px-3',
                    active
                      ? 'bg-[#070B14] font-semibold text-white shadow-sm'
                      : 'text-slate-500 hover:text-[#070B14]'
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Dynamic Topology Stage */}
      <div
        ref={containerRef}
        className={cn(
          'relative overflow-hidden bg-gradient-to-b from-white via-[#F6F9FF]/80 to-white',
          compact ? 'px-4 py-5 sm:px-6 sm:py-6' : 'px-5 py-7 sm:px-8 lg:px-10 lg:py-9'
        )}
      >
        <div
          aria-hidden="true"
          className="bg-dots-light pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_84%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,87,225,0.08)_0%,transparent_70%)] blur-xl"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={variant}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {renderTopologyCanvas()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Synchronized Footer Strip */}
      <div
        className={cn(
          'flex flex-col justify-between gap-2.5 border-t border-slate-100 bg-[#FAFBFD] sm:flex-row sm:items-center',
          compact ? 'px-5 py-3.5' : 'px-6 py-4 sm:px-8'
        )}
      >
        {isControlled && currentStepData ? (
          <>
            <div className="flex flex-wrap items-center gap-2 text-left">
              <span
                className={cn(
                  'rounded-md px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em]',
                  currentStepData.emerald
                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                    : 'bg-[#EBF3FF] text-[#0057E1] ring-1 ring-[#0057E1]/20'
                )}
              >
                {currentStepData.badge}
              </span>
              <span className="text-[12px] font-light text-slate-600">
                {currentStepData.caption}
              </span>
            </div>

            {onSelectStep && stepHighlights && (
              <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-auto">
                {stepHighlights.map((st, idx) => (
                  <button
                    key={st.badge}
                    type="button"
                    aria-label={`Paso 0${idx + 1}`}
                    onClick={() => onSelectStep(idx)}
                    className="group p-1 focus:outline-none"
                  >
                    <span
                      className={cn(
                        'block h-1.5 rounded-full transition-all duration-300',
                        activeStep === idx
                          ? 'w-5 bg-[#0057E1]'
                          : 'w-1.5 bg-slate-300 group-hover:bg-slate-400'
                      )}
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            <p className="text-xs font-light leading-relaxed text-slate-600 sm:text-[13px]">
              {focusedNodeSpec ? (
                <>
                  <strong className="font-medium text-[#0057E1]">
                    {focusedNodeSpec.label} ({focusedNodeSpec.sublabel}):{' '}
                  </strong>
                  <span>
                    Enlace óptico supervisado directamente por{' '}
                    <strong className="font-medium text-[#070B14]">
                      {hubTitle}
                    </strong>{' '}
                    las 24 horas.
                  </span>
                </>
              ) : (
                footerCaption
              )}
            </p>
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
              Interactuá con cada equipo
            </span>
          </>
        )}
      </div>
    </div>
  );
};
