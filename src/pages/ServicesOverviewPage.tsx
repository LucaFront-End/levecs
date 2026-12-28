import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RouterLink } from '@/lib/router';
import {
  ALL_SERVICE_MODULES,
  servicePath,
  SERVICES_LIST,
  SERVICES_OVERVIEW_FAQS,
  SERVICES_OVERVIEW_HERO,
  type ServiceSlug,
} from '@/data/servicesData';
import { ServiceBeamDiagram } from '@/components/services/ServiceBeamDiagram';
import { ServiceFaqSplit } from '@/components/services/ServiceFaqSplit';

interface ServicesOverviewPageProps {
  onOpenContact: (topic?: string) => void;
}

const ADOPTION_TIERS = [
  {
    id: 'modular',
    code: 'MODELO 01',
    name: 'Enfoque Modular',
    badge: 'Puntual',
    summary:
      'Inicia resolviendo una prioridad concreta (ej. FWaaS, BaaS inmutable o póliza LAN/WiFi 8×5).',
    highlights: [
      'Integración directa sobre tu infraestructura actual',
      'Plataforma formal de tickets desde el día uno',
      'Escalamiento sin migraciones forzadas',
    ],
    topic: 'Enfoque Modular LEVECS',
    featured: false,
  },
  {
    id: 'managed-247',
    code: 'MODELO 02',
    name: 'Operación 24×7',
    badge: 'Más elegido',
    summary:
      'Vigilancia continua CyberSOC o NOC 24×7 con respuesta experta, SLA estricto y optimización constante.',
    highlights: [
      'Monitoreo, correlación y contención activa 365 días',
      'Sin costo fijo de reclutar un equipo interno 24×7',
      'Reportes ejecutivos claros de postura y disponibilidad',
    ],
    topic: 'Operación Gestionada 24×7',
    featured: true,
  },
  {
    id: 'ecosystem-360',
    code: 'MODELO 03',
    name: 'Ecosistema 360°',
    badge: 'Integral',
    summary:
      'Un solo aliado estratégico para ciberseguridad, LV-CLOUD/AWS/Azure, respaldos, redes y soporte.',
    highlights: [
      'Arquitectura unificada sin silos entre proveedores',
      'Trazabilidad total de extremo a extremo',
      'Acompañamiento arquitectónico como parte de tu equipo',
    ],
    topic: 'Ecosistema Integral 360°',
    featured: false,
  },
];

