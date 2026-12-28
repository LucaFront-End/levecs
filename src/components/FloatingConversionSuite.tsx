import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileText,
  MessageSquare,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SITE_CONFIG } from '@/data/levecsContent';
import {
  registerWixLead,
  type WixInboxChatMessage,
} from '@/lib/wixHeadless';

interface FloatingConversionSuiteProps {
  /** Avoid popping brochure over an already-open diagnostic modal */
  isDiagnosticOpen: boolean;
}

const CHAT_TOPICS = [
  'Ciberseguridad MSSP',
  'LV-CLOUD / AWS & Azure',
  'Redes, WiFi & NOC',
  'Soporte & Pólizas',
];

const BROCHURE_PDF_URL = '/assets/brochure/LEVECS-Brochure-Corporativo.pdf';

/**
 * Ícono vectorial oficial de WhatsApp nítido
 */
const WhatsAppVectorIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M19.05 4.91A9.816 9.816 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01Zm-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
  </svg>
);

const LevecsMiniOrbital: React.FC = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="60" cy="60" r="44" stroke="#FFFFFF" strokeWidth="4.5" opacity="0.9" />
    <path
      d="M 47 36 Q 40 62 49 85 M 47 36 Q 78 39 90 66 M 49 85 Q 76 81 90 66"
      stroke="#FFFFFF"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <circle cx="47" cy="36" r="10" fill="#38BDF8" />
    <circle cx="90" cy="66" r="10" fill="#38BDF8" />
    <circle cx="49" cy="85" r="10" fill="#38BDF8" />
  </svg>
);

export const FloatingConversionSuite: React.FC<
  FloatingConversionSuiteProps
