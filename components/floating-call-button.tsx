'use client';

import { FaWhatsapp } from 'react-icons/fa6';
import { WHATSAPP_HREF } from '@/lib/constants';
import { MetaContactLink } from '@/components/meta-contact-link';

export function FloatingCallButton() {
  return (
    <MetaContactLink
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      contactMethod="whatsapp"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      data-floating-call
      className="fixed bottom-20 right-6 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1EBE5A] md:bottom-6 print:hidden"
    >
      <FaWhatsapp className="h-8 w-8" aria-hidden />
    </MetaContactLink>
  );
}
