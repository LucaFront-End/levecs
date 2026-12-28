import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight,
  Clock3, FolderOpen, Layers, Mail, Plus,
} from 'lucide-react';
import { CapabilitySimulationCanvas } from '@/components/services/CapabilityLiveStage';
import { ServiceCore, serviceIcons } from '@/components/services/ServiceCore';
import { ServiceWalkthrough } from '@/components/services/ServiceWalkthrough';
import { SITE_CONFIG } from '@/data/levecsContent';
import { serviceGuides } from '@/data/serviceGuides';
import { servicePath, type ServiceCapability, type ServiceDetailSpec } from '@/data/servicesData';
import { RouterLink } from '@/lib/router';
import './individualService.css';

interface Props {
  category: ServiceDetailSpec;
  service: ServiceCapability;
  onOpenContact: (topic: string) => void;
}

function ServiceHero({ category, service, onOpenContact }: Props) {
  const [simulation, setSimulation] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const separation = useTransform(scrollYProgress, [0, 0.65], [0, -47]);
  const { accent, intro } = serviceGuides[service.id];
  const title = service.name.slice(0, -accent.length);
  return (
    <header ref={hero} className={`sv-hero sv-${category.slug}`}>
      <nav aria-label="Ruta del servicio" className="sv-crumbs">
        <RouterLink to="/">Inicio</RouterLink>
        <ChevronRight aria-hidden size={12} />
        <RouterLink to="/servicios">Servicios</RouterLink>
        <ChevronRight aria-hidden size={12} />
        <RouterLink to={`/servicios/${category.slug}`}>{category.shortName}</RouterLink>
        <ChevronRight aria-hidden size={12} />
        <span aria-current="page">{service.code}</span>
      </nav>
      <div className="sv-opening">
        <div className="sv-headline">
          <p className="sv-label">{category.navLabel}</p>
          <h1>{title}<em>{accent}.</em></h1>
          <p className="sv-lead">{intro}</p>
          <div className="sv-actions">
            <button type="button" onClick={() => onOpenContact(service.name)} className="sv-primary">
              Cotizar servicio <ArrowUpRight size={17} />
            </button>
            <a href="#alcance" className="sv-inline">Ver qué incluye <ArrowDown size={15} /></a>
          </div>
        </div>
        <div className="sv-machine">
          <div className="sv-machine-inner">
            {simulation ? (
              <div className="sv-monitor">
                <div className="sv-console-head">
                  <span><Activity size={14} /> Simulación</span>
                  <span>{service.code}</span>
                </div>
                <div className="sv-simulation"><CapabilitySimulationCanvas capId={service.id} /></div>
                <small>Datos ilustrativos · {service.metricLabel}</small>
              </div>
            ) : <ServiceCore id={service.id} separation={separation} />}
          </div>
          <div className="sv-switch" role="group" aria-label="Vista del servicio">
            <button type="button" aria-pressed={!simulation} onClick={() => setSimulation(false)}>
              <Layers size={14} /> Arquitectura
            </button>
            <button type="button" aria-pressed={simulation} onClick={() => setSimulation(true)}>
              <Activity size={14} /> Simulación
            </button>
          </div>
        </div>
      </div>
      <div className="sv-strip">
        <span><Clock3 size={16} />{service.coverage}</span>
        <span>{service.shortTag}</span>
        <a href="#ejemplo">Caso práctico <ArrowDown size={14} /></a>
        <a href="#preguntas">Preguntas <ArrowDown size={14} /></a>
      </div>
    </header>
  );
}

