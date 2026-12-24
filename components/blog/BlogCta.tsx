import Link from 'next/link';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import {
  PRIMARY_CONTACT_EMAIL,
  PRIMARY_CONTACT_EMAIL_HREF,
  PRIMARY_CONTACT_PHONE_DISPLAY,
  PRIMARY_CONTACT_PHONE_HREF,
} from '@/lib/constants';

type BlogCtaProps = {
  variant?: 'listing' | 'article';
  className?: string;
};

const COPY = {
  listing: {
    eyebrow: 'Have a shipment in mind?',
    heading: 'Let’s Talk Logistics',
    body: 'From freight forwarding and customs clearance to warehousing and last-mile delivery, our team is ready to help you move cargo with confidence.',
    primary: 'Talk to Our Team',
  },
  article: {
    eyebrow: 'Need help with your own shipments?',
    heading: 'Turn These Insights Into Action',
    body: 'Speak with a Clarusto specialist about your freight, customs and supply chain requirements. We will help you plan the right solution for your cargo.',
    primary: 'Speak to an Expert',
  },
} as const;

export function BlogCta({ variant = 'listing', className = '' }: BlogCtaProps) {
  const copy = COPY[variant];

  return (
    <section
      className={`relative overflow-hidden rounded-3xl bg-[#0A1628] px-6 py-12 text-center text-white sm:px-12 sm:py-16 ${className}`}
      aria-labelledby={`blog-cta-${variant}`}
    >
      <div
        className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#FF5C00] opacity-25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-[#FAC12E] opacity-20 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
          {copy.eyebrow}
        </p>
        <h2
          id={`blog-cta-${variant}`}
          className="mt-4 text-3xl font-bold leading-tight sm:text-4xl"
        >
          {copy.heading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
          {copy.body}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#FF5C00] px-7 text-sm font-bold text-white transition-colors hover:bg-[#ff7424]"
          >
            {copy.primary}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/services"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-7 text-sm font-semibold text-white transition-colors hover:border-[#FF5C00] hover:text-[#FF5C00]"
          >
            Explore Our Services
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/70">
          <a
            href={PRIMARY_CONTACT_EMAIL_HREF}
            className="inline-flex items-center gap-2 hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden />
            {PRIMARY_CONTACT_EMAIL}
          </a>
          <a
            href={PRIMARY_CONTACT_PHONE_HREF}
            className="inline-flex items-center gap-2 hover:text-white"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {PRIMARY_CONTACT_PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
