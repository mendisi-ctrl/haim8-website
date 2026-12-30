/**
 * Single swappable brand & contact config.
 * LOGO SWAP: when the new Lighthouse logo is final, set LOGO.imageSrc (and optional
 * imageAlt) here once — <Logo /> renders the image instead of the wordmark everywhere.
 */
export const BRAND = {
  siteName: 'HAIM8',
  tagline: 'Simplifying AI for everyday business',
  enquiryEmail: 'hello@haim8.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  copyrightYear: 2024,
} as const;

export const LOGO: {
  /** Path to the final logo asset once approved. Leave null to use the wordmark. */
  imageSrc: string | null;
  imageAlt: string;
  /** Height of the rendered logo in px. */
  height: number;
} = {
  imageSrc: null,
  imageAlt: 'HAIM8',
  height: 22,
};
