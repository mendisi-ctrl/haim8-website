import type { PageType } from '../App';
import { BRAND } from '../brand/config';
import { Logo } from './lh/Logo';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

const columns: { heading: string; links: { label: string; page: PageType }[] }[] = [
  {
    heading: 'Solutions',
    links: [
      { label: 'AI Concierge', page: 'ai-concierge' },
      { label: 'GTM Engine', page: 'gtm-engine' },
      { label: 'Process Automation', page: 'bpa' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', page: 'about' },
      { label: 'How It Works', page: 'how-it-works' },
      { label: 'Customers', page: 'customers' },
      { label: 'Pricing', page: 'pricing' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Contact', page: 'contact' },
      { label: 'Documentation', page: 'how-it-works' },
    ],
  },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t-[1.5px] border-navy bg-paper">
      <div className="mx-auto max-w-site px-5 py-14 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <button type="button" onClick={() => onNavigate('home')} className="lh-focus mb-5 flex items-center" aria-label="HAIM8 home">
              <Logo brand="company" />
            </button>
            <p className="max-w-sm text-[15px] leading-[1.6] text-ink-muted">
              Simplifying AI for everyday business. Deploy intelligent assistants that work 24/7 to grow your business.
            </p>
            <p className="mt-5 text-[15px]">
              <a href={`mailto:${BRAND.enquiryEmail}`} className="lh-link">{BRAND.enquiryEmail}</a>
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h2 className="lh-kicker mb-4">{col.heading}</h2>
              <ul className="m-0 list-none p-0">
                {col.links.map((link) => (
                  <li key={link.label} className="border-t border-rule-hair">
                    <button
                      type="button"
                      onClick={() => onNavigate(link.page)}
                      className="lh-focus block w-full py-2.5 text-left text-[14.5px] font-semibold text-navy hover:text-blue-text"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-rule-hair pt-6 text-[14px] text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>© {BRAND.copyrightYear} HAIM8. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button type="button" className="lh-focus hover:text-navy">Privacy Policy</button>
            <button type="button" className="lh-focus hover:text-navy">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
