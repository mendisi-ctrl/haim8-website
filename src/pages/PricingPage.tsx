import type { PageType } from '../App';
import { Band, Btn, CheckRows, CloseBand, Kicker, PageHero } from '../components/lh/primitives';

interface PricingPageProps {
  onNavigate: (page: PageType) => void;
}

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small teams getting started with AI',
    price: '299',
    period: '/month',
    features: ['1 AI Assistant', '1,000 conversations/month', 'Basic CRM integration', 'Email support', 'Standard analytics'],
    cta: 'Start Free Trial',
    highlighted: false,
  },
  {
    name: 'Growth',
    description: 'For growing businesses ready to scale',
    price: '799',
    period: '/month',
    features: ['3 AI Assistants', '10,000 conversations/month', 'Advanced CRM integrations', 'Priority support', 'Advanced analytics', 'Custom training', 'Workflow automation'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'Custom solutions for large organizations',
    price: 'Custom',
    period: '',
    features: ['Unlimited AI Assistants', 'Unlimited conversations', 'Full API access', 'Dedicated support', 'Custom analytics', 'On-premise option', 'SLA guarantee', 'Custom integrations'],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export function PricingPage({ onNavigate }: PricingPageProps) {
  return (
    <div>
      <PageHero
        kicker="Simple pricing"
        title={<>Choose your <span className="text-blue-text">plan.</span></>}
        intro="Start with a 7-day free trial. No credit card required. Cancel anytime."
      />

      {/* Plans — three ruled columns, the recommended plan sits on the flat blue field */}
      <Band tone="paper">
        <div className="grid grid-cols-1 gap-0 border-[1.5px] border-navy md:grid-cols-3">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`flex flex-col p-6 md:p-8 ${i > 0 ? 'border-t-[1.5px] border-navy md:border-l-[1.5px] md:border-t-0' : ''} ${
                plan.highlighted ? 'bg-lh-blue text-black' : 'bg-paper'
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <Kicker className={plan.highlighted ? '!text-black' : ''} blue={!plan.highlighted}>Plan 0{i + 1}</Kicker>
                {plan.highlighted && <span className="lh-example-tag !border-black !bg-transparent !text-black">Most Popular</span>}
              </div>
              <h2 className={`lh-display-tight mt-3 text-[32px] ${plan.highlighted ? '!text-black' : ''}`}>{plan.name}</h2>
              <p className={`mt-1.5 text-[14.5px] ${plan.highlighted ? 'text-black' : 'text-ink-muted'}`}>{plan.description}</p>

              <p className="mt-6 flex items-baseline gap-1">
                <span className={`lh-display-giant text-[56px] ${plan.highlighted ? '!text-black' : ''}`}>
                  {plan.price !== 'Custom' && '$'}{plan.price}
                </span>
                {plan.period && <span className={`text-[15px] ${plan.highlighted ? 'text-black' : 'text-ink-muted'}`}>{plan.period}</span>}
              </p>

              <ul className="m-0 mt-6 flex-1 list-none p-0">
                {plan.features.map((feature) => (
                  <li key={feature} className={`flex items-start gap-3 border-t py-2.5 text-[15px] ${plan.highlighted ? 'border-black/40 text-black' : 'border-rule-hair text-ink'}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={plan.highlighted ? '#000000' : '#0080E4'} strokeWidth="2.2" strokeLinecap="square" className="mt-1 shrink-0" aria-hidden="true">
                      <polyline points="4,12.5 9.5,18 20,6.5" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Btn
                variant={plan.highlighted ? 'on-blue' : 'primary'}
                className="mt-7 w-full"
                onClick={() => onNavigate('contact')}
              >
                {plan.cta} <span aria-hidden="true">→</span>
              </Btn>
            </div>
          ))}
        </div>
      </Band>

      {/* Every plan includes — ruled checklist */}
      <Band tone="mist" rule="strong">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)]">
          <div>
            <Kicker blue className="mb-2.5">Every plan</Kicker>
            <h2 className="lh-display-tight text-[clamp(30px,3.6vw,44px)]">Start with a 7-day free trial.</h2>
          </div>
          <CheckRows items={['No credit card required', 'Cancel anytime']} />
        </div>
      </Band>

      <CloseBand
        kicker="Questions about pricing?"
        title={<>Talk to <span className="text-blue-text">sales.</span></>}
        body="Our team is here to help you find the perfect plan for your business."
        primary={{ label: 'Talk to Sales', onClick: () => onNavigate('contact') }}
      />
    </div>
  );
}
