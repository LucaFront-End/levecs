import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUp, Check, CircleDot } from 'lucide-react';
import { serviceGuides } from '@/data/serviceGuides';
import type { ServiceCapability, ServiceDetailSpec } from '@/data/servicesData';
import { CapabilitySimulationCanvas } from './CapabilityLiveStage';
import { serviceIcons } from './ServiceCore';

interface Props {
  service: ServiceCapability;
  category: ServiceDetailSpec;
}

function ServiceFlow({ service }: Pick<Props, 'service'>) {
  const { signals } = serviceGuides[service.id];
  const Icon = serviceIcons[service.id];
  return (
    <div className="sv-flow">
      <svg viewBox="0 0 500 200" preserveAspectRatio="none" aria-hidden="true">
        {[33, 100, 167].map((y) => (
          <g key={y}>
            <path d={`M115 ${y} C215 ${y},186 100,266 100 H405`} fill="none" stroke="#3466ac" />
            <path d={`M115 ${y} C215 ${y},186 100,266 100 H405`} fill="none" stroke="#63e5ff"
              strokeWidth="3" strokeDasharray="21 330" className="service-data-line" style={{ animationDelay: `-${y / 85}s` }} />
          </g>
        ))}
      </svg>
      {signals.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
      <div><Icon aria-hidden size="54%" strokeWidth={1.6} /></div>
      <strong>{signals[3]}</strong>
    </div>
  );
}

const views = ['Arquitectura', 'Flujo de trabajo', 'Simulación', 'Alcance'];
const focusPoint = () => window.innerHeight * (window.innerWidth < 900 ? 0.71 : 0.54);

export function ServiceWalkthrough({ service, category }: Props) {
  const { stages } = serviceGuides[service.id];
  const timeline = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const visible = useInView(timeline, { margin: '100px 0px' });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const update = () => {
      if (!timeline.current) return;
      const y = focusPoint();
      const bounds = timeline.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (y - bounds.top) / bounds.height));
      timeline.current.style.setProperty('--read', String(progress));
      const steps = Array.from(timeline.current.children);
      const next = steps.findIndex((step) => step.getBoundingClientRect().bottom > y);
      setActive(next === -1 ? steps.length - 1 : next);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, [visible]);

  function jump(i: number) {
    const rect = timeline.current?.children[i]?.getBoundingClientRect();
    if (!rect) return;
    window.scrollTo({
      top: window.scrollY + rect.top + rect.height / 2 - focusPoint(),
      behavior: reduced ? 'instant' : 'smooth',
    });
  }

  return (
    <section id="alcance" className="sv-wrap sv-section" aria-labelledby="alcance-title">
      <div className="sv-intro">
        <div>
          <p className="sv-label">01 / Alcance del servicio</p>
          <h2 id="alcance-title">Qué hacemos <em>por tu equipo.</em></h2>
        </div>
        <p>{service.objective}</p>
      </div>
      <div className="sv-story">
        <div className="sv-pin">
          <div className={`sv-stage sv-stage-${active}`}>
            <div className="sv-console-head">
              <span><CircleDot size={13} />{views[active]}</span>
              <span>{service.code} &nbsp; / &nbsp; 0{active + 1}</span>
            </div>
            <div className="sv-stage-view">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="sv-scene"
                  initial={{ opacity: 0, y: reduced ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduced ? 0 : -10 }}
                  transition={{ duration: reduced ? 0 : 0.35 }}
                >
                  {active === 0 && (
                    <div className="sv-scan">
                      <img src={category.isometricSrc} alt={`Arquitectura de ${category.navLabel}`} loading="lazy" />
                      <span aria-hidden="true" />
                    </div>
                  )}
                  {active === 1 && <ServiceFlow service={service} />}
                  {active === 2 && visible && (
                    <div className="sv-simulation"><CapabilitySimulationCanvas capId={service.id} /></div>
                  )}
                  {active === 3 && (
                    <ul className="sv-checks">
                      {service.bullets.map((point, i) => (
                        <motion.li key={point} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduced ? 0 : i * 0.09 }}>
                          <Check size={16} aria-hidden />{point}
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="sv-steps" role="group" aria-label="Recorrer el alcance">
              <button type="button" disabled={active === 0} onClick={() => jump(active - 1)} aria-label="Paso anterior"><ArrowUp size={16} /></button>
              {stages.map(([title], i) => (
                <button
                  key={title} type="button" aria-label={`Ir al paso ${i + 1}: ${title}`}
                  aria-current={i === active ? 'step' : undefined}
                  onClick={() => jump(i)}
                >0{i + 1}</button>
              ))}
              <button type="button" disabled={active === stages.length - 1} onClick={() => jump(active + 1)} aria-label="Paso siguiente"><ArrowDown size={16} /></button>
            </div>
          </div>
        </div>
        <ol ref={timeline} className="sv-timeline">
          {stages.map(([title, detail], i) => (
            <li key={title} aria-current={i === active ? 'step' : undefined}>
              <div>
                <span className="sv-step-index">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
