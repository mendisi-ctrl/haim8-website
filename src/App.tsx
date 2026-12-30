import { useState, useEffect, useCallback } from 'react';
import { Toaster } from './components/ui/sonner';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';

import { HomePage } from './pages/HomePage';
import { AIConciergeDetailPage } from './pages/AIConciergeDetailPage';
import { GTMEngineDetailPage } from './pages/GTMEngineDetailPage';
import { BPADetailPage } from './pages/BPADetailPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { CustomersPage } from './pages/CustomersPage';
import { PricingPage } from './pages/PricingPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ContactPage } from './pages/ContactPage';

export type PageType =
  | 'home'
  | 'ai-concierge'
  | 'gtm-engine'
  | 'bpa'
  | 'how-it-works'
  | 'customers'
  | 'pricing'
  | 'about'
  | 'contact';

const PAGES: PageType[] = ['home', 'ai-concierge', 'gtm-engine', 'bpa', 'how-it-works', 'customers', 'pricing', 'about', 'contact'];

const PAGE_TITLES: Record<PageType, string> = {
  home: 'HAIM8 - Simplifying AI for Everyday Business',
  'ai-concierge': 'AI Concierge - HAIM8',
  'gtm-engine': 'GTM Engine - HAIM8',
  bpa: 'Business Process Automation - HAIM8',
  'how-it-works': 'How It Works - HAIM8',
  customers: 'Customers - HAIM8',
  pricing: 'Pricing - HAIM8',
  about: 'About Us - HAIM8',
  contact: 'Contact - HAIM8',
};

function pageFromHash(): PageType {
  const raw = window.location.hash.replace(/^#\/?/, '');
  return (PAGES as string[]).includes(raw) ? (raw as PageType) : 'home';
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>(() => pageFromHash());
  const [showScrollTop, setShowScrollTop] = useState(false);

  const navigate = useCallback((page: PageType) => {
    setCurrentPage(page);
    const next = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== next) window.history.pushState(null, '', next);
  }, []);

  useEffect(() => {
    const onHash = () => setCurrentPage(pageFromHash());
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [currentPage]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'ai-concierge':
        return <AIConciergeDetailPage onNavigate={navigate} />;
      case 'gtm-engine':
        return <GTMEngineDetailPage onNavigate={navigate} />;
      case 'bpa':
        return <BPADetailPage onNavigate={navigate} />;
      case 'how-it-works':
        return <HowItWorksPage onNavigate={navigate} />;
      case 'customers':
        return <CustomersPage onNavigate={navigate} />;
      case 'pricing':
        return <PricingPage onNavigate={navigate} />;
      case 'about':
        return <AboutUsPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Toaster position="top-right" />

      <Navigation currentPage={currentPage} onNavigate={navigate} />

      <main id="main" tabIndex={-1} className="outline-none">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />

      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="lh-focus fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center border-[1.5px] border-navy bg-paper text-navy transition-colors duration-150 hover:bg-mist"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true">
            <polyline points="5,14 12,7 19,14" />
          </svg>
        </button>
      )}
    </div>
  );
}
