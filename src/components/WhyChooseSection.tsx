import { motion } from 'motion/react';
import { WHY_CHOOSE_PILLARS } from '../data/studioData';

interface WhyChooseSectionProps {
  onBookClick: () => void;
}

export function WhyChooseSection({ onBookClick }: WhyChooseSectionProps) {
  return (
    <section className="relative border-t border-white/10 bg-[#0B0B0E] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
              The Vera Standard
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#F4F1EA] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Why Choose Vera?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A1A1AA]">
              True automotive preservation is measured in clearcoat longevity, swirl-free depth, and unhurried workmanship. Our studio is built around five uncompromising disciplines.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#E9CC6E] uppercase transition-all duration-200 hover:bg-[#D4AF37] hover:text-[#070708] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                Schedule Studio Consultation
              </button>
            </div>
          </motion.div>

          {/* Right Architectural Numbered Pillars */}
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.06, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col gap-3 py-7 transition-colors hover:bg-white/[0.015] sm:flex-row sm:items-start sm:gap-8 sm:px-4"
              >
                <span className="font-mono text-sm font-medium tracking-widest text-[#D4AF37] tabular-nums sm:pt-1">
                  {pillar.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F4F1EA] transition-colors group-hover:text-[#E9CC6E]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
