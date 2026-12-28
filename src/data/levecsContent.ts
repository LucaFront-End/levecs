/**
 * Wix Headless CMS-ready Data Layer (Etapa 1: Diseño & Arquitectura de Contenido)
 * En la Etapa 2 estos esquemas se conectarán directamente a colecciones de Wix Data / @wix/sdk.
 */

export interface SubServiceItem {
  id: string;
  code: string;
  name: string;
  shortTag: string;
  summary: string;
  highlights: string[];
  layerIndex: number;
}

export interface EcosystemPillar {
  id: 'ciberseguridad' | 'cloud' | 'redes';
  number: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  accentHex: string;
  services: SubServiceItem[];
}

export interface Defense360Layer {
  id: string;
  code: string;
  title: string;
  domain: string;
  summary: string;
  capabilities: string[];
  elevation: number;
}

export interface MethodologyStep {
  id: string;
  step: string;
  title: string;
  tag: string;
  description: string;
  deliverable: string;
}

export interface ComparisonRow {
  id: string;
  index: string;
  dimension: string;
  moduleTag: string;
  traditional: string;
  withLevecs: string;
  beforeMetric: string;
  afterMetric: string;
}

export interface DeployedProjectItem {
  id: 'wispok-cloud' | 'industria-hci' | 'finanzas-mssp' | 'retail-redes';
  index: string;
  code: string;
  tabLabel: string;
  sector: string;
  region: string;
  titlePlain: string;
  titleItalic: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  accentHex: string;
  clientLogo?: string;
  partnerLogos: Array<{ name: string; src: string }>;
  metrics: Array<{ value: string; label: string }>;
}

export const SITE_CONFIG = {
  brandName: 'LEVECS',
  slogan: 'Construyendo tus defensas digitales',
  phone: '+52 33 3695 9577',
  phoneHref: 'tel:+523336959577',
  email: 'info@levecs.com.mx',
  emailHref: 'mailto:info@levecs.com.mx',
  location: 'Guadalajara, Jalisco · México',
  hours: 'Lun – Vie · 9:00 AM – 6:00 PM',
  operationsHours: 'CyberSOC & NOC · Operación 24/7/365',
  supportPortalUrl: 'https://soporte.levecs.com/',
  whatsappUrl: 'https://wa.link/37gnnu',
  socials: {
    linkedin: 'https://www.linkedin.com/company/levecs/',
    instagram: 'https://www.instagram.com/levecs.it/',
    facebook: 'https://www.facebook.com/p/Levecs-61555751080396/',
  },
};

