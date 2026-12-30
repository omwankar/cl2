import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/hero-section';
import { ContactForm } from '@/components/contact-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import {
  PRIMARY_CONTACT_EMAIL,
  PRIMARY_CONTACT_EMAIL_HREF,
  PRIMARY_CONTACT_PHONE_DISPLAY,
  PRIMARY_CONTACT_PHONE_HREF,
  UK_OFFICE_ADDRESS_LINE,
  INDIA_OFFICE_ADDRESS_LINE,
  UK_OFFICE_ADDRESS_DISPLAY,
  UK_OFFICE_LAT,
  UK_OFFICE_LNG,
  ENGLAND_OFFICE_ADDRESS_LINE,
  ENGLAND_OFFICE_LAT,
  ENGLAND_OFFICE_LNG,
} from '@/lib/constants';
import { OfficeLocationsSection } from '@/components/office-locations-section';
import { MetaContactLink } from '@/components/meta-contact-link';
import Image from 'next/image';
import Link from 'next/link';

export default function ContactPage() {
  const offices = [
    {
      id: 1,
      flag: '🇸🇦',
      city: 'Saudi Arabia (Headquarters)',
      country: 'Riyadh',
      address: 'PO Box – 8147, Riyadh – 14513, Kingdom of Saudi Arabia',
      phone: '+966 53 570 6708',
      email: PRIMARY_CONTACT_EMAIL,
      hours: 'Sun–Thu · 9:00–18:00',
      established: '1992',
      teamSize: 80,
      lat: 24.7136,
      lng: 46.6753,
    },
    {
      id: 2,
      flag: '��🇧',
      city: 'Scotland, UK',
      country: 'East Kilbride, Glasgow',
      address: UK_OFFICE_ADDRESS_LINE,
      phone: PRIMARY_CONTACT_PHONE_DISPLAY,
      email: PRIMARY_CONTACT_EMAIL,
      hours: '24/7 Support',
      established: '2018',
      teamSize: 25,
      lat: UK_OFFICE_LAT,
      lng: UK_OFFICE_LNG,
    },
    {
      id: 8,
      flag: '🇬🇧',
      city: 'England, UK',
      country: 'Chelmsford',
      address: ENGLAND_OFFICE_ADDRESS_LINE,
      phone: PRIMARY_CONTACT_PHONE_DISPLAY,
      email: PRIMARY_CONTACT_EMAIL,
      hours: '24/7 Support',
      lat: ENGLAND_OFFICE_LAT,
      lng: ENGLAND_OFFICE_LNG,
    },
    {
      id: 3,
      flag: '🇸🇦',
      city: 'Saudi Arabia',
      country: 'Dammam',
      address: 'Alshifa office #02, Building 8179, Dammam, Saudi Arabia',
      phone: '',
      email: PRIMARY_CONTACT_EMAIL,
      hours: 'Sun–Thu · 9:00–18:00',
      established: '1992',
      teamSize: 80,
      lat: 26.4207,
      lng: 50.0888,
    },
    {
      id: 4,
      flag: '🇩🇪',
      city: 'Germany',
      country: 'Magdeburg',
      address: 'Clarusto GHmP, Regus - Hasselbachplatz Breiter Weg 232A, Magdeburg, 39104',
      phone: '',
      email: PRIMARY_CONTACT_EMAIL,
      hours: 'Mon–Fri · 9:00–17:00',
      lat: 52.1205,
      lng: 11.6276,
    },
    {
      id: 5,
      flag: '🇮🇳',
      city: 'India',
      country: 'Kochi, Kerala',
      address: INDIA_OFFICE_ADDRESS_LINE,
      phone: '+91 9048097981',
      email: PRIMARY_CONTACT_EMAIL,
      hours: 'Mon–Sat · 9:30–18:30',
      lat: 9.9945,
      lng: 76.3069,
    },
    {
      id: 6,
      flag: '🇦🇪',
      city: 'Dubai',
      country: 'U.A.E',
      address: 'Clarusto Logistics, P.O BOX 232939, Dubai, U.A.E',
      phone: '',
      email: PRIMARY_CONTACT_EMAIL,
      hours: 'Sun–Thu · 9:00–18:00',
      lat: 25.2048,
      lng: 55.2708,
    },
    {
      id: 7,
      flag: '🇨🇳',
      city: 'China',
      country: 'Wuhan',
      address: 'Room 2210 No 83 Yanjiang Avenue, Wuhan, Hubei province, China, 430022',
      phone: '',
      email: PRIMARY_CONTACT_EMAIL,
      hours: 'Mon–Fri · 9:00–18:00',
      lat: 30.5928,
      lng: 114.3055,
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <HeroSection
        title="Get in Touch"
        subtitle="Contact Us"
        description="Have questions? Our team of logistics experts is ready to help"
        ctaText=""
        backgroundImage="/contact-hero.jpg"
        variant="compact"
      />

      {/* Contact Section */}
      <section className="mobile-section-y bg-background md:py-24">
        <div className="app-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4 text-balance">
                  Send us a Message
                </h2>
                <p className="text-muted-foreground text-lg">
                  Share your shipment requirements, destination lanes, and expected timelines. Our team will respond with a practical logistics plan.
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Quick Contact */}
              <Card className="bg-white ring-1 ring-border hover:ring-accent/40 transition-all">
                <CardHeader>
                  <CardTitle className="tracking-tight">Quick Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Phone</p>
                      <MetaContactLink
                        href={PRIMARY_CONTACT_PHONE_HREF}
                        contactMethod="phone"
                        className="text-muted-foreground text-sm underline-offset-2 hover:underline"
                      >
                        {PRIMARY_CONTACT_PHONE_DISPLAY}
                      </MetaContactLink>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Email</p>
                      <MetaContactLink
                        href={PRIMARY_CONTACT_EMAIL_HREF}
                        contactMethod="email"
                        className="text-muted-foreground text-sm underline-offset-2 hover:underline"
                      >
                        {PRIMARY_CONTACT_EMAIL}
                      </MetaContactLink>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Address</p>
                      <p className="text-muted-foreground text-sm">{UK_OFFICE_ADDRESS_DISPLAY}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Hours</p>
                      <p className="text-muted-foreground text-sm">24/7 Support Available</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Response Time */}
              <Card className="bg-white ring-1 ring-border hover:ring-accent/40 transition-all">
                <CardHeader>
                  <CardTitle className="text-lg tracking-tight">Response Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We typically respond to inquiries within 2 business hours on working days, and provide escalation support for urgent freight cases.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="mobile-section-y bg-secondary/10 md:py-24">
        <div className="app-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4 text-balance">
              Global Offices
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select any office below to explore location, contact details, and live directions.
            </p>
          </div>

          <OfficeLocationsSection offices={offices} />
        </div>
      </section>

      <section className="mobile-section-y bg-background md:py-24">
        <div className="app-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4 text-balance">
              Clarusto in Action
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Snapshot visuals from the Clarusto projects portfolio.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {['/projects/project-30.png', '/projects/project-31.png', '/projects/project-32.png', '/projects/project-33.png'].map(
              (image, idx) => (
                <div key={image} className="relative h-52 rounded-xl overflow-hidden ring-1 ring-border group">
                  <Image
                    src={image}
                    alt={`Project contact showcase ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors duration-300" />
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="mobile-section-y bg-background md:py-24">
        <div className="app-container">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4 text-balance">
              Need More Information?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Visit our projects and services pages to review capability scope, sectors served, and operational strengths.
            </p>
            <div className="flex flex-col items-stretch justify-center gap-3 text-sm font-medium sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center rounded-md px-4 py-2 text-amber-500 hover:text-amber-600 active:text-amber-700 sm:inline"
              >
                Explore Services
              </Link>
              <Link
                href="/services/supply-chain"
                className="inline-flex min-h-12 items-center justify-center rounded-md px-4 py-2 text-amber-500 hover:text-amber-600 active:text-amber-700 sm:inline"
              >
                Supply Chain Management
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center justify-center rounded-md px-4 py-2 text-amber-500 hover:text-amber-600 active:text-amber-700 sm:inline"
              >
                Learn About Clarusto
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