function ServiceExample({ category, service }: Pick<Props, 'category' | 'service'>) {
  const [managed, setManaged] = useState(false);
  const { before, after } = serviceGuides[service.id];
  const panel = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: panel, offset: ['start end', 'end start'] });
  const shift = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const reduced = useReducedMotion();

  return (
    <section ref={panel} id="ejemplo" className="sv-case" aria-labelledby="ejemplo-title">
      <motion.img src={category.commandImage} alt="" loading="lazy" style={{ y: reduced ? 0 : shift }} />
      <div className="sv-wrap">
        <div>
          <p className="sv-label">02 / Caso práctico</p>
          <h2 id="ejemplo-title">{service.example.title}</h2>
          <p className="sv-lead">{service.example.description}</p>
        </div>
        <div className="sv-glass">
          <div className="sv-switch" role="group" aria-label="Comparar el escenario">
            <button type="button" aria-pressed={!managed} onClick={() => setManaged(false)}>Situación inicial</button>
            <button type="button" aria-pressed={managed} onClick={() => setManaged(true)}>Con LEVECS</button>
          </div>
          <div aria-live="polite">
            <motion.p key={String(managed)} initial={{ opacity: 0, y: reduced ? 0 : 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              {managed ? after : before}
            </motion.p>
          </div>
          <button className="sv-inline" type="button" onClick={() => setManaged(!managed)}>
            {managed ? 'Volver al inicio del caso' : 'Ver qué cambia'} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

function Questions({ service, onOpenContact }: Pick<Props, 'service' | 'onOpenContact'>) {
  const [expanded, setExpanded] = useState<number | null>(0);
  const { questions } = serviceGuides[service.id];
  const items = [...questions, ['¿Qué información ayuda a preparar una cotización?', service.example.planning]];
  const reduced = useReducedMotion();
  return (
    <section id="preguntas" className="sv-wrap sv-section sv-faq" aria-labelledby="preguntas-title">
      <div>
        <p className="sv-label">03 / Preguntas frecuentes</p>
        <h2 id="preguntas-title">Antes de <em>decidir.</em></h2>
        <button type="button" className="sv-inline" onClick={() => onOpenContact(service.name)}>
          Consultar a un especialista <ArrowUpRight size={16} />
        </button>
      </div>
      <div>
        {items.map(([question, answer], i) => (
          <div key={question} className="sv-question">
            <h3>
              <button type="button" aria-expanded={expanded === i} aria-controls={`answer-${i}`}
                onClick={() => setExpanded(expanded === i ? null : i)}>
                {question}<Plus aria-hidden size={20} />
              </button>
            </h3>
            <div id={`answer-${i}`}>
              <AnimatePresence initial={false}>
                {expanded === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.26 }} className="overflow-hidden">
                    <p>{answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServiceBrief({ service }: Pick<Props, 'service'>) {
  const [selected, setSelected] = useState<string[]>([]);
  const body = [
    `Hola, me interesa una cotización de ${service.name}.`,
    ...(selected.length ? ['', 'Mis prioridades son', ...selected.map(item => '• ' + item)] : []),
    '', 'Datos del proyecto', '',
  ].join('\n');
  const email = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('Cotización de ' + service.name)}&body=${encodeURIComponent(body)}`;
  return (
    <section className="sv-wrap sv-brief" aria-labelledby="brief-title">
      <div>
        <p className="sv-label">04 / Tu proyecto</p>
        <h2 id="brief-title">¿Qué quieres <em>resolver?</em></h2>
        <p>Elige los temas que te interesan. Preparamos un correo que puedes editar antes de enviarlo a {SITE_CONFIG.email}.</p>
      </div>
      <div>
        <fieldset>
          <legend className="sr-only">Prioridades de tu proyecto</legend>
          {service.bullets.map((item) => (
            <label key={item}>
              <input type="checkbox" className="sr-only" checked={selected.includes(item)}
                onChange={(event) => setSelected(event.target.checked ? [...selected, item] : selected.filter(p => p !== item))} />
              <span><Check size={14} /></span>{item}
            </label>
          ))}
        </fieldset>
        <div className="sv-actions">
          <a className="sv-primary" href={email}>Preparar correo <Mail size={16} /></a>
          <span aria-live="polite">{selected.length} de {service.bullets.length} temas</span>
        </div>
      </div>
    </section>
  );
}

export default function IndividualServicePage(props: Props) {
  const { category, service } = props;
  const { name, summary } = service;
  useEffect(() => {
    // El destino puede estar en la ficha que se acaba de cargar.
    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  useEffect(() => {
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousTitle = document.title;
    const previousDescription = description?.content;
    document.title = `${name} | ${category.shortName} · LEVECS`;
    if (description) description.content = summary;
    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) description.content = previousDescription;
    };
  }, [name, summary, category.shortName]);

  return (
    <article className="sv-page">
      <ServiceHero {...props} />
      <ServiceWalkthrough service={service} category={category} />
      <ServiceExample service={service} category={category} />
      <Questions service={service} onOpenContact={props.onOpenContact} />
      <ServiceBrief service={service} />
      <section className="sv-wrap sv-section">
        <p className="sv-label">05 / Más servicios</p>
        <h2>Explora <em>{category.shortName}.</em></h2>
        <div className="sv-related">
          {category.capabilities.filter((s) => s.id !== service.id).map((item) => {
            const Icon = serviceIcons[item.id];
            return (
              <RouterLink key={item.id} to={servicePath(category.slug, item.id)}>
                <Icon aria-hidden size={22} strokeWidth={1.5} />
                <span>{item.name}<small>{item.shortTag}</small></span>
                <ArrowUpRight size={18} />
              </RouterLink>
            );
          })}
        </div>
        <RouterLink to="/servicios#catalogo-servicios" className="sv-inline">
          <FolderOpen size={17} /> Ver catálogo completo
        </RouterLink>
      </section>
    </article>
  );
}
