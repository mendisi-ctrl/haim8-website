import type { PageType } from '../App';
import { LHIcon, type LHIconName } from '../components/lh/LHIcon';
import { Band, CloseBand, Kicker, PageHero, RuledRail, SectionHead } from '../components/lh/primitives';

interface AboutUsPageProps {
  onNavigate?: (page: PageType) => void;
}

const values: { icon: LHIconName; title: string; description: string }[] = [
  { icon: 'verify-check', title: 'Results First', description: 'We measure success by the tangible outcomes we deliver for our clients.' },
  { icon: 'skill', title: 'Innovation', description: 'We stay at the forefront of AI technology to bring you the best solutions.' },
  { icon: 'mentor-session', title: 'Customer Obsessed', description: 'Your success is our success. We go above and beyond to help you win.' },
];

const team = [
  { name: 'Alex Thompson', role: 'CEO & Co-Founder', initials: 'AT' },
  { name: 'Maria Garcia', role: 'CTO & Co-Founder', initials: 'MG' },
  { name: 'James Wilson', role: 'Head of AI', initials: 'JW' },
  { name: 'Sarah Kim', role: 'Head of Customer Success', initials: 'SK' },
];

export function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  return (
    <div>
      <PageHero
        kicker="Our story"
        title={<>Simplifying AI<br /><span className="text-blue-text">for everyone.</span></>}
        intro="We believe every business deserves access to powerful AI tools. Our mission is to make AI practical, accessible, and impactful for SMEs worldwide."
      />

      {/* Mission — editorial spread */}
      <Band tone="paper">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)] lg:gap-14">
          <div>
            <Kicker blue className="mb-2.5">Our mission</Kicker>
            <h2 className="lh-display-tight text-[clamp(30px,3.6vw,44px)]">Our Mission</h2>
          </div>
          <p className="max-w-[68ch] text-[18px] leading-[1.65] text-ink">
            At HAIM8, we&rsquo;re on a mission to democratize AI for small and medium businesses. We saw that while large enterprises had access to cutting-edge AI tools, smaller companies were being left behind. We built HAIM8 to change that—to give every business the power of intelligent automation, regardless of size or technical expertise.
          </p>
        </div>
      </Band>

      <Band tone="warm" rule="strong">
        <SectionHead kicker="Our values" title="The principles that guide everything we do" size="lg" />
        <RuledRail items={values.map((v) => ({ icon: <LHIcon name={v.icon} size={28} />, title: v.title, body: v.description }))} />
      </Band>

      {/* Team — ruled roster */}
      <Band tone="paper">
        <SectionHead kicker="Meet the team" title="The people behind HAIM8" size="lg" />
        <ul className="m-0 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <li key={m.name} className={`border-t-[2.5px] pt-5 ${i === team.length - 1 ? 'border-lh-blue' : 'border-navy'}`}>
              <span className="lh-display-giant block text-[44px] text-blue-text" aria-hidden="true">{m.initials}</span>
              <h3 className="lh-display-sub mt-3 text-[22px]">{m.name}</h3>
              <p className="mt-1 text-[14.5px] text-ink-muted">{m.role}</p>
            </li>
          ))}
        </ul>
      </Band>

      {onNavigate && (
        <CloseBand
          kicker="Start small"
          title={<>Simplifying AI<br />for everyone.</>}
          primary={{ label: 'Get in Touch', onClick: () => onNavigate('contact') }}
        />
      )}
    </div>
  );
}
