import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_ITEMS, SITE_CONFIG } from '../data/levecsContent';
import { SERVICES_LIST } from '../data/servicesData';
import { RouterLink, useRouter } from '../lib/router';
import { LevecsLogo } from './LevecsLogo';

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setServicesMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const isServicesRoute = pathname === '/servicios' || pathname.startsWith('/servicios/');

  // Convert home section hashes into root-relative routes so links work from ANY page
  const sectionNavItems = NAV_ITEMS.filter((item) => item.href !== '#ecosistemas').map(
    (item) => ({
      label: item.label,
      to: item.href.startsWith('#') ? `/${item.href}` : item.href,
    })
  );

  return (
    <>
      {/* Razor-thin 1.5px Sapphire Progress Thread */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-[1.5px] origin-left bg-[#0057E1]"
      />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8 lg:px-12">
        <motion.nav
          initial={{ y: -18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            'relative mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 sm:px-7',
            scrolled || isServicesRoute
              ? 'border border-slate-200/90 bg-white/95 shadow-[0_12px_40px_rgba(7,11,20,0.08)] backdrop-blur-xl'
              : 'border border-transparent bg-transparent'
          )}
        >
          {/* Brand Mark */}
          <RouterLink
            to="/"
            className="group flex items-center focus:outline-none"
            aria-label="LEVECS Inicio"
          >
            <LevecsLogo
              theme="light"
              className="transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </RouterLink>

          {/* Whisper-clean Desktop Navigation with Services Mega-Dropdown */}
          <div className="hidden items-center gap-3 lg:flex xl:gap-6">
            <div
              className="relative"
              onMouseEnter={() => setServicesMenuOpen(true)}
              onMouseLeave={() => setServicesMenuOpen(false)}
            >
              <RouterLink
                to="/servicios"
                className={cn(
                  'inline-flex items-center gap-1 whitespace-nowrap py-1 text-[13px] tracking-[-0.01em] transition-colors duration-200',
                  isServicesRoute
                    ? 'font-medium text-[#0057E1]'
                    : 'font-normal text-slate-600 hover:text-[#0057E1]'
                )}
              >
                <span>Servicios</span>
                <ChevronDown
                  className={cn(
                    'size-3.5 transition-transform duration-200',
                    servicesMenuOpen && 'rotate-180'
                  )}
                />
              </RouterLink>

              <AnimatePresence>
                {servicesMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-4"
                  >
                    <div className="overflow-hidden rounded-[26px] border border-slate-200/90 bg-white/95 p-3 shadow-[0_30px_80px_-24px_rgba(7,11,20,0.2)] backdrop-blur-2xl">
                      <div className="grid grid-cols-3 gap-2.5">
                        {SERVICES_LIST.map((srv) => {
                          const current = pathname === `/servicios/${srv.slug}`;
                          return (
                            <RouterLink
                              key={srv.slug}
                              to={`/servicios/${srv.slug}`}
                              className={cn(
                                'group flex flex-col overflow-hidden rounded-2xl border p-2 transition-all',
                                current
                                  ? 'border-[#0057E1]/40 bg-[#EBF3FF]/50'
                                  : 'border-slate-100 bg-[#FAFBFD] hover:border-[#0057E1]/30 hover:bg-white'
                              )}
                            >
                              <div className="relative h-24 overflow-hidden rounded-xl bg-[#070B14]">
                                <img
                                  src={srv.heroImage}
                                  alt={srv.navLabel}
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/70 to-transparent" />
                                <span className="absolute bottom-2 left-2 font-mono text-[9px] font-semibold tracking-[0.14em] text-white">
                                  {srv.index}
                                </span>
                              </div>
                              <div className="px-1 pt-2.5 pb-1">
                                <p className="text-xs font-medium text-[#070B14] transition-colors group-hover:text-[#0057E1]">
                                  {srv.shortName}
                                </p>
                                <p className="mt-0.5 line-clamp-1 font-mono text-[9px] text-slate-400">
                                  {srv.capabilities.length} capacidades
                                </p>
                              </div>
                            </RouterLink>
                          );
                        })}
                      </div>

                      <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 px-2 pb-1 pt-2.5">
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-slate-400">
                          Arquitectura unificada 24×7
                        </span>
                        <RouterLink
                          to="/servicios"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#0057E1] hover:underline"
                        >
                          <span>Ver todos los servicios</span>
                          <ArrowUpRight className="size-3.5" />
                        </RouterLink>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {sectionNavItems.map((item) => (
              <RouterLink
                key={item.to}
                to={item.to}
                className="whitespace-nowrap text-[13px] font-normal tracking-[-0.01em] text-slate-600 transition-colors duration-200 hover:text-[#0057E1]"
              >
                {item.label}
              </RouterLink>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={SITE_CONFIG.supportPortalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] font-normal text-slate-500 transition-colors hover:text-[#070B14]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0057E1]" />
              <span>Soporte</span>
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="group inline-flex items-center gap-2 rounded-full bg-[#070B14] py-2 pl-5 pr-2 text-[13px] font-medium text-white transition-all duration-300 hover:bg-[#0057E1] hover:shadow-[0_10px_28px_rgba(0,87,225,0.3)]"
            >
              <span>Hablemos</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-[#070B14] backdrop-blur-md lg:hidden"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </motion.nav>
      </header>

      {/* Minimalist Porcelain Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[45] flex flex-col justify-between overflow-y-auto overscroll-contain bg-[#FAFBFD]/95 px-7 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col">
              <span className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-slate-400">
                Servicios
              </span>
              <RouterLink
                to="/servicios"
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between border-b border-slate-200/70 py-3.5 text-2xl font-light tracking-[-0.02em] text-[#070B14]"
              >
                <span>Todos los Servicios</span>
                <ArrowUpRight className="size-4 text-[#0057E1]" />
              </RouterLink>
              <div className="mb-5 mt-2 space-y-1 pl-3">
                {SERVICES_LIST.map((srv) => (
                  <RouterLink
                    key={srv.slug}
                    to={`/servicios/${srv.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-2 text-sm text-slate-600 transition-colors hover:text-[#0057E1]"
                  >
                    <span>
                      {srv.index} · {srv.navLabel}
                    </span>
                    <ArrowUpRight className="size-3.5 opacity-60" />
                  </RouterLink>
                ))}
              </div>

              <span className="mb-2 mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-slate-400">
                Inicio
              </span>
              {sectionNavItems.map((item, idx) => (
                <RouterLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-slate-200/70 py-3.5 text-xl font-light tracking-[-0.02em] text-[#070B14]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-slate-400">0{idx + 1}</span>
                </RouterLink>
              ))}
              <a
                href={SITE_CONFIG.supportPortalUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 text-base font-light text-slate-500"
              >
                <span>Portal de Soporte 24/7</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#070B14] py-4 text-sm font-medium text-white transition-colors active:bg-[#0057E1]"
              >
                <span>Iniciar conversación</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
