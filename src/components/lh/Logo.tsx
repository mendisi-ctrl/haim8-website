import { LOGO } from '@/brand/config';
import lightLockup from '@/assets/brand/split-beacon/logo-full.svg';
import navyLockup from '@/assets/brand/split-beacon/logo-full-reversed.svg';
import whiteLockup from '@/assets/brand/split-beacon/lighthouse-horizontal-mono-white.svg';
import lightSymbol from '@/assets/brand/split-beacon/lighthouse-symbol-light.svg';
import navySymbol from '@/assets/brand/split-beacon/lighthouse-symbol-navy.svg';
import whiteSymbol from '@/assets/brand/split-beacon/lighthouse-symbol-mono-white.svg';

export type LogoBrand = 'company' | 'lighthouse' | 'academy';
export type LogoTone = 'light' | 'navy' | 'mono-white';
export type LogoForm = 'lockup' | 'symbol';

interface LogoProps {
  className?: string;
  /**
   * company — HAIM8 wordmark, for pages that mean the company.
   * lighthouse / academy — Split Beacon lockup.
   */
  brand?: LogoBrand;
  /** Light backgrounds use logo-full. Dark backgrounds use the reversed lockup, or mono-white. */
  tone?: LogoTone;
  /** Use on navy panels. Maps to the navy Split Beacon, or the light-on-dark company wordmark. */
  onDark?: boolean;
  /** Symbol is for tight spaces. */
  form?: LogoForm;
}

const lighthouseAssets = {
  lockup: {
    light: lightLockup,
    navy: navyLockup,
    'mono-white': whiteLockup,
  },
  symbol: {
    light: lightSymbol,
    navy: navySymbol,
    'mono-white': whiteSymbol,
  },
} as const;

/**
 * The one place a site mark is rendered.
 * Company pages keep the HAIM8 wordmark. Lighthouse and Academy surfaces use
 * the Split Beacon files as supplied.
 */
export function Logo({
  className = '',
  brand = 'company',
  tone,
  onDark = false,
  form = 'lockup',
}: LogoProps) {
  const resolvedTone: LogoTone = tone ?? (onDark ? 'navy' : 'light');

  if (brand === 'lighthouse' || brand === 'academy') {
    const src = lighthouseAssets[form][resolvedTone];
    const alt = brand === 'academy' ? LOGO.lighthouse.academyAlt : LOGO.lighthouse.alt;
    const size = form === 'symbol' ? LOGO.lighthouse.symbolSize : LOGO.lighthouse.lockupHeight;
    return (
      <img
        src={src}
        alt={alt}
        height={size}
        style={form === 'symbol' ? { width: size, height: size } : { height: size, width: 'auto' }}
        className={`block ${className}`}
      />
    );
  }

  const onDarkCompany = resolvedTone !== 'light';
  return (
    <span
      className={`inline-flex items-baseline font-display font-bold text-[22px] leading-none tracking-[-0.01em] ${
        onDarkCompany ? 'text-white' : 'text-navy'
      } ${className}`}
      aria-label={LOGO.company.alt}
    >
      <span aria-hidden="true">H</span>
      <span aria-hidden="true" className={onDarkCompany ? 'text-sky' : 'text-blue-text'}>AI</span>
      <span aria-hidden="true">M8</span>
    </span>
  );
}
