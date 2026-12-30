import type { PageType } from '../App';
import { LHIcon, type LHIconName } from '../components/lh/LHIcon';
import { Band, Btn, CloseBand, ExampleTag, Kicker, PageHero, RuledList, RuledRail, SectionHead, Sheet, SheetBar, StatRow } from '../components/lh/primitives';

interface BPADetailPageProps {
  onNavigate: (page: PageType) => void;
}

const automations: { icon: LHIconName; title: string; description: string }[] = [
  { icon: 'draft', title: 'Document Processing', description: 'Automatically extract data from invoices, contracts, and forms with 95% accuracy.' },
  { icon: 'sync', title: 'Workflow Automation', description: 'Connect your apps and automate repetitive tasks across your entire tech stack.' },
  { icon: 'calendar', title: 'Smart Scheduling', description: 'AI-powered scheduling that optimizes for availability, preferences, and time zones.' },
];

const useCases = [
  { title: 'Invoice Processing', desc: 'Extract and reconcile invoice data automatically' },
  { title: 'Customer Onboarding', desc: 'Streamline new customer setup across systems' },
  { title: 'Report Generation', desc: 'Auto-generate weekly and monthly reports' },
  { title: 'Data Entry', desc: 'Eliminate manual data entry with intelligent extraction' },
  { title: 'Email Management', desc: 'Auto-sort, prioritize, and respond to emails' },
  { title: 'Approval Workflows', desc: 'Route documents for approval automatically' },
];

const activeAutomations = [
  { name: 'Invoice Processing', status: 'Active', time: '2m ago' },
  { name: 'Email Sorting', status: 'Active', time: '5m ago' },
  { name: 'Report Generation', status: 'Active', time: '1h ago' },
  { name: 'Data Sync', status: 'Active', time: '2h ago' },
];

export function BPADetailPage({ onNavigate }: BPADetailPageProps) {
  return (
    <div>
      <PageHero
        back={{ label: 'Back to Home', onClick: () => onNavigate('home') }}
        kicker="Business Process Automation"
        title={<>Work smarter,<br /><span className="text-blue-text">not harder.</span></>}
        intro="Eliminate repetitive tasks and free your team to focus on what matters. Our AI-powered automation handles the busy work with 95% accuracy."
        actions={<Btn onClick={() => onNavigate('contact')}>Automate Your Workflows <span aria-hidden="true">→</span></Btn>}
        aside={
          <Sheet tone="paper">
            <SheetBar file="automations.log" tag={<ExampleTag />} right="12 Running" />
            <RuledList items={activeAutomations.map((a) => ({ label: a.name, desc: a.status, meta: a.time }))} />
            <div className="mt-4 flex items-baseline justify-between border-t-[1.5px] border-navy pt-3 text-[14.5px]">
              <span className="text-ink-muted">Time Saved This Week</span>
              <span className="lh-data font-bold">47 hours</span>
            </div>
          </Sheet>
        }
      />

      <Band tone="paper">
        <SectionHead kicker="What you can automate" title="Streamline every aspect of your operations" size="lg" />
        <RuledRail items={automations.map((a) => ({ icon: <LHIcon name={a.icon} size={28} />, title: a.title, body: a.description }))} />
      </Band>

      <Band tone="mist" rule="strong">
        <SectionHead kicker="Popular use cases" title="See how teams are saving time with automation" size="lg" />
        <div className="grid gap-x-12 md:grid-cols-2">
          <RuledList items={useCases.slice(0, 3).map((u) => ({ label: u.title, desc: u.desc }))} />
          <RuledList items={useCases.slice(3).map((u) => ({ label: u.title, desc: u.desc }))} className="md:border-l md:border-rule-hair md:pl-12" />
        </div>
      </Band>

      <Band tone="paper">
        <div className="mb-10">
          <Kicker blue className="mb-2.5">The ROI is clear</Kicker>
          <h2 className="lh-display-tight text-[clamp(30px,3.6vw,44px)]">See how much you could save</h2>
        </div>
        <StatRow
          stats={[
            { value: '70%', label: 'Reduction in manual work' },
            { value: '40+', label: 'Hours saved per week' },
            { value: '95%', label: 'Processing accuracy' },
          ]}
        />
        <div className="mt-10">
          <Btn onClick={() => onNavigate('contact')}>Get Your Custom ROI Report <span aria-hidden="true">→</span></Btn>
        </div>
      </Band>

      <CloseBand
        kicker="Start small"
        title={<>Work smarter,<br />not harder.</>}
        primary={{ label: 'Automate Your Workflows', onClick: () => onNavigate('contact') }}
      />
    </div>
  );
}