export const NAV_ITEMS = [
  { label: 'Ecosistemas', href: '#ecosistemas' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Ventaja 360°', href: '#defensa-360' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Impacto', href: '#impacto' },
  { label: 'Cobertura', href: '#cobertura' },
];

export const PARTNERS = [
  { name: 'AWS', logo: '/assets/partners/aws.png?v=2' },
  { name: 'Microsoft', logo: '/assets/partners/microsoft.png?v=2' },
  { name: 'Red Hat', logo: '/assets/partners/redhat.png?v=2' },
  { name: 'Aruba Networks', logo: '/assets/partners/aruba.png?v=2' },
  { name: 'Veeam', logo: '/assets/partners/veeam.png?v=2' },
  { name: 'Sangfor', logo: '/assets/partners/sangfor.png?v=2' },
  { name: 'Hillstone Networks', logo: '/assets/partners/hillstone.png?v=2' },
  { name: 'Lenovo', logo: '/assets/partners/lenovo.png?v=2' },
];

export const ECOSYSTEM_PILLARS: EcosystemPillar[] = [
  {
    id: 'ciberseguridad',
    number: '01',
    badge: 'CIBERSEGURIDAD MSSP',
    title: 'Defensa activa que anticipa, aísla y responde.',
    subtitle: 'Vigilancia continua en entornos on-premise, cloud e híbridos.',
    description:
      'Reducimos tu superficie de ataque integrando controles perimetrales, protección de endpoints, visibilidad de tráfico interno y respuesta gestionada 24×7 sin fricción operativa.',
    metricValue: '24×7',
    metricLabel: 'CyberSOC & MDR en tiempo real',
    accentHex: '#0057E1',
    services: [
      {
        id: 'defensa-360',
        code: 'MSS-01',
        name: 'Defensa Activa 360°',
        shortTag: 'FWaaS · EDR · NDR · WAF',
        summary:
          'Protección unificada multicapa sobre perímetro, endpoints, tráfico este-oeste y aplicaciones web publicadas.',
        highlights: ['Segmentación y tuning continuo', 'Aislamiento inmediato', 'Cobertura integral 360'],
        layerIndex: 0,
      },
      {
        id: 'cybersoc',
        code: 'MSS-02',
        name: 'CyberSOC 24×7',
        shortTag: 'SOC as a Service',
        summary:
          'Monitoreo centralizado, correlación de eventos críticos y gestión estructurada de incidentes las 24 horas.',
        highlights: ['Visibilidad centralizada', 'Priorización real de alertas', 'Escalamiento experto'],
        layerIndex: 1,
      },
      {
        id: 'mdr',
        code: 'MSS-03',
        name: 'Managed Detection & Response',
        shortTag: 'MDR Avanzado',
        summary:
          'Investigación profunda, validación de amenazas en curso y ejecución coordinada de contención quirúrgica.',
        highlights: ['Cero ruido de falsos positivos', 'Contención activa', 'Madurez sin equipo interno'],
        layerIndex: 2,
      },
      {
        id: 'vuln-pentest',
        code: 'MSS-04',
        name: 'Vulnerabilidades & Pentesting',
        shortTag: 'VA + Red Team',
        summary:
          'Evaluación recurrente de exposición y simulación controlada de ataques reales sobre activos críticos.',
        highlights: ['Evidencia de explotación real', 'Priorización por riesgo', 'Guía ejecutiva y técnica'],
        layerIndex: 3,
      },
    ],
  },
  {
    id: 'cloud',
    number: '02',
    badge: 'LEVECS CLOUD & INFRAESTRUCTURA',
    title: 'Cada carga de trabajo en su arquitectura ideal.',
    subtitle: 'Nube privada LV-CLOUD, AWS, Azure e hiperconvergencia.',
    description:
      'Orquestamos esquemas híbridos y multicloud combinando nuestra nube privada IaaS con nubes públicas e infraestructura on-premise moderna para máxima resiliencia y control de costos.',
    metricValue: 'LV-CLOUD',
    metricLabel: 'Híbrida · AWS · Azure · On-Premise',
    accentHex: '#1A73FF',
    services: [
      {
        id: 'lv-cloud',
        code: 'CLD-01',
        name: 'LV-CLOUD Privada & Híbrida',
        shortTag: 'IaaS Dedicado / Híbrido',
        summary:
          'Cómputo dedicado o compartido, redes virtuales y segmentación lógica integrada con tu datacenter y sedes.',
        highlights: ['Producción, QA y Dev', 'Contingencia cruzada', 'Soberanía y baja latencia'],
        layerIndex: 0,
      },
      {
        id: 'multicloud',
        code: 'CLD-02',
        name: 'Gestión AWS & Microsoft Azure',
        shortTag: 'Arquitectura Multicloud',
        summary:
          'Diseño de arquitectura base, migración gradual, seguridad cloud, optimización de consumo y operación diaria.',
        highlights: ['Landing zones seguras', 'Optimización FinOps', 'Escalamiento elástico'],
        layerIndex: 1,
      },
      {
        id: 'onprem-hci',
        code: 'CLD-03',
        name: 'On-Premise & Hiperconvergencia',
        shortTag: 'Servidores · Virtualización · HCI',
        summary:
          'Modernización integral de plataformas físicas críticas: servidores, almacenamiento y clusters hiperconvergentes.',
        highlights: ['Consolidación de plataformas', 'Alta disponibilidad', 'Ciclo de vida completo'],
        layerIndex: 2,
      },
      {
        id: 'baas-storage',
        code: 'CLD-04',
        name: 'BaaS & Backup Gestionado',
        shortTag: 'Respaldo Inmutable Cloud',
        summary:
          'Resguardo supervisado en nube propia con políticas de retención y restauración ágil ante ransomware o fallas.',
        highlights: ['Almacenamiento en LV-Cloud', 'Recuperación bajo demanda', 'Continuidad garantizada'],
        layerIndex: 3,
      },
    ],
  },
  {
    id: 'redes',
    number: '03',
    badge: 'REDES, TELECOM & WORKPLACE',
    title: 'Conectividad silenciosa. Operación ininterrumpida.',
    subtitle: 'Acceso corporativo, colaboración cloud y NOC permanente.',
    description:
      'Diseñamos y operamos la columna vertebral de comunicación de oficinas, plantas, campus y equipos híbridos con monitoreo proactivo 24×7 y soporte especializado.',
    metricValue: 'NOC 24×7',
    metricLabel: 'Trazabilidad y continuidad de red',
    accentHex: '#0057E1',
    services: [
      {
        id: 'lan-wifi',
        code: 'NET-01',
        name: 'Red LAN & WiFi Gestionada',
        shortTag: 'Conectividad Corporativa',
        summary:
          'Diseño, despliegue y administración centralizada de acceso inalámbrico y cableado de alto desempeño.',
        highlights: ['Cobertura de alta densidad', 'Acceso seguro segmentado', 'Monitoreo continuo 24×7'],
        layerIndex: 0,
      },
      {
        id: 'ucaas',
        code: 'NET-02',
        name: 'UCaaS Comunicaciones Unificadas',
        shortTag: 'Voz · Video · Colaboración',
        summary:
          'Telefonía empresarial en la nube, videoconferencia y movilidad multisede sin dependencia de PBX legados.',
        highlights: ['Trabajo híbrido nativo', 'Escalabilidad inmediata', 'Gestión centralizada'],
        layerIndex: 1,
      },
      {
        id: 'noc-polizas',
        code: 'NET-03',
        name: 'NOC 24×7 & Pólizas 8×5 / 24×7',
        shortTag: 'Centro de Operaciones de Red',
        summary:
          'Supervisión en tiempo real de salud operativa, detección temprana de degradaciones y soporte experto con SLA.',
        highlights: ['Detección proactiva', 'Escalamiento por severidad', 'Especialistas dedicados'],
        layerIndex: 2,
      },
      {
        id: 'workplace',
        code: 'NET-04',
        name: 'End User & Workplace Management',
        shortTag: 'Puesto de Trabajo Moderno',
        summary:
          'Gestión integral del ciclo de vida de endpoints, productividad, parches y soporte ágil al colaborador.',
        highlights: ['Altas, bajas y cambios ágiles', 'Hardening de dispositivos', 'Experiencia sin pausas'],
        layerIndex: 3,
      },
    ],
  },
];

export const DEFENSE_360_LAYERS: Defense360Layer[] = [
  {
    id: 'waf',
    code: 'CAPA 04 · APLICACIONES',
    title: 'WAF as a Service',
    domain: 'Aplicaciones Web & APIs Expuestas',
    summary:
      'Blindaje continuo para aplicaciones publicadas en internet (cloud u on-premise) con reglas personalizadas y mitigación quirúrgica de intentos de explotación.',
    capabilities: ['Políticas WAF administradas', 'Mitigación de falsos positivos', 'Protección OWASP en vivo'],
    elevation: 0,
  },
  {
    id: 'fw',
    code: 'CAPA 03 · PERÍMETRO',
    title: 'Firewall as a Service',
    domain: 'Frontera Físico · Virtual · Cloud',
    summary:
      'Operación integral de firewalls de nueva generación: equipamiento, licenciamiento, depuración de reglas riesgosas y microsegmentación estratégica.',
    capabilities: ['ABM controlado de políticas', 'Auditoría de reglas obsoletas', 'Alta disponibilidad validada'],
    elevation: 1,
  },
  {
    id: 'ndr',
    code: 'CAPA 02 · RED INTERNA',
    title: 'NDR as a Service',
    domain: 'Tráfico Este-Oeste & Telemetría',
    summary:
      'Análisis profundo de tráfico interno para descubrir movimiento lateral, beaconing, comando y control (C2) o exfiltración silenciosa.',
    capabilities: ['Correlación red + endpoint', 'Detección de movimiento lateral', 'Hardening continuo de red'],
    elevation: 2,
  },
  {
    id: 'edr',
    code: 'CAPA 01 · NÚCLEO & ENDPOINTS',
    title: 'EDR as a Service + CyberSOC',
    domain: 'Servidores, Cargas Cloud & Usuarios',
    summary:
      'Agentes inteligentes con aislamiento instantáneo ante ransomware o scripts anómalos, orquestados 24×7 por analistas MDR de LEVECS.',
    capabilities: ['Aislamiento en segundos', 'Caza de ransomware y scripts', 'Respuesta guiada 24×7'],
    elevation: 3,
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'vigilancia',
    index: '01',
    dimension: 'Monitoreo & Alertas',
    moduleTag: 'CyberSOC & NOC 24×7',
    traditional:
      'Miles de alertas aisladas, ruido de falsos positivos y puntos ciegos fuera de horario.',
    withLevecs:
      'Correlación centralizada 24/7 con validación experta real sobre red, nube y endpoints.',
    beforeMetric: '8×5 reactivo',
    afterMetric: '24/7 continuo',
  },
  {
    id: 'respuesta',
    index: '02',
    dimension: 'Respuesta a Incidentes',
    moduleTag: 'Defensa 360° & MDR',
    traditional:
      'Contención manual tardía cuando el ransomware o movimiento lateral ya escaló.',
    withLevecs:
      'Aislamiento quirúrgico inmediato en perímetro (FW/WAF), tráfico interno (NDR) y equipos (EDR).',
    beforeMetric: 'Horas / días',
    afterMetric: 'Segundos',
  },
  {
    id: 'cloud-backup',
    index: '03',
    dimension: 'Nube & Respaldos',
    moduleTag: 'LV-CLOUD · AWS/Azure · BaaS',
    traditional:
      'Servidores y nubes dispersas sin gobierno unificado ni garantía real de restauración.',
    withLevecs:
      'Arquitectura híbrida orquestada con respaldos inmutables supervisados en nuestra nube.',
    beforeMetric: 'Silos frágiles',
    afterMetric: 'Híbrido seguro',
  },
  {
    id: 'conectividad',
    index: '04',
    dimension: 'Red & Colaboración',
    moduleTag: 'LAN/WiFi · UCaaS · Workplace',
    traditional:
      'Intermitencias entre sedes, dependencia de PBX legados y soporte lento al usuario.',
    withLevecs:
      'Conectividad gestionada, voz/video cloud unificados y puesto de trabajo siempre al día.',
    beforeMetric: 'Cortes frecuentes',
    afterMetric: '99.98% activo',
  },
  {
    id: 'equipo',
    index: '05',
    dimension: 'Talento & Estructura',
    moduleTag: 'Operación Llave en Mano',
    traditional:
      'Alto costo fijo y desgaste contratando y reteniendo especialistas para cubrir turnos 24/7.',
    withLevecs:
      'Un equipo senior multidisciplinario integrado como parte de tu propia área TI desde el día uno.',
    beforeMetric: 'CAPEX rígido',
    afterMetric: 'Aliado directo',
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    id: 'evaluacion',
    step: '01',
    title: 'Evaluación Inicial',
    tag: 'DIAGNÓSTICO DE EXPOSICIÓN',
    description:
      'Mapeamos activos críticos, brechas de red y vulnerabilidades explotables en toda tu infraestructura digital antes de diseñar cualquier control.',
    deliverable: 'Mapa de riesgos priorizado por criticidad de negocio',
  },
  {
    id: 'diseno',
    step: '02',
    title: 'Diseño de Arquitectura',
    tag: 'INGENIERÍA A MEDIDA',
    description:
      'Definimos la topología óptima —seguridad multicapa, LV-CLOUD híbrida, AWS/Azure o conectividad— alineada a tus procesos, cumplimiento y presupuesto.',
    deliverable: 'Blueprint técnico de continuidad y defensa',
  },
  {
    id: 'implementacion',
    step: '03',
    title: 'Implementación sin Fricción',
    tag: 'DESPLIEGUE CONTROLADO',
    description:
      'Ejecutamos migraciones, políticas y agentes bajo ventanas planificadas para modernizar tu entorno sin interrumpir un solo minuto tu operación.',
    deliverable: 'Puesta en marcha validada y transferencia clara',
  },
  {
    id: 'monitoreo',
    step: '04',
    title: 'Operación SOC & NOC 24×7',
    tag: 'ACOMPAÑAMIENTO CONTINUO',
    description:
      'Nos integramos como parte de tu propio equipo: vigilamos, afinamos detecciones, contenemos incidentes y evolucionamos tu plataforma día y noche.',
    deliverable: 'Trazabilidad en vivo, tickets claros y mejora continua',
  },
];

export const IMPACT_METRICS = [
  {
    value: '+50',
    label: 'Proyectos críticos',
    detail: 'Arquitecturas de seguridad, cloud y red concluidas con éxito en México.',
  },
  {
    value: '24/7',
    label: 'CyberSOC & NOC activo',
    detail: 'Vigilancia, correlación y respuesta ininterrumpida los 365 días.',
  },
  {
    value: '360°',
    label: 'Cobertura multicapa',
    detail: 'Perímetro, endpoints, tráfico este-oeste, nube híbrida y usuarios.',
  },
  {
    value: '+20',
    label: 'Operaciones protegidas',
    detail: 'Relaciones de largo plazo operando como extensión de tu equipo TI.',
  },
];

export const FEATURED_TESTIMONIAL = {
  quote:
    'Levecs ha sido un proveedor confiable para la operación tecnológica de Wispok, destacando por su rápida y efectiva respuesta ante incidentes. Su equipo demuestra alto nivel técnico en AWS, con implementaciones sólidas, buen criterio y enfoque en seguridad y estabilidad. Además, mantienen una operación ordenada, con seguimiento claro a través de su plataforma de tickets y una alta capacidad de adaptación a nuestras necesidades.',
  author: 'Ricardo F.',
  role: 'CTO',
  company: 'Wispok',
  companyLogo: '/assets/partners/wispok.png?v=2',
};

export const DEPLOYED_PROJECTS: DeployedProjectItem[] = [
  {
    id: 'wispok-cloud',
    index: '01',
    code: 'PRJ-01 · CLOUD & SEGURIDAD',
    tabLabel: 'SaaS & AWS',
    sector: 'Wispok · Plataforma SaaS',
    region: 'México & LATAM',
    titlePlain: 'Arquitectura AWS de alta disponibilidad ',
    titleItalic: 'y respuesta inmediata.',
    summary:
      'Operación Multi-AZ con hardening perimetral WAF, monitoreo 24×7 y seguimiento claro por SLA.',
    imageSrc: '/assets/projects/project-aws-cloud.jpg?v=1',
    imageAlt: 'Atrio arquitectónico de nube hyperscale AWS iluminado en azul zafiro',
    accentHex: '#38BDF8',
    clientLogo: '/assets/partners/wispok.png?v=2',
    partnerLogos: [
      { name: 'AWS', src: '/assets/partners/aws.png?v=2' },
      { name: 'Red Hat', src: '/assets/partners/redhat.png?v=2' },
    ],
    metrics: [
      { value: '99.99%', label: 'Estabilidad' },
      { value: '< 15m', label: 'Respuesta SLA' },
      { value: '24/7', label: 'Tickets vivos' },
    ],
  },
  {
    id: 'industria-hci',
    index: '02',
    code: 'PRJ-02 · HÍBRIDO & BAAS',
    tabLabel: 'Planta Industrial',
    sector: 'Manufactura & Operaciones',
    region: 'Bajío · Guadalajara',
    titlePlain: 'Hiperconvergencia local blindada con ',
    titleItalic: 'bóveda inmutable.',
    summary:
      'Migración sin paro productivo hacia cluster HCI sincronizado con LV-CLOUD y respaldos sellados anti-ransomware.',
    imageSrc: '/assets/projects/project-industrial-hci.jpg?v=1',
    imageAlt: 'Planta industrial moderna con bóveda de hiperconvergencia y respaldo inmutable',
    accentHex: '#34D399',
    partnerLogos: [
      { name: 'Lenovo', src: '/assets/partners/lenovo.png?v=2' },
      { name: 'Veeam', src: '/assets/partners/veeam.png?v=2' },
      { name: 'Sangfor', src: '/assets/partners/sangfor.png?v=2' },
    ],
    metrics: [
      { value: '0 min', label: 'Paro operativo' },
      { value: '15 min', label: 'RPO replicado' },
      { value: '100%', label: 'Inmutable' },
    ],
  },
  {
    id: 'finanzas-mssp',
    index: '03',
    code: 'PRJ-03 · DEFENSA 360°',
    tabLabel: 'Servicios Críticos',
    sector: 'Finanzas & Datos Sensibles',
    region: 'CDMX · Guadalajara',
    titlePlain: 'Anillo Zero-Trust 360° con ',
    titleItalic: 'contención en segundos.',
    summary:
      'NGFW, visibilidad interna NDR, agentes EDR y pentesting recurrente orquestados desde nuestro CyberSOC 24×7.',
    imageSrc: '/assets/projects/project-cyber-mssp.jpg?v=1',
    imageAlt: 'Sala arquitectónica minimalista CyberSOC con anillos de cristal zafiro',
    accentHex: '#60A5FA',
    partnerLogos: [
      { name: 'Hillstone', src: '/assets/partners/hillstone.png?v=2' },
      { name: 'Sangfor', src: '/assets/partners/sangfor.png?v=2' },
      { name: 'Microsoft', src: '/assets/partners/microsoft.png?v=2' },
    ],
    metrics: [
      { value: '1.8s', label: 'Aislamiento' },
      { value: '−99.4%', label: 'Menos ruido' },
      { value: '0', label: 'Brechas' },
    ],
  },
  {
    id: 'retail-redes',
    index: '04',
    code: 'PRJ-04 · REDES & UCAAS',
    tabLabel: 'Multisede & NOC',
    sector: 'Corporativo & Logística',
    region: 'MTY · CDMX · Occidente',
    titlePlain: 'Sedes, voz cloud y equipos en ',
    titleItalic: 'un solo pulso 24×7.',
    summary:
      'Cobertura WiFi 6E de alta densidad, colaboración UCaaS unificada y monitoreo proactivo en nuestro NOC.',
    imageSrc: '/assets/projects/project-multisite-noc.jpg?v=1',
    imageAlt: 'Vista aérea arquitectónica al anochecer con campus corporativos conectados por luz óptica',
    accentHex: '#38BDF8',
    partnerLogos: [
      { name: 'Aruba', src: '/assets/partners/aruba.png?v=2' },
      { name: 'Microsoft', src: '/assets/partners/microsoft.png?v=2' },
    ],
    metrics: [
      { value: '99.98%', label: 'Uptime red' },
      { value: '−40%', label: 'Incidencias' },
      { value: '24×7', label: 'NOC activo' },
    ],
  },
];
