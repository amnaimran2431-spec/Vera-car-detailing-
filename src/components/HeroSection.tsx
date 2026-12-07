import { ArrowDownRight, CalendarCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

const PARTICLES = [
  { left: '14%', top: '24%', size: 3, duration: '7s', delay: '0s' },
  { left: '28%', top: '62%', size: 2, duration: '9s', delay: '1.2s' },
  { left: '46%', top: '34%', size: 2.5, duration: '8s', delay: '0.6s' },
  { left: '68%', top: '20%', size: 3, duration: '10s', delay: '2s' },
  { left: '82%', top: '52%', size: 2, duration: '7.5s', delay: '0.9s' },
  { left: '91%', top: '30%', size: 2.5, duration: '8.5s', delay: '1.7s' },
];

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-[#070708] pt-24"
    >
      {/* Full-Screen Cinematic Automotive Studio Backdrop */}
      <div className="absolute inset-0 z-0">
        <StudioImage
          src={STUDIO_IMAGES.heroStudio}
          alt="Obsidian black luxury supercar parked under architectural hexagonal LED studio lights at Vera Detailing Studio"
          loading="eager"
          className="h-full w-full"
          imgClassName="scale-[1.03] object-cover object-center transition-transform duration-1000"
        />
        {/* Measured Cinematic Scrims for WCAG Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/60 to-[#070708]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/90 via-[#070708]/45 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(212,175,55,0.12),transparent_60%)]" />
      </div>

      {/* Subtle Ambient Gold Studio Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((particle, idx) => (
          <span
            key={idx}
            className="studio-particle absolute rounded-full bg-[#E9CC6E]"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              boxShadow: '0 0 12px rgba(212, 175, 55, 0.7)',
              ['--duration' as string]: particle.duration,
              ['--delay' as string]: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8 lg:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#E9CC6E] uppercase sm:text-sm">
            {STUDIO_INFO.shortLocation} <span className="mx-2 text-white/30">·</span> Bespoke Automotive Care
          </p>

          <h1
            className="font-display text-4xl font-semibold leading-[1.04] tracking-tight text-[#F4F1EA] sm:text-6xl lg:text-[4.25rem]"
            style={{ textWrap: 'balance' }}
          >
            PERFECTION IN{' '}
            <span className="text-gold-gradient animate-gold-shimmer">
              EVERY DETAIL.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D4D0C8] sm:text-lg">
            Experience premium automotive detailing, protection and transformation at Vera Detailing Studio.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onBookClick}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-gradient-to-r from-[#C69B2B] via-[#E9CC6E] to-[#C69B2B] bg-[length:200%_auto] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#070708] uppercase transition-all duration-200 hover:bg-right hover:shadow-[0_0_28px_rgba(212,175,55,0.4)] active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DF96]"
            >
              <CalendarCheck className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
              BOOK YOUR DETAILING
            </button>

            <a
              href="#services"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/20 bg-white/[0.04] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F4F1EA] uppercase backdrop-blur-md transition-all duration-200 hover:border-[#D4AF37]/60 hover:bg-white/[0.08] hover:text-[#E9CC6E] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              EXPLORE OUR SERVICES
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>
        </motion.div>

        {/* Full-Width Architectural Studio Strip Below Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 divide-y divide-white/10 border-t border-white/15 bg-[#0B0B0E]/75 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          <div className="px-4 py-4 sm:px-6">
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#A1A1AA] uppercase">
              Studio Location
            </p>
            <p className="mt-1 text-sm font-medium text-[#F4F1EA]">
              Main Road, Samanabad
            </p>
          </div>
          <div className="px-4 py-4 sm:px-6">
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#A1A1AA] uppercase">
              Protection Standard
            </p>
            <p className="mt-1 text-sm font-medium text-[#F4F1EA]">
              9H Nano-Ceramic &amp; Film
            </p>
          </div>
          <div className="px-4 py-4 sm:px-6">
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#A1A1AA] uppercase">
              Optical Lighting
            </p>
            <p className="mt-1 text-sm font-medium text-[#F4F1EA]">
              Calibrated Correction Bays
            </p>
          </div>
          <div className="px-4 py-4 sm:px-6">
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#A1A1AA] uppercase">
              Direct Concierge
            </p>
            <a
              href={STUDIO_INFO.phoneHref}
              className="mt-1 inline-block font-mono text-sm font-medium text-[#E9CC6E] tabular-nums transition-colors hover:text-[#F5DF96]"
            >
              {STUDIO_INFO.phoneDisplay}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
