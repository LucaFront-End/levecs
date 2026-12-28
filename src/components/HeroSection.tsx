import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PARTNERS } from '../data/levecsContent';
import { RouterLink } from '../lib/router';
import './hero/hero.css';

const HeroKineticSculpture = React.lazy(() =>
  import('./HeroKineticSculpture').then(({ HeroKineticSculpture }) => ({ default: HeroKineticSculpture }))
);

interface HeroSectionProps {
  onOpenContact: () => void;
}

const EXPLODED_STRATA = [
  {
    layerIndex: 0,
    code: '01 · ESTRATO SUPERIOR',
    title: 'Ciberseguridad MSSP 360°',
    detail: 'Monitoreo de amenazas y respuesta a incidentes desde el CyberSOC.',
    to: '/servicios/ciberseguridad-mssp',
  },
  {
    layerIndex: 1,
    code: '02 · NÚCLEO CENTRAL',
    title: 'Levecs Cloud & Hiperconvergencia',
    detail: 'Cargas críticas en nube privada LV-CLOUD, AWS, Azure y clusters HCI.',
    to: '/servicios/cloud-infraestructura',
  },
  {
    layerIndex: 2,
    code: '03 · MALLA BASE',
    title: 'Redes, Conectividad & NOC 24×7',
    detail: 'Trazabilidad óptica y continuidad ininterrumpida de extremo a extremo.',
    to: '/servicios/redes-telecom',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const heroTrackRef = useRef<HTMLElement>(null);
  const visible = useInView(heroTrackRef);
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);
  const [actStage, setActStage] = useState<1 | 2>(1);
  const [stacked, setStacked] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(max-width:1023px) and (min-height:501px), (max-width:539px)');
    const update = () => setStacked(query.matches);
    update();
    query.addEventListener('change',update);
    return () => query.removeEventListener('change',update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroTrackRef,
    offset: ['start start', 'end end'],
  });

  // En vertical la pieza se mantiene arriba, así que se puede presentar
  // cada estrato en cuanto se abre, sin esperar al desplazamiento lateral.
  const exit = stacked ? .27 : .21;
  const enter = stacked ? .27 : .54;
  const shown = stacked ? .44 : .7;
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const nextStage = v >= enter ? 2 : 1;
    if (nextStage !== actStage) setActStage(nextStage);
  });

  const act1Opacity = useTransform(scrollYProgress, [0, exit], [1, 0]);
  const act1Y = useTransform(scrollYProgress, [0, exit], [0, stacked ? -8 : -26]);
  const act1PointerEvents = useTransform(scrollYProgress, (v) =>
    v < exit ? 'auto' : 'none'
  );

  const act2Opacity = useTransform(scrollYProgress, [enter, shown], [0, 1]);
  const act2Y = useTransform(scrollYProgress, [enter, shown], [16, 0]);
  const act2PointerEvents = useTransform(scrollYProgress, (v) =>
    v >= enter ? 'auto' : 'none'
  );

  const cueOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const cueVisibility = useTransform(scrollYProgress, (v) => v < .1 ? 'visible' : 'hidden');
  const openLayers = () => {
    const track = heroTrackRef.current;
    if (!track) return;
    const distance = track.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: window.scrollY + track.getBoundingClientRect().top + distance * .8,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };
  const partnerTrack = [...PARTNERS, ...PARTNERS];

  return (
    <section
      id="inicio"
      ref={heroTrackRef}
      data-active={visible}
      className="relative h-[245vh] bg-[#FAFBFD] text-[#070B14]"
    >
      {/* Sticky Full-Viewport Gallery Stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Soft Pearlescent Sapphire Studio Washes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-6%] top-[14%] h-[50vw] max-h-[600px] w-[50vw] max-w-[600px] rounded-full bg-[radial-gradient(circle,rgba(0,87,225,0.07)_0%,rgba(200,224,254,0.14)_45%,transparent_72%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-10%] left-[4%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,87,225,0.05)_0%,transparent_70%)] blur-3xl"
        />

        {/* Viewport-Aware 3D Architecture */}
        <React.Suspense fallback={null}>
          <HeroKineticSculpture
            scrollProgress={scrollYProgress}
            activeLayer={hoveredLayer}
          />
        </React.Suspense>

        {/* ===================================================================
            ACT 1: Editorial Opening
           =================================================================== */}
        <motion.div
          aria-hidden={actStage !== 1}
          style={{
            opacity: act1Opacity,
            y: act1Y,
            pointerEvents: act1PointerEvents,
          }}
          className="hero-opening absolute inset-0 z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-6 pb-[84px] pt-[44svh] sm:px-10 lg:px-12 lg:pb-0 lg:pt-14"
        >
          <div className="w-full max-w-lg lg:w-[46%] lg:max-w-[500px]">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="h-px w-6 bg-[#0057E1]" />
              <span className="font-mono text-[9px] uppercase tracking-[0.17em] text-slate-500 sm:text-[10px] sm:tracking-[0.26em]">
                Arquitectura de Continuidad · 24/7
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-[clamp(2.25rem,4.5vw,4.6rem)] font-light leading-[1.04] tracking-[-0.04em] text-[#070B14] lg:mt-6"
            >
              Defensa{' '}
              <span className="font-serif italic font-normal tracking-[-0.01em] text-[#0057E1]">
                silenciosa.
              </span>
              <br />
              Operación{' '}
              <span className="font-serif italic font-normal tracking-[-0.01em] text-[#070B14]">
                infinita.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-[25rem] text-sm font-light leading-[1.68] text-slate-500 sm:text-[15px] lg:mt-5"
            >
              Un escudo activo de ciberseguridad 24/7 protegiendo tu núcleo cloud y tu
              red crítica para que nada detenga tu negocio.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="hero-actions mt-6 flex flex-wrap items-center gap-3 sm:gap-5 lg:mt-8"
            >
              <button
                type="button"
                onClick={onOpenContact}
                tabIndex={actStage === 1 ? 0 : -1}
                className="group inline-flex items-center gap-2 rounded-full bg-[#070B14] py-2 pl-4 pr-2 text-xs font-medium text-white shadow-[0_14px_34px_-10px_rgba(7,11,20,0.32)] transition-all duration-500 hover:bg-[#0057E1] hover:shadow-[0_18px_40px_-10px_rgba(0,87,225,0.45)] sm:gap-3 sm:py-2.5 sm:pl-6 sm:pr-2.5 sm:text-[13px]"
              >
                <span>Iniciar conversación</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#070B14] transition-transform duration-500 group-hover:rotate-45 group-hover:text-[#0057E1] sm:h-8 sm:w-8">
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
              </button>

              <a
                href="#ecosistemas"
                tabIndex={actStage === 1 ? 0 : -1}
                className="group relative py-1 text-xs font-normal text-slate-600 transition-colors hover:text-[#070B14] sm:text-[13px]"
              >
                <span>Explorar ecosistemas</span>
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-50 bg-[#0057E1]/50 transition-transform duration-300 group-hover:scale-x-100 group-hover:bg-[#0057E1]" />
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* ===================================================================
            ACT 2: Exploded 3-Strata Breakdown + Integrated Partner Logos Dock
           =================================================================== */}
        <motion.div
          aria-hidden={actStage !== 2}
          style={{
            opacity: act2Opacity,
            y: act2Y,
            pointerEvents: act2PointerEvents,
          }}
          className="hero-layers absolute inset-0 z-10 flex h-full w-full flex-col justify-between pt-[42svh] lg:pt-20"
        >
          {/* Upper/Main Area: Right-aligned 3-Strata Callouts */}
          <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 sm:px-10 lg:px-12">
            <div className="w-full lg:ml-auto lg:w-[48%]">
              <div className="mb-3 sm:mb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#0057E1]">
                  Construyendo tus defensas digitales
                </span>
                <h2 className="mt-1 font-display text-xl font-light tracking-[-0.03em] text-[#070B14] sm:text-2xl lg:text-[1.85rem]">
                  Una arquitectura en{' '}
                  <span className="font-serif italic text-[#0057E1]">tres estratos.</span>
                </h2>
              </div>

              <div className="space-y-2 sm:space-y-2.5">
                {EXPLODED_STRATA.map((stratum) => {
                  const isActive = hoveredLayer === stratum.layerIndex;
                  return (
                    <RouterLink
                      key={stratum.code}
                      to={stratum.to}
                      tabIndex={actStage === 2 ? 0 : -1}
                      onMouseEnter={() => setHoveredLayer(stratum.layerIndex)}
                      onMouseLeave={() => setHoveredLayer(null)}
                      onFocus={() => setHoveredLayer(stratum.layerIndex)}
                      onBlur={() => setHoveredLayer(null)}
                      className="group flex items-center gap-3.5"
                    >
                      <div className="hidden items-center lg:flex">
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'scale-125 bg-[#0057E1] shadow-[0_0_10px_#0057E1]'
                              : 'bg-slate-300 group-hover:bg-[#0057E1]'
                          }`}
                        />
                        <span
                          className={`h-px transition-all duration-300 ${
                            isActive
                              ? 'w-9 bg-[#0057E1]'
                              : 'w-6 bg-slate-300 group-hover:w-9 group-hover:bg-[#0057E1]'
                          }`}
                        />
                      </div>

                      <div
                        className={`flex-1 rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-5 sm:py-3 ${
                          isActive
                            ? 'border-[#0057E1]/45 bg-white shadow-[0_14px_34px_-14px_rgba(0,87,225,0.18)]'
                            : 'border-slate-200/80 bg-white/80 hover:border-[#0057E1]/35 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#0057E1]">
                            {stratum.code}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0057E1]" />
                        </div>
                        <p className="mt-0.5 font-display text-sm font-medium tracking-[-0.015em] text-[#070B14] sm:text-[15.5px]">
                          {stratum.title}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-xs font-light text-slate-500 sm:line-clamp-none">
                          {stratum.detail}
                        </p>
                      </div>
                    </RouterLink>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Integrated Partner Logos Horizon Dock (Part of the 3-Strata Stage!) */}
          <div className="hero-partners mx-auto w-full max-w-7xl px-6 pb-5 pt-2 sm:px-10 sm:pb-7 lg:px-12">
            <div className="flex flex-col items-center gap-4 border-t border-slate-200/80 pt-4 sm:flex-row sm:gap-10 sm:pt-5">
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.24em] text-slate-400">
                Tecnologías integradas
              </span>
              <div className="marquee-mask relative w-full overflow-hidden">
                <div className="flex w-max animate-marquee items-center gap-14 hover:[animation-play-state:paused] sm:gap-20">
                  {partnerTrack.map((partner, idx) => (
                    <div
                      key={`${partner.name}-${idx}`}
                      className="flex h-10 shrink-0 items-center justify-center opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:h-12"
                    >
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        loading="lazy"
                        className="h-7 max-w-[135px] w-auto object-contain sm:h-9 sm:max-w-[168px] lg:h-10 lg:max-w-[185px]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Minimalist Act 1 Scroll Cue */}
        <motion.button
          type="button"
          onClick={openLayers}
          style={{ opacity: cueOpacity, visibility: cueVisibility }}
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-slate-500 hover:text-[#0057E1] focus-visible:outline-blue-600 lg:flex"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.28em]">
            Desglosar estratos
          </span>
          <div className="h-7 w-px overflow-hidden bg-slate-200">
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1/2 w-full bg-[#0057E1]"
            />
          </div>
        </motion.button>
      </div>
    </section>
  );
};