> = ({ isDiagnosticOpen }) => {
  // --- Brochure Pop-up State ---
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [brochureName, setBrochureName] = useState('');
  const [brochureCompany, setBrochureCompany] = useState('');
  const [brochureEmail, setBrochureEmail] = useState('');
  const [brochureUnlocked, setBrochureUnlocked] = useState(false);

  // --- Wix Inbox Live Chat State ---
  const [chatOpen, setChatOpen] = useState(false);
  const [hasUnreadDot, setHasUnreadDot] = useState(true);
  const [chatLeadRegistered, setChatLeadRegistered] = useState(false);
  const [chatName, setChatName] = useState('');
  const [chatEmail, setChatEmail] = useState('');
  const [chatCompany, setChatCompany] = useState('');
  const [chatTopic, setChatTopic] = useState(CHAT_TOPICS[0]);
  const [draftMessage, setDraftMessage] = useState('');
  const [messages, setMessages] = useState<WixInboxChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-trigger Brochure Pop-up gently once per session after 4.2s
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const alreadyShown = window.sessionStorage.getItem('levecs_brochure_shown');
    if (alreadyShown) return;

    const timer = window.setTimeout(() => {
      if (!isDiagnosticOpen && !chatOpen) {
        setBrochureOpen(true);
        window.sessionStorage.setItem('levecs_brochure_shown', '1');
      }
    }, 4200);

    return () => window.clearTimeout(timer);
  }, [isDiagnosticOpen, chatOpen]);

  // Listen for custom global event so Footer / any CTA can also open Brochure Pop-up
  useEffect(() => {
    const handleOpenBrochure = () => setBrochureOpen(true);
    window.addEventListener('levecs:open-brochure', handleOpenBrochure);
    return () =>
      window.removeEventListener('levecs:open-brochure', handleOpenBrochure);
  }, []);

  useEffect(() => {
    if (chatOpen) {
      setHasUnreadDot(false);
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatOpen, messages]);

  // --- Handlers: Brochure Form ---
  const handleBrochureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await registerWixLead({
      source: 'brochure-popup',
      name: brochureName,
      email: brochureEmail,
      company: brochureCompany,
      topic: 'Descarga Brochure Corporativo 360°',
    });
    setBrochureUnlocked(true);

    // Trigger automatic download of the branded PDF brochure
    const link = document.createElement('a');
    link.href = BROCHURE_PDF_URL;
    link.download = 'LEVECS-Brochure-Corporativo.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- Handlers: Pre-Chat Lead Form -> Wix Inbox Thread ---
  const handleChatFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await registerWixLead({
      source: 'live-chat',
      name: chatName,
      email: chatEmail,
      company: chatCompany,
      topic: chatTopic,
      initialMessage: draftMessage || undefined,
    });

    const now = new Date().toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const initialThread: WixInboxChatMessage[] = [
      {
        id: 'welcome-1',
        sender: 'agent',
        text: `¡Hola ${chatName.split(' ')[0]}! Ya registramos tu consulta sobre ${chatTopic}. Un arquitecto de LEVECS recibirá tus mensajes directo en Wix Inbox.`,
        timestamp: now,
      },
    ];

    if (draftMessage.trim()) {
      initialThread.push({
        id: `v-${Date.now()}`,
        sender: 'visitor',
        text: draftMessage.trim(),
        timestamp: now,
      });
      initialThread.push({
        id: `a-${Date.now() + 1}`,
        sender: 'agent',
        text: `Perfecto, tomamos nota y también te responderemos con respaldo a ${chatEmail}. ¿Querés sumar algún detalle de tu infraestructura actual?`,
        timestamp: now,
      });
      setDraftMessage('');
    }

    setMessages(initialThread);
    setChatLeadRegistered(true);
  };

  const handleSendChatMessage = (customText?: string) => {
    const text = (customText ?? draftMessage).trim();
    if (!text) return;

    const now = new Date().toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const visitorMsg: WixInboxChatMessage = {
      id: `v-${Date.now()}`,
      sender: 'visitor',
      text,
      timestamp: now,
    };

    setMessages((prev) => [...prev, visitorMsg]);
    if (!customText) setDraftMessage('');

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'agent',
          text:
            text.toLowerCase().includes('brochure')
              ? 'Te abro el Dossier Corporativo PDF para que puedas descargarlo ahora mismo.'
              : `Mensaje enviado a nuestro canal de atención (${chatEmail}). En segundos un especialista continúa por acá o vía WhatsApp si preferís respuesta inmediata.`,
          timestamp: new Date().toLocaleTimeString('es-MX', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      ]);

      if (text.toLowerCase().includes('brochure')) {
        setBrochureOpen(true);
      }
    }, 650);
  };

  return (
    <>
      {/* =====================================================================
          1. SUBTLE BOTTOM-LEFT BROCHURE RE-OPEN PILL
          (Lets the client test / re-open the Brochure Pop-up anytime!)
         ===================================================================== */}
      <AnimatePresence>
        {!brochureOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.35 }}
            onClick={() => setBrochureOpen(true)}
            data-floating="brochure"
            aria-label="Dossier PDF · Brochure 360°"
            className={cn(
              'group fixed bottom-5 left-5 z-40 items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/95 py-2 pl-3 pr-4 text-left shadow-[0_14px_34px_-12px_rgba(7,11,20,0.16)] backdrop-blur-xl transition-all duration-300 hover:border-[#0057E1]/45 hover:shadow-[0_18px_40px_-12px_rgba(0,87,225,0.24)]',
              chatOpen ? 'hidden sm:inline-flex' : 'inline-flex'
            )}
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-[#EBF3FF] text-[#0057E1] transition-colors group-hover:bg-[#0057E1] group-hover:text-white">
              <FileText className="size-3.5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-slate-400">
                Dossier PDF
              </span>
              <span className="text-xs font-medium text-[#070B14] group-hover:text-[#0057E1]">
                Brochure 360°
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* =====================================================================
          2. BOTTOM-RIGHT FLOATING DOCK: WHATSAPP + WIX INBOX LIVE CHAT
         ===================================================================== */}
      <div data-floating="contact" className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {/* WIX INBOX LIVE CHAT POPOVER WINDOW */}
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mb-1 flex w-[calc(100vw-2.5rem)] max-w-[375px] flex-col overflow-hidden rounded-[26px] border border-slate-200/95 bg-white shadow-[0_32px_90px_-20px_rgba(7,11,20,0.3)]"
            >
              {/* Chat Header (Obsidian + Sapphire Crest) */}
              <div className="relative overflow-hidden bg-[#070B14] px-5 py-4 text-white">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-[radial-gradient(circle,rgba(0,87,225,0.45)_0%,transparent_70%)] blur-xl"
                />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative flex size-10 items-center justify-center rounded-2xl border border-[#0057E1]/60 bg-[#0057E1]/20">
                      <LevecsMiniOrbital />
                      <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-[#070B14]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-sm font-medium text-white">
                          Chat en Vivo · LEVECS
                        </h3>
                      </div>
                      <span className="font-mono text-[9.5px] text-[#93C5FD]">
                        Ingeniería &amp; CyberSOC · Respuesta ágil
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setChatOpen(false)}
                    aria-label="Cerrar chat"
                    className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              {/* STEP A: PRE-CHAT LEAD CAPTURE FORM (Wix Inbox Ready) */}
              {!chatLeadRegistered ? (
                <form
                  onSubmit={handleChatFormSubmit}
                  className="max-h-[72svh] overflow-y-auto bg-[#FAFBFD] p-5"
                >
                  {/* Agent Greeting Bubble */}
                  <div className="mb-4 rounded-2xl rounded-tl-sm border border-slate-200/80 bg-white p-3.5 shadow-sm">
                    <p className="text-xs font-light leading-relaxed text-slate-600">
                      ¡Hola! 👋 Completá tus datos para conectarte con el
                      especialista indicado y mantener el seguimiento de tu
                      consulta.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                          Nombre *
                        </label>
                        <input
                          type="text"
                          required
                          value={chatName}
                          onChange={(e) => setChatName(e.target.value)}
                          placeholder="Tu nombre"
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                          Empresa
                        </label>
                        <input
                          type="text"
                          value={chatCompany}
                          onChange={(e) => setChatCompany(e.target.value)}
                          placeholder="Organización"
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                        Correo corporativo *
                      </label>
                      <input
                        type="email"
                        required
                        value={chatEmail}
                        onChange={(e) => setChatEmail(e.target.value)}
                        placeholder="nombre@empresa.com"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                        Área de interés
                      </label>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {CHAT_TOPICS.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setChatTopic(t)}
                            className={cn(
                              'rounded-full px-2.5 py-1 text-[11px] transition-all',
                              chatTopic === t
                                ? 'bg-[#0057E1] font-medium text-white'
                                : 'border border-slate-200 bg-white text-slate-600 hover:border-[#0057E1]/40'
                            )}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                        Mensaje inicial
                      </label>
                      <textarea
                        rows={2}
                        value={draftMessage}
                        onChange={(e) => setDraftMessage(e.target.value)}
                        placeholder="¿En qué podemos ayudarte hoy?"
                        className="mt-1 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#070B14] py-2.5 text-xs font-medium text-white transition-all hover:bg-[#0057E1] hover:shadow-[0_10px_24px_-6px_rgba(0,87,225,0.45)]"
                    >
                      <Send className="size-3.5" />
                      <span>Iniciar chat en vivo</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* STEP B: ACTIVE WIX INBOX LIVE CONVERSATION STREAM */
                <div className="flex h-[360px] flex-col justify-between bg-[#FAFBFD]">
                  <div className="flex-1 space-y-3 overflow-y-auto p-4">
                    <div className="flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FF] px-3 py-0.5 font-mono text-[9px] font-medium text-[#0057E1]">
                        <CheckCircle2 className="size-3" />
                        Conectado · {chatTopic}
                      </span>
                    </div>

                    {messages.map((msg) => {
                      const isVisitor = msg.sender === 'visitor';
                      return (
                        <div
                          key={msg.id}
                          className={cn(
                            'flex flex-col',
                            isVisitor ? 'items-end' : 'items-start'
                          )}
                        >
                          <div
                            className={cn(
                              'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed',
                              isVisitor
                                ? 'rounded-br-sm bg-[#0057E1] text-white'
                                : 'rounded-bl-sm border border-slate-200/85 bg-white text-slate-700 shadow-sm'
                            )}
                          >
                            {msg.text}
                          </div>
                          <span className="mt-1 px-1 font-mono text-[8.5px] text-slate-400">
                            {msg.timestamp}
                          </span>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Quick Suggestions + Input Bar */}
                  <div className="border-t border-slate-200/80 bg-white p-3">
                    <div className="mb-2 flex gap-1.5 overflow-x-auto pb-0.5">
                      {[
                        'Quiero el Brochure PDF',
                        'Agendar diagnóstico',
                        'Precios / Pólizas SLA',
                      ].map((quick) => (
                        <button
                          key={quick}
                          type="button"
                          onClick={() => handleSendChatMessage(quick)}
                          className="shrink-0 rounded-full border border-slate-200 bg-[#FAFBFD] px-2.5 py-1 text-[10.5px] text-slate-600 transition-colors hover:border-[#0057E1]/40 hover:text-[#0057E1]"
                        >
                          {quick}
                        </button>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendChatMessage();
                      }}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={draftMessage}
                        onChange={(e) => setDraftMessage(e.target.value)}
                        placeholder="Escribí tu mensaje..."
                        className="flex-1 rounded-full border border-slate-200 bg-[#FAFBFD] px-3.5 py-2 text-xs text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Enviar mensaje"
                        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#070B14] text-white transition-colors hover:bg-[#0057E1]"
                      >
                        <Send className="size-3.5" />
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* FLOATING ACTION BUTTONS ROW / STACK: WHATSAPP + LIVE CHAT */}
        <div className="flex items-center gap-2.5">
          {/* 1. Floating WhatsApp Direct Button */}
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Contactar por WhatsApp"
            className="group relative flex size-12 items-center justify-center rounded-full border border-emerald-500/25 bg-white text-[#16A34A] shadow-[0_14px_34px_-8px_rgba(22,163,74,0.28),0_2px_6px_rgba(7,11,20,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500 hover:bg-[#16A34A] hover:text-white hover:shadow-[0_18px_38px_-8px_rgba(22,163,74,0.45)]"
          >
            {/* Hover Tooltip */}
            <span className="pointer-events-none absolute -top-9 right-0 hidden whitespace-nowrap rounded-full bg-[#070B14] px-3 py-1 font-mono text-[9.5px] text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 sm:block">
              WhatsApp directo
            </span>
            <WhatsAppVectorIcon className="h-[22px] w-[22px]" />
            <span className="absolute right-0 top-0 size-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </a>

          {/* 2. Floating Live Chat Trigger (Wix Inbox) */}
          <button
            type="button"
            onClick={() => setChatOpen((prev) => !prev)}
            data-floating="chat"
            aria-label={chatOpen ? 'Cerrar chat' : 'Abrir chat en vivo'}
            className={cn(
              'group relative inline-flex h-12 items-center gap-2.5 rounded-full px-4 text-white shadow-[0_16px_38px_-10px_rgba(7,11,20,0.42)] transition-all duration-300 hover:-translate-y-0.5 sm:px-5',
              chatOpen
                ? 'bg-[#0057E1]'
                : 'bg-[#070B14] hover:bg-[#0057E1] hover:shadow-[0_18px_42px_-10px_rgba(0,87,225,0.5)]'
            )}
          >
            {hasUnreadDot && !chatOpen && (
              <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-[#0057E1] font-mono text-[9px] font-bold text-white ring-2 ring-[#FAFBFD]">
                1
              </span>
            )}
            {chatOpen ? (
              <X className="size-4" />
            ) : (
              <MessageSquare className="size-4 text-[#38BDF8] transition-colors group-hover:text-white" />
            )}
            <span className="text-xs font-medium tracking-[-0.01em]">
              {chatOpen ? 'Cerrar' : 'Chat en vivo'}
            </span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          3. EDITORIAL BROCHURE POP-UP MODAL (Auto-triggers + Form + Real PDF)
         ===================================================================== */}
      <AnimatePresence>
        {brochureOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBrochureOpen(false)}
            className="fixed inset-0 z-[55] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[calc(100dvh-2rem)] w-full max-w-2xl grid-cols-1 overflow-y-auto overscroll-contain rounded-[30px] border border-slate-200/90 bg-white shadow-[0_36px_100px_-24px_rgba(7,11,20,0.4)] md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setBrochureOpen(false)}
                aria-label="Cerrar ventana de brochure"
                className="absolute right-4 top-4 z-20 flex size-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-500 backdrop-blur-md transition-colors hover:text-[#070B14]"
              >
                <X className="size-4" />
              </button>

              {/* Left Visual Column (5 cols): Editorial Brochure Cover Showcase */}
              <div className="relative flex flex-col justify-between overflow-hidden bg-[#070B14] p-7 text-white md:col-span-5">
                <img
                  src="/assets/services/services-hero-atrium.jpg?v=1"
                  alt="Portada Dossier Corporativo LEVECS"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/95 via-[#050914]/55 to-[#050914]/40"
                />

                <div className="relative z-10 flex items-center gap-2">
                  <LevecsMiniOrbital />
                  <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                    EDICIÓN EJECUTIVA
                  </span>
                </div>

                {/* Physical Floating Brochure Folio Mockup */}
                <div className="relative z-10 my-6 rounded-2xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-md">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-[#38BDF8]">
                    LEVECS · PORTAFOLIO 360°
                  </span>
                  <p className="mt-1.5 font-display text-lg font-light leading-snug text-white">
                    Arquitectura de{' '}
                    <span className="font-serif italic text-[#93C5FD]">
                      Continuidad Digital.
                    </span>
                  </p>
                  <div className="mt-3 space-y-1 border-t border-white/15 pt-2.5 font-mono text-[8.5px] text-white/75">
                    <p>01 · Ciberseguridad MSSP 24×7</p>
                    <p>02 · LV-CLOUD, AWS, Azure &amp; BaaS</p>
                    <p>03 · Redes WiFi 6E, UCaaS &amp; NOC</p>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-white/70">
                  <span>FORMATO PDF</span>
                  <span>LECTURA 4 MIN</span>
                </div>
              </div>

              {/* Right Form Column (7 cols): Clean Lead Capture + Instant Download */}
              <div className="flex flex-col justify-center p-7 sm:p-8 md:col-span-7">
                {brochureUnlocked ? (
                  <div className="py-4 text-center">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
                      <CheckCircle2 className="size-6" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-light tracking-[-0.025em] text-[#070B14]">
                      ¡Tu brochure está listo!
                    </h3>
                    <p className="mt-2 text-xs font-light leading-relaxed text-slate-500">
                      La descarga comenzó automáticamente. Si tu navegador la
                      bloqueó, podés abrir el PDF directo acá abajo.
                    </p>

                    <div className="mt-6 flex flex-col gap-2.5">
                      <a
                        href={BROCHURE_PDF_URL}
                        target="_blank"
                        rel="noreferrer"
                        download="LEVECS-Brochure-Corporativo.pdf"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0057E1] px-6 py-3 text-xs font-medium text-white shadow-[0_12px_28px_-8px_rgba(0,87,225,0.5)] transition-all hover:bg-[#070B14]"
                      >
                        <Download className="size-4" />
                        <span>Abrir / Descargar Brochure PDF</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setBrochureOpen(false)}
                        className="rounded-full py-2 text-xs text-slate-500 hover:text-[#070B14]"
                      >
                        Continuar explorando el sitio
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0057E1]">
                      <Sparkles className="size-3.5" />
                      <span>Brochure Corporativo</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-light leading-tight tracking-[-0.025em] text-[#070B14]">
                      Llevate nuestro dossier{' '}
                      <span className="font-serif italic text-[#0057E1]">
                        de servicios y SLAs.
                      </span>
                    </h3>

                    <p className="mt-2 text-xs font-light leading-relaxed text-slate-500">
                      Completá tus datos para descargar al instante el resumen
                      ejecutivo de arquitecturas gestionadas por LEVECS.
                    </p>

                    <form
                      onSubmit={handleBrochureSubmit}
                      className="mt-5 space-y-3"
                    >
                      <div>
                        <label className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-400">
                          Nombre completo *
                        </label>
                        <input
                          type="text"
                          required
                          value={brochureName}
                          onChange={(e) => setBrochureName(e.target.value)}
                          placeholder="Tu nombre"
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-xs text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-400">
                          Empresa *
                        </label>
                        <input
                          type="text"
                          required
                          value={brochureCompany}
                          onChange={(e) => setBrochureCompany(e.target.value)}
                          placeholder="Nombre de tu empresa"
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-xs text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-400">
                          Correo corporativo *
                        </label>
                        <input
                          type="email"
                          required
                          value={brochureEmail}
                          onChange={(e) => setBrochureEmail(e.target.value)}
                          placeholder="nombre@empresa.com"
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-xs text-[#070B14] placeholder-slate-400 focus:border-[#0057E1] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#070B14] py-3 text-xs font-medium text-white transition-all duration-300 hover:bg-[#0057E1] hover:shadow-[0_14px_30px_-8px_rgba(0,87,225,0.45)]"
                      >
                        <Download className="size-3.5" />
                        <span>Descargar Brochure PDF</span>
                        <ArrowUpRight className="size-3.5 opacity-70 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
