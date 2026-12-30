import type { PageType } from '../App';
import { LHIcon, type LHIconName } from '../components/lh/LHIcon';
import { Band, CheckRows, CloseBand, PageHero, SectionHead } from '../components/lh/primitives';

interface HowItWorksPageProps {
  onNavigate: (page: PageType) => void;
}

const steps: { icon: LHIconName; title: string; description: string; details: string[] }[] = [
  {
    icon: 'search',
    title: 'Discovery',
    description: 'We start by understanding your business, challenges, and goals. Our team conducts a thorough analysis of your current workflows and identifies opportunities for AI-driven improvement.',
    details: ['Business process audit', 'Pain point identification', 'Opportunity mapping', 'Goal alignment'],
  },
  {
    icon: 'draft',
    title: 'Design & Train',
    description: 'Our AI experts design a custom solution tailored to your needs. We train the AI models on your data and fine-tune them to understand your business context and customer interactions.',
    details: ['Custom AI model training', 'Workflow design', 'Integration planning', 'Security setup'],
  },
  {
    icon: 'trigger',
    title: 'Deploy & Launch',
    description: 'We deploy your AI solution in a matter of days, not months. Our rapid deployment methodology ensures minimal disruption to your operations while maximizing immediate impact.',
    details: ['7-day pilot deployment', 'System integration', 'Team training', 'Go-live support'],
  },
  {
    icon: 'progress',
    title: 'Optimize & Scale',
    description: 'Continuous improvement is built in. We monitor performance, gather insights, and optimize your AI systems to deliver increasingly better results over time.',
    details: ['Performance monitoring', 'Continuous learning', 'Regular optimization', 'Scale as you grow'],
  },
];

const journey = [
  { day: 'Day 1', title: 'Kickoff Call', desc: 'We align on goals and gather requirements' },
  { day: 'Day 2-3', title: 'Solution Design', desc: 'Our team designs your custom AI solution' },
  { day: 'Day 4-5', title: 'Training & Setup', desc: 'We train the AI and integrate with your systems' },
  { day: 'Day 6', title: 'Testing', desc: 'Rigorous testing to ensure everything works perfectly' },
  { day: 'Day 7', title: 'Go Live!', desc: 'Your AI solution is deployed and ready to work' },
];

export function HowItWorksPage({ onNavigate }: HowItWorksPageProps) {
  return (
    <div>
      <PageHero
        kicker="How HAIM8 works"
        title={<>From discovery to<br /><span className="text-blue-text">deployment in days.</span></>}
        intro="From discovery to deployment in days. Our proven process delivers AI solutions that drive real business results—fast."
        meta={steps.map((s, i) => ({ label: `Step 0${i + 1}`, value: s.title }))}
      />

      {/* Steps — alternating editorial rows */}
      <Band tone="paper">
        <ol className="m-0 list-none p-0">
          {steps.map((step, i) => (
            <li key={step.title} className="grid gap-8 border-t-[1.5px] border-navy py-10 last:border-b-[1.5px] lg:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)] lg:gap-14">
              <div>
                <p className="lh-data font-bold text-blue-text">Step 0{i + 1}</p>
                <div className="mt-4 text-navy"><LHIcon name={step.icon} size={40} /></div>
                <h2 className="lh-display-tight mt-4 text-[clamp(30px,3.6vw,44px)]">{step.title}</h2>
              </div>
              <div>
                <p className="max-w-[62ch] text-[17px] leading-[1.6] text-ink">{step.description}</p>
                <div className="mt-5 max-w-[52ch]">
                  <CheckRows items={step.details} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Band>

      {/* 7-day journey — horizontal rail */}
      <Band tone="mist" rule="strong">
        <SectionHead kicker="Your 7-day journey" title="From first call to fully deployed AI" size="lg" />
        <ol className="m-0 grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-5">
          {journey.map((item, i) => (
            <li key={item.day} className={`border-t-[2.5px] pt-5 ${i === journey.length - 1 ? 'border-lh-blue' : 'border-navy'}`}>
              <p className="lh-data font-bold text-blue-text">{item.day}</p>
              <h3 className="lh-display-sub mt-2 text-[22px]">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-ink">{item.desc}</p>
            </li>
          ))}
        </ol>
      </Band>

      <CloseBand
        kicker="Start small"
        title={<>Ready to start<br />your journey?</>}
        body="Book a free discovery call and see how we can help transform your business."
        primary={{ label: 'Book Your Discovery Call', onClick: () => onNavigate('contact') }}
      />
    </div>
  );
}
