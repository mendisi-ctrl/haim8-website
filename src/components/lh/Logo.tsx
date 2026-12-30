import { LOGO } from '@/brand/config';

interface LogoProps {
  className?: string;
  /** Use on navy panels. */
  onDark?: boolean;
}

/**
 * The one place the site logo is rendered. Swap the asset in src/brand/config.ts.
 * Until the new logo is final this renders the current HAIM8 wordmark.
 */
export function Logo({ className = '', onDark = false }: LogoProps) {
  if (LOGO.imageSrc) {
    return (
      <img
        src={LOGO.imageSrc}
        alt={LOGO.imageAlt}
        style={{ height: LOGO.height }}
        className={`block w-auto ${className}`}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-baseline font-display font-bold text-[22px] leading-none tracking-[-0.01em] ${
        onDark ? 'text-white' : 'text-navy'
      } ${className}`}
      aria-label="HAIM8"
    >
      <span aria-hidden="true">H</span>
      <span aria-hidden="true" className={onDark ? 'text-sky' : 'text-blue-text'}>AI</span>
      <span aria-hidden="true">M8</span>
    </span>
  );
}
