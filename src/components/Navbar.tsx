import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-white/10 bg-[#070708]/90 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
          : 'border-b border-transparent bg-gradient-to-b from-[#070708]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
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
            <path d="M18 19L32 47L46 19H39.5L32 34.8L24.5 19H18Z" fill="#D4AF37" />
          </svg>
          <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#F4F1EA] uppercase sm:text-xl">
            {STUDIO_INFO.brandName}
          </span>
        </a>

        {/* Zone 2: Concise Single-line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium tracking-wide text-[#D4D0C8] transition-colors duration-200 hover:text-[#E9CC6E] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#D4AF37] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-gradient-to-r from-[#C69B2B] via-[#E9CC6E] to-[#C69B2B] bg-[length:200%_auto] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#070708] uppercase transition-all duration-200 hover:bg-right hover:shadow-[0_0_24px_rgba(212,175,55,0.35)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DF96]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#111114]/80 text-[#F4F1EA] transition-colors hover:border-[#D4AF37]/50 hover:text-[#E9CC6E] lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0A0A0D]/95 backdrop-blur-xl px-4 pb-6 pt-4 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#E5E2DA] transition-colors hover:bg-white/5 hover:text-[#E9CC6E]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-gradient-to-r from-[#C69B2B] via-[#E9CC6E] to-[#C69B2B] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#070708] uppercase cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
