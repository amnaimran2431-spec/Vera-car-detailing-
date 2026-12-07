import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { StudioImage } from './StudioImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#0B0B0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Craft Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
                About Vera Detailing Studio <span className="mx-2 text-white/30">·</span> Samanabad, Lahore
              </p>

              <h2
                className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#F4F1EA] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                MORE THAN DETAILING.{' '}
                <span className="text-gold-gradient">IT&apos;S AN ART.</span>
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#C4C0B8]">
                <p>
                  Located on Main Road near Gourmet Bakers in Samanabad Town, Lahore, Vera Detailing Studio was created for drivers who refuse ordinary roadside washes and demand museum-grade automotive preservation.
                </p>
                <p>
                  Every vehicle enters a controlled detailing bay illuminated by color-matched inspection lights. From safe chemical decontamination and micron-measured paint correction to ceramic protection and hand-conditioned interiors, our specialists treat every contour with patience and surgical precision.
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-xs tracking-widest text-[#D4AF37]">01</p>
                <h3 className="mt-1.5 font-sans text-sm font-semibold text-[#F4F1EA]">
                  Controlled Studio Bays
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  Dedicated dust-minimized environment engineered for clean curing.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs tracking-widest text-[#D4AF37]">02</p>
                <h3 className="mt-1.5 font-sans text-sm font-semibold text-[#F4F1EA]">
                  pH-Calibrated Care
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  Safe chemistry tailored for clearcoat, matte trims, and fine leather.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs tracking-widest text-[#D4AF37]">03</p>
                <h3 className="mt-1.5 font-sans text-sm font-semibold text-[#F4F1EA]">
                  Personal Consultation
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  Every car receives a direct walk-around evaluation before detailing.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#E9CC6E] uppercase transition-colors hover:text-[#F5DF96]"
              >
                Visit Our Samanabad Studio
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <span className="text-xs text-[#A1A1AA]">
                {STUDIO_INFO.address}
              </span>
            </div>
          </motion.div>

          {/* Luxury Workshop Photography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-lg border border-white/10 bg-[#111114] lg:min-h-[520px]">
              <StudioImage
                src={STUDIO_IMAGES.aboutWorkshop}
                alt="Master detailing specialist inspecting black sports car paint under swirl-finder light inside Vera Detailing Studio workshop"
                className="h-full w-full"
                imgClassName="transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070708]/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#E9CC6E] uppercase">
                    Inspection Protocol
                  </p>
                  <p className="mt-1 text-sm text-[#F4F1EA]">
                    Precision swirl-finder clarity before every correction pass
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
