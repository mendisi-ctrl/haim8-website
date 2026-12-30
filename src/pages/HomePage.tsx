import type { PageType } from '../App';
import { LHIcon } from '../components/lh/LHIcon';
import {
  Band,
  Btn,
  CheckRows,
  CloseBand,
  Container,
  DrawnPhrase,
  ExampleTag,
  Kicker,
  MarginNote,
  MarginRail,
  MetaStrip,
  RuledRail,
  SectionHead,
  Sheet,
  SheetBar,
  StatRow,
  TextAction,
} from '../components/lh/primitives';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* HERO — workbook cover on warm paper */}
      <section className="border-b-[1.5px] border-navy bg-warm">
        <Container className="pb-12 pt-12 md:pb-14 md:pt-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end">
            <div>
              <Kicker blue className="mb-3.5">Simplifying AI for everyday business</Kicker>
              <h1 className="lh-display-giant text-[clamp(50px,8.2vw,118px)] leading-[0.88]">
                Governed by design.<br />
                <span className="text-blue-text">Built for growth.</span>
              </h1>
            </div>
            <div>
              <p className="max-w-[44ch] text-[17.5px] leading-[1.58] text-ink">
                Deploy AI assistants in days, capture every lead in real-time, and reduce manual workload by up to 70%—all with enterprise-grade governance built in.
              </p>
              <div className="mt-6 flex flex-wrap gap-3.5">
                <Btn onClick={() => onNavigate('contact')}>Get Started</Btn>
                <Btn variant="secondary" onClick={() => onNavigate('how-it-works')}>See How It Works</Btn>
              </div>
            </div>
          </div>

          {/* Working artefact: the AI Concierge conversation, shown as a marked-up sheet */}
          <Sheet tone="paper" className="mt-11 !bg-warm">
            <SheetBar
              file="concierge-session.log · AI Concierge"
              tag={<ExampleTag />}
              right="Illustrative conversation from the AI Concierge page"
            />
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.9fr)]">
              <div className="border border-navy bg-paper px-5 py-5 md:px-7 md:py-6">
                {[
                  { who: 'Customer', text: 'Hi, I need help with pricing' },
                  { who: 'Assistant', text: 'I\u2019d be happy to help! Our pricing starts at $299/month. Would you like me to schedule a call with our team?' },
                  { who: 'Customer', text: 'Yes, please schedule for tomorrow' },
                  { who: 'Assistant', text: 'Perfect! I\u2019ve scheduled a call for tomorrow at 2 PM. You\u2019ll receive a confirmation email shortly.' },
                ].map((row, i) => (
                  <div key={i} className="grid gap-1 border-b border-rule-hair py-3 last:border-b-0 md:grid-cols-[110px_minmax(0,1fr)] md:gap-3.5">
                    <span className={`lh-data ${row.who === 'Assistant' ? 'font-bold text-blue-text' : 'text-ink-muted'}`}>{row.who}</span>
                    <span className="text-[15px] leading-[1.55] text-navy">
                      {i === 3 ? (
                        <>
                          Perfect! I&rsquo;ve <DrawnPhrase>scheduled a call for tomorrow at 2 PM</DrawnPhrase>. You&rsquo;ll receive a confirmation email shortly.
                        </>
                      ) : (
                        row.text
                      )}
                    </span>
                  </div>
                ))}
              </div>
              <MarginRail label="Working mark-up notes">
                <MarginNote>Every enquiry is answered around the clock, and qualified leads are routed straight to your team.</MarginNote>
                <MarginNote>Conversation history and CRM records update automatically, so nothing is re-typed.</MarginNote>
              </MarginRail>
            </div>
          </Sheet>

          <MetaStrip
            className="mt-10"
            items={[
              { label: 'Speed', value: 'Deploy AI assistants in days' },
              { label: 'Conversion', value: 'Capture every lead in real-time' },
              { label: 'Margin', value: 'Up to 70% less manual workload' },
              { label: 'Governance', value: 'Enterprise-grade, built in' },
            ]}
          />
        </Container>
      </section>

      {/* WHAT WE DO — flat blue field */}
      <Band tone="blue" rule="strong">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
          <h2 className="lh-display-giant text-[clamp(38px,5vw,68px)] !text-black">
            We build<br />intelligent systems.
          </h2>
          <p className="max-w-[44ch] text-[16.5px] font-medium text-black">
            Transform your business operations with AI that understands, learns, and adapts to your unique needs.
          </p>
        </div>
        <RuledRail
          onBlue
          columns={4}
          items={[
            { kicker: '01 / Understand', title: 'We understand your business', body: 'Our AI systems analyze your workflows, customer interactions, and operational patterns to create a comprehensive understanding of how your business operates.' },
            { kicker: '02 / Build', title: 'We build custom AI solutions', body: 'Every business is unique. We craft tailored AI assistants, automation workflows, and analytics dashboards that fit seamlessly into your existing operations.' },
            { kicker: '03 / Deploy', title: 'We deploy at lightning speed', body: 'Go from concept to production in days, not months. Our rapid deployment methodology ensures you start seeing ROI within the first week.' },
            { kicker: '04 / Results', title: 'We deliver measurable results', body: 'Our clients see tangible improvements across every key metric that matters to their business.' },
          ]}
        />
      </Band>

      {/* WHY HAIM8 */}
      <Band tone="paper">
        <SectionHead
          kicker="Why HAIM8"
          title="From tools to orchestration"
          intro="We make AI accessible, practical, and impactful for SMEs who want results—not complexity."
          size="lg"
        />
        <RuledRail
          items={[
            { icon: <LHIcon name="trigger" size={28} />, title: 'Speed', body: 'Deploy AI assistants in days, not quarters.' },
            { icon: <LHIcon name="filter-route" size={28} />, title: 'Conversion', body: 'Capture every lead, respond in real-time.' },
            { icon: <LHIcon name="progress" size={28} />, title: 'Margin', body: 'Reduce manual workload by up to 70%.' },
          ]}
        />
      </Band>

      {/* SOLUTIONS — editorial spread, not a card grid */}
      <Band tone="mist" rule="strong">
        <SectionHead kicker="Our solutions" title="Three ways we help you grow" intro="Open each solution to see how it works in detail." size="lg" />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          {/* Lead solution */}
          <Sheet tone="paper" className="flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <LHIcon name="agent" size={28} />
                <Kicker blue>Solution 01</Kicker>
              </div>
              <h3 className="lh-display-tight mt-3 text-[clamp(30px,3.6vw,44px)]">AI Concierge</h3>
              <p className="mt-3 max-w-[48ch] text-[16.5px] leading-[1.6] text-ink">Handle customer inquiries 24/7 with intelligent automation</p>
              <CheckRows items={['24/7 availability', 'Natural conversations', 'CRM integration']} />
            </div>
            <div>
              <Btn onClick={() => onNavigate('ai-concierge')}>Learn more <span aria-hidden="true">→</span></Btn>
            </div>
          </Sheet>

          {/* Two supporting solutions as ruled rows */}
          <div className="flex flex-col">
            {[
              { n: '02', icon: 'inbox-triage' as const, title: 'GTM Engine', page: 'gtm-engine' as PageType, desc: 'Accelerate market entry with AI-powered lead generation', features: ['Smart targeting', 'Automated outreach', '3x more leads'] },
              { n: '03', icon: 'sync' as const, title: 'Business Process Automation', page: 'bpa' as PageType, desc: 'Streamline operations and reduce manual work by 70%', features: ['Document processing', 'Workflow automation', '95% accuracy'] },
            ].map((s) => (
              <div key={s.title} className="border-t-[2.5px] border-navy py-7 last:border-b-[2.5px]">
                <div className="flex items-center gap-3">
                  <LHIcon name={s.icon} size={26} />
                  <Kicker blue>Solution {s.n}</Kicker>
                </div>
                <h3 className="lh-display-sub mt-2 text-[28px]">{s.title}</h3>
                <p className="mt-2 text-[15.5px] leading-[1.55] text-ink">{s.desc}</p>
                <p className="mt-3 text-[14.5px] text-ink-muted">{s.features.join(' · ')}</p>
                <div className="mt-4">
                  <TextAction onClick={() => onNavigate(s.page)}>Learn more</TextAction>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Band>

      {/* RESULTS */}
      <Band tone="paper">
        <SectionHead kicker="Trusted by growing businesses" title="Real results from real companies" />
        <StatRow
          stats={[
            { value: '70%', label: 'Reduction in manual workload' },
            { value: '3x', label: 'More qualified leads generated' },
            { value: '24/7', label: 'Customer support coverage' },
          ]}
        />
      </Band>

      {/* WHY START NOW */}
      <Band tone="warm" rule="strong">
        <SectionHead kicker="Why start now" title="Start this week, see results this month" />
        <RuledRail
          items={[
            { icon: <LHIcon name="schedule" size={28} />, title: 'Fast Deployment', body: '7-day pilot gets you up and running immediately' },
            { icon: <LHIcon name="permissions" size={28} />, title: 'Enterprise Security', body: 'Built-in governance and compliance from day one' },
            { icon: <LHIcon name="progress" size={28} />, title: 'Immediate ROI', body: 'See measurable results in your first month' },
          ]}
        />
      </Band>

      {/* CLOSE */}
      <CloseBand
        kicker="Start small"
        title={<>Ready to transform<br />your business?</>}
        body="Start your 7-day pilot today. No long-term contracts required."
        primary={{ label: 'Get Started Now', onClick: () => onNavigate('contact') }}
        secondary={{ label: 'View Pricing', onClick: () => onNavigate('pricing') }}
      />
    </div>
  );
}
