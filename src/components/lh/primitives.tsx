import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';

/* ---------- Layout ---------- */

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 md:px-12 ${className}`}>{children}</div>;
}

type BandTone = 'paper' | 'mist' | 'warm' | 'blue' | 'navy';

const bandTone: Record<BandTone, string> = {
  paper: 'bg-paper text-ink',
  mist: 'bg-mist text-ink',
  warm: 'bg-warm text-ink',
  blue: 'bg-lh-blue text-black',
  navy: 'bg-navy text-white',
};

interface BandProps {
  children: ReactNode;
  tone?: BandTone;
  className?: string;
  id?: string;
  /** Bottom rule: hairline (default), strong navy, or none. */
  rule?: 'hair' | 'strong' | 'none';
  as?: 'section' | 'div' | 'header' | 'footer';
}

export function Band({ children, tone = 'paper', className = '', id, rule = 'hair', as: Tag = 'section' }: BandProps) {
  const ruleClass = rule === 'strong' ? 'border-b-[1.5px] border-navy' : rule === 'hair' ? 'border-b border-rule-hair' : '';
  return (
    <Tag id={id} className={`${bandTone[tone]} ${ruleClass} ${className}`}>
      <Container className="py-16 md:py-20">{children}</Container>
    </Tag>
  );
}

/* ---------- Type ---------- */

export function Kicker({ children, blue = false, className = '' }: { children: ReactNode; blue?: boolean; className?: string }) {
  return <p className={`lh-kicker ${blue ? 'lh-kicker--blue' : ''} ${className}`}>{children}</p>;
}

export function SectionHead({
  kicker,
  title,
  intro,
  className = '',
  size = 'md',
}: {
  kicker?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  size?: 'md' | 'lg';
}) {
  return (
    <div className={`mb-10 max-w-[780px] md:mb-12 ${className}`}>
      {kicker && <Kicker blue className="mb-2.5">{kicker}</Kicker>}
      <h2 className={`lh-display-tight ${size === 'lg' ? 'text-[clamp(36px,4.8vw,60px)]' : 'text-[clamp(32px,4.2vw,52px)]'}`}>{title}</h2>
      {intro && <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.6] text-ink">{intro}</p>}
    </div>
  );
}

/* ---------- Buttons ---------- */

type BtnVariant = 'primary' | 'blue' | 'secondary' | 'on-blue' | 'on-navy';

const btnVariant: Record<BtnVariant, string> = {
  primary: 'lh-btn-primary',
  blue: 'lh-btn-blue',
  secondary: 'lh-btn-secondary',
  'on-blue': 'lh-btn-on-blue',
  'on-navy': 'lh-btn-on-navy',
};

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  size?: 'sm' | 'md';
}

export function Btn({ variant = 'primary', size = 'md', className = '', children, ...rest }: BtnProps) {
  return (
    <button type="button" className={`lh-btn ${btnVariant[variant]} ${size === 'sm' ? 'lh-btn--sm' : ''} ${className}`} {...rest}>
      {children}
    </button>
  );
}

interface BtnLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: BtnVariant;
  size?: 'sm' | 'md';
}

export function BtnLink({ variant = 'primary', size = 'md', className = '', children, ...rest }: BtnLinkProps) {
  return (
    <a className={`lh-btn ${btnVariant[variant]} ${size === 'sm' ? 'lh-btn--sm' : ''} ${className}`} {...rest}>
      {children}
    </a>
  );
}

/** Text-style navigation action (arrow link). */
export function TextAction({ children, onClick, className = '' }: { children: ReactNode; onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={`lh-link lh-focus inline-flex items-center gap-1.5 text-[15px] ${className}`}>
      {children}
      <span aria-hidden="true">→</span>
    </button>
  );
}

/* ---------- Devices ---------- */

/** Working sheet: crisp 1.5px navy rule, square corners. */
export function Sheet({
  children,
  tone = 'paper',
  className = '',
}: {
  children: ReactNode;
  tone?: 'paper' | 'warm' | 'mist';
  className?: string;
}) {
  const bg = tone === 'warm' ? 'bg-warm' : tone === 'mist' ? 'bg-mist' : 'bg-paper';
  return <div className={`${bg} border-[1.5px] border-navy p-5 md:p-8 ${className}`}>{children}</div>;
}

/** Sheet header bar with a mono filename and optional tag. */
export function SheetBar({ file, tag, right }: { file: ReactNode; tag?: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-navy pb-3.5">
      <div className="flex flex-wrap items-center gap-3">
        <span className="lh-data font-bold">{file}</span>
        {tag}
      </div>
      {right && <span className="text-[14px] text-ink-muted">{right}</span>}
    </div>
  );
}

export function ExampleTag({ children = 'Example' }: { children?: ReactNode }) {
  return <span className="lh-example-tag">{children}</span>;
}

/** Blue-pen margin rail. */
export function MarginRail({ label, children, className = '' }: { label?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <aside className={`flex flex-col gap-4 border-l-[2.5px] border-lh-blue pl-5 ${className}`}>
      {label && <Kicker blue>{label}</Kicker>}
      {children}
    </aside>
  );
}

export function MarginNote({ children }: { children: ReactNode }) {
  return <p className="lh-margin-note">{children}</p>;
}

/** Drawn underline phrase — the blue pen stroke never crosses characters. */
export function DrawnPhrase({ children }: { children: ReactNode }) {
  return (
    <span className="lh-drawn">
      {children}
      <svg viewBox="0 0 260 8" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 5.5 C 70 2, 190 2.5, 258 5" stroke="#0080E4" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/** Horizontal ruled rail: columns separated by top rules, no boxes. */
export function RuledRail({
  items,
  columns = 3,
  onBlue = false,
}: {
  items: { kicker?: ReactNode; title: ReactNode; body?: ReactNode; foot?: ReactNode; icon?: ReactNode }[];
  columns?: 2 | 3 | 4;
  onBlue?: boolean;
}) {
  const cols = columns === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3';
  return (
    <div className={`grid grid-cols-1 gap-8 md:gap-8 ${cols}`}>
      {items.map((item, i) => (
        <div
          key={i}
          className={`border-t-[2.5px] pt-5 ${onBlue ? 'border-black' : i === items.length - 1 ? 'border-lh-blue' : 'border-navy'}`}
        >
          {item.icon && <div className={`mb-3 ${onBlue ? 'text-black' : 'text-navy'}`}>{item.icon}</div>}
          {item.kicker && (
            <p className={`lh-kicker ${onBlue ? '!text-black' : 'lh-kicker--blue'}`}>{item.kicker}</p>
          )}
          <h3 className={`lh-display-sub mt-2 text-[24px] md:text-[26px] ${onBlue ? '!text-black' : ''}`}>{item.title}</h3>
          {item.body && <p className={`mt-2.5 text-[15.5px] leading-[1.55] ${onBlue ? 'text-black' : 'text-ink'}`}>{item.body}</p>}
          {item.foot && <div className={`mt-4 border-t pt-3 ${onBlue ? 'border-black/40' : 'border-rule-hair'}`}>{item.foot}</div>}
        </div>
      ))}
    </div>
  );
}

/** Ruled list rows (label + description), hairline separated. */
export function RuledList({ items, className = '' }: { items: { label: ReactNode; desc?: ReactNode; meta?: ReactNode }[]; className?: string }) {
  return (
    <ul className={`m-0 list-none p-0 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-rule-hair py-3 last:border-b-0">
          <span className="text-[15.5px] font-semibold text-navy">{item.label}</span>
          {item.desc && <span className="text-[14.5px] text-ink-muted">{item.desc}</span>}
          {item.meta && <span className="lh-data text-ink-muted">{item.meta}</span>}
        </li>
      ))}
    </ul>
  );
}

