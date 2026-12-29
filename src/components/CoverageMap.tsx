import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { ArrowUpRight, Cloud, Globe2, Pause, PhoneCall, Play, RadioTower, ShieldCheck, Wifi, X, ZoomIn, ZoomOut } from 'lucide-react';
import { RouterLink } from '../lib/router';
import { servicePath } from '../data/servicesData';
import './coverage.css';

// Coordenadas en el SVG de Natural Earth (1000 × 1000, proyección ortográfica).
const origin = { x: 360.5, y: 292.8 };
const mexico = [
  {
    id: 'mty', name: 'MTY', city: 'Monterrey', x: 388.6, y: 253.3,
    icon: RadioTower, topic: 'Monitoreo',
    curve: 'Q344 247', labelX: 628, labelY: 292, miniX: 460, miniY: 215,
    title: 'Redes entre plantas y oficinas',
    text: 'El NOC vigila los enlaces de cada sede. Si falla una conexión, identifica los sitios afectados y coordina la recuperación.',
    link: servicePath('redes-telecom', 'noc'), label: 'Monitoreo de red',
  },
  {
    id: 'bajio', name: 'Bajío', city: 'Bajío', x: 376.8, y: 290.2,
    icon: Wifi, topic: 'LAN y WiFi',
    curve: 'Q367 276', labelX: 680, labelY: 472, miniX: 469, miniY: 260,
    title: 'Conectividad en planta',
    text: 'Separamos el tráfico de equipos de producción, personal y visitantes. Así, cada dispositivo accede solo a los recursos que necesita.',
    link: servicePath('redes-telecom', 'lan-wifi'), label: 'Red LAN y WiFi',
  },
  {
    id: 'cdmx', name: 'CDMX', city: 'Ciudad de México', x: 392.9, y: 302,
    icon: ShieldCheck, topic: 'CyberSOC',
    curve: 'Q372 315', labelX: 632, labelY: 701, miniX: 467, miniY: 347,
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

// Ejemplos de servicios regionales, sin atribuir sedes físicas a los puntos.
const regional = [
  {
    ...latam, id: 'cloud', x: 580, y: 425, curve: 'Q522 180',
    icon: Cloud, topic: 'Nube',
  },
  {
    id: 'security', city: 'Latinoamérica', x: 779, y: 551, curve: 'Q762 87',
    icon: ShieldCheck, topic: 'Seguridad',
    title: 'Protección de equipos remotos',
    text: 'Si una laptop muestra actividad sospechosa, el equipo de seguridad analiza la alerta y puede aislarla de la red, aunque esté en otro país.',
    link: servicePath('ciberseguridad-mssp', 'edr'), label: 'Protección con EDR',
  },
  {
    id: 'communications', city: 'Latinoamérica', x: 647, y: 750, curve: 'Q802 331',
    icon: PhoneCall, topic: 'Telefonía',
    title: 'Llamadas entre sedes',
    text: 'Un equipo puede atender una llamada desde su computadora y transferirla a una extensión de otra sede sin cambiar de plataforma.',
    link: servicePath('redes-telecom', 'ucaas'), label: 'Comunicaciones unificadas',
  },
];
const stops = [...regional, ...mexico];
type Spot = (typeof stops)[number];
const regionFor = (point: Spot) => 'labelX' in point ? point.id : latam.id;
const dwell = 6200;
const start = `M${origin.x} ${origin.y}`;
const route = (point: Spot) => `${start} ${point.curve} ${point.x} ${point.y}`;

// La miniatura en Impacto usa la misma proyección con un recorte de México.
const miniPoints = [{ ...latam, ...origin, name: 'GDL', miniX: 302, miniY: 321 }, ...mexico];

export function CoverageMap({ active, onSelect }: MapProps) {
  return (
    <div className="geo-mini relative mx-auto aspect-[272/213] max-w-[375px]"
      role="group" aria-label="Selecciona una ruta en México">
      <img src="/assets/bento/mexico.svg" alt="" loading="lazy" width="272" height="213" className="size-full" />
      <svg viewBox="253 161 272 213" className="absolute inset-0 size-full" aria-hidden="true">
        {mexico.map(p => (
          <path key={p.id} d={route(p)} stroke="white" strokeWidth="1.6" fill="none"
            opacity={active === latam || active === p ? 1 : .42} />
        ))}
        {miniPoints.map(p => (
          <path key={p.id} d={`M${p.x} ${p.y} L${p.miniX} ${p.miniY}`}
            stroke={p.id === active.id ? '#0057e1' : '#6994c9'} strokeWidth=".95" />
        ))}
      </svg>
      {miniPoints.map(p => (
        <button type="button" key={p.id} onClick={() => onSelect(p.id)}
          aria-label={p.id === latam.id ? 'Guadalajara, ver todas las rutas' : `Ruta a ${p.city}`}
          aria-pressed={p.id === active.id}
          style={{ left: `${(p.miniX - 253) / 272 * 100}%`, top: `${(p.miniY - 161) / 213 * 100}%` }}>
          <span>{p.name}</span>
          <i aria-hidden="true" style={{
            left: `calc(50% + ${(p.x - p.miniX) / 2.72}cqw)`,
            top: `calc(50% + ${(p.y - p.miniY) / 2.72}cqw)`,
          }} />
        </button>
      ))}
    </div>
  );
}

// El mismo encuadre para el mapa, los trazos y los controles HTML.
const zoom = 3.55;
const focus = { x: 386, y: 278 };
const closeX = (x: number) => 500 + zoom * (x - focus.x);
const closeY = (y: number) => 500 + zoom * (y - focus.y);
const position = (x: number, y: number) => ({ left: `${x / 10}%`, top: `${y / 10}%` });

interface GlobeProps {
  wide: boolean;
  picked: Spot | null;
  expanded: boolean;
  tour: 'idle' | 'playing' | 'paused';
  onPreview: (spot: Spot | null, keyboard?: boolean) => void;
  onPick: (spot: Spot) => void;
  onClose: () => void;
  onZoom: () => void;
  onPlay: () => void;
}

function Globe({ wide, picked, expanded, tour, onPreview, onPick, onClose, onZoom, onPlay }: GlobeProps) {
  const playing = tour === 'playing';
  const x = wide ? origin.x : closeX(origin.x);
  const y = wide ? origin.y : closeY(origin.y);
  const anchorX = wide ? 262 : 298;
  const anchorY = wide ? 211 : 640;
  const points = wide ? regional : mexico;
  const zoomText = wide ? 'Acercar a México' : 'Ver Latinoamérica';
  const current = picked ? stops.indexOf(picked) : -1;
  const controls = (p: Spot) => ({
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType === 'mouse') onPreview(p);
    },
    onFocus: (event: React.FocusEvent) => {
      if (event.currentTarget.matches(':focus-visible')) onPreview(p, true);
    },
    onClick: () => onPick(p),
    'aria-expanded': expanded && picked === p,
    'aria-controls': expanded && picked === p ? 'coverage-info coverage-tip' : 'coverage-info',
    'data-point': p.id,
    'data-lit': picked === p,
  });

  return (
    <div className="geo-visual" data-view={wide ? 'region' : 'mexico'}>
      <div className="geo-field" onPointerLeave={() => onPreview(null)}
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) onPreview(null); }}>
        <div className="geo-aperture" aria-hidden="true">
          <div className="geo-camera" style={{
            transform: wide ? 'none' : `translate(${closeX(500) / 10 - 50}%, ${closeY(500) / 10 - 50}%) scale(${zoom})`,
          }}>
            <img src="/assets/bento/americas.svg" className="geo-earth" width="1000" height="1000" alt="" loading="lazy" draggable={false} />
            <svg viewBox="0 0 1000 1000" className="geo-traces">
              {points.map((p, i) => {
                const lit = !picked || picked === p;
                return (
                  <g key={p.id} className={`geo-route ${lit ? 'is-active' : ''}`}>
                    <path d={route(p)} pathLength="100" />
                    {lit && <path key={picked?.id ?? 'overview'} d={route(p)} pathLength="100"
                      className="geo-signal" style={{ animationDelay: picked ? '0s' : `-${i * 1.2}s` }} />}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div key={wide ? 'wide' : 'close'} className="geo-labels">
          <svg viewBox="0 0 1000 1000" aria-hidden="true">
            <path d={`M${x} ${y} L${anchorX + 42} ${anchorY} H${anchorX}`} />
            {!wide && mexico.map(p => (
              <path key={p.id} opacity={picked === p ? 1 : .5} d={`M${closeX(p.x)} ${closeY(p.y)} L${p.labelX - 36} ${p.labelY} H${p.labelX}`} />
            ))}
          </svg>
          <button type="button" className="geo-origin" style={position(anchorX, anchorY)}
            aria-label={`Guadalajara · ${zoomText}`} onClick={onZoom}>
            Guadalajara
            <i className="geo-dot is-origin" aria-hidden="true" style={{
              left: `calc(100% + ${(x - anchorX) / 10}cqw)`, top: `calc(50% + ${(y - anchorY) / 10}cqw)`,
            }} />
          </button>
          {wide ? regional.map(p => (
            <button key={p.id} type="button" className="geo-hotspot" {...controls(p)}
              style={position(p.x, p.y)} aria-label={`Explorar ${p.topic} en Latinoamérica`}>
              <span><p.icon aria-hidden size={18} strokeWidth={1.85} /></span>
            </button>
          )) : mexico.map(p => (
            <button key={p.id} type="button" className="geo-pin" {...controls(p)}
              aria-label={`Mostrar cobertura en ${p.city}`} style={position(p.labelX, p.labelY)}>
              <span>{p.id === 'cdmx' ? p.name : p.city}</span>
              <i className="geo-dot" aria-hidden="true" style={{
                left: `${(closeX(p.x) - p.labelX) / 10}cqw`, top: `calc(50% + ${(closeY(p.y) - p.labelY) / 10}cqw)`,
              }} />
            </button>
          ))}
        </div>

        {expanded && picked && (
          <div id="coverage-tip" className="geo-tip" key={picked.id} onFocus={() => { if (playing) onPlay(); }}>
            <div className="geo-tip-caption">
              <span><picked.icon size={13} aria-hidden />{wide ? 'LATAM' : picked.id === 'cdmx' ? 'CDMX' : picked.city}</span>
              <button type="button" aria-label="Cerrar detalle del punto" onClick={onClose}><X size={15} /></button>
            </div>
            <strong>{picked.topic}</strong>
            <RouterLink to={picked.link} aria-label={`Ver servicio de ${picked.topic}`}>
              Ver servicio <ArrowUpRight aria-hidden size={14} />
            </RouterLink>
            {playing && <span className="geo-countdown" style={{ animationDuration: `${dwell}ms` }} />}
          </div>
        )}
      </div>
      <div className="geo-tools">
        <button className="geo-zoom" type="button" onClick={onZoom}>
          {wide ? <ZoomIn size={16} /> : <ZoomOut size={16} />}
          {zoomText}
        </button>
        <button className="geo-play" type="button" aria-label={playing ? 'Pausar recorrido' : tour === 'paused' ? 'Continuar recorrido' : 'Recorrer puntos'}
          onClick={onPlay} aria-pressed={playing}>
          {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
          {playing ? `Pausar · ${current + 1}/${stops.length}` : tour === 'paused' ? 'Continuar' : 'Recorrer'}
        </button>
      </div>
    </div>
  );
}

export function CoverageSection({ active, onSelect }: MapProps) {
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section);
  const wide = active.id === 'latam';
  const [pinned, setPinned] = useState<Spot | null>(null);
  const [preview, setPreview] = useState<Spot | null>(null);
  const [tour, setTour] = useState<GlobeProps['tour']>('idle');
  const playing = tour === 'playing';
  const detail = preview ?? pinned;
  const picked = detail ?? mexico.find(p => p.id === active.id) ?? null;
  const info = picked ?? active;

  const reset = useCallback(() => {
    setTour('idle');
    setPreview(null);
    setPinned(null);
  }, []);

  const closeDetail = useCallback(() => {
    if (detail && section.current?.querySelector('.geo-tip:focus-within')) {
      section.current.querySelector<HTMLButtonElement>(`[data-point="${detail.id}"]`)?.focus({ preventScroll: true });
    }
    reset();
  }, [detail, reset]);

  useEffect(() => {
    if (!detail) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDetail();
    };
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [detail, closeDetail]);

  function selectRegion(id: string) {
    reset();
    onSelect(id);
  }

  function selectPoint(point: Spot) {
    setPreview(null);
    setPinned(point);
    onSelect(regionFor(point));
  }

  function toggleTour() {
    if (playing) {
      setTour('paused');
      return;
    }
    selectPoint(tour === 'paused' && pinned ? pinned : stops[0]);
    setTour('playing');
  }

  useEffect(() => {
    // La miniatura de Impacto también puede cambiar la región seleccionada.
    if (!visible || (pinned && regionFor(pinned) !== active.id)) {
      reset();
      return;
    }
    if (!playing || !pinned) return;
    const timer = window.setTimeout(() => {
      const next = stops[stops.indexOf(pinned) + 1];
      if (!next) {
        setTour('idle');
        return;
      }
      setPinned(next);
      onSelect(regionFor(next));
    }, dwell);
    return () => window.clearTimeout(timer);
  }, [visible, active.id, playing, pinned, onSelect, reset]);

  useEffect(() => {
    // Las fuentes cambian la altura de los bloques anteriores al abrir el enlace directo.
    if (window.location.hash !== '#cobertura') return;
    const target = section.current;
    if (!target) return;
    const inset = parseFloat(getComputedStyle(target).scrollMarginTop);
    // Una fuente puede desplazar el mapa más de una pantalla en móviles pequeños.
    // No corregir la posición si el visitante ya empezó a moverse por la página.
    const controller = new AbortController();
    const cancel = () => controller.abort();
    for (const event of ['wheel', 'pointerdown', 'keydown']) {
      window.addEventListener(event, cancel, { signal: controller.signal, passive: true });
    }
    let frame = 0;
    const align = () => {
      const delta = Math.abs(target.getBoundingClientRect().top - inset);
      if (!controller.signal.aborted && window.location.hash === '#cobertura' && delta > 1) {
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
      cancel();
    };
    void document.fonts.ready.then(() => {
      if (!controller.signal.aborted && target.isConnected) {
        frame = requestAnimationFrame(() => { frame = requestAnimationFrame(align); });
      }
    });
    return () => {
      cancel();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section id="cobertura" ref={section} aria-labelledby="cobertura-title" data-visible={visible}>
      <div className="geo-shell">
        <div className="geo-intro">
          <div className="geo-kicker"><Globe2 size={16} /> Cobertura regional</div>
          <h2 id="cobertura-title">Desde México <em>a Latinoamérica.</em></h2>
          <p>Elige un punto para ver ejemplos de los servicios que gestionamos desde Guadalajara.</p>
        </div>
        <Globe wide={wide} picked={picked} expanded={!!detail} tour={tour}
          onPreview={(point, keyboard) => {
            if (!playing && !(keyboard && pinned)) setPreview(point);
          }}
          onPick={point => {
            setTour('idle');
            if (pinned === point) reset();
            else selectPoint(point);
          }}
          onClose={closeDetail}
          onZoom={() => selectRegion(wide ? 'cdmx' : 'latam')}
          onPlay={toggleTour}
        />
        <div className="geo-details">
          <div className="geo-tabs" role="group" aria-label="Explora la cobertura por región">
            {regions.map(p => (
              <button type="button" key={p.id} onClick={() => selectRegion(p.id)}
                aria-pressed={p.id === (wide ? latam.id : picked?.id)} title={p.city}>
                {p.name}
              </button>
            ))}
          </div>
          <div id="coverage-info" aria-live="polite" aria-atomic="true">
            <div key={info.id} className="geo-copy">
              <h3><span className="sr-only">{info.city}. </span>{info.title}</h3>
              <p>{info.text}</p>
              <RouterLink to={info.link}>
                {info.label} <ArrowUpRight size={16} />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
