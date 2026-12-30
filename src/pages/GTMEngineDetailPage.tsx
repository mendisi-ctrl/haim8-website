import type { PageType } from '../App';
import { LHIcon, type LHIconName } from '../components/lh/LHIcon';
import { Band, Btn, CloseBand, PageHero, RuledRail, SectionHead, StatRow } from '../components/lh/primitives';

interface GTMEngineDetailPageProps {
  onNavigate: (page: PageType) => void;
}

const features: { icon: LHIconName; title: string; description: string }[] = [
  { icon: 'filter-route', title: 'Smart Targeting', description: 'AI-powered audience segmentation identifies your ideal customers with precision accuracy.' },
  { icon: 'send-on-hold', title: 'Automated Outreach', description: 'Personalized email and LinkedIn campaigns that scale without losing the human touch.' },
  { icon: 'progress', title: '3x More Leads', description: 'Our clients consistently see triple the qualified leads within the first 30 days.' },
];

const process = [
  { step: '01', title: 'Audience Analysis', desc: 'We analyze your ideal customer profile and market data' },
  { step: '02', title: 'Campaign Creation', desc: 'AI generates personalized outreach at scale' },
  { step: '03', title: 'Engagement', desc: 'Automated follow-ups nurture leads through the funnel' },
  { step: '04', title: 'Conversion', desc: 'Qualified leads are handed off to your sales team' },
];

const stats = [
  { value: '3x', label: 'More Leads' },
  { value: '50%', label: 'Lower CAC' },
  { value: '10x', label: 'Faster Outreach' },
  { value: '85%', label: 'Open Rate' },
];

export function GTMEngineDetailPage({ onNavigate }: GTMEngineDetailPageProps) {
  return (
    <div>
      <PageHero
        back={{ label: 'Back to Home', onClick: () => onNavigate('home') }}
        kicker="GTM Engine"
        title={<>Accelerate your<br /><span className="text-blue-text">market entry.</span></>}
        intro="AI-powered lead generation that finds, engages, and converts your ideal customers. Go from zero to pipeline in weeks, not quarters."
        actions={<Btn onClick={() => onNavigate('contact')}>Start Generating Leads <span aria-hidden="true">→</span></Btn>}
      />

      <Band tone="paper">
        <StatRow stats={stats} />
      </Band>

      <Band tone="mist" rule="strong">
        <SectionHead kicker="How it works" title="Four steps to a full pipeline" size="lg" />
        <ol className="m-0 grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-2 lg:grid-cols-4">
          {process.map((item, i) => (
            <li key={item.step} className={`border-t-[2.5px] pt-5 ${i === process.length - 1 ? 'border-lh-blue' : 'border-navy'}`}>
              <p className="lh-data font-bold text-blue-text">{item.step}</p>
              <h3 className="lh-display-sub mt-2 text-[24px]">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-ink">{item.desc}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="paper">
        <SectionHead kicker="Powerful features" title="Everything you need to dominate your market" size="lg" />
        <RuledRail items={features.map((f) => ({ icon: <LHIcon name={f.icon} size={28} />, title: f.title, body: f.description }))} />
      </Band>

      <CloseBand
        kicker="Ready to fill your pipeline?"
        title={<>Ready to fill<br />your pipeline?</>}
        body="Join hundreds of companies using GTM Engine to accelerate their growth."
        primary={{ label: 'Book a Demo', onClick: () => onNavigate('contact') }}
        secondary={{ label: 'View Pricing', onClick: () => onNavigate('pricing') }}
      />
    </div>
  );
}
