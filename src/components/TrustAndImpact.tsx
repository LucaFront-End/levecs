import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { FEATURED_TESTIMONIAL } from '../data/levecsContent';

interface CarouselSlide {
  id: string;
  eyebrow: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  logo?: string;
  visualSrc: string;
  visualMetric: string;
  visualLabel: string;
  tags: string[];
}

const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'wispok',
    eyebrow: 'VOZ DEL CLIENTE · AWS & SEGURIDAD',
    quote:
      'Levecs ha sido un proveedor confiable para la operación tecnológica de Wispok, destacando por su rápida respuesta ante incidentes, alto nivel técnico en AWS y seguimiento claro a través de su plataforma de tickets.',
    author: FEATURED_TESTIMONIAL.author,
    role: FEATURED_TESTIMONIAL.role,
    company: FEATURED_TESTIMONIAL.company,
    logo: FEATURED_TESTIMONIAL.companyLogo,
    visualSrc: '/assets/isometric/iso-cloud.png?v=6',
    visualMetric: 'AWS · 24/7',
    visualLabel: 'Estabilidad & Respuesta',
    tags: ['AWS Cloud', 'Respuesta Ágil', 'Tickets Claros'],
  },
  {
    id: 'mssp-case',
    eyebrow: 'ARQUITECTURA EN VIVO · DEFENSA 360°',
    quote:
      'Integramos firewall perimetral, visibilidad interna NDR, agentes EDR y protección WAF bajo una misma vigilancia CyberSOC 24×7 para neutralizar amenazas en segundos sin frenar servidores.',
    author: 'Operación CyberSOC',
    role: 'MSSP & MDR',
    company: 'Entornos Críticos',
    visualSrc: '/assets/isometric/iso-cyber.png?v=6',
    visualMetric: '1.8 seg',
    visualLabel: 'Aislamiento Quirúrgico',
    tags: ['FW · EDR · NDR · WAF', '0 Brechas'],
  },
  {
    id: 'redes-case',
    eyebrow: 'CONTINUIDAD · REDES & NOC 24×7',
    quote:
      'Sedes corporativas, plantas y equipos híbridos operando con cobertura WiFi de alta densidad y colaboración cloud UCaaS bajo monitoreo preventivo día y noche.',
    author: 'Ingeniería NOC',
    role: 'Conectividad & UCaaS',
    company: 'Operación Multisede',
    visualSrc: '/assets/isometric/iso-redes.png?v=6',
    visualMetric: '99.98%',
    visualLabel: 'Disponibilidad Activa',
    tags: ['LAN / WiFi 6E', 'UCaaS', 'NOC 24×7'],
  },
];

// Exact coordinates matched to the 4 embedded sapphire pins on mexico-map.png (viewBox 1000 x 750)
const MEXICO_NODES = [
  { id: 'mty', name: 'MTY', full: 'Monterrey · Industria', x: 539, y: 340 },
  { id: 'bajio', name: 'Bajío', full: 'Bajío · Manufactura', x: 521, y: 432 },
  { id: 'cdmx', name: 'CDMX', full: 'CDMX · Corporativos', x: 572, y: 511 },
  { id: 'latam', name: 'LATAM', full: 'Alcance Regional Cloud', x: 845, y: 535 },
];
const GDL_ORIGIN = { x: 456, y: 475 };

const LIVE_TICKETS = [
  {
    code: 'SOC-408',
    title: 'Aislamiento EDR validado',
    time: '1.8s',
    accent: 'bg-[#0057E1]',
  },
  {
    code: 'CLD-192',
    title: 'Snapshot BaaS inmutable',
    time: '100%',
    accent: 'bg-emerald-500',
  },
  {
    code: 'NOC-815',
    title: 'Enlaces multisede activos',
    time: '99.98%',
    accent: 'bg-sky-500',
  },
];

const AnimatedNumber: React.FC<{ target: number; prefix?: string }> = ({
  target,
  prefix = '+',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
    </span>
  );
};

