import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileCallBar } from './components/MobileCallBar';
import { PrivacyModal } from './components/PrivacyModal';
import { RepairProcess } from './components/RepairProcess';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceModal } from './components/ServiceModal';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { SERVICES, type ServiceItem } from './data/workshopData';

export default function App() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES[0].id,
  );
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('kontaktai');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBookFromService = useCallback(
    (serviceId: string) => {
      setSelectedServiceId(serviceId);
      setActiveService(null);
      requestAnimationFrame(() => {
        scrollToContact();
      });
    },
    [scrollToContact],
  );

  return (
    <div className="min-h-screen bg-[#0C0D0F] text-[#F3F4F6]">
      <a
        href="#pagrindinis-turinys"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#E86A28] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0C0D0F]"
      >
        Pereiti prie turinio
      </a>

      <Header onBookClick={scrollToContact} />

      <main id="pagrindinis-turinys">
        <Hero onBookClick={scrollToContact} />
        <ServicesSection onSelectService={setActiveService} />
        <AboutSection />
        <WhyChooseUs />
        <RepairProcess />
        <ReviewsSection />
        <FaqSection />
        <ContactSection
          selectedServiceId={selectedServiceId}
          onSelectedServiceChange={setSelectedServiceId}
        />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <MobileCallBar />

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onBookService={handleBookFromService}
      />

      <PrivacyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
