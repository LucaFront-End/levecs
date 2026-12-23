import React from 'react';
import {
  ServiceBeamDiagram,
  type ControlledStepHighlight,
  type TopologyVariant,
} from '@/components/services/ServiceBeamDiagram';
import type { ServiceBeamNode } from '@/data/servicesData';

interface Silent24hIsometricStageProps {
  activeScene: number; // 0 = Ciberseguridad, 1 = Cloud, 2 = Redes
  activeStep: number; // 0..3 synchronized narrative step
  onSelectStep: (stepIndex: number) => void;
}

interface HomeSceneConfig {
  variant: TopologyVariant;
  badge: string;
  headerMetric: string;
  hubTitle: string;
  hubSubtitle: string;
  leftNodes: [ServiceBeamNode, ServiceBeamNode, ServiceBeamNode];
  rightNodes: [ServiceBeamNode, ServiceBeamNode, ServiceBeamNode];
  nodeStepTargets: [number, number, number, number, number, number];
  steps: [
    ControlledStepHighlight,
    ControlledStepHighlight,
    ControlledStepHighlight,
    ControlledStepHighlight,
  ];
}

const HOME_24H_SCENES: Record<number, HomeSceneConfig> = {
  // 01 · 03:14 AM — Horizontal Laser Firewall Barrier & Sonar Inspection Pipeline
  0: {
    variant: 'cyber',
    badge: '03:14 AM · DEFENSA ACTIVA 360°',
    headerMetric: 'AISLAMIENTO < 1.8s',
    hubTitle: 'CyberSOC 24×7',
    hubSubtitle: 'Correlación & MDR',
    leftNodes: [
      { label: 'WAF & APIs', sublabel: 'Frontera web', iconKey: 'shield' },
      { label: 'FWaaS NGFW', sublabel: 'Perímetro', iconKey: 'network' },
      { label: 'Sensor NDR', sublabel: 'Este-Oeste', iconKey: 'radar' },
    ],
    rightNodes: [
      { label: 'Agentes EDR', sublabel: 'Contención 1.8s', iconKey: 'laptop' },
      { label: 'Servidores', sublabel: 'Producción', iconKey: 'server' },
      { label: 'Pentesting', sublabel: 'VA & Red Team', iconKey: 'lock' },
    ],
    nodeStepTargets: [0, 0, 1, 2, 1, 3],
    steps: [
      {
        activeNodeIndices: [0, 1, 2],
        badge: 'MSS-01 · FILTRADO',
        caption: 'Perímetro FW/WAF y red interna NDR inspeccionados en vivo.',
      },
      {
        activeNodeIndices: [2, 4],
        badge: 'MSS-02 · CYBERSOC',
        caption: 'Correlación continua 24×7 sin ruido sobre servidores críticos.',
      },
      {
        activeNodeIndices: [1, 3, 4],
        badge: 'MSS-03 · CONTENCIÓN MDR',
        caption: 'Amenaza aislada en 1.8s por EDR/MDR; producción 100% activa.',
        emerald: true,
      },
      {
        activeNodeIndices: [0, 4, 5],
        badge: 'MSS-04 · RED TEAM',
        caption: 'Pentesting recurrente cerrando brechas antes que un atacante.',
        emerald: true,
      },
    ],
  },

  // 02 · 11:40 AM — Vertical 3-Stratum Hybrid Cloud & Immutable BaaS Stack
  1: {
    variant: 'cloud',
    badge: '11:40 AM · ORQUESTACIÓN HÍBRIDA',
    headerMetric: 'LATENCIA 1.2 ms',
    hubTitle: 'LV-CLOUD Core',
    hubSubtitle: 'Nube Privada & Enlace Híbrido',
    leftNodes: [
      { label: 'Datacenter', sublabel: 'On-Premise', iconKey: 'server' },
      { label: 'Clusters HCI', sublabel: 'Lenovo NVMe', iconKey: 'cpu' },
      { label: 'Sedes & VLANs', sublabel: 'Red privada', iconKey: 'building' },
    ],
    rightNodes: [
      {
        label: 'Amazon AWS',
        sublabel: 'Multi-AZ',
        iconKey: 'cloud',
        partnerLogo: '/assets/partners/aws.png?v=2',
      },
      {
        label: 'Microsoft Azure',
        sublabel: 'Escala elástica',
        iconKey: 'cloud',
        partnerLogo: '/assets/partners/microsoft.png?v=2',
      },
      { label: 'Bóveda BaaS', sublabel: 'Backup WORM', iconKey: 'database' },
    ],
    nodeStepTargets: [0, 2, 0, 1, 1, 3],
    steps: [
      {
        activeNodeIndices: [0, 2],
        badge: 'CLD-01 · LV-CLOUD',
        caption: 'Cargas críticas en nube privada con soberanía y baja latencia.',
      },
      {
        activeNodeIndices: [3, 4],
        badge: 'CLD-02 · MULTICLOUD',
        caption: 'Desborde elástico automático hacia AWS y Microsoft Azure.',
      },
      {
        activeNodeIndices: [0, 1, 2],
        badge: 'CLD-03 · HIPERCONVERGENCIA',
        caption: 'Sincronización de alta disponibilidad entre clusters HCI y nube.',
      },
      {
        activeNodeIndices: [1, 5],
        badge: 'CLD-04 · BAAS INMUTABLE',
        caption: 'Copias selladas anti-ransomware en LV-CLOUD listas para restaurar.',
        emerald: true,
      },
    ],
  },

  // 03 · 18:30 PM — 360° Radial Star Constellation Around Circular NOC 24×7 Hub
  2: {
    variant: 'network',
    badge: '18:30 PM · MALLA MULTISEDE 24×7',
    headerMetric: '99.98% UPTIME SLA',
    hubTitle: 'LEVECS NOC 24×7',
    hubSubtitle: 'Monitoreo & Trazabilidad',
    leftNodes: [
      {
        label: 'LAN & WiFi 6E',
        sublabel: 'Alta densidad',
        iconKey: 'wifi',
        partnerLogo: '/assets/partners/aruba.png?v=2',
      },
      { label: 'Sedes & Plantas', sublabel: 'Fibra corporativa', iconKey: 'building' },
      { label: 'Voz & Video IP', sublabel: 'Troncales SIP', iconKey: 'phone' },
    ],
    rightNodes: [
      { label: 'Cloud UCaaS', sublabel: 'Colaboración HD', iconKey: 'headphones' },
      { label: 'Pólizas SLA', sublabel: 'Soporte 8×5/24×7', iconKey: 'activity' },
      { label: 'Workplace', sublabel: 'Usuarios & RMM', iconKey: 'laptop' },
    ],
    nodeStepTargets: [0, 0, 1, 1, 2, 3],
    steps: [
      {
        activeNodeIndices: [0, 1],
        badge: 'NET-01 · ACCESO SEGURO',
        caption: 'Cobertura WiFi 6E Aruba y switching segmentado en cada sede.',
      },
      {
        activeNodeIndices: [2, 3],
        badge: 'NET-02 · UCAAS CLOUD',
        caption: 'Telefonía empresarial, videoconferencia y movilidad sin PBX legados.',
      },
      {
        activeNodeIndices: [0, 1, 4],
        badge: 'NET-03 · NOC PROACTIVO',
        caption: 'Supervisión 24×7 anticipando degradaciones antes de cualquier corte.',
        emerald: true,
      },
      {
        activeNodeIndices: [3, 5],
        badge: 'NET-04 · WORKPLACE',
        caption: 'Gestión remota de equipos, parches y soporte ágil al colaborador.',
      },
    ],
  },
};

/**
 * Reutiliza exactamente el mismo ServiceBeamDiagram de las páginas de Servicios,
 * cambiando dinámicamente entre sus 3 topologías arquitectónicas bien distintas
 * (01 Pipeline Escudo Cyber, 02 Estratos Verticales Cloud, 03 Constelación Radial NOC).
 */
export const Silent24hIsometricStage: React.FC<Silent24hIsometricStageProps> = ({
  activeScene,
  activeStep,
  onSelectStep,
}) => {
  const cfg = HOME_24H_SCENES[activeScene] ?? HOME_24H_SCENES[0];

  return (
    <div className="relative mx-auto w-full max-w-[700px] select-none">
      <ServiceBeamDiagram
        variant={cfg.variant}
        compact
        badge={cfg.badge}
        headerMetric={cfg.headerMetric}
        hubTitle={cfg.hubTitle}
        hubSubtitle={cfg.hubSubtitle}
        leftNodes={cfg.leftNodes}
        rightNodes={cfg.rightNodes}
        footerCaption=""
        activeStep={activeStep}
        stepHighlights={cfg.steps}
        nodeStepTargets={cfg.nodeStepTargets}
        onSelectStep={onSelectStep}
      />
    </div>
  );
};
