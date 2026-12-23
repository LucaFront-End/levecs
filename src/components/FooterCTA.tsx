import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/levecsContent';
import { SERVICES_LIST } from '../data/servicesData';
import { RouterLink } from '../lib/router';
import { LevecsLogo } from './LevecsLogo';

interface FooterCTAProps {
  onOpenContact: () => void;
}

export const FooterCTA: React.FC<FooterCTAProps> = ({ onOpenContact }) => {
  return (
    <footer className="relative overflow-hidden bg-[#FAFBFD] text-[#070B14]">
      <div className="mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />

      {/* Soft Sapphire Ambient Horizon Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,87,225,0.07)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-24 sm:px-10 sm:pt-32 lg:px-12">
        {/* Editorial Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#0057E1]">
            Siguiente Paso · Continuidad Digital
          </span>

          <h2 className="mt-5 font-display text-3xl font-light leading-[1.06] tracking-[-0.035em] text-[#070B14] sm:text-5xl lg:text-6xl">
            Blindemos hoy la continuidad{' '}
            <span className="font-serif italic font-normal text-[#0057E1]">
              de tu empresa.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[15px] font-light leading-relaxed text-slate-500">
            Conversá directamente con nuestros arquitectos de Ciberseguridad MSSP,
            LV-CLOUD y Redes para diseñar una estrategia a la medida de tu entorno.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenContact}
              className="group inline-flex items-center gap-3 rounded-full bg-[#070B14] py-2.5 pl-6 pr-2.5 text-[13.5px] font-medium text-white shadow-[0_16px_40px_-12px_rgba(7,11,20,0.3)] transition-all duration-500 hover:bg-[#0057E1] hover:shadow-[0_20px_44px_-10px_rgba(0,87,225,0.45)]"
            >
              <span>Trabajemos juntos</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#070B14] transition-transform duration-500 group-hover:rotate-45 group-hover:text-[#0057E1]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-7 py-3.5 text-[13.5px] font-medium text-[#070B14] shadow-sm transition-all hover:border-[#0057E1]/35 hover:text-[#0057E1]"
            >
              <MessageCircle className="h-4 w-4 text-emerald-500" />
              <span>WhatsApp directo</span>
            </a>
          </div>
        </motion.div>

        {/* Architectural Hairline Footer Grid */}
        <div className="mt-24 grid grid-cols-1 gap-10 border-t border-slate-200/80 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <LevecsLogo theme="light" showTagline />
            <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-slate-500">
              Soluciones integrales de Ciberseguridad MSSP, Infraestructura Cloud Híbrida
              y Redes Gestionadas para proteger datos, sistemas y continuidad operativa en
              México.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] text-[#0057E1]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#0057E1]" />
              <span>{SITE_CONFIG.operationsHours}</span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-slate-400">
              Servicios
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <RouterLink
                  to="/servicios"
                  className="font-medium text-[#070B14] transition-colors hover:text-[#0057E1]"
                >
                  Todos los servicios
                </RouterLink>
              </li>
              {SERVICES_LIST.map((srv) => (
                <li key={srv.slug}>
                  <RouterLink
                    to={`/servicios/${srv.slug}`}
                    className="transition-colors hover:text-[#0057E1]"
                  >
                    {srv.navLabel}
                  </RouterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-slate-400">
              Explorar
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {NAV_ITEMS.filter((item) => item.href !== '#ecosistemas').map((item) => (
                <li key={item.href}>
                  <RouterLink
                    to={`/${item.href}`}
                    className="transition-colors hover:text-[#0057E1]"
                  >
                    {item.label}
                  </RouterLink>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent('levecs:open-brochure'))
                  }
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#0057E1]"
                >
                  <span>Brochure PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.supportPortalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#0057E1]"
                >
                  <span>Soporte</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-slate-400">
              Contacto &amp; Horarios
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#070B14]"
                >
                  <Phone className="h-4 w-4 text-[#0057E1]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#070B14]"
                >
                  <Mail className="h-4 w-4 text-[#0057E1]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-500">
                <MapPin className="h-4 w-4 shrink-0 text-[#0057E1]" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li className="pt-1 font-mono text-xs text-slate-400">
                Oficina: {SITE_CONFIG.hours}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Social Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/70 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} LEVECS. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#070B14]"
            >
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#070B14]"
            >
              Instagram
            </a>
            <a
              href={SITE_CONFIG.socials.facebook}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#070B14]"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
