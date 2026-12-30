import { useState, useEffect, useRef } from 'react';
import type { PageType } from '../App';
import { Logo } from './lh/Logo';

interface NavigationProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

const solutions = [
  { label: 'AI Concierge', page: 'ai-concierge' as PageType },
  { label: 'GTM Engine', page: 'gtm-engine' as PageType },
  { label: 'Business Process Automation', page: 'bpa' as PageType },
];

const navLinks = [
  { label: 'Home', page: 'home' as PageType },
  { label: 'How It Works', page: 'how-it-works' as PageType },
  { label: 'Customers', page: 'customers' as PageType },
  { label: 'Pricing', page: 'pricing' as PageType },
  { label: 'About', page: 'about' as PageType },
];

const solutionPages: PageType[] = ['ai-concierge', 'gtm-engine', 'bpa'];

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const solutionsRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleNavigate = (page: PageType) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    setIsSolutionsOpen(false);
  };

  // Close the solutions menu on outside click or Escape
  useEffect(() => {
    if (!isSolutionsOpen) return;
    const onPointer = (e: MouseEvent) => {
      if (solutionsRef.current && !solutionsRef.current.contains(e.target as Node)) setIsSolutionsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSolutionsOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [isSolutionsOpen]);

  // Close the mobile menu on Escape and return focus to the toggle
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  const linkClass = (active: boolean) =>
    `lh-focus text-[14.5px] font-semibold transition-colors duration-150 ${
      active ? 'text-blue-text underline decoration-2 underline-offset-[6px]' : 'text-navy hover:text-blue-text'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b-[1.5px] border-navy bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-[68px] max-w-site items-center justify-between gap-5 px-5 md:px-12">
        <button type="button" onClick={() => handleNavigate('home')} className="lh-focus flex items-center" aria-label="HAIM8 home">
          <Logo brand="company" />
        </button>

        {/* Desktop */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.page}
              type="button"
              onClick={() => handleNavigate(link.page)}
              aria-current={currentPage === link.page ? 'page' : undefined}
              className={linkClass(currentPage === link.page)}
            >
              {link.label}
            </button>
          ))}

          <div className="relative" ref={solutionsRef}>
            <button
              type="button"
              onClick={() => setIsSolutionsOpen((v) => !v)}
              aria-expanded={isSolutionsOpen}
              aria-haspopup="true"
              className={`${linkClass(solutionPages.includes(currentPage))} inline-flex items-center gap-1`}
            >
              Solutions
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" aria-hidden="true" className={`transition-transform duration-150 ${isSolutionsOpen ? 'rotate-180' : ''}`}>
                <polyline points="2,4 6,8 10,4" />
              </svg>
            </button>

            {isSolutionsOpen && (
              <div className="absolute left-0 top-full mt-3 w-64 border-[1.5px] border-navy bg-paper">
                {solutions.map((solution) => (
                  <button
                    key={solution.page}
                    type="button"
                    onClick={() => handleNavigate(solution.page)}
                    aria-current={currentPage === solution.page ? 'page' : undefined}
                    className={`lh-focus block w-full border-b border-rule-hair px-4 py-3 text-left text-[14.5px] font-semibold last:border-b-0 hover:bg-mist ${
                      currentPage === solution.page ? 'text-blue-text' : 'text-navy'
                    }`}
                  >
                    {solution.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button type="button" onClick={() => handleNavigate('contact')} className="lh-btn lh-btn-blue lh-btn--sm">
            Get Started
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsMobileMenuOpen((v) => !v)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="lh-focus -mr-2 p-2 text-navy lg:hidden"
        >
          {isMobileMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true">
              <line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true">
              <line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="border-t border-rule-hair bg-paper lg:hidden">
          <div className="mx-auto max-w-site px-5 py-4">
            <ul className="m-0 list-none p-0">
              {navLinks.map((link) => (
                <li key={link.page} className="border-b border-rule-hair">
                  <button
                    type="button"
                    onClick={() => handleNavigate(link.page)}
                    aria-current={currentPage === link.page ? 'page' : undefined}
                    className={`lh-focus block w-full py-3.5 text-left text-[16px] font-semibold ${
                      currentPage === link.page ? 'text-blue-text' : 'text-navy'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <p className="lh-kicker mt-5 mb-1">Solutions</p>
            <ul className="m-0 list-none p-0">
              {solutions.map((solution) => (
                <li key={solution.page} className="border-b border-rule-hair">
                  <button
                    type="button"
                    onClick={() => handleNavigate(solution.page)}
                    aria-current={currentPage === solution.page ? 'page' : undefined}
                    className={`lh-focus block w-full py-3.5 text-left text-[16px] font-semibold ${
                      currentPage === solution.page ? 'text-blue-text' : 'text-navy'
                    }`}
                  >
                    {solution.label}
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => handleNavigate('contact')} className="lh-btn lh-btn-blue mt-5 w-full">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
