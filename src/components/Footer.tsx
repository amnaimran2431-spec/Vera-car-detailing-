import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  SERVICES_DATA,
  STUDIO_INFO,
  type ServiceItem,
} from '../data/studioData';

interface FooterProps {
  onSelectService: (service: ServiceItem) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050506] text-[#A1A1AA]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-[#F4F1EA]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="60"
                  height="60"
                  rx="12"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  strokeOpacity="0.8"
                />
                <path
                  d="M18 19L32 47L46 19H39.5L32 34.8L24.5 19H18Z"
                  fill="#D4AF37"
                />
              </svg>
              <span className="font-display text-xl font-semibold tracking-[0.14em] uppercase">
                {STUDIO_INFO.brandName}
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              Precision automotive detailing, ceramic coating, paint correction, and interior restoration on Main Road, Samanabad Town, Lahore.
            </p>

            {/* Social & Direct Concierge Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hello Vera Detailing Studio, I would like to connect with your team.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Vera Detailing Studio"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#111114] text-[#D4D0C8] transition-colors hover:border-[#D4AF37] hover:text-[#E9CC6E]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={STUDIO_INFO.phoneHref}
                aria-label="Call Vera Detailing Studio"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#111114] text-[#D4D0C8] transition-colors hover:border-[#D4AF37] hover:text-[#E9CC6E]"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={STUDIO_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vera Detailing Studio on Google Maps"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#111114] text-[#D4D0C8] transition-colors hover:border-[#D4AF37] hover:text-[#E9CC6E]"
              >
                <MapPin className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#111114] text-[#D4D0C8] transition-colors hover:border-[#D4AF37] hover:text-[#E9CC6E]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F4F1EA] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="transition-colors hover:text-[#E9CC6E]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#E9CC6E]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-[#E9CC6E]">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#E9CC6E]">
                  Our Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#E9CC6E]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F4F1EA] uppercase">
              Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left transition-colors hover:text-[#E9CC6E] cursor-pointer"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F4F1EA] uppercase">
              Studio Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <p className="leading-relaxed">{STUDIO_INFO.address}</p>
              <p>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="font-mono text-[#E9CC6E] tabular-nums hover:underline"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={STUDIO_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#D4D0C8] underline underline-offset-4 hover:text-[#E9CC6E]"
                >
                  View Studio Directions
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#71717A] sm:flex-row">
          <p>
            &copy; {year} {STUDIO_INFO.brandName}. All rights reserved.
          </p>
          <p>Main Road, Samanabad Town, Lahore 54000, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
