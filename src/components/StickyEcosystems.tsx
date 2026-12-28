import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ECOSYSTEM_PILLARS } from '../data/levecsContent';
import { RouterLink } from '../lib/router';
import { Silent24hIsometricStage } from './Silent24hIsometricStage';

const PILLAR_ROUTES: Record<string, string> = {
  ciberseguridad: '/servicios/ciberseguridad-mssp',
  cloud: '/servicios/cloud-infraestructura',
  redes: '/servicios/redes-telecom',
};

interface StickyEcosystemsProps {
  onSelectService: (serviceName: string) => void;
}

const MOMENTS_META = [
  {
    timestamp: '03:14 AM',
    liveStatus: 'DEFENSA ACTIVA EN TIEMPO REAL',
    headlinePlain: 'Intrusión neutralizada mientras ',
    headlineItalic: 'tu equipo descansa.',
    story:
      'Cada capa actúa en secuencia lógica: filtramos el perímetro, escaneamos la red interna y aislamos cualquier amenaza sin detener tus servidores.',
  },
  {
    timestamp: '11:40 AM',
    liveStatus: 'ORQUESTACIÓN HÍBRIDA & MULTICLOUD',
    headlinePlain: 'Pico de demanda absorbido ',
    headlineItalic: 'sin fricción.',
    story:
      'Tu núcleo LV-CLOUD opera cargas críticas, escala hacia AWS y Azure cuando el negocio lo exige y asegura copias inmutables contra ransomware.',
  },
  {
    timestamp: '18:30 PM · 24/7',
    liveStatus: 'CONTINUIDAD MULTISEDE 99.98%',
    headlinePlain: 'Sedes y equipos conectados ',
    headlineItalic: 'en un solo pulso.',
    story:
      'Cobertura WiFi corporativa, colaboración cloud UCaaS y soporte a cada puesto de trabajo vigilados día y noche desde nuestro NOC 24×7.',
  },
];

const STEP_DURATION_MS = 4600;

