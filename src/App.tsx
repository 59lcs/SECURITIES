/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useState, useEffect, useCallback} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutAndTeamSection} from './components/AboutAndTeamSection';
import {ServicesSections} from './components/ServicesSections';
import {WhyChooseAndIndustries} from './components/WhyChooseAndIndustries';
import {ContactSection} from './components/ContactSection';
import {
  ServiceDetailModal,
  LegalModal,
} from './components/ServiceAndLegalModals';
import {Footer} from './components/Footer';
import {ServiceItem} from './data/companyData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [preselectedQuoteService, setPreselectedQuoteService] =
    useState<string>('');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(
    null
  );
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleRequestQuote = useCallback(
    (serviceTitle?: string) => {
      if (serviceTitle) {
        setPreselectedQuoteService(serviceTitle);
      }
      scrollToSection('#contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#151B25]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onRequestQuote={handleRequestQuote} />

      <main className="flex-1">
        <HeroSection
          onExploreServices={() => scrollToSection('#security-services')}
          onRequestQuote={() => handleRequestQuote()}
        />

        <AboutAndTeamSection />

        <ServicesSections onSelectService={setSelectedService} />

        <WhyChooseAndIndustries
          onRequestQuote={handleRequestQuote}
          onTalkToTeam={() => scrollToSection('#contact')}
        />

        <ContactSection preselectedService={preselectedQuoteService} />
      </main>

      <Footer onOpenLegal={setLegalModal} />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={handleRequestQuote}
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
