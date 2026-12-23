import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DEPLOYED_PROJECTS,
  type DeployedProjectItem,
} from '../data/levecsContent';

interface StickyProjectsShowcaseProps {
  onSelectProject: (projectTopic: string) => void;
}

/**
 * Galería Editorial Cinemática en Sticky Scroll (Proyectos & Arquitecturas en Producción).
 * Enfoque visual full-bleed diseñado para dar respiro cromático al ritmo del Home sobre #FAFBFD:
 * - Imágenes arquitectónicas generadas en alta resolución (zafiro, basalto, ámbar cálido y cielo azul).
 * - En desktop (`lg+`): Marco de galería `100svh` sticky con crossfade cinemático, sutil parallax
 *   al scrollear y filmstrip inferior con miniaturas reales (0% cajas blancas recargadas, 0% desbordes).
 * - En mobile/tablet (`< lg`): Tarjetas full-bleed limpias con jerarquía tipográfica editorial.
 */
export const StickyProjectsShowcase: React.FC<StickyProjectsShowcaseProps> = ({
  onSelectProject,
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

  // Subtle vertical parallax drift on the full-bleed photography during sticky scroll
  const imageParallaxY = useTransform(smoothProgress, [0, 1], ['-2%', '2%']);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const clamped = Math.max(0, Math.min(0.999, (v - 0.05) / 0.9));
    const idx = Math.min(
      DEPLOYED_PROJECTS.length - 1,
      Math.max(0, Math.floor(clamped * DEPLOYED_PROJECTS.length))
    );
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const jumpToProject = (targetIdx: number) => {
    const safeIdx =
      (targetIdx + DEPLOYED_PROJECTS.length) % DEPLOYED_PROJECTS.length;
    setActiveIndex(safeIdx);
    if (
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024 &&
      trackRef.current
    ) {
      const rect = trackRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollableDistance =
        trackRef.current.offsetHeight - window.innerHeight;
      if (scrollableDistance > 0) {
        const targetProgress =
          0.06 + ((safeIdx + 0.35) / DEPLOYED_PROJECTS.length) * 0.88;
        window.scrollTo({
          top: sectionTop + targetProgress * scrollableDistance,
          behavior: 'smooth',
        });
      }
    }
  };

  const activeProject: DeployedProjectItem =
    DEPLOYED_PROJECTS[activeIndex] ?? DEPLOYED_PROJECTS[0];

  return (
    <section
      id="proyectos"
      ref={trackRef}
      className="relative bg-[#FAFBFD] text-[#070B14] lg:h-[340vh]"
    >
      {/* =====================================================================
          DESKTOP STICKY GALLERY STAGE (Fits cleanly on 1280x720 to 1920x1080+)
         ===================================================================== */}
      <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="mx-auto flex h-full max-h-[860px] w-full max-w-7xl flex-col justify-center gap-4 px-10 pb-6 pt-[82px] xl:px-12">
          {/* 1. Compact Single-Row Editorial Header */}
          <div className="flex shrink-0 items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#0057E1]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                  Proyectos en Producción · +50 Implementaciones
                </span>
              </div>
              <h2 className="mt-2 font-display text-[2.2rem] font-light leading-[1.06] tracking-[-0.035em] text-[#070B14] xl:text-[2.6rem]">
                Ingeniería probada en{' '}
                <span className="font-serif italic font-normal text-[#0057E1]">
                  operaciones reales.
                </span>
              </h2>
            </div>

            {/* Minimal Numeric Counter + Prev/Next Controls */}
            <div className="flex shrink-0 items-center gap-4">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-slate-400">
                <span className="font-semibold text-[#070B14]">
                  {activeProject.index}
                </span>
                <span>/</span>
                <span>0{DEPLOYED_PROJECTS.length}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => jumpToProject(activeIndex - 1)}
                  aria-label="Proyecto anterior"
                  className="flex size-9 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-600 shadow-sm transition-all hover:border-[#0057E1]/40 hover:text-[#0057E1]"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToProject(activeIndex + 1)}
                  aria-label="Siguiente proyecto"
                  className="flex size-9 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-600 shadow-sm transition-all hover:border-[#0057E1]/40 hover:text-[#0057E1]"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 2. CENTERPIECE: Full-Bleed Atmospheric Photography Frame */}
          <div className="relative min-h-[340px] flex-1 max-h-[545px] overflow-hidden rounded-[28px] bg-[#070B14] shadow-[0_36px_90px_-30px_rgba(7,11,20,0.42),0_2px_10px_rgba(7,11,20,0.08)] ring-1 ring-slate-900/10">
            {/* Crossfading Full-Bleed Generated Architectural Photographs */}
            {DEPLOYED_PROJECTS.map((proj, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <motion.div
                  key={proj.id}
                  initial={false}
                  animate={{
                    opacity: isCurrent ? 1 : 0,
                    scale: isCurrent ? 1.0 : 1.06,
                  }}
                  transition={{
                    opacity: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                    scale: { duration: 1.15, ease: [0.16, 1, 0.3, 1] },
                  }}
                  className="pointer-events-none absolute inset-[-3%]"
                  aria-hidden={!isCurrent}
                >
                  <motion.img
                    src={proj.imageSrc}
                    alt={proj.imageAlt}
                    style={{ y: imageParallaxY }}
                    className="h-full w-full object-cover object-center"
                    draggable={false}
                  />
                </motion.div>
              );
            })}

            {/* Delicate Editorial Gradient Scrims (Preserves upper/right glow, guarantees crisp contrast at bottom-left) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/90 via-[#050914]/35 to-[#050914]/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(5,9,20,0.82)_0%,rgba(5,9,20,0.35)_42%,transparent_72%)]"
            />

            {/* Content Overlay Inside Full-Bleed Gallery Frame */}
            <div className="relative z-10 flex h-full flex-col justify-between p-7 xl:p-9">
              {/* Top Overlay Bar: Project Eyebrow & Crisp Frosted Partner Logos */}
              <div className="flex items-start justify-between gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`top-${activeProject.id}`}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-wrap items-center gap-2.5"
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#070B14]/45 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md">
                      <span
                        className="size-1.5 rounded-full"
                        style={{
                          backgroundColor: activeProject.accentHex,
                          boxShadow: `0 0 10px ${activeProject.accentHex}`,
                        }}
                      />
                      <span>{activeProject.code}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#070B14]/35 px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] text-white/85 backdrop-blur-md">
                      <MapPin className="size-3 text-[#60A5FA]" />
                      <span>{activeProject.region}</span>
                    </span>
                  </motion.div>
                </AnimatePresence>

                {/* Crisp Partner Logos Pill (on translucent frosted porcelain so real logo colors pop!) */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`partners-${activeProject.id}`}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-3.5 rounded-full border border-white/50 bg-white/90 px-4 py-1.5 shadow-[0_10px_28px_-10px_rgba(0,0,0,0.4)] backdrop-blur-md"
                  >
                    {activeProject.partnerLogos.map((partner) => (
                      <img
                        key={partner.name}
                        src={partner.src}
                        alt={partner.name}
                        className="h-3.5 w-auto max-w-[68px] object-contain opacity-90 xl:h-4"
                      />
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Overlay Row: Concise Editorial Title (Left) + Metrics & CTA (Right) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`bottom-${activeProject.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-end justify-between gap-8"
                >
                  {/* Left: Editorial Copy (Minimal, airy, effortless contrast) */}
                  <div className="max-w-xl">
                    <div className="mb-2.5 flex items-center gap-3">
                      {activeProject.clientLogo && (
                        <span className="inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 shadow-sm">
                          <img
                            src={activeProject.clientLogo}
                            alt={activeProject.sector}
                            className="h-3.5 w-auto object-contain"
                          />
                        </span>
                      )}
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/75">
                        {activeProject.sector}
                      </span>
                    </div>

                    <h3 className="font-display text-[1.9rem] font-light leading-[1.1] tracking-[-0.03em] text-white xl:text-[2.45rem]">
                      {activeProject.titlePlain}
                      <span
                        className="font-serif italic font-normal"
                        style={{ color: activeProject.accentHex }}
                      >
                        {activeProject.titleItalic}
                      </span>
                    </h3>

                    <p className="mt-3 max-w-lg text-[14px] font-light leading-relaxed text-white/80 xl:text-[15px]">
                      {activeProject.summary}
                    </p>
                  </div>

                  {/* Right: Architectural Tabular Metrics + High-Contrast Capsule CTA */}
                  <div className="flex shrink-0 flex-col items-end gap-5">
                    <div className="flex items-center gap-6">
                      {activeProject.metrics.map((m, i) => (
                        <React.Fragment key={m.label}>
                          {i > 0 && (
                            <span
                              aria-hidden="true"
                              className="h-8 w-px bg-white/20"
                            />
                          )}
                          <div className="text-right">
                            <span className="block font-display text-2xl font-light tracking-[-0.03em] text-white xl:text-[1.75rem]">
                              {m.value}
                            </span>
                            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                              {m.label}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectProject(
                          `Blueprint ${activeProject.tabLabel} (${activeProject.sector})`
                        )
                      }
                      className="group inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-5 pr-2 text-[13px] font-medium text-[#070B14] shadow-[0_14px_36px_-10px_rgba(0,0,0,0.45)] transition-all duration-300 hover:bg-[#0057E1] hover:text-white hover:shadow-[0_16px_40px_-10px_rgba(0,87,225,0.6)]"
                    >
                      <span>Cotizar arquitectura</span>
                      <span className="flex size-7 items-center justify-center rounded-full bg-[#070B14] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#0057E1]">
                        <ArrowUpRight className="size-3.5" />
                      </span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* 3. BOTTOM 4-COLUMN ARCHITECTURAL FILMSTRIP SELECTOR */}
          <div className="grid shrink-0 grid-cols-4 gap-3 pt-0.5">
            {DEPLOYED_PROJECTS.map((proj, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => jumpToProject(idx)}
                  className={cn(
                    'group relative flex items-center gap-3 overflow-hidden rounded-2xl border p-2 text-left transition-all duration-300 focus:outline-none',
                    isCurrent
                      ? 'border-[#0057E1]/35 bg-white shadow-[0_14px_34px_-16px_rgba(0,87,225,0.22)]'
                      : 'border-slate-200/75 bg-white/55 hover:border-slate-300 hover:bg-white/95'
                  )}
                >
                  {/* Animated Top Progress Hairline */}
                  {isCurrent && (
                    <motion.span
                      layoutId="activeProjectFilmstripLine"
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 30,
                      }}
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#0057E1]"
                    />
                  )}

                  {/* Miniature Real Photo Thumbnail */}
                  <div className="relative h-11 w-[68px] shrink-0 overflow-hidden rounded-xl bg-[#070B14]">
                    <img
                      src={proj.imageSrc}
                      alt={proj.tabLabel}
                      className={cn(
                        'h-full w-full object-cover transition-all duration-500',
                        isCurrent
                          ? 'scale-105 opacity-100'
                          : 'opacity-65 grayscale-[35%] group-hover:scale-105 group-hover:opacity-95 group-hover:grayscale-0'
                      )}
                      draggable={false}
                    />
                  </div>

                  {/* Single-line Crisp Title */}
                  <div className="min-w-0 flex-1 pr-1">
                    <span
                      className={cn(
                        'block font-mono text-[9.5px] font-semibold tracking-[0.14em] transition-colors',
                        isCurrent ? 'text-[#0057E1]' : 'text-slate-400'
                      )}
                    >
                      {proj.index}
                    </span>
                    <span
                      className={cn(
                        'block truncate text-[13px] font-medium tracking-[-0.01em] transition-colors',
                        isCurrent
                          ? 'text-[#070B14]'
                          : 'text-slate-500 group-hover:text-[#070B14]'
                      )}
                    >
                      {proj.tabLabel}
                    </span>
                    <span className="hidden truncate font-mono text-[9px] text-slate-400 xl:block">
                      {proj.region}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & TABLET (< lg): CLEAN FULL-BLEED VISUAL GALLERY CARDS
         ===================================================================== */}
      <div className="px-6 py-20 sm:px-10 lg:hidden">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#0057E1]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
              Proyectos en Producción
            </span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-4xl">
            Ingeniería probada en{' '}
            <span className="font-serif italic font-normal text-[#0057E1]">
              operaciones reales.
            </span>
          </h2>

          <div className="mt-8 space-y-6">
            {DEPLOYED_PROJECTS.map((proj) => (
              <motion.article
                key={proj.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8%' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#070B14] p-6 shadow-[0_24px_60px_-24px_rgba(7,11,20,0.35)] sm:min-h-[460px] sm:p-8"
              >
                <img
                  src={proj.imageSrc}
                  alt={proj.imageAlt}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/95 via-[#050914]/45 to-[#050914]/20"
                />

                {/* Top Meta Row */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#070B14]/45 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    <span
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: proj.accentHex }}
                    />
                    {proj.index} · {proj.tabLabel}
                  </span>

                  <div className="flex items-center gap-2.5 rounded-full bg-white/90 px-3 py-1 backdrop-blur-md">
                    {proj.partnerLogos.slice(0, 2).map((partner) => (
                      <img
                        key={partner.name}
                        src={partner.src}
                        alt={partner.name}
                        className="h-3 w-auto max-w-[56px] object-contain"
                      />
                    ))}
                  </div>
                </div>

                {/* Bottom Content Block */}
                <div className="relative z-10 mt-auto pt-24">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                    {proj.sector} · {proj.region}
                  </span>

                  <h3 className="mt-1.5 font-display text-2xl font-light leading-[1.12] tracking-[-0.025em] text-white sm:text-3xl">
                    {proj.titlePlain}
                    <span
                      className="font-serif italic font-normal"
                      style={{ color: proj.accentHex }}
                    >
                      {proj.titleItalic}
                    </span>
                  </h3>

                  <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-white/80">
                    {proj.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/15 pt-4">
                    <div className="flex items-center gap-4">
                      {proj.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <span className="block font-display text-lg font-light text-white">
                            {m.value}
                          </span>
                          <span className="block font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/60">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectProject(`Blueprint ${proj.tabLabel} (${proj.sector})`)
                      }
                      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white py-2 pl-4 pr-2 text-xs font-medium text-[#070B14]"
                    >
                      <span>Cotizar</span>
                      <span className="flex size-6 items-center justify-center rounded-full bg-[#070B14] text-white">
                        <ArrowUpRight className="size-3" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