/** Checklist with square ticks, hairline rows. */
export function CheckRows({ items, onDark = false }: { items: ReactNode[]; onDark?: boolean }) {
  return (
    <ul className="m-0 list-none p-0">
      {items.map((item, i) => (
        <li
          key={i}
          className={`flex items-start gap-3 border-t py-3 text-[15.5px] leading-[1.55] ${
            onDark ? 'border-white/25 text-white' : 'border-rule-hair text-ink'
          }`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={onDark ? '#3AA9FF' : '#0080E4'} strokeWidth="2.2" strokeLinecap="square" className="mt-1 shrink-0" aria-hidden="true">
            <polyline points="4,12.5 9.5,18 20,6.5" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Big stat row: figures separated by vertical rules, no boxes. */
export function StatRow({ stats, onBlue = false }: { stats: { value: ReactNode; label: ReactNode }[]; onBlue?: boolean }) {
  const cols = stats.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : stats.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3';
  return (
    <dl className={`grid grid-cols-1 gap-y-8 ${cols}`}>
      {stats.map((s, i) => (
        <div key={i} className={`${i > 0 ? `sm:border-l sm:pl-8 ${onBlue ? 'sm:border-black/50' : 'sm:border-rule-hair'}` : ''} ${onBlue ? 'border-black' : ''}`}>
          <dt className={`lh-display-giant text-[clamp(44px,5.5vw,72px)] ${onBlue ? '!text-black' : ''}`}>{s.value}</dt>
          <dd className={`mt-2 text-[15px] ${onBlue ? 'text-black' : 'text-ink-muted'}`}>{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Meta strip: 4 labelled values under a strong rule (workbook cover style). */
export function MetaStrip({ items, className = '' }: { items: { label: ReactNode; value: ReactNode }[]; className?: string }) {
  const cols = items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : items.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3';
  return (
    <div className={`grid grid-cols-1 gap-5 border-t-[1.5px] border-navy pt-5 ${cols} ${className}`}>
      {items.map((m, i) => (
        <div key={i}>
          <div className="text-[12px] font-bold uppercase tracking-[0.07em] text-ink-muted">{m.label}</div>
          <div className="mt-1 text-[15px] font-semibold text-navy">{m.value}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Page scaffolding ---------- */

/** Interior page hero on warm paper with a strong bottom rule. */
export function PageHero({
  kicker,
  title,
  intro,
  actions,
  back,
  aside,
  meta,
}: {
  kicker?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  back?: { label: string; onClick: () => void };
  aside?: ReactNode;
  meta?: { label: ReactNode; value: ReactNode }[];
}) {
  return (
    <section className="border-b-[1.5px] border-navy bg-warm">
      <Container className="pb-12 pt-10 md:pb-14 md:pt-14">
        {back && (
          <button type="button" onClick={back.onClick} className="lh-link lh-focus mb-6 inline-flex items-center gap-1.5 text-[14.5px]">
            <span aria-hidden="true">←</span> {back.label}
          </button>
        )}
        <div className={`grid gap-10 ${aside ? 'lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end' : ''}`}>
          <div>
            {kicker && <Kicker blue className="mb-3.5">{kicker}</Kicker>}
            <h1 className="lh-display-giant text-[clamp(44px,7vw,96px)] leading-[0.92]">{title}</h1>
            {intro && <p className="mt-6 max-w-[60ch] text-[18px] leading-[1.55] text-ink">{intro}</p>}
            {actions && <div className="mt-7 flex flex-wrap gap-3.5">{actions}</div>}
          </div>
          {aside && <div>{aside}</div>}
        </div>
        {meta && <MetaStrip items={meta} className="mt-10" />}
      </Container>
    </section>
  );
}

/** Closing call-to-action band. */
export function CloseBand({
  kicker,
  title,
  body,
  primary,
  secondary,
}: {
  kicker?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  primary: { label: string; onClick: () => void };
  secondary?: { label: string; onClick: () => void };
}) {
  return (
    <section className="bg-paper">
      <Container className="py-16 md:py-20">
        {kicker && <Kicker blue className="mb-3.5">{kicker}</Kicker>}
        <h2 className="lh-display-giant text-[clamp(40px,6.5vw,92px)]">{title}</h2>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
          {body && <p className="max-w-[56ch] text-[18px] leading-[1.55] text-ink">{body}</p>}
          <div className="flex flex-wrap gap-3.5">
            <Btn variant="blue" onClick={primary.onClick}>{primary.label} <span aria-hidden="true">→</span></Btn>
            {secondary && <Btn variant="secondary" onClick={secondary.onClick}>{secondary.label}</Btn>}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Accessible disclosure row (field-note style). */
export function NoteRow({ index, title, children, defaultOpen = false }: { index: string; title: ReactNode; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="lh-details border-t-[1.5px] border-navy last:border-b-[1.5px]" open={defaultOpen}>
      <summary className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-x-5 gap-y-1.5 py-6 md:grid-cols-[72px_minmax(0,1fr)_auto]">
        <span className="lh-data font-bold text-blue-text">{index}</span>
        <span className="lh-display-sub text-[21px] md:text-[24px]">{title}</span>
        <span className="col-start-2 whitespace-nowrap text-[14.5px] font-bold text-blue-text md:col-start-3">
          <span className="lh-toggle-closed">Read note →</span>
          <span className="lh-toggle-open">Close note ↑</span>
        </span>
      </summary>
      <div className="max-w-[78ch] pb-7 text-[15.5px] leading-[1.65] text-ink md:pl-[92px] [&>p+p]:mt-3">{children}</div>
    </details>
  );
}
