import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import { ArrowUpRight, Globe2, ZoomIn, ZoomOut } from 'lucide-react';
import { RouterLink } from '../lib/router';
import { servicePath } from '../data/servicesData';
import './coverage.css';

// Coordenadas en el SVG de Natural Earth (1000 × 1000, proyección ortográfica).
const origin = { x: 360.5, y: 292.8 };
const mexico = [
  {
    id: 'mty', name: 'MTY', city: 'Monterrey', x: 388.6, y: 253.3,
    curve: 'Q344 247', labelX: 628, labelY: 292,
    title: 'Redes entre plantas y oficinas',
    text: 'El NOC vigila los enlaces de cada sede. Si falla una conexión, identifica los sitios afectados y coordina la recuperación.',
    link: servicePath('redes-telecom', 'noc'), label: 'Monitoreo de red',
  },
  {
    id: 'bajio', name: 'Bajío', city: 'Bajío', x: 376.8, y: 290.2,
    curve: 'Q367 276', labelX: 680, labelY: 472,
    title: 'Conectividad en planta',
    text: 'Separamos el tráfico de equipos de producción, personal y visitantes. Así, cada dispositivo accede solo a los recursos que necesita.',
    link: servicePath('redes-telecom', 'lan-wifi'), label: 'Red LAN y WiFi',
  },
  {
    id: 'cdmx', name: 'CDMX', city: 'Ciudad de México', x: 392.9, y: 302,
    curve: 'Q372 315', labelX: 632, labelY: 701,
    title: 'Seguridad para distintas sedes',
    text: 'El CyberSOC reúne las alertas de oficinas y sucursales. Nuestro equipo investiga cada incidente y coordina la respuesta.',
    link: servicePath('ciberseguridad-mssp', 'cybersoc-mdr'), label: 'CyberSOC y MDR',
  },
];
const latam = {
  id: 'latam', name: 'LATAM', city: 'Latinoamérica',
  title: 'Nube para equipos distribuidos',
  text: 'Administramos aplicaciones y permisos en AWS y Azure para que los equipos de distintos países trabajen en un mismo entorno.',
  link: servicePath('cloud-infraestructura', 'aws-azure'), label: 'Gestión de AWS y Azure',
};
export const regions = [latam, ...mexico];

interface MapProps {
  active: (typeof regions)[number];
  onSelect: (id: string) => void;
}

// Las líneas se abren hacia la región. No representan sedes ni enlaces físicos.
const arcs = ['Q522 180 568 414', 'Q762 87 782 540', 'Q802 331 646 752'];
const start = `M${origin.x} ${origin.y}`;
const route = (point: (typeof mexico)[number]) => `${start} ${point.curve} ${point.x} ${point.y}`;

