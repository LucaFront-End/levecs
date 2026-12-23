import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  Cloud,
  Cpu,
  Database,
  HardDrive,
  Headphones,
  Laptop,
  Lock,
  Network,
  Radar,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ServiceCapability } from '@/data/servicesData';

interface CapabilityLiveStageProps {
  capabilities: ServiceCapability[];
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
}

/**
 * Escena visual viva y específica para CADA UNA de las 16 capacidades reales de LEVECS.
 * Renderizada sobre consola obsidiana #070B14 con acentos zafiro #0057E1, cian #38BDF8 y esmeralda #10B981.
 */
export const CapabilitySimulationCanvas: React.FC<{ capId: string }> = ({ capId }) => {
  switch (capId) {
    // =========================================================================
    // MSS-01: FIREWALL AS A SERVICE (FWaaS)
    // =========================================================================
    case 'fwaas':
      return (
        <div className="relative flex h-full flex-col justify-between">
          <div className="grid grid-cols-12 items-center gap-2 my-auto">
            {/* Left Incoming Streams */}
            <div className="col-span-5 space-y-2">
              {[
                { port: 'TLS :443', clean: true },
                { port: 'SQLi :8080', clean: false },
                { port: 'VPN IPsec', clean: true },
                { port: 'Scan :22', clean: false },
              ].map((lane, idx) => (
                <div
                  key={lane.port}
                  className="relative flex items-center justify-between overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5"
                >
                  <span className="font-mono text-[9.5px] text-slate-300">
                    {lane.port}
                  </span>
                  <motion.span
                    animate={{ x: ['-40%', '130%'], opacity: [0.3, 1, 0.3] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: idx * 0.28,
                      ease: 'linear',
                    }}
                    className={cn(
                      'h-1.5 w-5 rounded-full',
                      lane.clean ? 'bg-[#38BDF8]' : 'bg-amber-400'
                    )}
                  />
                </div>
              ))}
            </div>

            {/* Center NGFW Optical Shield Barrier */}
            <div className="col-span-2 flex flex-col items-center justify-center">
              <div className="relative flex h-36 w-8 items-center justify-center rounded-xl border border-[#0057E1]/70 bg-gradient-to-b from-[#0057E1]/35 via-[#38BDF8]/25 to-[#0057E1]/35 shadow-[0_0_28px_rgba(0,87,225,0.55)]">
                <motion.div
                  animate={{ y: [-46, 46, -46] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-5 w-full rounded-full bg-[#38BDF8]/70 blur-[2px]"
                />
                <Shield className="absolute size-4 text-white" />
              </div>
            </div>

            {/* Right Verified Internal Segments */}
            <div className="col-span-5 space-y-2.5">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] font-semibold text-emerald-400">
                    ALLOW · VLAN PROD
                  </span>
                  <Check className="size-3 text-emerald-400" />
                </div>
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-emerald-950">
                  <motion.div
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
                    className="h-full w-1/2 rounded-full bg-emerald-400"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] font-semibold text-amber-300">
                    DROP · REGLA #408
                  </span>
                  <ShieldAlert className="size-3 text-amber-400" />
                </div>
                <span className="mt-1 block font-mono text-[8.5px] text-amber-200/75">
                  Políticas riesgosas depuradas
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    // =========================================================================
    // MSS-02: EDR AS A SERVICE (Aislamiento en 1.8s)
    // =========================================================================
    case 'edr':
      return (
        <div className="flex h-full flex-col justify-center">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'SRV-01', safe: true, role: 'ERP Core' },
              { id: 'FIN-04', safe: true, role: 'Finanzas' },
              { id: 'EP-19', safe: false, role: 'Aislado 1.8s' },
              { id: 'DB-02', safe: true, role: 'Cluster SQL' },
              { id: 'DIR-07', safe: true, role: 'Directorio' },
              { id: 'APP-03', safe: true, role: 'Portal Web' },
            ].map((host) => (
              <div
                key={host.id}
                className={cn(
                  'relative overflow-hidden rounded-xl border p-2.5 transition-all',
                  host.safe
                    ? 'border-white/10 bg-white/[0.04]'
                    : 'border-[#0057E1] bg-[#0057E1]/20 shadow-[0_0_24px_rgba(0,87,225,0.45)]'
                )}
              >
                {!host.safe && (
                  <motion.span
                    animate={{ opacity: [0.35, 1, 0.35], scale: [0.96, 1.02, 0.96] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="pointer-events-none absolute inset-0 rounded-xl border-2 border-[#38BDF8]"
                  />
                )}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] font-semibold text-white">
                    {host.id}
                  </span>
                  {host.safe ? (
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                  ) : (
                    <Lock className="size-3 text-[#38BDF8]" />
                  )}
                </div>
                <div className="mt-2 flex items-center gap-1.5">
                  <Laptop
                    className={cn(
                      'size-3.5',
                      host.safe ? 'text-slate-400' : 'text-[#38BDF8]'
                    )}
                  />
                  <span
                    className={cn(
                      'truncate font-mono text-[8.5px]',
                      host.safe ? 'text-slate-400' : 'font-semibold text-[#93C5FD]'
                    )}
                  >
                    {host.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    // =========================================================================
    // MSS-03: NDR AS A SERVICE (Tráfico Este-Oeste)
    // =========================================================================
    case 'ndr':
      return (
        <div className="relative flex h-full items-center justify-center">
          <svg viewBox="0 0 320 155" className="h-full w-full overflow-visible">
            {/* Internal Mesh Edges */}
            <line x1="55" y1="40" x2="160" y2="32" stroke="#334155" strokeWidth="1.5" />
            <line x1="55" y1="40" x2="70" y2="120" stroke="#334155" strokeWidth="1.5" />
            <line x1="160" y1="32" x2="265" y2="45" stroke="#334155" strokeWidth="1.5" />
            <line x1="70" y1="120" x2="160" y2="122" stroke="#334155" strokeWidth="1.5" />
            <line x1="160" y1="32" x2="160" y2="122" stroke="#0057E1" strokeWidth="1.8" />

            {/* Intercepted Lateral Movement Vector (C2 / Beaconing blocked!) */}
            <motion.line
              x1="160"
              y1="122"
              x2="265"
              y2="115"
              stroke="#F59E0B"
              strokeWidth="2.2"
              strokeDasharray="5 5"
              animate={{ strokeDashoffset: [20, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />

            {/* NDR Optical Sweep Radar */}
            <motion.circle
              cx="160"
              cy="78"
              r="58"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.45"
              strokeWidth="1.8"
              strokeDasharray="42 290"
              animate={{ rotate: 360 }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '160px 78px' }}
            />

            {/* Mesh Nodes */}
            {[
              { x: 55, y: 40, label: 'VLAN-10', ok: true },
              { x: 160, y: 32, label: 'NDR CORE', ok: true, core: true },
              { x: 265, y: 45, label: 'DB PROD', ok: true },
              { x: 70, y: 120, label: 'FILES', ok: true },
              { x: 160, y: 122, label: 'C2 DETECT', ok: false },
              { x: 265, y: 115, label: 'BLINDADO', ok: true },
            ].map((n) => (
              <g key={n.label}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={n.core ? 14 : 10}
                  fill={n.core ? '#0057E1' : n.ok ? '#0F172A' : '#451A03'}
                  stroke={n.core ? '#38BDF8' : n.ok ? '#10B981' : '#F59E0B'}
                  strokeWidth="2"
                />
                <text
                  x={n.x}
                  y={n.y + (n.y < 60 ? -16 : 22)}
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {n.label}
                </text>
              </g>
            ))}

            {/* Neutralization X on Lateral Link */}
            <circle cx="214" cy="118" r="9" fill="#0057E1" stroke="#38BDF8" strokeWidth="1.5" />
            <text
              x="214"
              y="121"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="bold"
            >
              ✕
            </text>
          </svg>
        </div>
      );

    // =========================================================================
    // MSS-04: WAF AS A SERVICE (Web Apps & APIs)
    // =========================================================================
    case 'waf':
      return (
        <div className="flex h-full flex-col justify-center space-y-2.5">
          {[
            {
              method: 'POST',
              path: '/api/v2/checkout',
              status: '200 OK · 8ms',
              clean: true,
            },
            {
              method: 'GET',
              path: '/login?id=1 OR 1=1--',
              status: 'OWASP SQLi BLOCK',
              clean: false,
            },
            {
              method: 'POST',
              path: '/graphql/session',
              status: '200 OK · 11ms',
              clean: true,
            },
          ].map((req, idx) => (
            <motion.div
              key={req.path}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2, repeat: Infinity, delay: idx * 0.4 }}
              className={cn(
                'flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5',
                req.clean
                  ? 'border-white/10 bg-white/[0.04]'
                  : 'border-amber-400/40 bg-amber-500/10'
              )}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={cn(
                    'rounded px-1.5 py-0.5 font-mono text-[8.5px] font-bold',
                    req.clean
                      ? 'bg-[#0057E1]/30 text-[#93C5FD]'
                      : 'bg-amber-500/25 text-amber-300'
                  )}
                >
                  {req.method}
                </span>
                <span className="truncate font-mono text-[10px] text-slate-200">
                  {req.path}
                </span>
              </div>
              <span
                className={cn(
                  'shrink-0 rounded-full px-2 py-0.5 font-mono text-[8.5px] font-semibold',
                  req.clean
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-amber-500/20 text-amber-300'
                )}
              >
                {req.status}
              </span>
            </motion.div>
          ))}
        </div>
      );

    // =========================================================================
    // MSS-05: CYBERSOC 24×7 & MDR AVANZADO
    // =========================================================================
    case 'cybersoc-mdr':
      return (
        <div className="flex h-full items-center justify-between gap-2">
          {/* Noisy Raw Events Funnel */}
          <div className="w-[30%] space-y-1.5">
            <span className="block font-mono text-[8px] uppercase tracking-wider text-slate-400">
              14,200 Logs/m
            </span>
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
              >
                <motion.div
                  animate={{ x: ['-100%', '180%'] }}
                  transition={{
                    duration: 0.9 + i * 0.15,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="h-full w-1/2 rounded-full bg-slate-400"
                />
              </div>
            ))}
          </div>

          {/* Rotating MDR Correlation Core */}
          <div className="relative flex size-20 shrink-0 items-center justify-center">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-[#38BDF8]/60"
            />
            <div className="flex size-14 flex-col items-center justify-center rounded-full bg-[#0057E1] shadow-[0_0_25px_rgba(0,87,225,0.65)]">
              <Radar className="size-4 text-white" />
              <span className="font-mono text-[7.5px] font-bold text-white">
                MDR 24/7
              </span>
            </div>
          </div>

          {/* Single Verified Actionable Incident */}
          <div className="w-[42%] rounded-xl border border-[#38BDF8]/40 bg-[#0057E1]/15 p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8.5px] font-bold text-[#38BDF8]">
                #SOC-01 REAL
              </span>
              <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
            </div>
            <p className="mt-1 text-[10.5px] font-medium leading-tight text-white">
              Contención ejecutada
            </p>
            <span className="mt-1 block font-mono text-[8px] text-emerald-300">
              −99.4% falsos positivos
            </span>
          </div>
        </div>
      );

    // =========================================================================
    // MSS-06: VULNERABILIDADES & PENTESTING
    // =========================================================================
    case 'va-pentest':
      return (
        <div className="relative flex h-full flex-col justify-center space-y-2">
          {/* Scanning Laser Line */}
          <motion.div
            animate={{ top: ['10%', '86%', '10%'] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent shadow-[0_0_12px_#38BDF8]"
          />

          {[
            { asset: 'Perímetro & VPN', score: 'CVSS 0.0 · Blindado', ok: true },
            { asset: 'API Externa Auth', score: 'Exploit Validado → Cerrado', ok: true },
            { asset: 'Directorio Activo', score: 'Hardening Aplicado ✓', ok: true },
          ].map((row) => (
            <div
              key={row.asset}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5"
            >
              <span className="text-[11px] font-medium text-white">{row.asset}</span>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-400">
                {row.score}
              </span>
            </div>
          ))}
        </div>
      );

    // =========================================================================
    // CLD-01: LV-CLOUD PRIVADA & HÍBRIDA
    // =========================================================================
    case 'lv-cloud':
      return (
        <div className="flex h-full flex-col justify-center space-y-2.5">
          {[
            { env: 'VLAN PRODUCCIÓN', cpu: '64%', lat: '1.2 ms', accent: 'from-[#0057E1] to-[#38BDF8]' },
            { env: 'VLAN QA / STAGING', cpu: '42%', lat: '1.4 ms', accent: 'from-[#38BDF8] to-emerald-400' },
            { env: 'VLAN DESARROLLO', cpu: '35%', lat: '1.5 ms', accent: 'from-indigo-500 to-[#38BDF8]' },
          ].map((blade, idx) => (
            <div
              key={blade.env}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Server className="size-3.5 text-[#38BDF8]" />
                  <span className="font-mono text-[9.5px] font-semibold text-white">
                    {blade.env}
                  </span>
                </div>
                <span className="font-mono text-[9px] text-emerald-400">
                  {blade.lat}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  animate={{
                    width: [blade.cpu, `${50 + idx * 10}%`, blade.cpu],
                  }}
                  transition={{ duration: 2.6, repeat: Infinity, delay: idx * 0.3 }}
                  className={cn('h-full rounded-full bg-gradient-to-r', blade.accent)}
                />
              </div>
            </div>
          ))}
        </div>
      );

    // =========================================================================
    // CLD-02: GESTIÓN AWS & MICROSOFT AZURE (Multicloud + FinOps)
    // =========================================================================
    case 'aws-azure':
      return (
        <div className="flex h-full flex-col justify-between py-1">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-white/15 bg-white/[0.05] p-2.5">
              <div className="flex items-center justify-between">
                <span className="rounded bg-white px-2 py-0.5 font-mono text-[9px] font-bold text-[#070B14]">
                  AWS
                </span>
                <span className="font-mono text-[8.5px] text-emerald-400">
                  Auto-Scale ✓
                </span>
              </div>
              <span className="mt-1.5 block text-[10.5px] text-slate-300">
                Landing Zone Multi-AZ
              </span>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/[0.05] p-2.5">
              <div className="flex items-center justify-between">
                <span className="rounded bg-[#0057E1] px-2 py-0.5 font-mono text-[9px] font-bold text-white">
                  AZURE
                </span>
                <span className="font-mono text-[8.5px] text-[#38BDF8]">
                  Sync Activo
                </span>
              </div>
              <span className="mt-1.5 block text-[10.5px] text-slate-300">
                Apps &amp; Directorio Híbrido
              </span>
            </div>
          </div>

          {/* Elastic Demand vs Controlled FinOps Cost Curve */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
            <div className="mb-1 flex items-center justify-between font-mono text-[8.5px]">
              <span className="text-[#38BDF8]">● Capacidad Elástica</span>
              <span className="text-emerald-400">● Costo FinOps Optimizado</span>
            </div>
            <svg viewBox="0 0 280 56" className="h-12 w-full">
              {/* Elastic Demand Wave */}
              <motion.path
                d="M 4 42 Q 48 10, 95 28 T 185 12 T 276 22"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.2"
                strokeLinecap="round"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              {/* Controlled Flat FinOps Line */}
              <path
                d="M 4 44 L 276 40"
                fill="none"
                stroke="#10B981"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            </svg>
          </div>
        </div>
      );

    // =========================================================================
    // CLD-03: ON-PREMISE & HIPERCONVERGENCIA (HCI)
    // =========================================================================
    case 'onprem-hci':
      return (
        <div className="flex h-full flex-col justify-center">
          <div className="grid grid-cols-3 gap-2.5">
            {['NODO HCI-01', 'NODO HCI-02', 'NODO HCI-03'].map((node, idx) => (
              <div
                key={node}
                className="flex flex-col items-center rounded-xl border border-[#0057E1]/40 bg-white/[0.05] p-3 text-center"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-[#0057E1]/25 text-[#38BDF8]">
                  <Cpu className="size-4" />
                </div>
                <span className="mt-2 font-mono text-[9px] font-semibold text-white">
                  {node}
                </span>
                <div className="mt-2 flex gap-1">
                  {[0, 1, 2].map((led) => (
                    <motion.span
                      key={led}
                      animate={{ opacity: [0.35, 1, 0.35] }}
                      transition={{
                        duration: 1.1,
                        repeat: Infinity,
                        delay: (idx + led) * 0.15,
                      }}
                      className="size-1.5 rounded-full bg-emerald-400"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* High-Speed NVMe Replication Bus */}
          <div className="mt-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2">
            <div className="flex items-center justify-between font-mono text-[9px]">
              <span className="text-emerald-300">BUS NVMe · RÉPLICA SÍNCRONA</span>
              <span className="font-bold text-emerald-400">HA 99.99%</span>
            </div>
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.15, repeat: Infinity, ease: 'linear' }}
                className="h-full w-1/3 rounded-full bg-gradient-to-r from-[#38BDF8] to-emerald-400"
              />
            </div>
          </div>
        </div>
      );

    // =========================================================================
    // CLD-04: BACKUP AS A SERVICE (BaaS Inmutable)
    // =========================================================================
    case 'baas':
      return (
        <div className="flex h-full items-center justify-between gap-3">
          <div className="space-y-2 w-[38%]">
            {['ERP / DB', 'VMs Prod', 'Archivos'].map((src, i) => (
              <div
                key={src}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5"
              >
                <span className="font-mono text-[9px] text-slate-300">{src}</span>
                <motion.span
                  animate={{ x: [0, 6, 0], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                  className="font-mono text-[9px] text-[#38BDF8]"
                >
                  →
                </motion.span>
              </div>
            ))}
          </div>

          {/* Immutable WORM Cryptographic Vault */}
          <div className="relative flex flex-1 flex-col items-center justify-center rounded-2xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/15 via-[#0057E1]/15 to-transparent p-4 text-center">
            <div className="relative flex size-14 items-center justify-center">
              <motion.span
                animate={{ rotate: -360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-emerald-400/60"
              />
              <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/50">
                <Database className="size-4" />
              </div>
            </div>
            <span className="mt-2 font-mono text-[9.5px] font-bold tracking-wider text-emerald-300">
              BÓVEDA WORM LV-CLOUD
            </span>
            <span className="mt-0.5 font-mono text-[8.5px] text-slate-300">
              Copia sellada anti-ransomware
            </span>
          </div>
        </div>
      );

    // =========================================================================
    // CLD-05: BACKUP & STORAGE GESTIONADO
    // =========================================================================
    case 'backup-storage':
      return (
        <div className="flex h-full flex-col justify-center space-y-2.5">
          {[
            { tier: 'TIER 01 · OPERATIVO NVMe', cap: '72%', rto: 'Instantáneo' },
            { tier: 'TIER 02 · RETENCIÓN 90 DÍAS', cap: '58%', rto: 'Verificado ✓' },
            { tier: 'TIER 03 · ARCHIVO HISTÓRICO', cap: '44%', rto: 'Cifrado AES-256' },
          ].map((st, idx) => (
            <div
              key={st.tier}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2"
            >
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="font-semibold text-white">{st.tier}</span>
                <span className="text-[#38BDF8]">{st.rto}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <HardDrive className="size-3.5 shrink-0 text-slate-400" />
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: st.cap }}
                    transition={{ duration: 0.8, delay: idx * 0.12 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#0057E1] to-emerald-400"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      );

    // =========================================================================
    // NET-01: RED LAN & WIFI 6E GESTIONADA
    // =========================================================================
    case 'lan-wifi':
      return (
        <div className="relative flex h-full items-center justify-between gap-3">
          {/* Concentric WiFi 6E RF Propagation */}
          <div className="relative flex size-32 shrink-0 items-center justify-center">
            {[1, 2, 3].map((ring) => (
              <motion.span
                key={ring}
                animate={{ scale: [0.55, 1.35], opacity: [0.85, 0] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: ring * 0.7,
                  ease: 'easeOut',
                }}
                className="absolute size-24 rounded-full border border-[#38BDF8]"
              />
            ))}
            <div className="relative z-10 flex size-11 items-center justify-center rounded-full bg-[#0057E1] text-white shadow-[0_0_24px_#0057E1]">
              <Wifi className="size-5" />
            </div>
          </div>

          {/* Segmented Corporate VLANs */}
          <div className="flex-1 space-y-2">
            {[
              { vlan: 'VLAN 10 · Corporativa', dbm: '-46 dBm · Óptimo' },
              { vlan: 'VLAN 20 · Planta & IoT', dbm: 'Segmentada ✓' },
              { vlan: 'VLAN 30 · Invitados', dbm: 'Aislada 24×7' },
            ].map((v) => (
              <div
                key={v.vlan}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2"
              >
                <span className="font-mono text-[9px] text-white">{v.vlan}</span>
                <span className="font-mono text-[8.5px] font-semibold text-emerald-400">
                  {v.dbm}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    // =========================================================================
    // NET-02: UCAAS COMUNICACIONES UNIFICADAS
    // =========================================================================
    case 'ucaas':
      return (
        <div className="flex h-full flex-col justify-center space-y-3">
          {/* Live Spatial Voice & Video Equalizer */}
          <div className="flex h-20 items-center justify-center gap-1.5 rounded-2xl border border-[#0057E1]/35 bg-[#0057E1]/10 px-4">
            {[35, 65, 95, 55, 100, 75, 45, 90, 100, 60, 85, 50, 95, 70, 40].map(
              (h, idx) => (
                <motion.span
                  key={idx}
                  animate={{
                    height: [`${h * 0.3}%`, `${h * 0.85}%`, `${h * 0.35}%`],
                  }}
                  transition={{
                    duration: 0.95,
                    repeat: Infinity,
                    delay: idx * 0.07,
                    ease: 'easeInOut',
                  }}
                  className="w-1.5 rounded-full bg-gradient-to-t from-[#0057E1] to-[#38BDF8]"
                />
              )
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono text-[8.5px]">
            {['Voz Cloud HD', 'Salas Video', 'App Móvil'].map((ch) => (
              <div
                key={ch}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] py-1.5 text-slate-200"
              >
                <Headphones className="size-3 text-[#38BDF8]" />
                <span>{ch}</span>
              </div>
            ))}
          </div>
        </div>
      );

    // =========================================================================
    // NET-03: END USER & WORKPLACE MANAGEMENT
    // =========================================================================
    case 'workplace':
      return (
        <div className="flex h-full flex-col justify-center space-y-2.5">
          {[
            { label: 'Parches & Hardening SO', pct: '100% Al día' },
            { label: 'Altas, Bajas y Cambios (ABM)', pct: '< 15 min' },
            { label: 'Mesa de Ayuda Remota RMM', pct: 'Activa ✓' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <Laptop className="size-4 text-[#38BDF8]" />
                <span className="text-[11.5px] font-medium text-white">
                  {item.label}
                </span>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-400">
                {item.pct}
              </span>
            </div>
          ))}
        </div>
      );

    // =========================================================================
    // NET-04: PÓLIZAS ESPECIALIZADAS 8×5 Y 24×7
    // =========================================================================
    case 'polizas':
      return (
        <div className="flex h-full flex-col justify-center space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-[#38BDF8]/35 bg-[#0057E1]/15 px-3.5 py-2.5">
            <div>
              <span className="font-mono text-[8.5px] text-[#93C5FD]">
                ESCALAMIENTO DIRECTO · P1 CRÍTICO
              </span>
              <p className="text-xs font-medium text-white">
                Ingeniero Senior Asignado
              </p>
            </div>
            <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-[#070B14]">
              &lt; 15 min
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { step: '01 Intake', st: '00:40s' },
              { step: '02 Diagnóstico', st: 'En vivo' },
              { step: '03 Causa Raíz', st: 'Resuelto ✓' },
            ].map((s, i) => (
              <div
                key={s.step}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
              >
                <span className="block font-mono text-[8.5px] text-slate-400">
                  {s.step}
                </span>
                <span
                  className={cn(
                    'mt-1 block font-mono text-[9.5px] font-semibold',
                    i === 2 ? 'text-emerald-400' : 'text-[#38BDF8]'
                  )}
                >
                  {s.st}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    // =========================================================================
    // NET-05 (Default): CENTRO DE OPERACIONES DE RED (NOC 24×7)
    // =========================================================================
    default:
      return (
        <div className="flex h-full flex-col justify-between py-1">
          {/* Continuous Optical NOC Heartbeat ECG */}
          <div className="relative overflow-hidden rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] px-3 py-3">
            <svg viewBox="0 0 300 60" className="h-14 w-full">
              <path
                d="M 0 34 L 55 34 L 68 12 L 82 48 L 96 22 L 108 34 L 185 34 L 198 14 L 212 46 L 225 26 L 238 34 L 300 34"
                fill="none"
                stroke="#10B981"
                strokeOpacity="0.28"
                strokeWidth="2"
              />
              <motion.path
                d="M 0 34 L 55 34 L 68 12 L 82 48 L 96 22 L 108 34 L 185 34 L 198 14 L 212 46 L 225 26 L 238 34 L 300 34"
                fill="none"
                stroke="#34D399"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="70 280"
                animate={{ strokeDashoffset: [350, 0] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { name: 'WAN / Fibra', val: '99.98%' },
              { name: 'Core Switch', val: '1.1 ms' },
              { name: 'Cloud Links', val: 'Óptimo' },
            ].map((m) => (
              <div
                key={m.name}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2"
              >
                <span className="font-mono text-[8.5px] text-slate-400">
                  {m.name}
                </span>
                <span className="font-mono text-[9px] font-semibold text-emerald-400">
                  {m.val}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
  }
};

export const CapabilityLiveStage: React.FC<CapabilityLiveStageProps> = ({
  capabilities,
  activeIndex,
  onSelectIndex,
}) => {
  const safeIndex = Math.min(capabilities.length - 1, Math.max(0, activeIndex));
  const activeCap = capabilities[safeIndex] ?? capabilities[0];

  if (!activeCap) return null;

  const goPrev = () => {
    const next = (safeIndex - 1 + capabilities.length) % capabilities.length;
    onSelectIndex(next);
  };

  const goNext = () => {
    const next = (safeIndex + 1) % capabilities.length;
    onSelectIndex(next);
  };

  return (
    <div className="overflow-hidden rounded-[30px] border border-slate-200/90 bg-white p-3.5 shadow-[0_28px_75px_-28px_rgba(7,11,20,0.13)]">
      {/* High-Contrast Dark Obsidian & Sapphire Interactive Telemetry Viewport */}
      <div className="relative flex h-[275px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#070B14] p-5 text-white shadow-inner">
        {/* Ambient Sapphire Radial Glow + Precision Micro-Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 size-56 rounded-full bg-[radial-gradient(circle,rgba(0,87,225,0.32)_0%,transparent_70%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(148,163,184,0.45)_1px,transparent_1px)] [background-size:18px_18px]"
        />

        {/* Console Header Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#38BDF8]" />
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#93C5FD]">
              {activeCap.code} · {activeCap.shortTag}
            </span>
          </div>

          <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[9.5px] text-slate-300">
            0{safeIndex + 1} / 0{capabilities.length}
          </span>
        </div>

        {/* Live Capability-Specific Animated Simulation */}
        <div className="relative z-10 my-2 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCap.id}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              <CapabilitySimulationCanvas capId={activeCap.id} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Console Bottom Telemetry Strip */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[9.5px]">
          <span className="flex items-center gap-1.5 text-slate-400">
            <Activity className="size-3 text-[#38BDF8]" />
            <span>COBERTURA {activeCap.coverage}</span>
          </span>
          <span className="font-semibold text-emerald-400">
            {activeCap.metricValue} · {activeCap.metricLabel}
          </span>
        </div>
      </div>

      {/* Clean Porcelain Capability Readout & Interactive Controls */}
      <div className="px-3 pb-2 pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#070B14]">
            {activeCap.name}
          </h3>
          <span className="shrink-0 rounded-full bg-[#EBF3FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0057E1]">
            {activeCap.metricValue}
          </span>
        </div>

        <p className="mt-2 text-[12.5px] font-light leading-relaxed text-slate-600">
          <strong className="font-medium text-[#070B14]">Objetivo: </strong>
          {activeCap.objective}
        </p>

        {/* Bottom Interactive Navigation Dots + Prev/Next Buttons */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
          <div className="flex items-center gap-1.5">
            {capabilities.map((cap, idx) => (
              <button
                key={cap.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={`Ver simulación de ${cap.name}`}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  idx === safeIndex
                    ? 'w-7 bg-[#0057E1]'
                    : 'w-2 bg-slate-200 hover:bg-slate-400'
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Capacidad anterior"
              className="flex size-7 items-center justify-center rounded-full border border-slate-200 bg-[#FAFBFD] text-slate-500 transition-colors hover:border-[#0057E1]/40 hover:text-[#0057E1]"
            >
              <ArrowLeft className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Siguiente capacidad"
              className="flex size-7 items-center justify-center rounded-full border border-slate-200 bg-[#FAFBFD] text-slate-500 transition-colors hover:border-[#0057E1]/40 hover:text-[#0057E1]"
            >
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
