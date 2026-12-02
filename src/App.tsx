import { useState, useEffect } from 'react';
import { HackathonProvider } from './context/HackathonContext';
import { NeuralCanvas } from './components/NeuralCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EventHighlightsStrip } from './components/EventHighlightsStrip';
import { About } from './components/About';
import { ImportantDates } from './components/ImportantDates';
import { Schedule } from './components/Schedule';
import { Prizes } from './components/Prizes';
import { Highlights } from './components/Highlights';
import { TechnicalChallenge } from './components/TechnicalChallenge';
import { Handbook } from './components/Handbook';
import { GrandFinale } from './components/GrandFinale';
import { Announcements } from './components/Announcements';
import { Registration } from './components/Registration';
import { TermsSection, TermsModal } from './components/TermsAndConditions';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { PrivacyModal } from './components/PrivacyModal';
import { AdminSettingsModal } from './components/AdminSettingsModal';

export const App = () => {
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    if (viewParam === 'terms') {
      setIsTermsModalOpen(true);
    } else if (viewParam === 'privacy') {
      setIsPrivacyModalOpen(true);
    }
  }, []);

  const handleNavigateToRegister = () => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClick = () => {
    const el = document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HackathonProvider>
      <div className="min-h-screen bg-[#06152F] text-white relative selection:bg-[#C6FF3D] selection:text-[#06152F]">
        <NeuralCanvas />

        <Navbar
          onOpenTerms={() => setIsTermsModalOpen(true)}
          onNavigateToRegister={handleNavigateToRegister}
        />

        <main>
          {/* 1. Hero Section */}
          <Hero
            onRegisterClick={handleNavigateToRegister}
            onExploreClick={handleExploreClick}
          />

          {/* 2. Event Highlights (4 Cards) */}
          <EventHighlightsStrip />

          {/* 3. About the Challenge (Split Layout + Visual Pipeline) */}
          <About />

          {/* 4. Five-Stage Registration & Event Timeline */}
          <ImportantDates />

          {/* 5. Three-Day Hackathon Experience */}
          <Schedule />

          {/* 6. Prize Pool (₹24,000) */}
          <Prizes />

          {/* 7. Participant Eligibility & Benefits */}
          <Highlights />

          {/* 8. Participant Journey (8-Step Progress Line) */}
          <TechnicalChallenge />

          {/* 9. Official Guidelines & Participant Handbook */}
          <Handbook onOpenTerms={() => setIsTermsModalOpen(true)} />

          {/* 10. Final Evaluation & Grand Finale */}
          <GrandFinale />

          {/* 11. Official Announcements */}
          <Announcements />

          {/* 12. Two-Stage Registration */}
          <Registration onOpenTerms={() => setIsTermsModalOpen(true)} />

          {/* 13. Rules & Regulations */}
          <TermsSection />

          {/* 14. Frequently Asked Questions */}
          <FAQ />

          {/* 15. Contact */}
          <Contact />

          {/* 16. Final CTA Section */}
          <FinalCTA onNavigateToRegister={handleNavigateToRegister} />
        </main>

        <Footer
          onOpenTerms={() => setIsTermsModalOpen(true)}
          onOpenPrivacy={() => setIsPrivacyModalOpen(true)}
          onNavigateToRegister={handleNavigateToRegister}
        />

        {/* Global Modals */}
        <TermsModal
          isOpen={isTermsModalOpen}
          onClose={() => setIsTermsModalOpen(false)}
        />

        <PrivacyModal
          isOpen={isPrivacyModalOpen}
          onClose={() => setIsPrivacyModalOpen(false)}
        />

        <AdminSettingsModal />
      </div>
    </HackathonProvider>
  );
};

export default App;
