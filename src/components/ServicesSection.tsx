import { useState } from 'react';
import { ArrowUpRight, Check, Edit3, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES_DATA, type ServiceItem } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
  prices: Record<string, string>;
  onUpdatePrice: (serviceId: string, nextPrice: string) => void;
  onResetPrices: () => void;
  onExploreService: (service: ServiceItem) => void;
}

type CategoryFilter = 'All' | 'Exterior' | 'Protection' | 'Interior';

const FILTERS: CategoryFilter[] = ['All', 'Exterior', 'Protection', 'Interior'];

export function ServicesSection({
  prices,
  onUpdatePrice,
  onResetPrices,
  onExploreService,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const [isEditingPrices, setIsEditingPrices] = useState(false);

  const visibleServices =
    activeFilter === 'All'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.category === activeFilter);

  return (
    <section
      id="services"
      className="relative border-t border-white/10 bg-[#070708] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
              Our Craftsmanship <span className="mx-2 text-white/30">·</span> 8 Specialized Treatments
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#F4F1EA] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Our Premium Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              Tailored protection, correction, and restoration packages. Pricing is tailored to vehicle size and paint condition—or customizable directly by the studio owner.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Segmented Control */}
            <div
              role="group"
              aria-label="Filter services by category"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#111114] p-1"
            >
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeFilter === filter
                      ? 'bg-[#D4AF37] text-[#070708] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                  }`}
                >
                  {filter === 'All' ? 'All Services' : filter}
                </button>
              ))}
            </div>

            {/* Owner Editable Pricing Toggle */}
            <button
              type="button"
              onClick={() => setIsEditingPrices((prev) => !prev)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isEditingPrices
                  ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E9CC6E]'
                  : 'border-white/15 bg-[#111114] text-[#D4D0C8] hover:border-[#D4AF37]/50 hover:text-[#E9CC6E]'
              }`}
            >
              {isEditingPrices ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Done Editing Prices
                </>
              ) : (
                <>
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit Service Prices
                </>
              )}
            </button>
          </div>
        </div>

        {/* Owner Price Editing Notice Bar */}
        {isEditingPrices && (
          <div className="mt-6 flex flex-col justify-between gap-3 rounded-lg border border-[#D4AF37]/30 bg-[#13120E] px-4 py-3 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-[#E9CC6E]">
              Studio Owner Mode: Enter your custom rates (e.g. PKR 18,000 or Starting PKR 25,000). Changes save automatically to this browser.
            </p>
            <button
              type="button"
              onClick={onResetPrices}
              className="inline-flex items-center gap-1.5 self-start text-xs font-medium text-[#D4D0C8] underline-offset-4 hover:text-[#F4F1EA] hover:underline sm:self-auto cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset to Inspection Quotes
            </button>
          </div>
        )}

        {/* Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleServices.map((service, index) => {
            const currentPrice = prices[service.id] ?? service.defaultPrice;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#111114] transition-all duration-300 hover:border-[#D4AF37]/45 hover:shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
              >
                {/* Image Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <StudioImage
                    src={service.image}
                    alt={`${service.name} at Vera Detailing Studio`}
                    className="h-full w-full"
                    imgClassName={`${
                      service.imagePosition || 'object-center'
                    } transition-transform duration-700 group-hover:scale-105`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/20 to-transparent" />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                      <span className="font-mono text-[#D4AF37] tabular-nums">
                        {service.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.category}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F1EA] transition-colors group-hover:text-[#E9CC6E]">
                      {service.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    {/* Editable Price Field */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium tracking-[0.12em] text-[#8E8E98] uppercase">
                        Investment
                      </span>
                      {isEditingPrices ? (
                        <input
                          type="text"
                          value={currentPrice}
                          onChange={(e) => onUpdatePrice(service.id, e.target.value)}
                          aria-label={`Price for ${service.name}`}
                          placeholder="e.g. PKR 15,000"
                          className="w-36 rounded border border-[#D4AF37]/50 bg-[#070708] px-2.5 py-1 text-right font-mono text-xs text-[#E9CC6E] focus:border-[#E9CC6E] focus:outline-none"
                        />
                      ) : (
                        <span className="font-mono text-xs font-medium text-[#E9CC6E] tabular-nums">
                          {currentPrice || 'Upon Inspection'}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onExploreService(service)}
                      className="inline-flex min-h-[42px] w-full items-center justify-between rounded-md border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F4F1EA] uppercase transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070708] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
