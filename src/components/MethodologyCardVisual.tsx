import React from 'react';
import { motion } from 'framer-motion';

interface MethodologyCardVisualProps {
  stepIndex: number; // 0, 1, 2, 3
  isHighlighted: boolean;
}

interface FloatingBadge {
  label: string;
  x: string;
  y: string;
  tone?: 'blue' | 'emerald' | 'amber' | 'neutral';
}

const CARD_VISUAL_CONFIG: Array<{
  image: string;
  alt: string;
  flowSteps: [string, string, string];
  badges: FloatingBadge[];
}> = [
  {
    image: '/assets/methodology/metodo-01.png?v=1',
    alt: 'Escáner óptico isométrico evaluando activos y vulnerabilidades',
    flowSteps: ['Descubrimiento de activos', 'Detección de brechas', 'Priorización por riesgo'],
    badges: [
      { label: 'Lente de Escaneo 360°', x: '26%', y: '20%', tone: 'blue' },
      { label: 'Exposición Detectada', x: '73%', y: '63%', tone: 'amber' },
      { label: 'Activos Mapeados', x: '27%', y: '73%', tone: 'neutral' },
    ],
  },
  {
    image: '/assets/methodology/metodo-02.png?v=1',
    alt: 'Mesa de blueprint isométrica ensamblando módulos de seguridad, cloud y red',
    flowSteps: ['Módulos de defensa', 'Topología híbrida', 'Blueprint validado'],
    badges: [
      { label: 'Seguridad', x: '23%', y: '34%', tone: 'blue' },
      { label: 'LV-CLOUD / Nube', x: '50%', y: '15%', tone: 'blue' },
      { label: 'Red & Acceso', x: '76%', y: '35%', tone: 'emerald' },
    ],
  },
  {
    image: '/assets/methodology/metodo-03.png?v=1',
    alt: 'Puente óptico dual isométrico de migración sin tiempo de inactividad',
    flowSteps: ['Tráfico vivo intacto', 'Migración en paralelo', 'Cutover sin corte'],
    badges: [
      { label: 'Entorno Actual', x: '24%', y: '73%', tone: 'neutral' },
      { label: '0 ms Corte en Vivo', x: '43%', y: '36%', tone: 'emerald' },
      { label: 'Cluster Blindado', x: '73%', y: '20%', tone: 'blue' },
    ],
  },
  {
    image: '/assets/methodology/metodo-04.png?v=1',
    alt: 'Ciclo cerrado isométrico de monitoreo continuo SOC y NOC 24/7',
    flowSteps: ['Vigilancia 24/7', 'Ticket & contención', 'Tuning continuo'],
    badges: [
      { label: 'Activos Protegidos', x: '25%', y: '26%', tone: 'neutral' },
      { label: 'Sensor Radar 24×7', x: '74%', y: '27%', tone: 'blue' },
      { label: 'Respuesta & Tickets', x: '50%', y: '77%', tone: 'emerald' },
    ],
  },
];

/**
 * Visual Isométrico Flotante 4K + Animación de Flujo Personalizada por Fase.
 * Cada una de las 4 tarjetas tiene su propia maqueta 32-bit transparente sin fondo
 * y una coreografía vectorial distinta que explica visualmente cómo opera esa etapa.
 */
