import { useCallback, useState } from 'react';
import { AboutGallery } from './components/AboutGallery';
import { ApproachSection } from './components/ApproachSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ComfortSection } from './components/ComfortSection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HighlightsSection } from './components/HighlightsSection';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { OffersSection } from './components/OffersSection';
import { PetFriendlySection } from './components/PetFriendlySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { TherapistsSection } from './components/TherapistsSection';
import { TiloClubSection } from './components/TiloClubSection';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F3EB] text-[#49382D]">
      {!introDone && <IntroCurtain onComplete={handleIntroComplete} />}

      <Navbar />

      <main>
        <Hero />
        <AboutGallery />
        <ApproachSection />
        <ComfortSection />
        <ServicesSection />
        <TherapistsSection />
        <CertificatesSection />
        <OffersSection />
        <PetFriendlySection />
        <TiloClubSection />
        <HighlightsSection />
        <ReviewsSection />
        <ContactsSection />
      </main>

      <Footer />
    </div>
  );
}