export const TrustAndImpact: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [centerMode, setCenterMode] = useState<'soc' | 'noc'>('soc');
  const [metricTab, setMetricTab] = useState<'projects' | 'ops'>('projects');
  const [selectedCity, setSelectedCity] = useState<string>('cdmx');
  const [ticketsHovered, setTicketsHovered] = useState(false);

  useEffect(() => {
    if (carouselPaused) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [carouselPaused]);

  const currentSlide = CAROUSEL_SLIDES[slideIdx];
  const activeCity =
    MEXICO_NODES.find((n) => n.id === selectedCity) || MEXICO_NODES[2];

  const barStats =
    metricTab === 'projects'
      ? [
          { label: 'MSSP', pct: 48, h: '88%', color: 'from-[#0057E1] to-[#3B82F6]' },
          { label: 'Cloud', pct: 32, h: '66%', color: 'from-[#38BDF8] to-[#93C5FD]' },
          { label: 'Redes', pct: 20, h: '48%', color: 'from-[#0F172A] to-[#334155]' },
        ]
      : [
          { label: 'MSSP', pct: 52, h: '92%', color: 'from-[#0057E1] to-[#3B82F6]' },
          { label: 'Cloud', pct: 28, h: '62%', color: 'from-[#38BDF8] to-[#93C5FD]' },
          { label: 'Redes', pct: 20, h: '50%', color: 'from-[#0F172A] to-[#334155]' },
        ];

  return (
    <section
      id="impacto"
      className="relative bg-[#FAFBFD] py-24 text-[#070B14] sm:py-32"
    >
      <div className="mx-auto mb-20 h-px max-w-7xl bg-gradient-to-r from-transparent via-slate-200/80 to-transparent lg:mb-24" />

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Minimalist Editorial Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#0057E1]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                Resultados &amp; Confianza
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-5xl">
              Continuidad respaldada por{' '}
              <span className="font-serif italic font-normal text-[#0057E1]">
                evidencia real.
              </span>
            </h2>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
            Interactuá con cada módulo
          </span>
        </div>

        {/* ===================================================================
            VISUAL-FIRST ASYMMETRIC BENTO GRID (Row 1: 7 + 5 | Row 2: 5 + 3 + 4)
           =================================================================== */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* -----------------------------------------------------------------
              BENTO 01 (lg:col-span-7): Split Visual + Client Carousel
             ----------------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200/85 bg-white p-7 shadow-[0_24px_70px_-32px_rgba(11,20,79,0.09)] sm:p-9 md:col-span-2 lg:col-span-7"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Quote className="h-4 w-4 text-[#0057E1]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0057E1]">
                  {currentSlide.eyebrow}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx(
                      (prev) =>
                        (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length
                    )
                  }
                  aria-label="Anterior"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 bg-[#FAFBFD] text-slate-500 transition-all hover:border-[#0057E1]/40 hover:bg-white hover:text-[#0057E1]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev + 1) % CAROUSEL_SLIDES.length)
                  }
                  aria-label="Siguiente"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 bg-[#FAFBFD] text-slate-500 transition-all hover:border-[#0057E1]/40 hover:bg-white hover:text-[#0057E1]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Split Editorial + Floating 4K Visual Stage */}
            <div className="my-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12"
                >
                  {/* Left: Concise Quote & Tags */}
                  <div className="sm:col-span-7">
                    <blockquote className="font-display text-[15.5px] font-light leading-[1.65] text-slate-800 sm:text-[17px]">
                      “{currentSlide.quote}”
                    </blockquote>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {currentSlide.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-slate-200/80 bg-[#FAFBFD] px-2.5 py-1 font-mono text-[9.5px] text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Floating 4K Isometric Miniature Showcase */}
                  <div className="relative flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#FAFBFD] to-[#EEF4FF]/70 p-3 sm:col-span-5">
                    <motion.img
                      src={currentSlide.visualSrc}
                      alt={currentSlide.visualLabel}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-36 w-auto object-contain drop-shadow-[0_14px_24px_rgba(11,20,79,0.1)] sm:h-40"
                    />
                    <div className="-mt-2 inline-flex items-center gap-2 rounded-full border border-[#0057E1]/20 bg-white/95 px-3 py-1 shadow-sm backdrop-blur-md">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0057E1]" />
                      <span className="font-mono text-[10px] font-semibold text-[#0057E1]">
                        {currentSlide.visualMetric}
                      </span>
                      <span className="font-mono text-[9.5px] text-slate-500">
                        {currentSlide.visualLabel}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Author + Official Logo + Progress Pills */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-4">
                {currentSlide.logo && (
                  <img
                    src={currentSlide.logo}
                    alt={currentSlide.company}
                    loading="lazy"
                    className="h-8 w-auto object-contain opacity-90 sm:h-9"
                  />
                )}
                <div>
                  <p className="font-display text-sm font-medium text-[#070B14]">
                    {currentSlide.author}
                  </p>
                  <p className="font-mono text-[10.5px] text-slate-400">
                    {currentSlide.role} · {currentSlide.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {CAROUSEL_SLIDES.map((s, idx) => {
                  const active = slideIdx === idx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                        active ? 'w-9 bg-slate-200' : 'w-2 bg-slate-200 hover:bg-slate-300'
                      }`}
                    >
                      {active && (
                        <motion.span
                          key={`${slideIdx}-${carouselPaused}`}
                          initial={{ scaleX: carouselPaused ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: carouselPaused ? 0.2 : 6,
                            ease: 'linear',
                          }}
                          className="absolute inset-0 origin-left bg-[#0057E1]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* -----------------------------------------------------------------
              BENTO 02 (lg:col-span-5): 4K Sapphire Optical Core + Live 24/7 Sweep
             ----------------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#0057E1]/15 bg-gradient-to-br from-white via-[#F6FAFF] to-[#EAF2FF] p-7 shadow-[0_24px_70px_-32px_rgba(0,87,225,0.13)] sm:p-8 md:col-span-2 lg:col-span-5"
          >
            {/* Header + SOC/NOC Mode Switch */}
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0057E1]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0057E1]" />
                <span>Núcleo 24/7 · 365d</span>
              </div>

              <div className="inline-flex rounded-full border border-slate-200/90 bg-white/90 p-0.5 font-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => setCenterMode('soc')}
                  className={`rounded-full px-3 py-1 transition-all ${
                    centerMode === 'soc'
                      ? 'bg-[#070B14] text-white'
                      : 'text-slate-500 hover:text-[#070B14]'
                  }`}
                >
                  CyberSOC
                </button>
                <button
                  type="button"
                  onClick={() => setCenterMode('noc')}
                  className={`rounded-full px-3 py-1 transition-all ${
                    centerMode === 'noc'
                      ? 'bg-[#0057E1] text-white'
                      : 'text-slate-500 hover:text-[#070B14]'
                  }`}
                >
                  NOC Red
                </button>
              </div>
            </div>

            {/* 4K Optical Instrument Centerpiece + Animated Isometric Halo */}
            <div className="relative my-2 flex h-48 items-center justify-center sm:h-52">
              <motion.img
                src="/assets/bento/radar-core.png?v=1"
                alt="Núcleo óptico de vigilancia 24/7 LEVECS"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none h-48 w-auto object-contain drop-shadow-[0_18px_30px_rgba(11,20,79,0.12)] sm:h-52"
              />

              {/* Overlaid Animated Isometric Azimuth Ring */}
              <svg
                viewBox="0 0 300 200"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <motion.ellipse
                  cx="150"
                  cy="96"
                  rx="105"
                  ry="62"
                  fill="none"
                  stroke={centerMode === 'soc' ? '#0057E1' : '#10B981'}
                  strokeWidth="2"
                  strokeDasharray="22 140"
                  animate={{ strokeDashoffset: [162, 0] }}
                  transition={{
                    duration: centerMode === 'soc' ? 2.4 : 1.8,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
                <motion.ellipse
                  cx="150"
                  cy="96"
                  rx="76"
                  ry="44"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                  animate={{ scale: [0.9, 1.18], opacity: [0.85, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                />
              </svg>
            </div>

            {/* Bottom Live Telemetry Pill */}
            <div className="flex items-center justify-between rounded-2xl border border-white/90 bg-white/90 px-4 py-3 backdrop-blur-md">
              <div>
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.18em] text-slate-400">
                  {centerMode === 'soc' ? 'CORRELACIÓN MDR 360°' : 'TELEMETRÍA DE RED'}
                </span>
                <span className="text-xs font-medium text-[#070B14]">
                  {centerMode === 'soc'
                    ? 'Detección activa sin falsos positivos'
                    : 'Monitoreo continuo de enlaces y sedes'}
                </span>
              </div>
              <span className="rounded-full bg-[#EBF3FF] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#0057E1]">
                {centerMode === 'soc' ? '< 2s SLA' : '99.98%'}
              </span>
            </div>
          </motion.div>

          {/* -----------------------------------------------------------------
              BENTO 03 (lg:col-span-5): 4K Porcelain Relief Map of México + Optical Arcs
             ----------------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200/85 bg-white p-7 shadow-[0_20px_60px_-30px_rgba(11,20,79,0.08)] sm:p-8 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                Cobertura · Hub Jalisco
              </span>
              <div className="flex gap-1">
                {MEXICO_NODES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedCity(n.id)}
                    onMouseEnter={() => setSelectedCity(n.id)}
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[9.5px] transition-all ${
                      selectedCity === n.id
                        ? 'bg-[#0057E1] text-white'
                        : 'bg-[#FAFBFD] text-slate-500 hover:text-[#070B14]'
                    }`}
                  >
                    {n.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 4K Porcelain Relief Map + Parabolic Sapphire Flight Arcs */}
            <div className="relative my-2 aspect-[4/3] w-full">
              <img
                src="/assets/bento/mexico-map.png?v=1"
                alt="Mapa en relieve 3D de cobertura LEVECS en México"
                loading="lazy"
                draggable={false}
                className="pointer-events-none h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(11,20,79,0.08)]"
              />

              <svg
                viewBox="0 0 1000 750"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                {MEXICO_NODES.map((node) => {
                  const isFocused = selectedCity === node.id;
                  const midX = (GDL_ORIGIN.x + node.x) / 2;
                  const midY = Math.min(GDL_ORIGIN.y, node.y) - 95;
                  const arcD = `M ${GDL_ORIGIN.x} ${GDL_ORIGIN.y} Q ${midX} ${midY} ${node.x} ${node.y}`;

                  return (
                    <g key={node.id}>
                      <path
                        d={arcD}
                        fill="none"
                        stroke={isFocused ? '#0057E1' : '#93C5FD'}
                        strokeOpacity={isFocused ? 0.9 : 0.35}
                        strokeWidth={isFocused ? 3.2 : 1.6}
                        strokeDasharray={isFocused ? 'none' : '6 6'}
                      />
                      {isFocused && (
                        <>
                          <motion.path
                            d={arcD}
                            fill="none"
                            stroke="#38BDF8"
                            strokeWidth="4.5"
                            strokeDasharray="24 220"
                            animate={{ strokeDashoffset: [244, 0] }}
                            transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
                          />
                          <motion.circle
                            cx={node.x}
                            cy={node.y}
                            r="18"
                            fill="none"
                            stroke="#0057E1"
                            strokeWidth="2.5"
                            animate={{ scale: [0.5, 1.8], opacity: [1, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                          />
                        </>
                      )}
                    </g>
                  );
                })}

                {/* Pulsing Guadalajara Origin Beacon */}
                <motion.circle
                  cx={GDL_ORIGIN.x}
                  cy={GDL_ORIGIN.y}
                  r="16"
                  fill="#0057E1"
                  fillOpacity="0.22"
                  animate={{ scale: [0.7, 1.6, 0.7], opacity: [0.9, 0.2, 0.9] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </svg>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-xs font-medium text-[#070B14]">
                GDL ⇄ {activeCity.full}
              </span>
              <span className="font-mono text-[10px] text-[#0057E1]">Nacional &amp; LATAM</span>
            </div>
          </motion.div>

          {/* -----------------------------------------------------------------
              BENTO 04 (lg:col-span-3): Sculptural Vertical Glass Pillars Chart (+50 / +20)
             ----------------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-between rounded-[2rem] border border-slate-200/85 bg-white p-7 shadow-[0_20px_60px_-30px_rgba(11,20,79,0.08)] sm:p-8 lg:col-span-3"
          >
            <div className="flex items-center justify-between gap-1">
              <div>
                <div className="font-display text-4xl font-light tracking-[-0.04em] text-[#0057E1]">
                  {metricTab === 'projects' ? (
                    <AnimatedNumber target={50} />
                  ) : (
                    <AnimatedNumber target={20} />
                  )}
                </div>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-400">
                  {metricTab === 'projects' ? 'Proyectos' : 'Clientes 24/7'}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setMetricTab((p) => (p === 'projects' ? 'ops' : 'projects'))
                }
                className="rounded-full border border-slate-200 bg-[#FAFBFD] px-2.5 py-1 font-mono text-[9.5px] text-slate-600 transition-colors hover:border-[#0057E1]/40 hover:text-[#0057E1]"
              >
                Alternar ⇄
              </button>
            </div>

            {/* Visual Vertical Glass Columns */}
            <div className="my-5 flex h-40 items-end justify-around gap-3 rounded-2xl bg-[#FAFBFD] px-4 pb-3 pt-6">
              {barStats.map((bar) => (
                <div
                  key={bar.label}
                  className="flex h-full flex-1 flex-col items-center justify-end"
                >
                  <span className="mb-1.5 font-mono text-[9.5px] font-medium text-slate-500">
                    {bar.pct}%
                  </span>
                  <div className="flex h-full w-full max-w-[38px] items-end rounded-xl bg-slate-200/55 p-1">
                    <motion.div
                      animate={{ height: bar.h }}
                      transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                      className={`w-full rounded-lg bg-gradient-to-t ${bar.color} shadow-sm`}
                    />
                  </div>
                  <span className="mt-2 font-mono text-[9.5px] text-slate-500">
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs font-light text-slate-500">
              Distribución real por ecosistema implementado.
            </p>
          </motion.div>

          {/* -----------------------------------------------------------------
              BENTO 05 (lg:col-span-4): Visual Live Operations Console & Fanning Stack
             ----------------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.26 }}
            onMouseEnter={() => setTicketsHovered(true)}
            onMouseLeave={() => setTicketsHovered(false)}
            onClick={() => setTicketsHovered((p) => !p)}
            className="group flex cursor-pointer flex-col justify-between rounded-[2rem] border border-slate-200/85 bg-white p-7 shadow-[0_20px_60px_-30px_rgba(11,20,79,0.08)] sm:p-8 lg:col-span-4"
          >
            {/* Top Visual Radial Health Gauge + Title */}
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                  Parte de tu equipo
                </span>
                <p className="mt-1 font-display text-base font-medium text-[#070B14]">
                  Trazabilidad en vivo
                </p>
              </div>

              {/* Animated SVG Circular SLA Ring */}
              <div className="relative flex h-12 w-12 items-center justify-center">
                <svg viewBox="0 0 48 48" className="h-full w-full -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="19"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="3.5"
                  />
                  <motion.circle
                    cx="24"
                    cy="24"
                    r="19"
                    fill="none"
                    stroke="#0057E1"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="120"
                    initial={{ strokeDashoffset: 120 }}
                    whileInView={{ strokeDashoffset: 8 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
                <span className="absolute font-mono text-[9px] font-semibold text-[#0057E1]">
                  SLA
                </span>
              </div>
            </div>

            {/* 3D Perspective Fanning Glass Ticket Cards */}
            <div className="my-5 space-y-2.5">
              {LIVE_TICKETS.map((tk, idx) => (
                <motion.div
                  key={tk.code}
                  animate={{
                    y: ticketsHovered ? idx * -2 : 0,
                    x: ticketsHovered ? idx * 5 : 0,
                    scale: ticketsHovered ? 1.02 : 1 - idx * 0.025,
                  }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-gradient-to-r from-[#FAFBFD] to-white px-4 py-3 shadow-[0_8px_20px_-12px_rgba(11,20,79,0.08)] transition-colors group-hover:border-[#0057E1]/30"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${tk.accent}`} />
                    <div className="min-w-0">
                      <span className="block font-mono text-[9px] text-slate-400">
                        #{tk.code}
                      </span>
                      <p className="truncate text-xs font-medium text-[#070B14]">
                        {tk.title}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-[#EBF3FF] px-2.5 py-0.5 font-mono text-[9.5px] font-medium text-[#0057E1]">
                    <span>{tk.time}</span>
                    <CheckCircle2 className="h-3 w-3" />
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="text-xs font-light text-slate-500">
              Seguimiento transparente y respuesta cercana desde el día uno.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
