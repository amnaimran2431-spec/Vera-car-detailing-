import { CalendarCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_IMAGES } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface FinalCtaSectionProps {
  onBookClick: () => void;
}

export function FinalCtaSection({ onBookClick }: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#070708] py-24 sm:py-32">
      {/* Subtle Ambient Background Photo */}
      <div className="absolute inset-0 z-0 opacity-35">
        <StudioImage
          src={STUDIO_IMAGES.mirrorFinish}
          alt="Mirror-black paint reflection at Vera Detailing Studio"
          className="h-full w-full"
          imgClassName="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/75 to-[#070708]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        <p className="text-xs font-medium tracking-[0.22em] text-[#D4AF37] uppercase">
          Bespoke Automotive Studio · Lahore
        </p>

        <h2
          className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#F4F1EA] sm:text-5xl lg:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          YOUR CAR DESERVES THE{' '}
          <span className="text-gold-gradient animate-gold-shimmer">
            VERA EXPERIENCE.
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#C4C0B8]">
          Reserve a dedicated detailing bay in Samanabad Town for paint correction, ceramic protection, or full cabin restoration.
        </p>

        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-md bg-gradient-to-r from-[#C69B2B] via-[#E9CC6E] to-[#C69B2B] bg-[length:200%_auto] px-8 py-4 text-xs font-semibold tracking-[0.16em] text-[#070708] uppercase transition-all duration-200 hover:bg-right hover:shadow-[0_0_32px_rgba(212,175,55,0.42)] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DF96]"
          >
            <CalendarCheck className="h-4 w-4" />
            BOOK YOUR APPOINTMENT
          </button>
        </div>
      </motion.div>
    </section>
  );
}
