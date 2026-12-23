import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ServiceFaqItem } from '@/data/servicesData';

interface ServiceFaqSplitProps {
  eyebrow?: string;
  titlePlain: string;
  titleItalic: string;
  items: ServiceFaqItem[];
  onAskQuestion: (topic: string) => void;
  contextLabel: string;
}

/**
 * FAQ Ejecutivo Minimalista Split (cero acordeones rígidos):
 * A la izquierda el listado limpio de preguntas; a la derecha un panel editorial
 * vivo con física suave que resalta la respuesta seleccionada y el punto clave.
 */
export const ServiceFaqSplit: React.FC<ServiceFaqSplitProps> = ({
  eyebrow = 'PREGUNTAS CLAVE',
  titlePlain,
  titleItalic,
  items,
  onAskQuestion,
  contextLabel,
}) => {
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? '');

  React.useEffect(() => {
    setSelectedId(items[0]?.id ?? '');
  }, [items]);

  const activeItem = items.find((i) => i.id === selectedId) ?? items[0];

  if (!activeItem) return null;

  return (
    <section className="relative bg-[#FAFBFD] py-24 text-[#070B14] lg:py-28">
      <div className="mx-auto mb-16 h-px max-w-7xl bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#0057E1]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
              {eyebrow}
            </span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] text-[#070B14] sm:text-5xl">
            {titlePlain}
            <span className="font-serif italic font-normal text-[#0057E1]">
              {titleItalic}
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Clean Question Ledger */}
          <div className="divide-y divide-slate-200/80 border-y border-slate-200/80 lg:col-span-7">
            {items.map((item, idx) => {
              const isSelected = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="group flex w-full flex-col py-5 text-left transition-colors focus:outline-none sm:py-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          'font-mono text-[11px] font-medium transition-colors',
                          isSelected ? 'text-[#0057E1]' : 'text-slate-400'
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={cn(
                          'font-display text-base leading-snug tracking-[-0.015em] transition-colors sm:text-lg',
                          isSelected
                            ? 'font-medium text-[#070B14]'
                            : 'font-light text-slate-600 group-hover:text-[#070B14]'
                        )}
                      >
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={cn(
                        'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                        isSelected
                          ? 'rotate-45 border-[#0057E1] bg-[#0057E1] text-white'
                          : 'border-slate-200 bg-white text-slate-400 group-hover:border-[#0057E1]/40 group-hover:text-[#0057E1]'
                      )}
                    >
                      <Plus className="size-3.5" />
                    </span>
                  </div>

                  {/* Mobile Inline Expand */}
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden lg:hidden"
                      >
                        <p className="mt-3 pl-8 text-sm font-light leading-relaxed text-slate-500">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Right (Desktop): Sticky Architectural Answer Showcase */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <div className="relative overflow-hidden rounded-[28px] border border-slate-200/85 bg-white p-8 shadow-[0_24px_65px_-28px_rgba(7,11,20,0.09)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-[radial-gradient(circle,rgba(0,87,225,0.09),transparent_70%)] blur-2xl"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#EBF3FF] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0057E1]">
                    <span className="size-1.5 rounded-full bg-[#0057E1]" />
                    {activeItem.highlight}
                  </span>

                  <h3 className="mt-5 font-display text-xl font-normal leading-snug tracking-[-0.02em] text-[#070B14]">
                    {activeItem.question}
                  </h3>

                  <p className="mt-4 text-[14.5px] font-light leading-[1.7] text-slate-600">
                    {activeItem.answer}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="relative z-10 mt-8 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => onAskQuestion(contextLabel)}
                  className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#070B14] transition-colors hover:text-[#0057E1]"
                >
                  <span>¿Tenés una duda técnica específica?</span>
                  <ArrowUpRight className="size-4 text-[#0057E1] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
