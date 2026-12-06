import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WashingExperienceSection from './components/WashingExperienceSection';
import InfiniteBanner from './components/InfiniteBanner';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import LocationSection from './components/LocationSection';
import DeliveryOfferSection from './components/DeliveryOfferSection';
import WhyChooseSection from './components/WhyChooseSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PickupModal from './components/PickupModal';
import { TICKER_PROMISE, TICKER_SERVICES } from './data/laundryData';

export default function App() {
  const [pickupModalOpen, setPickupModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleBookPickup = (serviceName?: string) => {
    setSelectedService(serviceName);
    setPickupModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onBookPickup={handleBookPickup} />

      <main>
        <HeroSection onBookPickup={handleBookPickup} />

        <InfiniteBanner items={TICKER_SERVICES} variant="navy" direction="left" />

        <WashingExperienceSection />

        <AboutSection />

        <ServicesSection onBookService={handleBookPickup} />

        <InfiniteBanner items={TICKER_PROMISE} variant="royal" direction="left" />

        <LocationSection />

        <DeliveryOfferSection onBookPickup={handleBookPickup} />

        <WhyChooseSection />

        <ContactSection />
      </main>

      <Footer onSelectService={handleBookPickup} />

      <PickupModal
        isOpen={pickupModalOpen}
        initialService={selectedService}
        onClose={() => setPickupModalOpen(false)}
      />
    </div>
  );
}
