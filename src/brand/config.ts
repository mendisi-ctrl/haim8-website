/**
 * Brand marks.
 * HAIM8 is the company brand and keeps the HAIM8 wordmark.
 * The Lighthouse product and Lighthouse Academy by HAIM8 use the Split Beacon
 * lockup. <Logo /> is the only place the marks are rendered.
 * Light lockup: logo-full.svg. Dark lockup: logo-full-reversed.svg.
 * Academy uses that same main lockup until a separate Academy lockup arrives.
 * Do not redraw or recolour the Split Beacon vectors.
 */
export const BRAND = {
  siteName: 'HAIM8',
  tagline: 'Simplifying AI for everyday business',
  enquiryEmail: 'hello@haim8.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  copyrightYear: 2024,
  academyName: 'Lighthouse Academy by HAIM8',
} as const;

export const LOGO = {
  company: {
    alt: 'HAIM8',
    height: 22,
  },
  lighthouse: {
    alt: 'Lighthouse by HAIM8',
    academyAlt: 'Lighthouse Academy by HAIM8',
    lockupHeight: 32,
    symbolSize: 28,
  },
} as const;
