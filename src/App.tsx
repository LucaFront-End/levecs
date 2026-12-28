import React, { useState } from 'react';
import { Defense360Explorer } from './components/Defense360Explorer';
import { DiagnosticModal } from './components/DiagnosticModal';
import { FloatingConversionSuite } from './components/FloatingConversionSuite';
import { FooterCTA } from './components/FooterCTA';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { StickyEcosystems } from './components/StickyEcosystems';
import { StickyMethodology } from './components/StickyMethodology';
import { StickyProjectsShowcase } from './components/StickyProjectsShowcase';
import { TrustAndImpact } from './components/TrustAndImpact';
import { getServiceBySlug } from './data/servicesData';
import { useRouter } from './lib/router';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';

const IndividualServicePage = React.lazy(() => import('./pages/IndividualServicePage'));

export const App: React.FC = () => {
  const { pathname } = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>(undefined);

  const openContact = (topic?: string) => {
    setSelectedTopic(topic);
    setModalOpen(true);
  };

  const renderPageContent = () => {
    if (pathname === '/servicios') {
      return <ServicesOverviewPage onOpenContact={openContact} />;
    }

    if (pathname.startsWith('/servicios/')) {
      const [slug, id, ...extra] = pathname.slice('/servicios/'.length).split('/');
      const matched = getServiceBySlug(slug);
      if (id) {
        const capability = matched?.capabilities.find((item) => item.id === id);
        if (!matched || !capability || extra.length) {
          return <ServicesOverviewPage onOpenContact={openContact} />;
        }
        return (
          <React.Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
            <IndividualServicePage
              key={pathname}
              category={matched}
              service={capability}
              onOpenContact={openContact}
            />
          </React.Suspense>
        );
      }
      if (matched) {
        return (
          <ServiceDetailPage
            key={matched.slug}
            service={matched}
            onOpenContact={openContact}
          />
        );
      }
      return <ServicesOverviewPage onOpenContact={openContact} />;
    }

    // Default Home Page (`/`)
    return (
      <>
        {/* 01. 3D Shielded Architecture + 3 Estratos & Integrated Partners */}
        <HeroSection onOpenContact={() => openContact()} />

        {/* 02. Sticky Scroll + AnimatedBeam Live 24h Ecosystems Flow */}
        <StickyEcosystems onSelectService={(srv) => openContact(srv)} />

        {/* 03. Full-Bleed Cinematic Gallery — Proyectos en Producción */}
        <StickyProjectsShowcase onSelectProject={(topic) => openContact(topic)} />

        {/* 04. Sticky Scroll Architectural Matrix — Ventaja Operativa 360° */}
        <Defense360Explorer onOpenContact={(topic) => openContact(topic)} />

        {/* 05. Sticky Scroll Methodology — Ingeniería en 4 Tiempos */}
        <StickyMethodology />

        {/* 06. Impact Metrics, Wispok CTO Case & Interactive Bento Grid */}
        <TrustAndImpact />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#070B14]">
      <Navbar onOpenContact={() => openContact()} />

      <main className="bg-[#FAFBFD]">{renderPageContent()}</main>

      {/* Harmonious Editorial CTA & Architectural Footer */}
      <FooterCTA onOpenContact={() => openContact()} />

      {/* Interactive Contact / Wix Headless Lead Modal */}
      <DiagnosticModal
        isOpen={modalOpen}
        initialTopic={selectedTopic}
        onClose={() => setModalOpen(false)}
      />

      {/* Floating WhatsApp + Wix Inbox Live Chat (with Form) + Brochure Pop-up */}
      <FloatingConversionSuite isDiagnosticOpen={modalOpen} />
    </div>
  );
};

export default App;