export const ServicesOverviewPage: React.FC<ServicesOverviewPageProps> = ({
  onOpenContact,
}) => {
  const stickyRef = useRef<HTMLElement>(null);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [filterSlug, setFilterSlug] = useState<'all' | ServiceSlug>('all');

  const { scrollYProgress } = useScroll({
    target: stickyRef,
    offset: ['start start', 'end end'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = v < 0.34 ? 0 : v < 0.68 ? 1 : 2;
    if (next !== activePillarIdx) {
      setActivePillarIdx(next);
    }
  });

  const activePillar = SERVICES_LIST[activePillarIdx] ?? SERVICES_LIST[0];

  const filteredModules =
    filterSlug === 'all'
      ? ALL_SERVICE_MODULES
      : ALL_SERVICE_MODULES.filter((m) => m.pillarSlug === filterSlug);

  return (
    <div className="bg-[#FAFBFD] text-[#070B14]">
      {/* =====================================================================
          SECTION 01: FULL-BLEED ARCHITECTURAL HERO (3 Monoliths over Water)
         ===================================================================== */}
      <section className="relative px-4 pb-10 pt-24 sm:px-8 sm:pt-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative flex min-h-[540px] flex-col justify-between overflow-hidden rounded-[32px] bg-[#070B14] p-7 shadow-[0_36px_90px_-30px_rgba(7,11,20,0.4)] sm:min-h-[600px] sm:p-10 lg:p-12">
            {/* Full-Bleed Architectural Photograph */}
            <motion.img
              src={SERVICES_OVERVIEW_HERO.image}
              alt={SERVICES_OVERVIEW_HERO.imageAlt}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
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

            {/* Top Breadcrumb & Quick Service Switcher */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#070B14]/45 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85 backdrop-blur-md">
                <RouterLink to="/" className="transition-colors hover:text-white">
                  Inicio
                </RouterLink>
                <span className="text-white/40">/</span>
                <span className="text-[#60A5FA]">Servicios</span>
              </div>

              <div className="hidden flex-wrap items-center gap-1.5 rounded-full border border-white/20 bg-[#070B14]/40 p-1 backdrop-blur-md md:flex">
                {SERVICES_LIST.map((srv) => (
                  <RouterLink
                    key={srv.slug}
                    to={`/servicios/${srv.slug}`}
                    className="rounded-full px-3.5 py-1.5 text-xs font-light text-white/80 transition-all hover:bg-white hover:text-[#070B14]"
                  >
                    {srv.index} · {srv.shortName}
                  </RouterLink>
                ))}
              </div>
            </div>

            {/* Bottom Editorial Headline + Metrics Strip */}
            <div className="relative z-10 mt-auto flex flex-col justify-between gap-8 pt-24 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#93C5FD]">
                  {SERVICES_OVERVIEW_HERO.eyebrow}
                </span>
                <h1 className="mt-3 font-display text-4xl font-light leading-[1.04] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.75rem]">
                  {SERVICES_OVERVIEW_HERO.titlePlain}
                  <span className="font-serif italic font-normal text-[#60A5FA]">
                    {SERVICES_OVERVIEW_HERO.titleItalic}
                  </span>
                </h1>
                <p className="mt-4 max-w-xl text-[15px] font-light leading-[1.65] text-white/80">
                  {SERVICES_OVERVIEW_HERO.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenContact('Arquitectura Integral de Servicios')}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-5 pr-2 text-[13px] font-medium text-[#070B14] transition-all duration-300 hover:bg-[#0057E1] hover:text-white"
                  >
                    <span>Diseñar mi arquitectura</span>
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#070B14] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#0057E1]">
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </button>

                  <a
                    href="#catalogo-servicios"
                    className="rounded-full border border-white/25 bg-[#070B14]/35 px-5 py-2.5 text-[13px] font-light text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/15"
                  >
                    Ver los {ALL_SERVICE_MODULES.length} módulos
                  </a>
                </div>
              </div>

              {/* Clean Tabular Metrics */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-white/15 pt-5 sm:grid-cols-4 lg:flex lg:shrink-0 lg:items-center lg:gap-7 lg:border-t-0 lg:pt-0">
                {SERVICES_OVERVIEW_HERO.metrics.map((m, i) => (
                  <React.Fragment key={m.label}>
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden h-9 w-px bg-white/20 lg:block"
                      />
                    )}
                    <div className="lg:text-right">
                      <span className="block font-display text-2xl font-light tracking-[-0.03em] text-white sm:text-[1.85rem]">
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
          SECTION 02: STICKY SCROLL 3-ECOSYSTEM PHOTOGRAPHIC EXPLORER
         ===================================================================== */}
      <section
        id="ecosistemas-resumen"
        ref={stickyRef}
        className="relative bg-[#FAFBFD] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#0057E1]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                Especialidades Principales
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-5xl">
              Explorá cada ecosistema{' '}
              <span className="font-serif italic font-normal text-[#0057E1]">
                en profundidad.
              </span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Sticky Full-Bleed Visual Frame (Desktop) */}
            <div className="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block">
              <div className="relative h-[520px] overflow-hidden rounded-[28px] bg-[#070B14] shadow-[0_32px_80px_-28px_rgba(7,11,20,0.36)]">
                {SERVICES_LIST.map((srv, idx) => {
                  const isCurrent = idx === activePillarIdx;
                  return (
                    <motion.div
                      key={srv.slug}
                      initial={false}
                      animate={{
                        opacity: isCurrent ? 1 : 0,
                        scale: isCurrent ? 1 : 1.06,
                      }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none absolute inset-[-4%]"
                    >
                      <motion.img
                        src={srv.heroImage}
                        alt={srv.heroImageAlt}
                        style={{ y: parallaxY }}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  );
                })}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/90 via-[#050914]/25 to-transparent"
                />

                <div className="relative z-10 flex h-full flex-col justify-between p-8">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/20 bg-[#070B14]/45 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                      {activePillar.code}
                    </span>
                    <div className="flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 backdrop-blur-md">
                      {activePillar.partners.slice(0, 3).map((p) => (
                        <img
                          key={p.name}
                          src={p.logo}
                          alt={p.name}
                          className="h-3.5 w-auto max-w-[54px] object-contain"
                        />
                      ))}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePillar.slug}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#93C5FD]">
                        {activePillar.navLabel}
                      </p>
                      <h3 className="mt-1.5 font-display text-3xl font-light tracking-[-0.03em] text-white">
                        {activePillar.heroTitlePlain}
                        <span
                          className="font-serif italic"
                          style={{ color: activePillar.accentHex }}
                        >
                          {activePillar.heroTitleItalic}
                        </span>
                      </h3>
                      <RouterLink
                        to={`/servicios/${activePillar.slug}`}
                        className="group mt-5 inline-flex items-center gap-2 rounded-full bg-white py-2 pl-5 pr-2 text-xs font-medium text-[#070B14] transition-all hover:bg-[#0057E1] hover:text-white"
                      >
                        <span>Abrir página del servicio</span>
                        <span className="flex size-6 items-center justify-center rounded-full bg-[#070B14] text-white transition-transform group-hover:rotate-45 group-hover:bg-white group-hover:text-[#0057E1]">
                          <ArrowUpRight className="size-3.5" />
                        </span>
                      </RouterLink>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Right Scrolling Editorial Chapters */}
            <div className="space-y-10 lg:col-span-6 lg:space-y-20 lg:pb-16">
              {SERVICES_LIST.map((srv, idx) => {
                const isActive = activePillarIdx === idx;
                return (
                  <motion.article
                    key={srv.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-12%' }}
                    onViewportEnter={() => setActivePillarIdx(idx)}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className={cn(
                      'rounded-[28px] border bg-white p-6 transition-all duration-500 sm:p-8',
                      isActive
                        ? 'border-[#0057E1]/35 shadow-[0_24px_60px_-24px_rgba(0,87,225,0.16)]'
                        : 'border-slate-200/85 hover:border-slate-300'
                    )}
                  >
                    {/* Mobile Visual Preview */}
                    <div className="relative mb-6 h-52 overflow-hidden rounded-2xl bg-[#070B14] lg:hidden">
                      <img
                        src={srv.heroImage}
                        alt={srv.heroImageAlt}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/75 to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#070B14]/50 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
                        {srv.code}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#0057E1]">
                        {srv.index} · {srv.navLabel}
                      </span>
                      <span className="rounded-full bg-[#FAFBFD] px-2.5 py-1 font-mono text-[9.5px] text-slate-500 ring-1 ring-slate-200/80">
                        {srv.capabilities.length} capacidades
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-light tracking-[-0.025em] text-[#070B14] sm:text-3xl">
                      {srv.heroTitlePlain}
                      <span className="font-serif italic text-[#0057E1]">
                        {srv.heroTitleItalic}
                      </span>
                    </h3>

                    <p className="mt-3 text-sm font-light leading-relaxed text-slate-500 sm:text-[15px]">
                      {srv.overviewSummary}
                    </p>

                    {/* Clean Capabilities Preview Chips */}
                    <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {srv.capabilities.map((cap) => (
                        <RouterLink
                          key={cap.id}
                          to={servicePath(srv.slug, cap.id)}
                          className="group/link flex items-center justify-between gap-2 rounded-xl border border-slate-200/75 bg-[#FAFBFD] px-3.5 py-2.5 transition-colors hover:border-blue-300 hover:bg-blue-50"
                        >
                          <span className="text-xs font-medium text-[#070B14] group-hover/link:text-[#0057E1]">
                            {cap.name}
                          </span>
                          <ArrowUpRight className="size-4 shrink-0 text-[#0057E1]" />
                        </RouterLink>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                      <RouterLink
                        to={`/servicios/${srv.slug}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#070B14] py-2 pl-5 pr-2 text-xs font-medium text-white transition-all hover:bg-[#0057E1]"
                      >
                        <span>Ver detalle de {srv.shortName}</span>
                        <span className="flex size-6 items-center justify-center rounded-full bg-white text-[#070B14] transition-transform group-hover:rotate-45 group-hover:text-[#0057E1]">
                          <ArrowUpRight className="size-3.5" />
                        </span>
                      </RouterLink>

                      <button
                        type="button"
                        onClick={() => onOpenContact(srv.navLabel)}
                        className="text-xs font-normal text-slate-500 transition-colors hover:text-[#0057E1]"
                      >
                        Solicitar diagnóstico →
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: INTERACTIVE SERVICE DIRECTORY & FILTER MATRIX
         ===================================================================== */}
      <section
        id="catalogo-servicios"
        className="relative bg-[#FAFBFD] py-20 lg:py-28"
      >
        <div className="mx-auto mb-16 h-px max-w-7xl bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />

        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#0057E1]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                  Catálogo Modular Completo
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-5xl">
                Cada capacidad,{' '}
                <span className="font-serif italic font-normal text-[#0057E1]">
                  sin ruido.
                </span>
              </h2>
            </div>

            {/* Spring Segmented Filter Pill */}
            <div className="flex flex-wrap items-center gap-1 rounded-full border border-slate-200/90 bg-white p-1 shadow-sm">
              {[
                { key: 'all' as const, label: `Todos (${ALL_SERVICE_MODULES.length})` },
                ...SERVICES_LIST.map((s) => ({
                  key: s.slug,
                  label: `${s.shortName} (${s.capabilities.length})`,
                })),
              ].map((tab) => {
                const active = filterSlug === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilterSlug(tab.key)}
                    className={cn(
                      'relative rounded-full px-3.5 py-1.5 text-xs transition-colors focus:outline-none',
                      active
                        ? 'font-medium text-white'
                        : 'text-slate-500 hover:text-[#070B14]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="servicesFilterActivePill"
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#070B14]"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredModules.map((mod) => (
                <motion.div
                  layout
                  key={`${mod.pillarSlug}-${mod.id}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-white p-6 transition-all duration-300 hover:border-[#0057E1]/35 hover:shadow-[0_20px_50px_-24px_rgba(0,87,225,0.16)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#0057E1]">
                        {mod.code}
                      </span>
                      <span className="rounded-full bg-[#FAFBFD] px-2.5 py-0.5 font-mono text-[9px] text-slate-500 ring-1 ring-slate-200/80">
                        {mod.coverage}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-medium tracking-[-0.02em] text-[#070B14]">
                      {mod.name}
                    </h3>
                    <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.14em] text-slate-400">
                      {mod.shortTag}
                    </span>

                    <p className="mt-3 text-[13.5px] font-light leading-relaxed text-slate-500">
                      {mod.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <RouterLink
                      to={servicePath(mod.pillarSlug, mod.id)}
                      aria-label={`Ver servicio: ${mod.name}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#070B14] transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:text-[#0057E1]"
                    >
                      <span>Ver servicio</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </RouterLink>

                    <button
                      type="button"
                      onClick={() => onOpenContact(mod.name)}
                      className="relative z-10 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500 transition-colors hover:text-[#0057E1]"
                    >
                      Cotizar
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: UNIFIED ANIMATED BEAM INTEGRATION TOPOLOGY
         ===================================================================== */}
      <section className="relative bg-[#FAFBFD] py-20 lg:py-24">
        <div className="mx-auto mb-16 h-px max-w-7xl bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />

        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#0057E1]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                Sin Silos Operativos
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-5xl">
              Tres capas conectadas en{' '}
              <span className="font-serif italic font-normal text-[#0057E1]">
                un solo núcleo.
              </span>
            </h2>
          </div>

          <ServiceBeamDiagram
            badge="INTEGRACIÓN TOTAL · CYBERSOC & NOC 24×7"
            hubTitle="LEVECS Core 360°"
            hubSubtitle="Ciberseguridad · Cloud · Red"
            leftNodes={[
              { label: 'Defensa MSSP', sublabel: 'FW · EDR · NDR · WAF', iconKey: 'shield' },
              { label: 'LV-CLOUD & AWS', sublabel: 'Azure · HCI · BaaS', iconKey: 'cloud' },
              { label: 'Redes & WiFi', sublabel: 'UCaaS · Workplace', iconKey: 'wifi' },
            ]}
            rightNodes={[
              { label: 'CyberSOC 24×7', sublabel: 'Contención MDR', iconKey: 'radar' },
              { label: 'NOC 24×7', sublabel: '99.98% Uptime', iconKey: 'activity' },
              { label: 'Respaldo WORM', sublabel: 'Continuidad total', iconKey: 'database' },
            ]}
            footerCaption="Al unificar los tres ecosistemas con LEVECS, la seguridad habla con la nube y la nube con la red — acelerando cada decisión y reduciendo riesgos."
          />
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: COMMAND SANCTUARY BANNER + ADOPTION MODELS
         ===================================================================== */}
      <section className="relative bg-[#FAFBFD] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          {/* Atmospheric Photo Banner */}
          <div className="relative overflow-hidden rounded-[32px] bg-[#070B14] p-8 shadow-[0_32px_80px_-28px_rgba(7,11,20,0.36)] sm:p-12">
            <img
              src={SERVICES_OVERVIEW_HERO.commandImage}
              alt={SERVICES_OVERVIEW_HERO.commandImageAlt}
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050914]/95 via-[#050914]/75 to-[#050914]/35"
            />

            <div className="relative z-10 max-w-xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#93C5FD]">
                MODELOS DE ADOPCIÓN
              </span>
              <h2 className="mt-3 font-display text-3xl font-light leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
                Empezá modular.{' '}
                <span className="font-serif italic text-[#60A5FA]">
                  Escalá a 360°.
                </span>
              </h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-white/80">
                No exigimos contratos rígidos ni reemplazos forzados: nos adaptamos a
                la madurez actual de tu operación y crecemos junto con tu empresa.
              </p>
            </div>
          </div>

          {/* 3 Clean Adoption Tier Cards */}
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {ADOPTION_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={cn(
                  'flex flex-col justify-between rounded-[28px] border p-7 transition-all duration-300',
                  tier.featured
                    ? 'border-[#0057E1]/40 bg-white shadow-[0_24px_65px_-24px_rgba(0,87,225,0.2)] ring-1 ring-[#0057E1]/15'
                    : 'border-slate-200/85 bg-white hover:border-slate-300'
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                      {tier.code}
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-semibold',
                        tier.featured
                          ? 'bg-[#0057E1] text-white'
                          : 'bg-[#FAFBFD] text-slate-600 ring-1 ring-slate-200/80'
                      )}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-light tracking-[-0.025em] text-[#070B14]">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-slate-500">
                    {tier.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {tier.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-[13px] font-light text-slate-600"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-[#0057E1]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenContact(tier.topic)}
                  className={cn(
                    'mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-medium transition-all',
                    tier.featured
                      ? 'bg-[#070B14] text-white hover:bg-[#0057E1]'
                      : 'border border-slate-200 bg-[#FAFBFD] text-[#070B14] hover:border-[#0057E1]/40 hover:bg-white hover:text-[#0057E1]'
                  )}
                >
                  <span>Consultar este modelo</span>
                  <ArrowUpRight className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06: EXECUTIVE SPLIT FAQ
         ===================================================================== */}
      <ServiceFaqSplit
        titlePlain="Respuestas claras antes de "
        titleItalic="dar el paso."
        items={SERVICES_OVERVIEW_FAQS}
        onAskQuestion={onOpenContact}
        contextLabel="Consulta General de Servicios"
      />
    </div>
  );
};

