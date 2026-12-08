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
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-[#050506] pt-24"
    >
      {/* Full-Screen Cinematic Automotive Studio Backdrop */}
      <div className="absolute inset-0 z-0">
        <StudioImage
          src={STUDIO_IMAGES.heroStudio}
          alt="Luxury sports car parked inside Vera Car Detailing Studio under architectural LED studio lights"
          loading="eager"
          className="h-full w-full"
          imgClassName="scale-[1.03] object-cover object-center transition-transform duration-1000"
        />
        {/* Measured Obsidian + Crimson Studio Rim Lighting Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/65 to-[#050506]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050506]/92 via-[#050506]/50 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_42%,rgba(225,29,36,0.22),transparent_60%)]" />
      </div>

      {/* Subtle Crimson Ambient Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((particle, idx) => (
          <span
            key={idx}
            className="studio-particle absolute rounded-full bg-[#FF3B44]"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              boxShadow: '0 0 12px rgba(225, 29, 36, 0.75)',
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
          {/* Separated Brand Intro matching screenshot composition */}
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-sm">
            <span className="text-[#FF2E38]">VERA</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span className="text-white">CAR DETAILING STUDIO</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span className="text-[#A1A1AA]">{STUDIO_INFO.shortLocation}</span>
          </div>

          <h1
            className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.35rem]"
            style={{ textWrap: 'balance' }}
          >
            PERFECTION IN{' '}
            <span className="text-crimson-gradient animate-crimson-shimmer">
              EVERY DETAIL.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
            Experience premium automotive detailing, protection and transformation at Vera Detailing Studio.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onBookClick}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#E11D24] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-all duration-200 hover:bg-[#FF2E38] hover:shadow-[0_0_28px_rgba(225,29,36,0.5)] active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B44]"
            >
              <CalendarCheck className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
              BOOK YOUR DETAILING
            </button>

            <a
              href="#services"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#050506] uppercase transition-all duration-200 hover:bg-[#F4F4F5] hover:shadow-[0_0_24px_rgba(255,255,255,0.2)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              EXPLORE OUR SERVICES
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>
        </motion.div>

        {/* Full-Width Studio Architectural Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 divide-y divide-white/10 border-t border-[#E11D24]/40 bg-[#0A0A0D]/80 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          <div className="px-4 py-4 sm:px-6">
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#A1A1AA] uppercase">
              Studio Location
            </p>
            <p className="mt-1 text-sm font-medium text-white">
              Main Road, Samanabad
            </p>
          </div>
          <div className="px-4 py-4 sm:px-6">
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#A1A1AA] uppercase">
              Protection Standard
            </p>
            <p className="mt-1 text-sm font-medium text-white">
              9H Nano-Ceramic &amp; Film
            </p>
          </div>
          <div className="px-4 py-4 sm:px-6">
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#A1A1AA] uppercase">
              Optical Lighting
            </p>
            <p className="mt-1 text-sm font-medium text-white">
              Calibrated Correction Bays
            </p>
          </div>
          <div className="px-4 py-4 sm:px-6">
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#A1A1AA] uppercase">
              Direct Concierge
            </p>
            <a
              href={STUDIO_INFO.phoneHref}
              className="mt-1 inline-block font-mono text-sm font-medium text-[#FF3B44] tabular-nums transition-colors hover:text-white"
            >
              {STUDIO_INFO.phoneDisplay}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