export const MethodologyCardVisual: React.FC<MethodologyCardVisualProps> = ({
  stepIndex,
  isHighlighted,
}) => {
  const cfg = CARD_VISUAL_CONFIG[stepIndex] || CARD_VISUAL_CONFIG[0];

  return (
    <div className="relative my-5 overflow-hidden rounded-2xl bg-gradient-to-b from-[#FAFBFD] via-[#F5F8FE]/70 to-[#FAFBFD] px-3 pb-4 pt-3">
      {/* Soft radial sapphire glow when card is active */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,87,225,0.09)_0%,transparent_70%)] blur-2xl transition-opacity duration-500 ${
          isHighlighted ? 'opacity-100' : 'opacity-40'
        }`}
      />

      {/* Breathing Ground Shadow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 0.91, 1], opacity: [0.22, 0.13, 0.22] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-10 left-1/2 h-10 w-[56%] -translate-x-1/2 rounded-[100%] bg-[#0B144F]/20 blur-xl"
      />

      {/* Floating Transparent 4K Isometric Miniature + Custom Vector Flow Layer */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{
          duration: 4.8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: stepIndex * 0.35,
        }}
        className="relative mx-auto aspect-[4/3] w-full max-w-[470px]"
      >
        <img
          src={cfg.image}
          alt={cfg.alt}
          loading="lazy"
          draggable={false}
          className="pointer-events-none h-full w-full object-contain drop-shadow-[0_16px_28px_rgba(11,20,79,0.07)]"
        />

        {/* Bespoke Isometric Flow SVG Overlay (viewBox 1000 x 750) */}
        <svg
          viewBox="0 0 1000 750"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <filter id={`glow-m-${stepIndex}`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="scanBeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0057E1" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* ===============================================================
              CARD 01 FLOW: Optical Diagnostic Ring Sweep + Vulnerability Ping
             =============================================================== */}
          {stepIndex === 0 && (
            <g>
              {/* Optical Laser Curtain descending from the Sapphire Ring (cx=500, cy=285) */}
              <motion.ellipse
                cx="500"
                cy="286"
                rx="198"
                ry="105"
                fill="none"
                stroke="#0057E1"
                strokeWidth="2.8"
                strokeDasharray="24 14"
                animate={{ strokeDashoffset: [76, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              />
              {/* Descending vertical diagnostic scan plane */}
              <motion.ellipse
                cx="500"
                cy="286"
                rx="172"
                ry="90"
                fill="url(#scanBeamGrad)"
                stroke="#38BDF8"
                strokeWidth="1.8"
                animate={{ y: [0, 135, 0], opacity: [0.85, 0.25, 0.85] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* Exposed Port Vulnerability Ping at front-right hub (595, 468) */}
              <motion.circle
                cx="595"
                cy="468"
                r="18"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.5"
                animate={{ scale: [0.5, 1.8], opacity: [1, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
              />
              <circle cx="595" cy="468" r="5.5" fill="#F59E0B" />
              {/* Diagnostic telemetry flowing through the front conduit */}
              <motion.path
                d="M 552 496 L 470 544 L 382 474"
                fill="none"
                stroke="#0057E1"
                strokeWidth="3.2"
                strokeDasharray="16 140"
                animate={{ strokeDashoffset: [156, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                filter={`url(#glow-m-${stepIndex})`}
              />
            </g>
          )}

          {/* ===============================================================
              CARD 02 FLOW: Modular CAD Docking Lines + Blueprint Circuit Routing
             =============================================================== */}
          {stepIndex === 1 && (
            <g>
              {/* 3 Vertical CAD Assembly Drop Vectors into Docking Sockets */}
              {[
                { x: 338, yTop: 350, yBot: 425 },
                { x: 498, yTop: 255, yBot: 332 },
                { x: 658, yTop: 368, yBot: 426 },
              ].map((v, idx) => (
                <g key={idx}>
                  <motion.line
                    x1={v.x}
                    y1={v.yTop}
                    x2={v.x}
                    y2={v.yBot}
                    stroke="#0057E1"
                    strokeWidth="2.4"
                    strokeDasharray="6 6"
                    animate={{ strokeDashoffset: [24, 0] }}
                    transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.ellipse
                    cx={v.x}
                    cy={v.yBot}
                    rx="32"
                    ry="17"
                    fill="none"
                    stroke="#0057E1"
                    strokeWidth="2"
                    animate={{ opacity: [0.3, 0.95, 0.3] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.35 }}
                  />
                </g>
              ))}

              {/* Blueprint Schematic Pulses Uniting Security -> Cloud -> Network on Slab */}
              <motion.path
                d="M 358 446 L 456 502 L 498 468 L 498 355"
                fill="none"
                stroke="#0057E1"
                strokeWidth="3.2"
                strokeDasharray="18 160"
                animate={{ strokeDashoffset: [178, 0] }}
                transition={{ duration: 1.7, repeat: Infinity, ease: 'linear' }}
                filter={`url(#glow-m-${stepIndex})`}
              />
              <motion.path
                d="M 498 468 L 542 502 L 638 446"
                fill="none"
                stroke="#10B981"
                strokeWidth="3.2"
                strokeDasharray="18 150"
                animate={{ strokeDashoffset: [168, 0] }}
                transition={{ duration: 1.7, repeat: Infinity, ease: 'linear', delay: 0.4 }}
                filter={`url(#glow-m-${stepIndex})`}
              />
            </g>
          )}

          {/* ===============================================================
              CARD 03 FLOW: Dual-Bridge Zero-Downtime Live Traffic + Parallel Migration
             =============================================================== */}
          {stepIndex === 2 && (
            <g>
              {/* Bridge 1 (Upper): Uninterrupted Live Production Stream (Emerald 0ms Downtime) */}
              <motion.path
                d="M 386 404 L 575 296"
                fill="none"
                stroke="#10B981"
                strokeWidth="4"
                strokeDasharray="20 95"
                animate={{ strokeDashoffset: [115, 0] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                filter={`url(#glow-m-${stepIndex})`}
              />
              {/* Bridge 2 (Lower): Controlled Migration Packets into Upgraded Sapphire Cluster */}
              <motion.path
                d="M 432 434 L 622 326"
                fill="none"
                stroke="#0057E1"
                strokeWidth="4"
                strokeDasharray="20 95"
                animate={{ strokeDashoffset: [115, 0] }}
                transition={{ duration: 1.35, repeat: Infinity, ease: 'linear', delay: 0.2 }}
                filter={`url(#glow-m-${stepIndex})`}
              />
              {/* Upgraded Sapphire Canopy Active Shield Glow */}
              <motion.polygon
                points="664,148 796,214 664,282 532,214"
                fill="rgba(0, 87, 225, 0.09)"
                stroke="#38BDF8"
                strokeWidth="2"
                animate={{ opacity: [0.35, 0.9, 0.35] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </g>
          )}

          {/* ===============================================================
              CARD 04 FLOW: Closed-Loop 24/7 Telemetry Orbit + Live Console Pulse
             =============================================================== */}
          {stepIndex === 3 && (
            <g>
              {/* Continuous Closed-Loop 24/7 Telemetry Orbit on the Inlaid Ring */}
              <motion.ellipse
                cx="500"
                cy="392"
                rx="188"
                ry="108"
                fill="none"
                stroke="#0057E1"
                strokeWidth="3.5"
                strokeDasharray="34 260"
                animate={{ strokeDashoffset: [294, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                filter={`url(#glow-m-${stepIndex})`}
              />
              {/* Secondary Emerald Confirmation Orbit */}
              <motion.ellipse
                cx="500"
                cy="392"
                rx="188"
                ry="108"
                fill="none"
                stroke="#10B981"
                strokeWidth="3"
                strokeDasharray="22 272"
                animate={{ strokeDashoffset: [294, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'linear', delay: 1.2 }}
              />
              {/* Central 24/7 Core Heartbeat Ring */}
              <motion.ellipse
                cx="500"
                cy="376"
                rx="64"
                ry="36"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2"
                animate={{ scale: [0.85, 1.3], opacity: [0.9, 0] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
              />
            </g>
          )}
        </svg>

        {/* Crisp Architectural Micro-Callout Pills Floating Over Each Module */}
        {cfg.badges.map((b) => {
          const dotColor =
            b.tone === 'emerald'
              ? 'bg-emerald-500'
              : b.tone === 'amber'
              ? 'bg-amber-500'
              : b.tone === 'blue'
              ? 'bg-[#0057E1]'
              : 'bg-slate-400';

          return (
            <div
              key={b.label}
              style={{ left: b.x, top: b.y }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/90 px-2.5 py-1 shadow-[0_8px_20px_-8px_rgba(11,20,79,0.14)] backdrop-blur-md"
            >
              <span className="flex items-center gap-1.5 font-mono text-[8.5px] font-medium uppercase tracking-[0.12em] text-slate-700 sm:text-[9.5px]">
                <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                {b.label}
              </span>
            </div>
          );
        })}
      </motion.div>

      {/* Bottom 3-Step Sequential Workflow Strip Explaining the Exact Flow of the Card */}
      <div className="relative z-10 mt-1 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {cfg.flowSteps.map((fs, i) => (
          <React.Fragment key={fs}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-2.5 py-1 font-mono text-[9.5px] text-slate-600">
              <span className="font-semibold text-[#0057E1]">0{i + 1}</span>
              <span>{fs}</span>
            </span>
            {i < 2 && (
              <span className="font-mono text-[10px] text-[#0057E1]/60">→</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