// La miniatura en Impacto usa la misma proyección con un recorte de México.
export function CoverageMap({ active }: Pick<MapProps, 'active'>) {
  return (
    <div className="relative mx-auto aspect-[272/213] max-w-[375px]" aria-hidden="true">
      <img src="/assets/bento/mexico.svg" alt="" loading="lazy" width="272" height="213" className="size-full" />
      <svg viewBox="253 161 272 213" className="absolute inset-0 size-full">
        {mexico.map(p => (
          <g key={p.id} opacity={active === latam || active === p ? 1 : 0.42}>
            <path d={route(p)} stroke="white" strokeWidth="1.6" fill="none" />
            <circle cx={p.x} cy={p.y} r={active === p ? 5 : 3.4} fill="#051f56" stroke="white" strokeWidth="1.6" />
          </g>
        ))}
        <circle cx={origin.x} cy={origin.y} r="5.4" fill="white" stroke="#031b4b" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

// El mismo encuadre para el mapa, los trazos y los controles HTML.
const zoom = 3.55;
const focus = { x: 386, y: 278 };
const closeX = (x: number) => 500 + zoom * (x - focus.x);
const closeY = (y: number) => 500 + zoom * (y - focus.y);
const position = (x: number, y: number) => ({ left: `${x / 10}%`, top: `${y / 10}%` });

function Globe({ active, onSelect }: MapProps) {
  const wide = active === latam;
  const x = wide ? origin.x : closeX(origin.x);
  const y = wide ? origin.y : closeY(origin.y);
  const anchorX = wide ? 262 : 298;
  const anchorY = wide ? 211 : 640;
  return (
    <div className="geo-visual" data-view={wide ? 'region' : 'mexico'}>
      <div className="geo-field">
        <div className="geo-aperture" aria-hidden="true">
          <div className="geo-camera" style={{
            transform: wide ? 'none' : `translate(${closeX(500) / 10 - 50}%, ${closeY(500) / 10 - 50}%) scale(${zoom})`,
          }}>
            <img src="/assets/bento/americas.svg" className="geo-earth" width="1000" height="1000" alt="" loading="lazy" draggable={false} />
            <svg viewBox="0 0 1000 1000" className="geo-traces">
              {wide ? arcs.map((arc, i) => (
                <g key={arc} className="geo-route is-active">
                  <path d={start + arc} pathLength="100" />
                  <path d={start + arc} pathLength="100" className="geo-signal" style={{ animationDelay: `-${i * 1.2}s` }} />
                </g>
              )) : mexico.map(p => (
                <g key={p.id} className={`geo-route ${active === p ? 'is-active' : ''}`}>
                  <path d={route(p)} pathLength="100" />
                  {active === p && <path d={route(p)} className="geo-signal" pathLength="100" />}
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div key={wide ? 'wide' : 'close'} className="geo-labels">
          <svg viewBox="0 0 1000 1000" aria-hidden="true">
            <path d={`M${x} ${y} L${anchorX + 42} ${anchorY} H${anchorX}`} />
            {!wide && mexico.map(p => (
              <path key={p.id} d={`M${closeX(p.x)} ${closeY(p.y)} L${p.labelX - 36} ${p.labelY} H${p.labelX}`} />
            ))}
          </svg>
          <span className="geo-origin" style={position(anchorX, anchorY)}>Guadalajara</span>
          <span className="geo-dot is-origin" style={position(x, y)} />
          {!wide && mexico.map(p => (
            <button key={p.id} type="button" className="geo-pin"
              aria-label={`Mostrar cobertura en ${p.city}`} aria-pressed={p === active}
              style={position(p.labelX, p.labelY)} onClick={() => onSelect(p.id)}>
              <span>{p.id === 'cdmx' ? p.name : p.city}</span>
              <i className="geo-dot" aria-hidden="true" style={{
                left: `${(closeX(p.x) - p.labelX) / 10}cqw`, top: `calc(50% + ${(closeY(p.y) - p.labelY) / 10}cqw)`,
              }} />
            </button>
          ))}
        </div>
      </div>
      <button className="geo-zoom" type="button" onClick={() => onSelect(wide ? 'cdmx' : latam.id)}>
        {wide ? <ZoomIn size={16} /> : <ZoomOut size={16} />}
        {wide ? 'Acercar a México' : 'Ver Latinoamérica'}
      </button>
    </div>
  );
}

export function CoverageSection({ active, onSelect }: MapProps) {
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section);
  useEffect(() => {
    // Las fuentes cambian la altura de los bloques anteriores al abrir el enlace directo.
    if (window.location.hash !== '#cobertura') return;
    const target = section.current;
    if (!target) return;
    const inset = parseFloat(getComputedStyle(target).scrollMarginTop);
    let frame = 0;
    const align = () => {
      const delta = Math.abs(target.getBoundingClientRect().top - inset);
      if (window.location.hash === '#cobertura' && delta > 1 && delta < 100) {
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    };
    void document.fonts.ready.then(() => {
      if (target.isConnected) {
        frame = requestAnimationFrame(() => { frame = requestAnimationFrame(align); });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <section id="cobertura" ref={section} aria-labelledby="cobertura-title" data-visible={visible}>
      <div className="geo-shell">
        <div className="geo-intro">
          <div className="geo-kicker"><Globe2 size={16} /> Cobertura regional</div>
          <h2 id="cobertura-title">Desde México <em>a Latinoamérica.</em></h2>
          <p>Nuestro equipo en Guadalajara supervisa las redes, la nube y la seguridad de tus sedes.</p>
        </div>
        <Globe active={active} onSelect={onSelect} />
        <div className="geo-details">
          <div className="geo-tabs" role="group" aria-label="Explora la cobertura por región">
            {regions.map(p => (
              <button type="button" key={p.id} onClick={() => onSelect(p.id)}
                aria-pressed={active === p} title={p.city}>
                {p.name}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div key={active.id} className="geo-copy">
              <h3><span className="sr-only">{active.city}. </span>{active.title}</h3>
              <p>{active.text}</p>
              <RouterLink to={active.link}>
                {active.label} <ArrowUpRight size={16} />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
