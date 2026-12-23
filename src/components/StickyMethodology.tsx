import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { METHODOLOGY_STEPS } from '../data/levecsContent';
import { MethodologyCardVisual } from './MethodologyCardVisual';

export const StickyMethodology: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(3, Math.max(0, Math.floor(v * 4)));
    if (idx !== currentStep) setCurrentStep(idx);
  });

  return (
    <section
      id="metodologia"
      ref={containerRef}
      className="relative bg-[#FAFBFD] py-24 text-[#070B14] sm:py-32"
    >
      <div className="mx-auto mb-20 h-px max-w-7xl bg-gradient-to-r from-transparent via-slate-200/80 to-transparent lg:mb-24" />

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Sticky Editorial Anchor (Structure preserved intact!) */}
          <div className="lg:sticky lg:top-32 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#0057E1]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                Proceso de Trabajo
              </span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-5xl">
              Procesos claros. Cero{' '}
              <span className="font-serif italic font-normal text-[#0057E1]">
                interrupción operativa.
              </span>
            </h2>
            <p className="mt-4 text-[15px] font-light leading-relaxed text-slate-500">
              Nos integramos con cercanía y visión estratégica como si fuéramos parte de
              tu propio equipo tecnológico.
            </p>

            {/* Kinetic Step Counter Box */}
            <div className="mt-10 hidden items-center gap-6 rounded-3xl border border-slate-200/85 bg-white p-6 shadow-[0_18px_50px_-24px_rgba(11,20,79,0.08)] lg:flex">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#0057E1] text-white shadow-[0_12px_30px_rgba(0,87,225,0.28)]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={METHODOLOGY_STEPS[currentStep].step}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="font-display text-3xl font-medium"
                  >
                    {METHODOLOGY_STEPS[currentStep].step}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0057E1]">
                  FASE ACTIVA
                </span>
                <p className="mt-1 font-display text-lg font-medium text-[#070B14]">
                  {METHODOLOGY_STEPS[currentStep].title}
                </p>
                <p className="mt-0.5 font-mono text-[10.5px] text-slate-400">
                  {METHODOLOGY_STEPS[currentStep].tag}
                </p>
                <div className="mt-3 flex gap-1.5">
                  {METHODOLOGY_STEPS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setCurrentStep(idx);
                        document
                          .getElementById(`metodo-card-${idx}`)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      aria-label={`Ir a fase ${s.step}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx <= currentStep ? 'w-7 bg-[#0057E1]' : 'w-3 bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Sculptural Phase Cards — Each with its Custom Floating 4K Isometric Flow */}
          <div className="space-y-10 lg:col-span-7 lg:space-y-14">
            {METHODOLOGY_STEPS.map((item, idx) => {
              const isHighlighted = currentStep === idx;
              return (
                <motion.div
                  id={`metodo-card-${idx}`}
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  onViewportEnter={() => setCurrentStep(idx)}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`group rounded-[2rem] border bg-white p-6 transition-all duration-500 sm:p-8 ${
                    isHighlighted
                      ? 'border-[#0057E1]/35 shadow-[0_24px_60px_-22px_rgba(0,87,225,0.14)]'
                      : 'border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  {/* Top Meta Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EBF3FF] font-mono text-xs font-semibold text-[#0057E1]">
                        {item.step}
                      </span>
                      <span className="h-px w-5 bg-[#0057E1]/30" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                        {item.tag}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-[#FAFBFD] px-3 py-1 font-mono text-[10px] text-slate-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0057E1]" />
                      <span>{item.deliverable}</span>
                    </div>
                  </div>

                  {/* Custom Floating 4K Isometric Stage + Unique Flow Choreography */}
                  <MethodologyCardVisual
                    stepIndex={idx}
                    isHighlighted={isHighlighted}
                  />

                  {/* Concise Editorial Copy */}
                  <h3 className="mt-4 font-display text-2xl font-light tracking-[-0.025em] text-[#070B14] sm:text-[1.65rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-slate-500 sm:text-[15px]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
