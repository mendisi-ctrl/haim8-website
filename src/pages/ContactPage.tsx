import { useState } from 'react';
import { BRAND } from '../brand/config';
import { Band, Kicker, PageHero, Sheet } from '../components/lh/primitives';

export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, you would send the form data to your backend
  };

  const contactInfo = [
    { label: 'Email', value: BRAND.enquiryEmail, href: `mailto:${BRAND.enquiryEmail}` },
    { label: 'Phone', value: BRAND.phone, href: `tel:${BRAND.phone.replace(/[^+\d]/g, '')}` },
    { label: 'Location', value: BRAND.location },
  ];

  return (
    <div>
      <PageHero
        kicker="Get in touch"
        title={<>Let&rsquo;s <span className="text-blue-text">talk.</span></>}
        intro="Ready to transform your business with AI? We'd love to hear from you. Fill out the form below and we'll get back to you within 24 hours."
      />

      <Band tone="paper" rule="none">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-16">
          {/* Contact details — ruled rows */}
          <div>
            <Kicker blue className="mb-2.5">Contact information</Kicker>
            <h2 className="lh-display-tight text-[clamp(28px,3.2vw,40px)]">Have questions? We&rsquo;re here to help.</h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-ink">Reach out to us through any of these channels.</p>

            <dl className="mt-8 border-t-[1.5px] border-navy">
              {contactInfo.map((item) => (
                <div key={item.label} className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 border-b border-rule-hair py-4">
                  <dt className="lh-kicker pt-0.5">{item.label}</dt>
                  <dd className="m-0 text-[16px] font-semibold text-navy">
                    {item.href ? <a href={item.href} className="lh-link">{item.value}</a> : item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-l-[2.5px] border-lh-blue pl-5">
              <Kicker blue className="mb-1.5">Response time</Kicker>
              <p className="lh-margin-note">We typically respond to all inquiries within 24 hours during business days.</p>
            </div>
          </div>

          {/* Enquiry sheet */}
          <Sheet tone="warm">
            {submitted ? (
              <div role="status" aria-live="polite">
                <Kicker blue className="mb-2.5">Message sent</Kicker>
                <h2 className="lh-display-tight text-[32px]">Thank you for reaching out.</h2>
                <p className="mt-3 text-[16px] leading-[1.6] text-ink">We&rsquo;ll get back to you within 24 hours.</p>
                <div className="mt-6 border-t-[1.5px] border-navy pt-4">
                  <p className="lh-data text-ink-muted">From: {formData.name || '—'} · {formData.email || '—'}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate={false}>
                <Kicker blue className="mb-2.5">Enquiry</Kicker>
                <h2 className="lh-display-tight text-[28px]">Tell us about your business</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="text-[14px] font-bold text-navy">Name</label>
                    <input id="contact-name" type="text" required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="lh-field" placeholder="Your name" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="text-[14px] font-bold text-navy">Email</label>
                    <input id="contact-email" type="email" required autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="lh-field" placeholder="you@company.com" />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label htmlFor="contact-company" className="text-[14px] font-bold text-navy">Company</label>
                    <input id="contact-company" type="text" autoComplete="organization" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="lh-field" placeholder="Your company" />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label htmlFor="contact-message" className="text-[14px] font-bold text-navy">Message</label>
                    <textarea id="contact-message" required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="lh-field resize-y" placeholder="How can we help?" />
                  </div>
                  <div className="sm:col-span-2">
                    <button type="submit" className="lh-btn lh-btn-primary w-full sm:w-auto">
                      Send Message <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </Sheet>
        </div>
      </Band>
    </div>
  );
}
