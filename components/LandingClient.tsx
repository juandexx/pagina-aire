'use client';

import { useState } from 'react';
import { ServiceItem } from '@/lib/business-config';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { ServicesSection } from './ServicesSection';
import { FrigoriasCalculator } from './FrigoriasCalculator';
import { FaqSection } from './FaqSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';

export function LandingClient() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleSelectService = (service: ServiceItem) => {
    setSelectedService(service);
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesSection onSelectServiceForQuote={handleSelectService} />
        <FrigoriasCalculator />
        <FaqSection />
        <ContactSection
          key={selectedService?.id ?? 'default'}
          selectedService={selectedService}
          onClearSelectedService={() => setSelectedService(null)}
        />
      </main>
      <Footer />
    </>
  );
}
