import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { ArrowUpRight, Check, Clock, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RouterLink } from '@/lib/router';
import {
  SERVICES_LIST,
  servicePath,
  type ServiceDetailSpec,
} from '@/data/servicesData';
import {
  CapabilityLiveStage,
  CapabilitySimulationCanvas,
} from '@/components/services/CapabilityLiveStage';
import { ServiceBeamDiagram } from '@/components/services/ServiceBeamDiagram';
import { ServiceFaqSplit } from '@/components/services/ServiceFaqSplit';

interface ServiceDetailPageProps {
  service: ServiceDetailSpec;
  onOpenContact: (topic?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onOpenContact,
}) => {
  const stickyCapRef = useRef<HTMLElement>(null);
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [scrollDir, setScrollDir] = useState<1 | -1>(1);
  const [opsMode, setOpsMode] = useState<'onboarding' | 'sla'>('onboarding');

  React.useEffect(() => {
    setActiveCapIdx(0);
    setScrollDir(1);
    setOpsMode('onboarding');
  }, [service.slug]);

  const { scrollYProgress } = useScroll({
    target: stickyCapRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const count = service.capabilities.length;
    const clamped = Math.max(0, Math.min(0.999, (v - 0.04) / 0.92));
    const idx = Math.min(count - 1, Math.max(0, Math.floor(clamped * count)));
    if (idx !== activeCapIdx) {
      setScrollDir(idx > activeCapIdx ? 1 : -1);
      setActiveCapIdx(idx);
    }
  });

  const jumpToCapability = (targetIdx: number) => {
    const count = service.capabilities.length;
    const safeIdx = Math.max(0, Math.min(count - 1, targetIdx));
    setScrollDir(safeIdx >= activeCapIdx ? 1 : -1);
    setActiveCapIdx(safeIdx);

    if (
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024 &&
      stickyCapRef.current
    ) {
      const rect = stickyCapRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = stickyCapRef.current.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const targetProgress = 0.05 + ((safeIdx + 0.4) / count) * 0.9;
        window.scrollTo({
          top: sectionTop + targetProgress * scrollable,
          behavior: 'smooth',
        });
      }
    }
  };

  const activeCapability =
    service.capabilities[activeCapIdx] ?? service.capabilities[0];
  const siblingServices = SERVICES_LIST.filter((s) => s.slug !== service.slug);

  return (
    <div className="bg-[#FAFBFD] text-[#070B14]">
      {/* =====================================================================
          SECTION 01: FULL-BLEED ATMOSPHERIC SERVICE HERO
         ===================================================================== */}
      <section className="relative px-4 pb-10 pt-24 sm:px-8 sm:pt-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative flex min-h-[540px] flex-col justify-between overflow-hidden rounded-[32px] bg-[#070B14] p-7 shadow-[0_36px_90px_-30px_rgba(7,11,20,0.42)] sm:min-h-[600px] sm:p-10 lg:p-12">
            {/* Unique Full-Bleed Generated Architectural Photograph */}
            <motion.img
              key={service.slug}
              src={service.heroImage}
              alt={service.heroImageAlt}
              initial={{ opacity: 0.4, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/90 via-[#050914]/35 to-[#050914]/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(5,9,20,0.85)_0%,transparent_65%)]"
            />

            {/* Top Breadcrumb + Sibling Service Switcher */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#070B14]/45 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md">
                <RouterLink to="/" className="transition-colors hover:text-white">
                  Inicio
                </RouterLink>
                <span className="text-white/40">/</span>
                <RouterLink
                  to="/servicios"
                  className="transition-colors hover:text-white"
                >
                  Servicios
                </RouterLink>
                <span className="text-white/40">/</span>
                <span style={{ color: service.accentHex }}>
                  {service.shortName}
                </span>
              </div>

              <div className="hidden items-center gap-1 rounded-full border border-white/20 bg-[#070B14]/45 p-1 backdrop-blur-md md:flex">
                {SERVICES_LIST.map((item) => {
                  const current = item.slug === service.slug;
                  return (
                    <RouterLink
                      key={item.slug}
                      to={`/servicios/${item.slug}`}
                      className={cn(
                        'rounded-full px-3.5 py-1.5 text-xs transition-all',
                        current
                          ? 'bg-white font-medium text-[#070B14]'
                          : 'font-light text-white/75 hover:text-white'
                      )}
                    >
                      {item.index} · {item.shortName}
                    </RouterLink>
                  );
                })}
              </div>
            </div>

            {/* Bottom Headline & Key Metrics */}
            <div className="relative z-10 mt-auto flex flex-col justify-between gap-8 pt-24 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.28em]"
                  style={{ color: service.accentHex }}
                >
                  {service.eyebrow}
                </span>

                <h1 className="mt-3 font-display text-4xl font-light leading-[1.04] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.7rem]">
                  {service.heroTitlePlain}
                  <span
                    className="font-serif italic font-normal"
                    style={{ color: service.accentHex }}
                  >
                    {service.heroTitleItalic}
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-[15px] font-light leading-[1.65] text-white/80">
                  {service.heroSubtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenContact(service.navLabel)}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-5 pr-2 text-[13px] font-medium text-[#070B14] transition-all duration-300 hover:bg-[#0057E1] hover:text-white"
                  >
                    <span>Solicitar arquitectura</span>
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#070B14] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#0057E1]">
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </button>

                  <a
                    href="#capacidades"
                    className="rounded-full border border-white/25 bg-[#070B14]/35 px-5 py-2.5 text-[13px] font-light text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/15"
                  >
                    Explorar capacidades
                  </a>
                </div>
              </div>

              {/* Clean Tabular Metrics */}
              <div className="grid grid-cols-2 gap-x-7 gap-y-4 border-t border-white/15 pt-5 sm:grid-cols-4 lg:flex lg:shrink-0 lg:items-center lg:gap-6 lg:border-t-0 lg:pt-0">
                {service.heroMetrics.map((m, i) => (
                  <React.Fragment key={m.label}>
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden h-9 w-px bg-white/20 lg:block"
                      />
                    )}
                    <div className="lg:text-right">
                      <span className="block font-display text-2xl font-light tracking-[-0.03em] text-white sm:text-[1.75rem]">
                        {m.value}
                      </span>
                      <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                        {m.label}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: PINNED STICKY SCROLL CAPABILITIES (Cards Appear & Disappear 1-by-1!)
         ===================================================================== */}
      <section
        id="capacidades"
        ref={stickyCapRef}
        className={cn(
          'relative bg-[#FAFBFD]',
          service.capabilities.length >= 6 ? 'lg:h-[440vh]' : 'lg:h-[375vh]'
        )}
      >
        {/* DESKTOP (lg+): Pinned 100svh Synchronized Stage — 1 Live Animation + 1 Morphing Card at a Time */}
        <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden">
          <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-10 pb-6 pt-[78px] xl:px-12">
            {/* Compact Header + Horizontal Step Selector */}
            <div className="flex items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-[#0057E1]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                    Capacidades Incluidas · {service.code}
                  </span>
                </div>
                <h2 className="mt-2.5 font-display text-4xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] xl:text-[2.65rem]">
                  Qué incluye nuestra operación{' '}
                  <span className="font-serif italic font-normal text-[#0057E1]">
                    {service.shortName}.
                  </span>
                </h2>
              </div>

              {/* Clickable Step Index Rail */}
              <div className="flex items-center gap-1.5 rounded-full border border-slate-200/85 bg-white p-1 shadow-sm">
                {service.capabilities.map((cap, idx) => {
                  const current = idx === activeCapIdx;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => jumpToCapability(idx)}
                      className={cn(
                        'rounded-full px-3 py-1 font-mono text-[10px] transition-all',
                        current
                          ? 'bg-[#070B14] font-semibold text-white'
                          : 'text-slate-400 hover:text-[#070B14]'
                      )}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Synchronized 1-to-1 Pair: Left Simulation Console + Right Appearing/Disappearing Card */}
            <div className="mt-8 grid grid-cols-12 items-center gap-10 xl:gap-12">
              {/* Left (5 cols): Live Obsidian-Sapphire Capability Simulator */}
              <div className="col-span-5">
                <CapabilityLiveStage
                  capabilities={service.capabilities}
                  activeIndex={activeCapIdx}
                  onSelectIndex={(idx) => jumpToCapability(idx)}
                />
              </div>

              {/* Right (7 cols): Single Spotlight Capability Card Appearing & Disappearing with Scroll */}
              <div className="relative col-span-7 flex min-h-[420px] items-center">
                {/* Vertical Progress Thread along Left Edge of Card Stage */}
                <div
                  aria-hidden="true"
                  className="mr-6 flex flex-col items-center gap-2"
                >
                  {service.capabilities.map((cap, idx) => (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => jumpToCapability(idx)}
                      aria-label={`Ir a ${cap.name}`}
                      className={cn(
                        'w-1 rounded-full transition-all duration-300',
                        idx === activeCapIdx
                          ? 'h-10 bg-[#0057E1]'
                          : idx < activeCapIdx
                            ? 'h-3 bg-[#0057E1]/35'
                            : 'h-3 bg-slate-200 hover:bg-slate-300'
                      )}
                    />
                  ))}
                </div>

                <div className="relative flex-1">
                  <AnimatePresence mode="wait" custom={scrollDir}>
                    <motion.article
                      key={activeCapability.id}
                      custom={scrollDir}
                      initial={{
                        opacity: 0,
                        y: scrollDir > 0 ? 44 : -44,
                        scale: 0.97,
                        filter: 'blur(4px)',
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        filter: 'blur(0px)',
                      }}
                      exit={{
                        opacity: 0,
                        y: scrollDir > 0 ? -44 : 44,
                        scale: 0.97,
                        filter: 'blur(4px)',
                      }}
                      transition={{
                        duration: 0.34,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="w-full rounded-[30px] border border-[#0057E1]/30 bg-white p-8 shadow-[0_28px_70px_-26px_rgba(0,87,225,0.16)] xl:p-10"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="flex size-8 items-center justify-center rounded-full bg-[#EBF3FF] font-mono text-xs font-semibold text-[#0057E1]">
                            0{activeCapIdx + 1}
                          </span>
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-400">
                            {activeCapability.shortTag}
                          </span>
                        </div>

                        <span className="rounded-full bg-[#FAFBFD] px-3.5 py-1 font-mono text-[10px] font-semibold text-[#0057E1] ring-1 ring-slate-200/80">
                          Cobertura {activeCapability.coverage}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-light tracking-[-0.025em] text-[#070B14] xl:text-[2rem]">
                        {activeCapability.name}
                      </h3>

                      <p className="mt-3 text-[15px] font-light leading-[1.68] text-slate-500">
                        {activeCapability.summary}
                      </p>

                      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6">
                        {activeCapability.bullets.map((b) => (
                          <div
                            key={b}
                            className="flex items-start gap-2.5 text-[13.5px] font-light text-slate-600"
                          >
                            <Check className="mt-0.5 size-4 shrink-0 text-[#0057E1]" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4">
                        <RouterLink
                          to={servicePath(service.slug, activeCapability.id)}
                          aria-label={`Ver servicio: ${activeCapability.name}`}
                          className="inline-flex items-center gap-2 rounded-full bg-[#070B14] px-4 py-2 text-xs font-medium text-white hover:bg-[#0057E1]"
                        >
                          Ver servicio <ArrowUpRight className="size-4" />
                        </RouterLink>

                        <button
                          type="button"
                          onClick={() => onOpenContact(activeCapability.name)}
                          className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#0057E1] hover:underline"
                        >
                          <span>Cotizar este módulo</span>
                          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </motion.article>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET (< lg): Each Card Paired 1:1 With Its Own Live Simulation */}
        <div className="mx-auto max-w-3xl px-6 py-20 sm:px-10 lg:hidden">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#0057E1]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
              Capacidades Incluidas · {service.code}
            </span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-4xl">
            Qué incluye nuestra operación{' '}
            <span className="font-serif italic font-normal text-[#0057E1]">
              {service.shortName}.
            </span>
          </h2>

          <div className="mt-10 space-y-8">
            {service.capabilities.map((cap, idx) => (
              <motion.article
                key={cap.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-[28px] border border-slate-200/90 bg-white p-5 shadow-[0_20px_50px_-24px_rgba(7,11,20,0.1)] sm:p-7"
              >
                {/* Dedicated Live Obsidian Simulation Header Inside Every Mobile Card */}
                <div className="mb-5 h-[195px] overflow-hidden rounded-2xl bg-[#070B14] p-4 text-white">
                  <CapabilitySimulationCanvas capId={cap.id} />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0057E1]">
                    0{idx + 1} · {cap.shortTag}
                  </span>
                  <span className="rounded-full bg-[#FAFBFD] px-2.5 py-0.5 font-mono text-[9.5px] text-slate-500 ring-1 ring-slate-200/80">
                    {cap.coverage}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-light tracking-[-0.025em] text-[#070B14]">
                  <RouterLink to={servicePath(service.slug, cap.id)}>{cap.name}</RouterLink>
                </h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-slate-500">
                  {cap.summary}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-100 pt-4 sm:grid-cols-2">
                  {cap.bullets.map((b) => (
                    <div
                      key={b}
                      className="flex items-start gap-2 text-[13px] font-light text-slate-600"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-[#0057E1]" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
                <RouterLink
                  to={servicePath(service.slug, cap.id)}
                  aria-label={`Ver servicio: ${cap.name}`}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#070B14] px-5 py-3 text-sm text-white hover:bg-[#0057E1]"
                >
                  Ver servicio <ArrowUpRight className="size-4" />
                </RouterLink>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: SERVICE-SPECIFIC LIVE ANIMATED BEAM FLOW
         ===================================================================== */}
      <section className="relative bg-[#FAFBFD] py-20 lg:py-24">
        <div className="mx-auto mb-16 h-px max-w-7xl bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />

        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#0057E1]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                Flujo de Arquitectura en Vivo
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-5xl">
              Cómo operan las capas{' '}
              <span className="font-serif italic font-normal text-[#0057E1]">
                en conjunto.
              </span>
            </h2>
          </div>

          <ServiceBeamDiagram
            badge={service.beamSpec.badge}
            hubTitle={service.beamSpec.hubTitle}
            hubSubtitle={service.beamSpec.hubSubtitle}
            leftNodes={service.beamSpec.leftNodes}
            rightNodes={service.beamSpec.rightNodes}
            footerCaption={service.beamSpec.footerCaption}
            accentHex={service.accentHex}
          />
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: FULL-BLEED USE CASES / SCENARIOS GALLERY
         ===================================================================== */}
      <section className="relative bg-[#FAFBFD] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#0057E1]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                  Escenarios Reales
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-5xl">
                Diseñado para tu{' '}
                <span className="font-serif italic font-normal text-[#0057E1]">
                  realidad operativa.
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenContact(`Escenario ${service.navLabel}`)}
              className="group inline-flex shrink-0 items-center gap-2 text-[13px] font-medium text-[#070B14] transition-colors hover:text-[#0057E1]"
            >
              <span>Evaluar mi caso</span>
              <ArrowUpRight className="size-4 text-[#0057E1] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {service.useCases.map((uc) => (
              <motion.article
                key={uc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8%' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#070B14] p-7 shadow-[0_28px_70px_-28px_rgba(7,11,20,0.38)] sm:min-h-[420px] sm:p-9"
              >
                <img
                  src={uc.imageSrc}
                  alt={uc.imageAlt}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/95 via-[#050914]/45 to-[#050914]/15"
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/20 bg-[#070B14]/45 px-3.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
                    {uc.tag}
                  </span>
                </div>

                <div className="relative z-10 mt-auto pt-24">
                  <h3 className="font-display text-2xl font-light leading-tight tracking-[-0.025em] text-white sm:text-3xl">
                    {uc.title}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-[14px] font-light leading-relaxed text-white/80">
                    {uc.description}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 font-mono text-[10px] font-semibold text-[#070B14]">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: '#0057E1' }}
                    />
                    <span>{uc.outcome}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: INTERACTIVE ONBOARDING & SLA MATRIX + PARTNER ECOSYSTEM
         ===================================================================== */}
      <section className="relative bg-[#FAFBFD] py-20 lg:py-24">
        <div className="mx-auto mb-16 h-px max-w-7xl bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />

        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#0057E1]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                  Operación &amp; Compromisos
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-5xl">
                Puesta en marcha{' '}
                <span className="font-serif italic font-normal text-[#0057E1]">
                  sin sorpresas.
                </span>
              </h2>
            </div>

            {/* Interactive Toggle: Onboarding vs SLA */}
            <div className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setOpsMode('onboarding')}
                className={cn(
                  'relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-colors',
                  opsMode === 'onboarding'
                    ? 'font-medium text-white'
                    : 'text-slate-500 hover:text-[#070B14]'
                )}
              >
                {opsMode === 'onboarding' && (
                  <motion.span
                    layoutId="opsTogglePill"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#070B14]"
                  />
                )}
                <Layers className="relative z-10 size-3.5" />
                <span className="relative z-10">Despliegue</span>
              </button>

              <button
                type="button"
                onClick={() => setOpsMode('sla')}
                className={cn(
                  'relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-colors',
                  opsMode === 'sla'
                    ? 'font-medium text-white'
                    : 'text-slate-500 hover:text-[#070B14]'
                )}
              >
                {opsMode === 'sla' && (
                  <motion.span
                    layoutId="opsTogglePill"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#0057E1]"
                  />
                )}
                <Clock className="relative z-10 size-3.5" />
                <span className="relative z-10">Niveles SLA</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {opsMode === 'onboarding' ? (
              <motion.div
                key="onboarding-grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {service.onboarding.map((phase) => (
                  <div
                    key={phase.step}
                    className="rounded-3xl border border-slate-200/85 bg-white p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#0057E1]">
                        {phase.step}
                      </span>
                      <span className="rounded-full bg-[#FAFBFD] px-2.5 py-0.5 font-mono text-[9.5px] text-slate-500 ring-1 ring-slate-200/80">
                        {phase.window}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-medium tracking-[-0.015em] text-[#070B14]">
                      {phase.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] font-light leading-relaxed text-slate-500">
                      {phase.detail}
                    </p>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="sla-grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3"
              >
                {service.slaTiers.map((tier, idx) => (
                  <div
                    key={tier.level}
                    className={cn(
                      'rounded-3xl border p-7',
                      idx === 0
                        ? 'border-[#0057E1]/35 bg-white shadow-[0_20px_50px_-24px_rgba(0,87,225,0.18)]'
                        : 'border-slate-200/85 bg-white'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          'rounded-full px-3 py-1 font-mono text-xs font-semibold',
                          idx === 0
                            ? 'bg-[#070B14] text-white'
                            : 'bg-[#EBF3FF] text-[#0057E1]'
                        )}
                      >
                        {tier.level}
                      </span>
                      <span className="font-display text-2xl font-light text-[#0057E1]">
                        {tier.response}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-medium text-[#070B14]">
                      {tier.label}
                    </h3>
                    <p className="mt-2 text-[13.5px] font-light leading-relaxed text-slate-500">
                      {tier.scope}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Certified Partner Logos Bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-slate-200/80 bg-white px-7 py-6 sm:flex-row">
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
              Tecnologías integradas
            </span>
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-10">
              {service.partners.map((p) => (
                <img
                  key={p.name}
                  src={p.logo}
                  alt={p.name}
                  className="h-7 w-auto max-w-[120px] object-contain opacity-75 grayscale transition-all hover:opacity-100 hover:grayscale-0"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06: EXECUTIVE SPLIT FAQ + CROSS-ECOSYSTEM PORTAL CARDS
         ===================================================================== */}
      <ServiceFaqSplit
        titlePlain={`Dudas frecuentes sobre `}
        titleItalic={`${service.shortName}.`}
        items={service.faqs}
        onAskQuestion={onOpenContact}
        contextLabel={service.navLabel}
      />

      {/* Cross-Navigation to the 2 Sibling Services */}
      <section className="relative bg-[#FAFBFD] pb-16 pt-6">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="mb-7 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-400">
              Completá tu arquitectura
            </span>
            <RouterLink
              to="/servicios"
              className="text-xs font-medium text-[#0057E1] hover:underline"
            >
              Ver todos los servicios →
            </RouterLink>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {siblingServices.map((other) => (
              <RouterLink
                key={other.slug}
                to={`/servicios/${other.slug}`}
                className="group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#070B14] p-7 shadow-[0_24px_60px_-28px_rgba(7,11,20,0.35)]"
              >
                <img
                  src={other.heroImage}
                  alt={other.heroImageAlt}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/90 via-[#050914]/45 to-[#050914]/20" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                    {other.code}
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-full bg-white text-[#070B14] transition-transform duration-300 group-hover:rotate-45 group-hover:bg-[#0057E1] group-hover:text-white">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>

                <div className="relative z-10 mt-auto pt-12">
                  <h3 className="font-display text-2xl font-light text-white">
                    {other.navLabel}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs font-light text-white/75">
                    {other.overviewSummary}
                  </p>
                </div>
              </RouterLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