export const StickyEcosystems: React.FC<StickyEcosystemsProps> = ({ onSelectService }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeScene, setActiveScene] = useState(0);
  const [activeSteps, setActiveSteps] = useState<[number, number, number]>([0, 0, 0]);
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const threadProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = v < 0.34 ? 0 : v < 0.68 ? 1 : 2;
    if (next !== activeScene) {
      setActiveScene(next);
    }
  });

  // Auto-advance the 4 narrative steps of the active Moment so the 4K isometric scene
  // literally plays step-by-step alongside the highlighted explanation (pauses on hover!)
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSteps((prev) => {
        const next: [number, number, number] = [...prev] as [number, number, number];
        next[activeScene] = (next[activeScene] + 1) % 4;
        return next;
      });
    }, STEP_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeScene, isPaused]);

  const setStepForScene = (sceneIdx: number, stepIdx: number) => {
    setActiveScene(sceneIdx);
    setActiveSteps((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      next[sceneIdx] = stepIdx;
      return next;
    });
  };

  const currentStep = activeSteps[activeScene];

  return (
    <section
      id="ecosistemas"
      ref={sectionRef}
      className="relative bg-[#FAFBFD] py-24 text-[#070B14] lg:py-32"
    >
      {/* Subtle Architectural Hairline Divider */}
      <div className="mx-auto mb-20 h-px max-w-7xl bg-gradient-to-r from-transparent via-slate-200/80 to-transparent lg:mb-24" />

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Minimalist Editorial Intro */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#0057E1]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
              24 Horas de Operación Silenciosa
            </span>
          </div>

          <h2 className="mt-5 font-display text-3xl font-light leading-[1.06] tracking-[-0.035em] text-[#070B14] sm:text-5xl">
            Tres momentos reales.{' '}
            <span className="font-serif italic font-normal text-[#0057E1]">
              Cero interrupciones.
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-[15px] font-light leading-relaxed text-slate-500">
            Seguí en tiempo real cómo cada capa filtra, orquesta y respalda tu
            operación paso a paso.
          </p>
        </div>

        {/* ===================================================================
            MAIN STICKY SPLIT LAYOUT
            Left: 24h Thread + 4 Synchronized Narrative Steps
            Right: Frameless 4K Studio Isometric Diorama + Synchronized Vector Layer
           =================================================================== */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column: 3 Real-Time Moments */}
          <div className="relative pl-6 sm:pl-8 lg:col-span-5 lg:pb-24">
            {/* Continuous 24h Sapphire Light Thread */}
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-1.5 top-3 w-px bg-slate-200/90"
            >
              <motion.div
                style={{ scaleY: threadProgress }}
                className="h-full w-full origin-top bg-[#0057E1]"
              />
            </div>

            <div className="space-y-24 lg:space-y-40">
              {ECOSYSTEM_PILLARS.map((pillar, sceneIdx) => {
                const meta = MOMENTS_META[sceneIdx];
                const isCurrentScene = activeScene === sceneIdx;
                const sceneActiveStep = activeSteps[sceneIdx];

                return (
                  <motion.article
                    id={`momento-${sceneIdx}`}
                    key={pillar.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-12%' }}
                    onViewportEnter={() => setActiveScene(sceneIdx)}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative transition-opacity duration-500 ${
                      isCurrentScene ? 'lg:opacity-100' : 'lg:opacity-35'
                    }`}
                  >
                    {/* Node Marker on the 24h Thread */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[1.45rem] top-1.5 h-3 w-3 rounded-full border-2 transition-all duration-300 sm:-left-[1.95rem] ${
                        isCurrentScene
                          ? 'scale-110 border-[#0057E1] bg-[#0057E1] shadow-[0_0_12px_rgba(0,87,225,0.5)]'
                          : 'border-slate-300 bg-[#FAFBFD]'
                      }`}
                    />

                    {/* Timestamp & Live Status */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-[#070B14] px-3 py-1 font-mono text-[10.5px] font-medium tracking-[0.14em] text-white">
                        {meta.timestamp}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0057E1]">
                        {meta.liveStatus}
                      </span>
                    </div>

                    {/* Editorial Moment Headline */}
                    <h3 className="mt-4 font-display text-2xl font-light leading-[1.12] tracking-[-0.03em] text-[#070B14] sm:text-[2.1rem]">
                      {meta.headlinePlain}
                      <span className="font-serif italic font-normal text-[#0057E1]">
                        {meta.headlineItalic}
                      </span>
                    </h3>

                    <p className="mt-3 text-[14.5px] font-light leading-[1.68] text-slate-500">
                      {meta.story}
                    </p>

                    {/* Mobile / Tablet Inline 4K Synchronized Isometric Stage */}
                    <div className="my-6 lg:hidden">
                      <Silent24hIsometricStage
                        activeScene={sceneIdx}
                        activeStep={sceneActiveStep}
                        onSelectStep={(st) => setStepForScene(sceneIdx, st)}
                      />
                    </div>

                    {/* 4 Synchronized Narrative Steps (Each step drives the exact visual on the 4K diorama!) */}
                    <div
                      onMouseEnter={() => setIsPaused(true)}
                      onMouseLeave={() => setIsPaused(false)}
                      className="mt-6 space-y-2"
                    >
                      {pillar.services.map((srv, stepIdx) => {
                        const isStepActive = sceneActiveStep === stepIdx;
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onMouseEnter={() => setStepForScene(sceneIdx, stepIdx)}
                            onClick={() => setStepForScene(sceneIdx, stepIdx)}
                            className={`relative w-full overflow-hidden rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                              isStepActive
                                ? 'border-[#0057E1]/40 bg-white shadow-[0_14px_34px_-16px_rgba(0,87,225,0.18)]'
                                : 'border-slate-200/70 bg-white/55 hover:border-slate-300 hover:bg-white/90'
                            }`}
                          >
                            {/* Live Synchronized Progress Bar along bottom edge */}
                            {isCurrentScene && isStepActive && !isPaused && (
                              <motion.span
                                key={`${sceneIdx}-${stepIdx}`}
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                  duration: STEP_DURATION_MS / 1000,
                                  ease: 'linear',
                                }}
                                className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#0057E1]"
                              />
                            )}

                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={`font-mono text-[10.5px] font-medium ${
                                    isStepActive ? 'text-[#0057E1]' : 'text-slate-400'
                                  }`}
                                >
                                  0{stepIdx + 1}
                                </span>
                                <span
                                  className={`text-[13.5px] font-medium ${
                                    isStepActive ? 'text-[#070B14]' : 'text-slate-600'
                                  }`}
                                >
                                  {srv.name}
                                </span>
                              </div>
                              <span className="font-mono text-[9.5px] text-slate-400">
                                {srv.shortTag}
                              </span>
                            </div>

                            {isStepActive && (
                              <motion.p
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.22 }}
                                className="mt-1.5 pl-6 text-xs font-light leading-relaxed text-slate-500 sm:text-[12.5px]"
                              >
                                {srv.summary}
                              </motion.p>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Subtle Pillar Action */}
                    <div className="mt-5 flex flex-wrap items-center gap-5">
                      <RouterLink
                        to={PILLAR_ROUTES[pillar.id] ?? '/servicios'}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#070B14] py-2 pl-4 pr-2 text-xs font-medium text-white transition-all hover:bg-[#0057E1]"
                      >
                        <span>Ver servicios de la categoría</span>
                        <span className="flex size-5 items-center justify-center rounded-full bg-white text-[#070B14] transition-transform group-hover:rotate-45 group-hover:text-[#0057E1]">
                          <ArrowUpRight className="size-3" />
                        </span>
                      </RouterLink>
                      <button
                        type="button"
                        onClick={() => onSelectService(pillar.badge)}
                        className="group inline-flex items-center gap-1.5 text-[12.5px] font-medium text-slate-600 transition-colors hover:text-[#0057E1]"
                      >
                        <span>Cotizar arquitectura</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#0057E1] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Right Column (Desktop): Sticky Photorealistic 4K Isometric Diorama + Synchronized Vector Layer */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="hidden lg:sticky lg:top-24 lg:col-span-7 lg:block"
          >
            <Silent24hIsometricStage
              activeScene={activeScene}
              activeStep={currentStep}
              onSelectStep={(st) => setStepForScene(activeScene, st)}
            />

            {/* Ultra-Clean Hairline 24-Hour Timeline Bar (Zero bulky dark pill box) */}
            <div className="mx-auto mt-2 flex max-w-md items-center justify-between border-t border-slate-200/70 pt-3">
              {MOMENTS_META.map((m, idx) => {
                const active = activeScene === idx;
                return (
                  <button
                    key={m.timestamp}
                    type="button"
                    onClick={() => {
                      setActiveScene(idx);
                      document
                        .getElementById(`momento-${idx}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className="group flex items-center gap-2 py-1 transition-colors"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active
                          ? 'w-5 bg-[#0057E1]'
                          : 'w-1.5 bg-slate-300 group-hover:bg-slate-400'
                      }`}
                    />
                    <span
                      className={`font-mono text-[10.5px] tracking-[0.14em] transition-colors ${
                        active
                          ? 'font-medium text-[#070B14]'
                          : 'text-slate-400 group-hover:text-slate-600'
                      }`}
                    >
                      {m.timestamp}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
