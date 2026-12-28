/**
 * Wix Headless CMS-ready Services Architecture Layer.
 * Fuente auténtica: documentos oficiales LEVECS (Ciberseguridad MSSP, Infraestructura Cloud, Redes & Telecomm).
 * En la Etapa 2 estas estructuras se alimentarán directamente desde colecciones de Wix Data.
 */

import type { ServiceId } from './serviceGuides';

export type ServiceSlug =
  | 'ciberseguridad-mssp'
  | 'cloud-infraestructura'
  | 'redes-telecom';

export interface ServiceCapability {
  id: ServiceId;
  code: string;
  name: string;
  shortTag: string;
  summary: string;
  objective: string;
  example: { title: string; description: string; planning: string };
  bullets: string[];
  metricValue: string;
  metricLabel: string;
  coverage: string;
}

export interface ServiceUseCase {
  id: string;
  tag: string;
  title: string;
  description: string;
  outcome: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ServiceOnboardingPhase {
  step: string;
  window: string;
  title: string;
  detail: string;
}

export interface ServiceSlaTier {
  level: string;
  label: string;
  response: string;
  scope: string;
}

export interface ServiceFaqItem {
  id: string;
  question: string;
  answer: string;
  highlight: string;
}

export interface ServiceBeamNode {
  label: string;
  sublabel: string;
  iconKey:
    | 'shield'
    | 'network'
    | 'laptop'
    | 'lock'
    | 'server'
    | 'radar'
    | 'cpu'
    | 'hardDrive'
    | 'database'
    | 'cloud'
    | 'wifi'
    | 'building'
    | 'phone'
    | 'headphones'
    | 'activity';
  partnerLogo?: string;
}

export interface ServiceDetailSpec {
  slug: ServiceSlug;
  index: string;
  code: string;
  navLabel: string;
  shortName: string;
  eyebrow: string;
  heroTitlePlain: string;
  heroTitleItalic: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  commandImage: string;
  commandImageAlt: string;
  isometricSrc: string;
  accentHex: string;
  softAccentHex: string;
  heroMetrics: Array<{ value: string; label: string }>;
  overviewSummary: string;
  capabilities: ServiceCapability[];
  beamSpec: {
    badge: string;
    hubTitle: string;
    hubSubtitle: string;
    leftNodes: [ServiceBeamNode, ServiceBeamNode, ServiceBeamNode];
    rightNodes: [ServiceBeamNode, ServiceBeamNode, ServiceBeamNode];
    footerCaption: string;
  };
  useCases: ServiceUseCase[];
  onboarding: ServiceOnboardingPhase[];
  slaTiers: ServiceSlaTier[];
  partners: Array<{ name: string; logo: string }>;
  faqs: ServiceFaqItem[];
}

export const SERVICES_OVERVIEW_HERO = {
  eyebrow: 'PORTAFOLIO INTEGRAL · LEVECS',
  titlePlain: 'Tres ecosistemas. ',
  titleItalic: 'Una sola arquitectura.',
  subtitle:
    'Protegemos, alojamos y conectamos tu operación con Ciberseguridad MSSP, Infraestructura Cloud Híbrida y Redes Gestionadas bajo un mismo estándar 24×7.',
  image: '/assets/services/services-hero-atrium.jpg?v=1',
  imageAlt:
    'Pabellón arquitectónico de cristal al anochecer con tres monolitos zafiro interconectados',
  commandImage: '/assets/services/services-cybersoc-command.jpg?v=1',
  commandImageAlt: 'Sala arquitectónica minimalista CyberSOC y NOC 24×7 al anochecer',
  metrics: [
    { value: '16', label: 'Módulos gestionados' },
    { value: '24×7', label: 'CyberSOC & NOC activo' },
    { value: '99.98%', label: 'Continuidad SLA' },
    { value: '360°', label: 'Cobertura multicapa' },
  ],
};

export const SERVICES_LIST: ServiceDetailSpec[] = [
  // ===========================================================================
  // 01 · CIBERSEGURIDAD MSSP
  // ===========================================================================
  {
    slug: 'ciberseguridad-mssp',
    index: '01',
    code: 'SRV-01 · MSSP',
    navLabel: 'Ciberseguridad MSSP',
    shortName: 'Ciberseguridad',
    eyebrow: 'CIBERSEGURIDAD GESTIONADA MSSP · 24×7',
    heroTitlePlain: 'Defensa activa que anticipa, ',
    heroTitleItalic: 'aísla y responde.',
    heroSubtitle:
      'Reducimos tu superficie de ataque integrando perímetro FWaaS, endpoints EDR, tráfico interno NDR, WAF y respuesta gestionada CyberSOC 24×7 sin fricción operativa.',
    heroImage: '/assets/projects/project-cyber-mssp.jpg?v=1',
    heroImageAlt: 'Bóveda arquitectónica con anillos concéntricos de cristal zafiro',
    commandImage: '/assets/services/services-cybersoc-command.jpg?v=1',
    commandImageAlt: 'Centro de operaciones CyberSOC de estética arquitectónica',
    isometricSrc: '/assets/isometric/iso-cyber.png?v=6',
    accentHex: '#60A5FA',
    softAccentHex: '#EBF3FF',
    heroMetrics: [
      { value: '24×7', label: 'CyberSOC & MDR' },
      { value: '1.8s', label: 'Aislamiento EDR' },
      { value: '−99.4%', label: 'Falsos positivos' },
      { value: '360°', label: 'Capas protegidas' },
    ],
    overviewSummary:
      'Un solo servicio continuo que protege entornos on-premise, cloud e híbridos integrando prevención, detección profunda y contención quirúrgica.',
    capabilities: [
      {
        id: 'fwaas',
        example: {
          title: 'Una nueva sucursal necesita acceso a tu red',
          description: 'Al abrir una sede, ventas necesita entrar al sistema comercial y los visitantes solo necesitan internet. LEVECS separa los accesos, administra las reglas y revisa cuáles dejaron de usarse.',
          planning: 'Número de sedes, enlaces y equipos de firewall actuales.',
        },
        code: 'MSS-01',
        name: 'Firewall as a Service (FWaaS)',
        shortTag: 'Físico · Virtual · Cloud',
        summary:
          'Operación continua de firewalls de nueva generación con equipo, licenciamiento, depuración de reglas obsoletas y segmentación estratégica.',
        objective:
          'Blindar la frontera de red con políticas auditadas periódicamente y alta disponibilidad verificada.',
        bullets: [
          'Equipamiento y licenciamiento administrado',
          'ABM controlado de reglas y revisión periódica',
          'Optimización de políticas obsoletas o riesgosas',
          'Monitoreo de eventos críticos y disponibilidad',
        ],
        metricValue: 'NGFW',
        metricLabel: 'Perímetro activo',
        coverage: '24×7',
      },
      {
        id: 'edr',
        example: {
          title: 'Una alerta en la laptop de un colaborador',
          description: 'El equipo de TI recibe una alerta fuera de horario. LEVECS revisa la actividad del dispositivo, coordina el aislamiento si corresponde y entrega el contexto necesario para atender el incidente.',
          planning: 'Cantidad de computadoras y servidores, sistemas operativos y solución de protección actual.',
        },
        code: 'MSS-02',
        name: 'EDR as a Service',
        shortTag: 'Endpoints & Servidores',
        summary:
          'Agentes inteligentes desplegados y afinados en cada equipo y servidor para frenar ransomware, malware y scripts anómalos antes de que escalen.',
        objective:
          'Aislar en segundos cualquier endpoint comprometido protegiendo al resto de la organización.',
        bullets: [
          'Despliegue, tuning y exclusiones controladas',
          'Detección de ransomware y scripts maliciosos',
          'Aislamiento inmediato de equipos comprometidos',
          'Análisis inicial, contexto técnico y escalamiento',
        ],
        metricValue: '1.8s',
        metricLabel: 'Aislamiento host',
        coverage: '24×7',
      },
      {
        id: 'ndr',
        example: {
          title: 'Dispositivos que no admiten un agente',
          description: 'En una planta conviven equipos industriales y computadoras de oficina. La supervisión del tráfico interno permite reconocer actividad fuera de lo habitual y relacionarla con las alertas de otros sistemas.',
          planning: 'Número de sedes, segmentos de red y tipos de dispositivos conectados.',
        },
        code: 'MSS-03',
        name: 'NDR as a Service',
        shortTag: 'Tráfico Este-Oeste',
        summary:
          'Visibilidad profunda del tráfico interno para descubrir beaconing, movimiento lateral, exfiltración silenciosa o canales de comando y control (C2).',
        objective:
          'Eliminar puntos ciegos internos correlacionando la red con los eventos de endpoint y perímetro.',
        bullets: [
          'Identificación de patrones sospechosos en vivo',
          'Detección de movimiento lateral, C2 y exfiltración',
          'Correlación directa red + endpoint + perímetro',
          'Recomendaciones de hardening y contención',
        ],
        metricValue: '0',
        metricLabel: 'Puntos ciegos',
        coverage: '24×7',
      },
      {
        id: 'waf',
        example: {
          title: 'Una campaña aumenta el tráfico de tu tienda',
          description: 'Un comercio recibe más visitas durante una promoción. El equipo ajusta las políticas de protección del sitio y revisa los bloqueos para que los clientes puedan completar sus compras.',
          planning: 'Aplicaciones y API que deseas proteger, plataforma de alojamiento y volumen aproximado de visitas.',
        },
        code: 'MSS-04',
        name: 'WAF as a Service',
        shortTag: 'Web Apps & APIs',
        summary:
          'Protección administrada para aplicaciones publicadas en internet (on-premise o cloud) mitigando intentos de explotación y falsos positivos.',
        objective:
          'Mantener tus portales, APIs y servicios críticos disponibles frente a ataques web automatizados y dirigidos.',
        bullets: [
          'Políticas WAF administradas y reglas a medida',
          'Mitigación de ataques web comunes (OWASP)',
          'Afinación continua para evitar falsos positivos',
          'Monitoreo permanente de intentos de explotación',
        ],
        metricValue: 'OWASP',
        metricLabel: 'Apps blindadas',
        coverage: '24×7',
      },
      {
        id: 'cybersoc-mdr',
        example: {
          title: 'Muchas alertas para un solo equipo de TI',
          description: 'Distintas herramientas generan avisos sobre un mismo evento. Los analistas los reúnen en un caso, valoran el impacto y coordinan la respuesta con los responsables de tu empresa.',
          planning: 'Herramientas de monitoreo actuales, horario de atención y procesos prioritarios.',
        },
        code: 'MSS-05',
        name: 'CyberSOC 24×7 & MDR Avanzado',
        shortTag: 'SOC + Investigación + Contención',
        summary:
          'Vigilancia centralizada, validación humana de amenazas reales y ejecución coordinada de contención — sumando madurez inmediata sin armar un SOC interno.',
        objective:
          'Reducir tiempos de detección y contención eliminando el ruido operativo de alertas aisladas.',
        bullets: [
          'Monitoreo centralizado y correlación 24×7×365',
          'Priorización real de alertas con contexto técnico',
          'Ejecución o coordinación directa de contención',
          'Informes ejecutivos y mejora continua',
        ],
        metricValue: 'MDR',
        metricLabel: 'Respuesta real',
        coverage: '24×7×365',
      },
      {
        id: 'va-pentest',
        example: {
          title: 'Una revisión antes de la próxima auditoría',
          description: 'El área de TI necesita decidir qué corregir primero. Una evaluación con alcance acordado organiza los hallazgos por impacto y presenta recomendaciones para dirección y para los responsables técnicos.',
          planning: 'Alcance previsto, fecha de la revisión y tipo de informe que necesita tu organización.',
        },
        code: 'MSS-06',
        name: 'Vulnerabilidades & Pentesting',
        shortTag: 'VA Recurrente + Red Team',
        summary:
          'Evaluación periódica de exposición combinada con simulación controlada de ataques reales para demostrar impacto tangible antes que un atacante.',
        objective:
          'Priorizar remediaciones con evidencia práctica y respaldar auditorías y cumplimiento.',
        bullets: [
          'Escaneo recurrente e inventario de exposición',
          'Simulación controlada con evidencia de explotación',
          'Priorización de hallazgos por riesgo de negocio',
          'Guía ejecutiva y técnica para corrección ágil',
        ],
        metricValue: 'Red Team',
        metricLabel: 'Evidencia real',
        coverage: 'Programado',
      },
    ],
    beamSpec: {
      badge: 'TOPOLOGÍA · DEFENSA ACTIVA 360°',
      hubTitle: 'CyberSOC 24×7',
      hubSubtitle: 'Correlación & Respuesta MDR',
      leftNodes: [
        { label: 'WAF & APIs', sublabel: 'Tráfico web', iconKey: 'shield' },
        { label: 'FWaaS NGFW', sublabel: 'Perímetro', iconKey: 'network' },
        { label: 'Sensor NDR', sublabel: 'Este-Oeste', iconKey: 'radar' },
      ],
      rightNodes: [
        { label: 'Endpoints EDR', sublabel: 'Aislamiento 1.8s', iconKey: 'laptop' },
        { label: 'Servidores', sublabel: 'Activos críticos', iconKey: 'server' },
        { label: 'Pentesting', sublabel: 'Remediación', iconKey: 'lock' },
      ],
      footerCaption:
        'Cada evento de red, perímetro, aplicación y endpoint converge en nuestro CyberSOC 24×7 para validar amenazas reales y contener en segundos.',
    },
    useCases: [
      {
        id: 'ransomware-shield',
        tag: 'ESCENARIO 01 · RANSOMWARE',
        title: 'Contención automática fuera de horario.',
        description:
          'EDR + NDR + MDR bloquean scripts cifradores y movimiento lateral a las 3 AM antes de alcanzar tus servidores productivos.',
        outcome: 'Operación intacta · Sin paro',
        imageSrc: '/assets/services/services-cybersoc-command.jpg?v=1',
        imageAlt: 'Sala arquitectónica CyberSOC en operación nocturna',
      },
      {
        id: 'hybrid-audit',
        tag: 'ESCENARIO 02 · AUDITORÍA & EXPOSICIÓN',
        title: 'Visibilidad ejecutiva para cumplimiento.',
        description:
          'Vulnerabilidades priorizadas por riesgo real y pruebas de pentesting controlado listas para comités y auditorías exigentes.',
        outcome: 'Cierre medible de brechas',
        imageSrc: '/assets/projects/project-cyber-mssp.jpg?v=1',
        imageAlt: 'Anillos Zero-Trust de cristal zafiro',
      },
    ],
    onboarding: [
      {
        step: '01',
        window: 'Días 1–5',
        title: 'Diagnóstico & Mapa de Superficie',
        detail: 'Inventario de activos expuestos, reglas de firewall y criticidad por entorno.',
      },
      {
        step: '02',
        window: 'Días 6–14',
        title: 'Despliegue sin Fricción',
        detail: 'Activación gradual de sensores NDR, agentes EDR, políticas WAF y colectores.',
      },
      {
        step: '03',
        window: 'Días 15–21',
        title: 'Tuning & Cero Falsos Positivos',
        detail: 'Ajuste fino de umbrales, playbooks de escalamiento y protocolos de aislamiento.',
      },
      {
        step: '04',
        window: 'Día 22+',
        title: 'Operación CyberSOC 24×7',
        detail: 'Monitoreo continuo, reportes ejecutivos mensuales y ciclos de mejora.',
      },
    ],
    slaTiers: [
      {
        level: 'P1',
        label: 'Crítico · Amenaza activa',
        response: '< 15 min',
        scope: 'Aislamiento inmediato EDR/FW, investigación MDR y sala de crisis directa.',
      },
      {
        level: 'P2',
        label: 'Alto · Anomalía confirmada',
        response: '< 30 min',
        scope: 'Validación técnica contextual, contención controlada y plan de remediación.',
      },
      {
        level: 'P3',
        label: 'Medio · Tuning & políticas',
        response: '< 4 hrs',
        scope: 'ABM de reglas FW/WAF, exclusiones auditadas y soporte preventivo.',
      },
    ],
    partners: [
      { name: 'Hillstone Networks', logo: '/assets/partners/hillstone.png?v=2' },
      { name: 'Sangfor', logo: '/assets/partners/sangfor.png?v=2' },
      { name: 'Microsoft', logo: '/assets/partners/microsoft.png?v=2' },
      { name: 'AWS', logo: '/assets/partners/aws.png?v=2' },
    ],
    faqs: [
      {
        id: 'faq-soc',
        question: '¿Necesito tener un equipo interno de seguridad para contratar MSSP?',
        answer:
          'No. Precisamente diseñamos CyberSOC 24×7 y MDR para entregarte madurez operativa inmediata sin construir un equipo interno 24×7. Trabajamos en coordinación cercana con tu área de TI actual.',
        highlight: 'Madurez día 1',
      },
      {
        id: 'faq-tools',
        question: '¿Puedo integrar mis firewalls o servidores actuales?',
        answer:
          'Sí. Operamos entornos físicos, virtuales, cloud e híbridos — tanto con infraestructura ya existente como bajo modelos administrados llave en mano.',
        highlight: '100% adaptable',
      },
      {
        id: 'faq-va-pt',
        question: '¿Cuál es la diferencia entre Vulnerability Assessment y Pentesting?',
        answer:
          'El análisis de vulnerabilidades es recurrente para medir exposición e inventariar riesgos; el Pentesting Avanzado simula ataques controlados para demostrar explotación real e impacto en el negocio.',
        highlight: 'Enfoque complementario',
      },
      {
        id: 'faq-false-pos',
        question: '¿Cómo evitan saturarnos con alertas falsas?',
        answer:
          'Correlacionamos telemetría de red, perímetro y endpoint con validación humana MDR antes de escalarte un incidente: solo recibes eventos confirmados con contexto técnico y pasos claros.',
        highlight: '−99.4% ruido',
      },
    ],
  },

  // ===========================================================================
  // 02 · LEVECS CLOUD & INFRAESTRUCTURA
  // ===========================================================================
  {
    slug: 'cloud-infraestructura',
    index: '02',
    code: 'SRV-02 · CLOUD',
    navLabel: 'Cloud & Infraestructura',
    shortName: 'Cloud & HCI',
    eyebrow: 'LEVECS CLOUD, HÍBRIDA & HIPERCONVERGENCIA',
    heroTitlePlain: 'Cada carga en su ',
    heroTitleItalic: 'arquitectura ideal.',
    heroSubtitle:
      'Orquestamos nuestra nube privada LV-CLOUD junto con AWS, Microsoft Azure, infraestructura hiperconvergente on-premise y bóvedas BaaS inmutables.',
    heroImage: '/assets/projects/project-aws-cloud.jpg?v=1',
    heroImageAlt: 'Atrio arquitectónico cloud de hormigón y cristal con luz zafiro',
    commandImage: '/assets/projects/project-industrial-hci.jpg?v=1',
    commandImageAlt: 'Bóveda monolítica de hiperconvergencia y respaldo inmutable',
    isometricSrc: '/assets/isometric/iso-cloud.png?v=6',
    accentHex: '#34D399',
    softAccentHex: '#ECFDF5',
    heroMetrics: [
      { value: 'LV-CLOUD', label: 'Nube privada IaaS' },
      { value: 'AWS / Az', label: 'Multicloud gestionado' },
      { value: '0 min', label: 'Migración sin paro' },
      { value: 'BaaS', label: 'Backup inmutable' },
    ],
    overviewSummary:
      'Combinamos soberanía y baja latencia de nube privada con elasticidad en AWS y Azure, modernización física HCI y recuperación garantizada ante ransomware.',
    capabilities: [
      {
        id: 'lv-cloud',
        example: {
          title: 'Producción y pruebas en espacios separados',
          description: 'Tu equipo necesita probar una nueva versión sin interferir con los usuarios. LEVECS prepara entornos separados en la nube privada y ajusta la capacidad de cada uno según su uso.',
          planning: 'Cargas de trabajo, consumo de cómputo y almacenamiento, y sedes que necesitan acceso.',
        },
        code: 'CLD-01',
        name: 'LV-CLOUD Privada & Híbrida',
        shortTag: 'IaaS Dedicado / Compartido',
        summary:
          'Nuestra propia plataforma IaaS para desplegar máquinas virtuales, almacenamiento, redes virtuales y ambientes productivos, QA o desarrollo.',
        objective:
          'Ofrecer cómputo confiable con segmentación lógica, soberanía de datos y conectividad directa con tus sedes.',
        bullets: [
          'Cómputo dedicado o compartido según criticidad',
          'Redes virtuales y segmentación lógica avanzada',
          'Ambientes de producción, QA y desarrollo',
          'Respaldo integrado y crecimiento bajo demanda',
        ],
        metricValue: 'IaaS',
        metricLabel: 'Nube propia',
        coverage: '24×7',
      },
      {
        id: 'aws-azure',
        example: {
          title: 'Crece el gasto de nube entre proyectos',
          description: 'Cuando desarrollo y producción comparten recursos, cuesta explicar el gasto mensual. El equipo revisa el consumo por entorno, propone ajustes y planea los cambios con los responsables de cada aplicación.',
          planning: 'Proveedor actual, número de entornos y prioridades de migración o de optimización de costos.',
        },
        code: 'CLD-02',
        name: 'Gestión AWS & Microsoft Azure',
        shortTag: 'Diseño · Migración · FinOps',
        summary:
          'Aprovisionamiento, diseño de arquitectura base, seguridad cloud, migración gradual y operación diaria para escalar sin sobresaltos de consumo.',
        objective:
          'Aprovechar la elasticidad de la nube pública manteniendo orden, seguridad y control financiero.',
        bullets: [
          'Landing zones seguras y redes interconectadas',
          'Despliegue de VMs y servicios administrados',
          'Revisión periódica de consumo y optimización',
          'Monitoreo de disponibilidad e incidentes 24×7',
        ],
        metricValue: 'FinOps',
        metricLabel: 'Costo optimizado',
        coverage: '24×7',
      },
      {
        id: 'onprem-hci',
        example: {
          title: 'Tus servidores llegan al fin de su vida útil',
          description: 'Una empresa necesita renovar equipos y mantener aplicaciones dentro de sus instalaciones. LEVECS revisa la capacidad actual y diseña una transición por etapas a una plataforma consolidada.',
          planning: 'Inventario general de servidores, virtualización actual y ventanas disponibles para mantenimiento.',
        },
        code: 'CLD-03',
        name: 'On-Premise & Hiperconvergencia',
        shortTag: 'Servidores · Virtualización · HCI',
        summary:
          'Consultoría, suministro, modernización y soporte de plataformas físicas críticas: servidores, almacenamiento, virtualización y clusters HCI.',
        objective:
          'Renovar hardware obsoleto, consolidar plataformas dispersas y elevar la disponibilidad de aplicaciones críticas.',
        bullets: [
          'Venta consultiva + implementación profesional',
          'Clusters hiperconvergentes de alta disponibilidad',
          'Consolidación de servidores y almacenamiento',
          'Acompañamiento técnico en todo el ciclo de vida',
        ],
        metricValue: 'HCI',
        metricLabel: 'Alta disponibilidad',
        coverage: '8×5 / 24×7',
      },
      {
        id: 'baas',
        example: {
          title: 'Recuperar archivos de una fecha anterior',
          description: 'Un área sobrescribe una carpeta compartida. El equipo revisa las copias disponibles según la política de retención y coordina con el usuario la recuperación de la versión que necesita.',
          planning: 'Volumen de datos, frecuencia de cambio y plazo durante el cual necesitas conservar las copias.',
        },
        code: 'CLD-04',
        name: 'Backup as a Service (BaaS)',
        shortTag: 'Bóveda Inmutable Cloud',
        summary:
          'Ejecución, supervisión y resguardo completo de respaldos en la nube propia de LEVECS con políticas de retención y restauración ágil bajo demanda.',
        objective:
          'Proteger la continuidad del negocio frente a ransomware, errores humanos o fallas de infraestructura.',
        bullets: [
          'Almacenamiento resguardado dentro de LV-CLOUD',
          'Políticas de retención y copias inmutables',
          'Restauración controlada bajo demanda',
          'Supervisión continua del estado de respaldos',
        ],
        metricValue: 'WORM',
        metricLabel: 'Anti-ransomware',
        coverage: '24×7',
      },
      {
        id: 'backup-storage',
        example: {
          title: 'Los archivos históricos ocupan el espacio de trabajo',
          description: 'Una organización acumula documentos de varios años. LEVECS separa la información de uso diario del archivo histórico y establece criterios de conservación y recuperación por área.',
          planning: 'Capacidad ocupada, crecimiento estimado y necesidades de archivo de cada área.',
        },
        code: 'CLD-05',
        name: 'Backup & Storage Gestionado',
        shortTag: 'Retención & Archivado',
        summary:
          'Plataforma centralizada de almacenamiento escalable, conservación, archivado y recuperación estructurada según criticidad y crecimiento.',
        objective:
          'Ordenar el crecimiento de datos y garantizar disponibilidad inmediata ante cualquier incidente o auditoría.',
        bullets: [
          'Almacenamiento operativo centralizado y seguro',
          'Políticas de conservación y archivado por área',
          'Optimización continua de capacidad y costos',
          'Pruebas periódicas de recuperación efectiva',
        ],
        metricValue: '100%',
        metricLabel: 'Datos trazables',
        coverage: '24×7',
      },
    ],
    beamSpec: {
      badge: 'TOPOLOGÍA · ORQUESTACIÓN HÍBRIDA',
      hubTitle: 'LV-CLOUD Core',
      hubSubtitle: 'Nube Privada & Enlace Híbrido',
      leftNodes: [
        { label: 'Datacenter', sublabel: 'On-Premise', iconKey: 'server' },
        { label: 'Clusters HCI', sublabel: 'Lenovo / Virtual', iconKey: 'cpu' },
        { label: 'Sedes Remotas', sublabel: 'Tráfico cifrado', iconKey: 'building' },
      ],
      rightNodes: [
        {
          label: 'Amazon AWS',
          sublabel: 'Contingencia / Escala',
          iconKey: 'cloud',
          partnerLogo: '/assets/partners/aws.png?v=2',
        },
        {
          label: 'Microsoft Azure',
          sublabel: 'Apps de negocio',
          iconKey: 'cloud',
          partnerLogo: '/assets/partners/microsoft.png?v=2',
        },
        { label: 'Bóveda BaaS', sublabel: 'Copia inmutable', iconKey: 'database' },
      ],
      footerCaption:
        'Una experiencia unificada que conecta tu datacenter, LV-CLOUD, AWS y Azure bajo políticas consistentes de seguridad, capacidad y respaldo.',
    },
    useCases: [
      {
        id: 'hybrid-dr',
        tag: 'ESCENARIO 01 · PRODUCCIÓN + CONTINGENCIA',
        title: 'Producción en LV-CLOUD, contingencia en AWS.',
        description:
          'Costos predecibles y baja latencia en el día a día con capacidad elástica de recuperación inmediata en nube pública.',
        outcome: 'Resiliencia híbrida comprobada',
        imageSrc: '/assets/projects/project-aws-cloud.jpg?v=1',
        imageAlt: 'Infraestructura híbrida conectando nube privada y AWS',
      },
      {
        id: 'plant-baas',
        tag: 'ESCENARIO 02 · MODERNIZACIÓN SIN PARO',
        title: 'Cargas sensibles en HCI + backup en nube propia.',
        description:
          'Renovación controlada de servidores locales y resguardo inmutable automatizado en LV-CLOUD para proteger plantas y ERP.',
        outcome: 'RPO 15 min · Cero pérdidas',
        imageSrc: '/assets/projects/project-industrial-hci.jpg?v=1',
        imageAlt: 'Bóveda de hiperconvergencia y backup inmutable en planta industrial',
      },
    ],
    onboarding: [
      {
        step: '01',
        window: 'Semana 1',
        title: 'Assessment de Cargas & Costos',
        detail: 'Evaluación de rendimiento, dependencias, crecimiento y plataforma óptima por carga.',
      },
      {
        step: '02',
        window: 'Semana 2',
        title: 'Arquitectura Base & Landing Zone',
        detail: 'Diseño de redes virtuales, segmentación de seguridad, identidad y políticas BaaS.',
      },
      {
        step: '03',
        window: 'Semana 3',
        title: 'Migración Gradual Controlada',
        detail: 'Ventanas planificadas y validación de continuidad para cero interrupción operativa.',
      },
      {
        step: '04',
        window: 'Continuo',
        title: 'Operación, Capacidad & FinOps',
        detail: 'Monitoreo 24×7, pruebas de restauración y optimización permanente de consumo.',
      },
    ],
    slaTiers: [
      {
        level: 'P1',
        label: 'Crítico · Indisponibilidad prod',
        response: '< 15 min',
        scope: 'Activación inmediata de failover / restauración y escalamiento directo a arquitectos cloud.',
      },
      {
        level: 'P2',
        label: 'Alto · Degradación de carga',
        response: '< 30 min',
        scope: 'Análisis de capacidad, almacenamiento o conectividad híbrida con corrección prioritaria.',
      },
      {
        level: 'P3',
        label: 'Medio · Cambios & provisión',
        response: '< 4 hrs',
        scope: 'Nuevas VMs, ajustes de red virtual, políticas de retención y optimización FinOps.',
      },
    ],
    partners: [
      { name: 'AWS', logo: '/assets/partners/aws.png?v=2' },
      { name: 'Microsoft', logo: '/assets/partners/microsoft.png?v=2' },
      { name: 'Red Hat', logo: '/assets/partners/redhat.png?v=2' },
      { name: 'Veeam', logo: '/assets/partners/veeam.png?v=2' },
      { name: 'Lenovo', logo: '/assets/partners/lenovo.png?v=2' },
      { name: 'Sangfor', logo: '/assets/partners/sangfor.png?v=2' },
    ],
    faqs: [
      {
        id: 'faq-hybrid',
        question: '¿Cómo decido qué va en LV-CLOUD y qué en AWS o Azure?',
        answer:
          'Lo definimos juntos en el assessment inicial evaluando latencia, soberanía, licenciamiento y elasticidad. Es muy común operar ERP y datos sensibles en LV-CLOUD y cargas elásticas o analítica en AWS/Azure.',
        highlight: 'Mix óptimo',
      },
      {
        id: 'faq-baas-own',
        question: '¿Dónde se almacenan físicamente los respaldos BaaS?',
        answer:
          'En la infraestructura cloud propia de LEVECS (LV-CLOUD), administrada, monitoreada y verificada por nuestro equipo bajo políticas de retención e inmutabilidad contra ransomware.',
        highlight: 'Nube propia',
      },
      {
        id: 'faq-migration',
        question: '¿La migración a nube o HCI interrumpe nuestra operación?',
        answer:
          'No. Diseñamos esquemas híbridos de coexistencia y migración gradual en ventanas planificadas con pruebas previas de rollback para garantizar continuidad total.',
        highlight: '0 min paro',
      },
      {
        id: 'faq-hw',
        question: '¿También suministran hardware para proyectos on-premise?',
        answer:
          'Sí. Integramos venta consultiva de servidores, almacenamiento y HCI (Lenovo, Sangfor, etc.) junto con instalación, virtualización y soporte de ciclo de vida.',
        highlight: 'Llave en mano',
      },
    ],
  },

  // ===========================================================================
  // 03 · REDES, TELECOM & WORKPLACE
  // ===========================================================================
  {
    slug: 'redes-telecom',
    index: '03',
    code: 'SRV-03 · REDES',
    navLabel: 'Redes, Telecom & Workplace',
    shortName: 'Redes & NOC',
    eyebrow: 'REDES, COMUNICACIONES UNIFICADAS & NOC 24×7',
    heroTitlePlain: 'Conectividad silenciosa. ',
    heroTitleItalic: 'Operación ininterrumpida.',
    heroSubtitle:
      'Diseñamos y operamos redes LAN/WiFi 6E corporativas, telefonía cloud UCaaS, gestión de puestos de trabajo y vigilancia proactiva NOC 24×7.',
    heroImage: '/assets/projects/project-multisite-noc.jpg?v=1',
    heroImageAlt: 'Campus corporativos modernos conectados al anochecer con líneas ópticas',
    commandImage: '/assets/services/services-cybersoc-command.jpg?v=1',
    commandImageAlt: 'Centro de Operaciones de Red NOC 24×7',
    isometricSrc: '/assets/isometric/iso-redes.png?v=6',
    accentHex: '#38BDF8',
    softAccentHex: '#EBF3FF',
    heroMetrics: [
      { value: '99.98%', label: 'Uptime SLA' },
      { value: 'WiFi 6E', label: 'Alta densidad' },
      { value: 'UCaaS', label: 'Voz & video cloud' },
      { value: '24×7', label: 'NOC permanente' },
    ],
    overviewSummary:
      'La columna vertebral que mantiene conectadas oficinas, plantas, campus y colaboradores remotos con visibilidad total y soporte experto.',
    capabilities: [
      {
        id: 'lan-wifi',
        example: {
          title: 'Una bodega cambia su distribución',
          description: 'Al mover estantes y ampliar el área de operación cambian las necesidades de cobertura. El equipo revisa la distribución de la red y separa los accesos de colaboradores, equipos operativos e invitados.',
          planning: 'Número de sedes, superficie aproximada y cantidad de dispositivos por zona.',
        },
        code: 'NET-01',
        name: 'Red LAN & WiFi 6E Gestionada',
        shortTag: 'Oficinas · Plantas · Campus',
        summary:
          'Diseño, despliegue, administración centralizada y monitoreo 24×7 de conectividad cableada e inalámbrica de alto desempeño.',
        objective:
          'Garantizar cobertura estable y segura para usuarios, dispositivos IoT y operaciones críticas multisede.',
        bullets: [
          'Diseño de cobertura de alta densidad',
          'Acceso segmentado seguro por perfil y VLAN',
          'Administración centralizada de múltiples sedes',
          'Monitoreo proactivo de desempeño 24×7',
        ],
        metricValue: 'WiFi 6E',
        metricLabel: 'Cobertura total',
        coverage: '24×7',
      },
      {
        id: 'ucaas',
        example: {
          title: 'La misma extensión en oficina y en casa',
          description: 'Un equipo alterna entre sucursales y trabajo remoto. La telefonía, las reuniones y los mensajes se integran en una plataforma que acompaña a cada usuario cuando cambia de ubicación.',
          planning: 'Usuarios, extensiones, sucursales y sistema telefónico actual.',
        },
        code: 'NET-02',
        name: 'UCaaS · Comunicaciones Unificadas',
        shortTag: 'Voz · Video · Movilidad',
        summary:
          'Plataforma empresarial en la nube que unifica telefonía, mensajería, videoconferencia y presencia reemplazando PBX tradicionales legados.',
        objective:
          'Habilitar trabajo híbrido y remoto con escalabilidad inmediata entre sucursales y equipos.',
        bullets: [
          'Telefonía HD, reuniones y mensajería centralizadas',
          'Trabajo híbrido y movilidad nativa multisede',
          'Eliminación de dependencias de PBX obsoletos',
          'Altas y escalamiento ágil de usuarios y sedes',
        ],
        metricValue: 'HD Cloud',
        metricLabel: 'Sin PBX legado',
        coverage: '24×7',
      },
      {
        id: 'workplace',
        example: {
          title: 'Incorporar personal en distintas ciudades',
          description: 'Al ingresar nuevos colaboradores, la mesa de ayuda coordina la preparación de equipos, los accesos y las actualizaciones. Después centraliza las solicitudes de soporte del día a día.',
          planning: 'Cantidad de colaboradores, tipo de dispositivos, ubicaciones y horarios de soporte.',
        },
        code: 'NET-03',
        name: 'End User & Workplace Management',
        shortTag: 'Puesto de Trabajo Moderno',
        summary:
          'Administración integral del entorno tecnológico del colaborador: dispositivos, SO, productividad, parches, accesos y mesa de ayuda ágil.',
        objective:
          'Mejorar la experiencia del empleado, reducir incidentes diarios y reforzar la seguridad del endpoint.',
        bullets: [
          'Soporte centralizado de usuarios y dispositivos',
          'Gestión ágil de altas, cambios y bajas (ABM)',
          'Ciclo de vida, parches y hardening de equipos',
          'Continuidad fluida del puesto híbrido',
        ],
        metricValue: 'RMM',
        metricLabel: 'Equipos al día',
        coverage: '8×5 / 24×7',
      },
      {
        id: 'polizas',
        example: {
          title: 'El horario de soporte cambia según la operación',
          description: 'Una oficina trabaja de lunes a viernes y una planta opera también de noche. La póliza permite acordar horarios y responsables de escalamiento de acuerdo con la criticidad de cada plataforma.',
          planning: 'Plataformas, horarios de operación y procesos que requieren atención fuera del horario hábil.',
        },
        code: 'NET-04',
        name: 'Pólizas Especializadas 8×5 y 24×7',
        shortTag: 'Respaldo Técnico Formal',
        summary:
          'Atención correctiva, gestión formal de incidentes, asesoría operativa y escalamiento experto sobre tus plataformas tecnológicas clave.',
        objective:
          'Reducir tiempos de afectación contando con ingenieros senior disponibles según la criticidad del negocio.',
        bullets: [
          'Cobertura flexible 8×5 hábil o 24×7 continua',
          'Atención rápida de incidentes y causa raíz',
          'Escalamiento estructurado por severidad',
          'Acompañamiento técnico y recomendaciones',
        ],
        metricValue: 'SLA',
        metricLabel: 'Póliza flexible',
        coverage: '8×5 / 24×7',
      },
      {
        id: 'noc',
        example: {
          title: 'Una sucursal reporta lentitud intermitente',
          description: 'El centro de operaciones revisa la evolución del enlace, registra el incidente y coordina su atención. El historial permite identificar recurrencias y dar seguimiento al proveedor.',
          planning: 'Sedes, enlaces, equipos a supervisar y horarios críticos de la operación.',
        },
        code: 'NET-05',
        name: 'Centro de Operaciones de Red (NOC)',
        shortTag: 'Supervisión 24×7×365',
        summary:
          'Vigilancia en tiempo real de salud operativa de red, enlaces, conectividad, nube y plataformas para anticipar degradaciones antes del corte.',
        objective:
          'Disponer de un centro de operaciones permanente y trazabilidad formal sin construirlo internamente.',
        bullets: [
          'Monitoreo de infraestructura crítica en tiempo real',
          'Detección temprana de fallas y degradaciones',
          'Escalamiento inmediato según criticidad',
          'Trazabilidad formal y reportes de disponibilidad',
        ],
        metricValue: '99.98%',
        metricLabel: 'Disponibilidad',
        coverage: '24×7×365',
      },
    ],
    beamSpec: {
      badge: 'TOPOLOGÍA · MALLA MULTISEDE 24×7',
      hubTitle: 'LEVECS NOC 24×7',
      hubSubtitle: 'Monitoreo & Trazabilidad',
      leftNodes: [
        {
          label: 'LAN & WiFi 6E',
          sublabel: 'Aruba gestionado',
          iconKey: 'wifi',
          partnerLogo: '/assets/partners/aruba.png?v=2',
        },
        { label: 'Sedes & Plantas', sublabel: 'Enlaces críticos', iconKey: 'building' },
        { label: 'Voz & Video IP', sublabel: 'Troncales cloud', iconKey: 'phone' },
      ],
      rightNodes: [
        { label: 'Cloud UCaaS', sublabel: 'Colaboración HD', iconKey: 'headphones' },
        { label: 'Pólizas SLA', sublabel: 'Soporte 8×5/24×7', iconKey: 'activity' },
        { label: 'Workplace', sublabel: 'Usuarios & equipos', iconKey: 'laptop' },
      ],
      footerCaption:
        'Todas tus oficinas, plantas, llamadas en la nube y puestos de trabajo supervisados bajo un único tablero de salud operativa 24×7.',
    },
    useCases: [
      {
        id: 'multisite-campus',
        tag: 'ESCENARIO 01 · CAMPUS & PLANTAS',
        title: 'Alta densidad sin zonas muertas ni cortes.',
        description:
          'WiFi 6E segmentado y enlaces supervisados en oficinas corporativas, plantas industriales, hospitales, hoteles y CEDIS.',
        outcome: '99.98% uptime · −40% incidencias',
        imageSrc: '/assets/projects/project-multisite-noc.jpg?v=1',
        imageAlt: 'Torres corporativas conectadas en red multisede al anochecer',
      },
      {
        id: 'hybrid-workplace',
        tag: 'ESCENARIO 02 · TRABAJO HÍBRIDO & UCAAS',
        title: 'Un solo número y soporte desde cualquier lugar.',
        description:
          'Migración limpia desde PBX físicos hacia UCaaS en la nube con mesa de ayuda centralizada para cada colaborador.',
        outcome: 'Escalabilidad inmediata multisede',
        imageSrc: '/assets/services/services-cybersoc-command.jpg?v=1',
        imageAlt: 'Centro de operaciones NOC gestionando conectividad y colaboración',
      },
    ],
    onboarding: [
      {
        step: '01',
        window: 'Días 1–7',
        title: 'Site Survey & Diagnóstico de Red',
        detail: 'Evaluación de cobertura RF, cuellos de botella, PBX actual y mapa de sedes.',
      },
      {
        step: '02',
        window: 'Días 8–18',
        title: 'Implementación & Segmentación',
        detail: 'Despliegue LAN/WiFi, VLANs seguras y aprovisionamiento de extensiones UCaaS.',
      },
      {
        step: '03',
        window: 'Días 19–25',
        title: 'Integración al NOC 24×7',
        detail: 'Alta de sensores, umbrales proactivos, mesa de tickets y matriz de escalamiento.',
      },
      {
        step: '04',
        window: 'Día 26+',
        title: 'Operación Continua & Póliza SLA',
        detail: 'Vigilancia permanente, reportes de salud y optimización ante crecimiento.',
      },
    ],
    slaTiers: [
      {
        level: 'P1',
        label: 'Crítico · Enlace o sede caída',
        response: '< 15 min',
        scope: 'Notificación proactiva, diagnóstico inmediato y coordinación de contingencia o carrier.',
      },
      {
        level: 'P2',
        label: 'Alto · Degradación WiFi / Voz',
        response: '< 30 min',
        scope: 'Aislamiento de interferencia, latencia o pérdida de paquetes con restablecimiento ágil.',
      },
      {
        level: 'P3',
        label: 'Medio · Altas & Workplace',
        response: '< 4 hrs',
        scope: 'ABM de usuarios, nuevas extensiones UCaaS, parches y soporte de puesto de trabajo.',
      },
    ],
    partners: [
      { name: 'Aruba Networks', logo: '/assets/partners/aruba.png?v=2' },
      { name: 'Microsoft', logo: '/assets/partners/microsoft.png?v=2' },
      { name: 'Hillstone Networks', logo: '/assets/partners/hillstone.png?v=2' },
      { name: 'Lenovo', logo: '/assets/partners/lenovo.png?v=2' },
    ],
    faqs: [
      {
        id: 'faq-noc-vs-helpdesk',
        question: '¿Qué diferencia hay entre el NOC 24×7 y End User Support?',
        answer:
          'El NOC vigila continuamente la salud de la infraestructura (enlaces, switches, WiFi, nube y servidores); End User Support asiste directamente a tus colaboradores con sus equipos, apps y accesos diarios.',
        highlight: 'Cobertura total',
      },
      {
        id: 'faq-ucaas-numbers',
        question: '¿Podemos conservar nuestros números actuales al migrar a UCaaS?',
        answer:
          'Sí. Planificamos la portabilidad y transición progresiva sin cortar atención telefónica ni depender de hardware PBX en sitio.',
        highlight: 'Migración limpia',
      },
      {
        id: 'faq-8x5-24x7',
        question: '¿Puedo empezar con póliza 8×5 y luego escalar a 24×7?',
        answer:
          'Totalmente. Nuestras pólizas están diseñadas de forma modular para acompañar el crecimiento, nuevos turnos o apertura de sucursales.',
        highlight: 'Escalable',
      },
      {
        id: 'faq-industries',
        question: '¿En qué tipos de instalaciones implementan LAN/WiFi?',
        answer:
          'Oficinas corporativas, plantas industriales, campus educativos, centros logísticos, hospitales, hoteles y operaciones multisede en todo México.',
        highlight: 'Alta densidad',
      },
    ],
  },
];

export const ALL_SERVICE_MODULES = SERVICES_LIST.flatMap((pillar) =>
  pillar.capabilities.map((cap) => ({
    ...cap,
    pillarSlug: pillar.slug,
    pillarName: pillar.shortName,
    pillarIndex: pillar.index,
  }))
);

export const SERVICES_OVERVIEW_FAQS: ServiceFaqItem[] = [
  {
    id: 'ov-modular',
    question: '¿Debo contratar los tres ecosistemas o puedo iniciar con uno solo?',
    answer:
      'Puedes iniciar exactamente donde tengas mayor prioridad —por ejemplo solo CyberSOC 24×7, solo BaaS inmutable o solo póliza NOC— y escalar de forma modular bajo el mismo equipo y plataforma de tickets.',
    highlight: '100% modular',
  },
  {
    id: 'ov-existing',
    question: '¿Trabajan sobre la infraestructura que ya tenemos instalada?',
    answer:
      'Sí. Integramos y administramos entornos on-premise, AWS, Azure o híbridos existentes, optimizando inversiones previas antes de recomendar cualquier renovación de hardware.',
    highlight: 'Sin ataduras',
  },
  {
    id: 'ov-team',
    question: '¿Cómo conviven con nuestro departamento interno de TI?',
    answer:
      'Nos sumamos como una extensión senior de tu equipo: asumimos la carga operativa 24×7, monitoreo, parches y contención para que tu área interna se enfoque en proyectos estratégicos.',
    highlight: 'Coexistencia ágil',
  },
  {
    id: 'ov-onboarding',
    question: '¿Cuánto tarda iniciar operación formal?',
    answer:
      'Dependiendo del alcance, la puesta en marcha inicial y visibilidad en vivo se logra entre 2 y 4 semanas con ventanas planificadas y cero interrupción operativa.',
    highlight: '2–4 semanas',
  },
];

export function servicePath(category: ServiceSlug, id: string): string {
  return `/servicios/${category}/${id}`;
}

export function getServiceBySlug(slug: string): ServiceDetailSpec | undefined {
  return SERVICES_LIST.find((s) => s.slug === slug);
}
