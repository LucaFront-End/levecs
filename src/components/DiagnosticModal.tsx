import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Send, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/levecsContent';
import { registerWixLead } from '../lib/wixHeadless';

interface DiagnosticModalProps {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}

const TOPICS = [
  'Ciberseguridad MSSP & Defensa 360°',
  'LV-CLOUD, AWS & Azure Híbrido',
  'Vulnerabilidades & Pentesting',
  'Redes, UCaaS & NOC 24×7',
];

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({
  isOpen,
  initialTopic,
  onClose,
}) => {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) setTopic(initialTopic || TOPICS[0]);
  }, [initialTopic, isOpen]);

  const topics = initialTopic && !TOPICS.includes(initialTopic)
    ? [initialTopic, ...TOPICS]
    : TOPICS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void registerWixLead({
      source: 'diagnostic-modal',
      name,
      email,
      company,
      topic,
    });
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-md"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-[2rem] border border-slate-200/90 bg-white p-7 text-[#070B14] shadow-[0_32px_90px_-20px_rgba(11,20,79,0.22)] sm:p-9"
          >
            <button
              type="button"
              onClick={resetAndClose}
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#FAFBFD] text-slate-500 transition-colors hover:text-[#070B14]"
              aria-label="Cerrar"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#0057E1]" />
                <h3 className="mt-4 font-display text-2xl font-light tracking-[-0.02em]">
                  Solicitud lista para nuestro equipo
                </h3>
                <p className="mt-2 text-sm font-light text-slate-500">
                  Un especialista en{' '}
                  <span className="font-medium text-[#070B14]">{topic}</span> te
                  contactará a <span className="text-[#0057E1]">{email}</span>. También
                  podés iniciar ahora mismo por WhatsApp directo.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#070B14] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0057E1]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Continuar por WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="rounded-full border border-slate-200 px-6 py-3 text-sm text-slate-600 hover:text-[#070B14]"
                  >
                    Volver al sitio
                  </button>
                </div>
              </div>
            ) : (
              <>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#0057E1]">
                  Diagnóstico &amp; Arquitectura · LEVECS
                </span>
                <h3 className="mt-2 font-display text-2xl font-light tracking-[-0.025em]">
                  Diseñemos tu{' '}
                  <span className="font-serif italic text-[#0057E1]">
                    estrategia digital.
                  </span>
                </h3>
                <p className="mt-1.5 text-xs font-light text-slate-500">
                  Seleccioná el ecosistema prioritario o escribinos directo a{' '}
                  {SITE_CONFIG.email}.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      Servicio de interés
                    </label>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {topics.map((t) => (
                        <button
                          key={t}
                          type="button"
                          aria-pressed={topic === t}
                          onClick={() => setTopic(t)}
                          className={`rounded-full px-3 py-1.5 text-xs transition-all ${
                            topic === t
                              ? 'bg-[#0057E1] text-white'
                              : 'border border-slate-200 bg-[#FAFBFD] text-slate-600 hover:border-[#0057E1]/40'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                        Nombre
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tu nombre"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                        Empresa
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Organización"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      Correo corporativo
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@empresa.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#070B14] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#0057E1]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Solicitar contacto</span>
                    </button>

                    <a
                      href={SITE_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-xs font-medium text-slate-700 hover:border-[#0057E1]/35 hover:text-[#0057E1]"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-500" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
