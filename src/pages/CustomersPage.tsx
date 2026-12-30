import type { PageType } from '../App';
import { Band, CloseBand, Kicker, PageHero, SectionHead, StatRow } from '../components/lh/primitives';

interface CustomersPageProps {
  onNavigate?: (page: PageType) => void;
}

const testimonials = [
  {
    quote: 'HAIM8 transformed our customer support. We went from 48-hour response times to instant replies, and our customer satisfaction scores jumped by 40%.',
    author: 'Sarah Chen',
    role: 'COO, TechStart Inc.',
    metric: '40%',
    metricLabel: 'CSAT Improvement',
  },
  {
    quote: 'The GTM Engine generated more qualified leads in one month than our previous agency did in six. It\u2019s been a game-changer for our sales team.',
    author: 'Michael Roberts',
    role: 'VP Sales, GrowthCo',
    metric: '3x',
    metricLabel: 'More Leads',
  },
  {
    quote: 'We automated 70% of our manual data entry processes. Our team can now focus on strategic work instead of copy-pasting between systems.',
    author: 'Emily Watson',
    role: 'Operations Director, ScaleUp Ltd',
    metric: '70%',
    metricLabel: 'Time Saved',
  },
];

const stats = [
  { value: '150+', label: 'Active Clients' },
  { value: '2M+', label: 'Conversations Handled' },
  { value: '40%', label: 'Avg. Efficiency Gain' },
  { value: '24/7', label: 'Support Coverage' },
];

const companies = ['TechStart', 'GrowthCo', 'ScaleUp', 'InnovateLab', 'FutureWorks', 'DataDriven'];

export function CustomersPage({ onNavigate }: CustomersPageProps) {
  return (
    <div>
      <PageHero
        kicker="Customers"
        title={<>Trusted by growing<br /><span className="text-blue-text">businesses.</span></>}
        intro="See how companies like yours are using HAIM8 to transform their operations and accelerate growth."
      />

      <Band tone="paper">
        <StatRow stats={stats} />
      </Band>

      {/* Testimonials — editorial quotes with a blue margin rule, not cards */}
      <Band tone="mist" rule="strong">
        <SectionHead kicker="What our clients say" title="Real results from real businesses" size="lg" />
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          {testimonials.map((t, i) => (
            <figure key={t.author} className={`m-0 flex flex-col border-t-[2.5px] pt-6 ${i === testimonials.length - 1 ? 'border-lh-blue' : 'border-navy'}`}>
              <blockquote className="m-0 border-l-[2.5px] border-lh-blue pl-5">
                <p className="lh-display-editorial text-[21px] leading-[1.35] text-navy">&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-5 pl-5">
                <p className="text-[15px] font-semibold text-navy">{t.author}</p>
                <p className="text-[14.5px] text-ink-muted">{t.role}</p>
              </figcaption>
              <div className="mt-6 flex items-baseline gap-3 border-t border-rule-hair pt-4">
                <span className="lh-display-giant text-[40px]">{t.metric}</span>
                <span className="text-[14.5px] text-ink-muted">{t.metricLabel}</span>
              </div>
            </figure>
          ))}
        </div>
      </Band>

      {/* Logo cloud as a ruled name strip */}
      <Band tone="paper">
        <Kicker className="mb-5">Trusted by innovative companies worldwide</Kicker>
        <ul className="m-0 grid list-none grid-cols-2 border-t-[1.5px] border-navy p-0 sm:grid-cols-3 lg:grid-cols-6">
          {companies.map((c) => (
            <li key={c} className="lh-display-sub border-b border-rule-hair py-5 text-[20px] text-navy lg:border-b-0">{c}</li>
          ))}
        </ul>
      </Band>

      {onNavigate && (
        <CloseBand
          kicker="Start small"
          title={<>Trusted by growing<br />businesses.</>}
          primary={{ label: 'Get Started', onClick: () => onNavigate('contact') }}
          secondary={{ label: 'View Pricing', onClick: () => onNavigate('pricing') }}
        />
      )}
    </div>
  );
}
