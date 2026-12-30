import type { PageType } from '../App';
import { LHIcon, type LHIconName } from '../components/lh/LHIcon';
import { Band, Btn, CheckRows, CloseBand, ExampleTag, Kicker, PageHero, RuledRail, SectionHead, Sheet, SheetBar } from '../components/lh/primitives';

interface AIConciergeDetailPageProps {
  onNavigate: (page: PageType) => void;
}

const features: { icon: LHIconName; title: string; description: string }[] = [
  { icon: 'schedule', title: '24/7 Availability', description: 'Never miss a customer inquiry. Our AI assistants work around the clock to handle questions, bookings, and support requests.' },
  { icon: 'agent', title: 'Natural Conversations', description: 'Advanced language models enable human-like interactions that understand context, nuance, and customer intent.' },
  { icon: 'crm-record', title: 'CRM Integration', description: 'Seamlessly connects with your existing CRM, updating customer records and triggering workflows automatically.' },
];

const benefits = [
  'Reduce response time from hours to seconds',
  'Handle unlimited concurrent conversations',
  'Automatically qualify and route leads',
  'Maintain consistent brand voice',
  'Learn and improve from every interaction',
  'Full conversation history and analytics',
];

const transcript = [
  { who: 'Customer', text: 'Hi, I need help with pricing' },
  { who: 'Assistant', text: 'I\u2019d be happy to help! Our pricing starts at $299/month. Would you like me to schedule a call with our team?' },
  { who: 'Customer', text: 'Yes, please schedule for tomorrow' },
  { who: 'Assistant', text: 'Perfect! I\u2019ve scheduled a call for tomorrow at 2 PM. You\u2019ll receive a confirmation email shortly.' },
];

export function AIConciergeDetailPage({ onNavigate }: AIConciergeDetailPageProps) {
  return (
    <div>
      <PageHero
        back={{ label: 'Back to Home', onClick: () => onNavigate('home') }}
        kicker="AI Concierge"
        title={<>Your always-on<br /><span className="text-blue-text">customer assistant.</span></>}
        intro="Deploy intelligent AI assistants that handle customer inquiries, book appointments, and provide support—24 hours a day, 7 days a week. Never let a lead go cold again."
        actions={<Btn onClick={() => onNavigate('contact')}>Start Free Trial <span aria-hidden="true">→</span></Btn>}
        aside={
          <Sheet tone="paper">
            <SheetBar file="concierge-session.log" tag={<ExampleTag />} />
            <div>
              {transcript.map((row, i) => (
                <div key={i} className="grid gap-1 border-b border-rule-hair py-2.5 last:border-b-0">
                  <span className={`lh-data ${row.who === 'Assistant' ? 'font-bold text-blue-text' : 'text-ink-muted'}`}>{row.who}</span>
                  <span className="text-[14.5px] leading-[1.55] text-navy">{row.text}</span>
                </div>
              ))}
            </div>
          </Sheet>
        }
      />

      <Band tone="paper">
        <SectionHead kicker="Key features" title="Everything you need to deliver exceptional customer experiences" size="lg" />
        <RuledRail items={features.map((f) => ({ icon: <LHIcon name={f.icon} size={28} />, title: f.title, body: f.description }))} />
      </Band>

      <Band tone="mist" rule="strong">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)]">
          <div>
            <Kicker blue className="mb-2.5">Why choose AI Concierge?</Kicker>
            <h2 className="lh-display-tight text-[clamp(30px,3.6vw,44px)]">Transform how you engage with customers and watch your satisfaction scores soar.</h2>
            <div className="mt-7">
              <Btn onClick={() => onNavigate('contact')}>Get Started</Btn>
            </div>
          </div>
          <CheckRows items={benefits} />
        </div>
      </Band>

      <CloseBand
        kicker="Start small"
        title={<>Your always-on<br />customer assistant.</>}
        primary={{ label: 'Start Free Trial', onClick: () => onNavigate('contact') }}
        secondary={{ label: 'View Pricing', onClick: () => onNavigate('pricing') }}
      />
    </div>
  );
}
