import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/studioData';
import { StudioImage } from './StudioImage';

const GALLERY_CATEGORIES = [
  'All',
  'Luxury Sports Cars',
  'Ceramic Coating',
  'Paint Correction',
  'Interior Detailing',
  'Professional Detailing Work',
] as const;

type GalleryFilter = (typeof GALLERY_CATEGORIES)[number];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const currentIndex = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight' && filteredItems.length > 1) {
        const nextIdx = (currentIndex + 1) % filteredItems.length;
        setLightboxItem(filteredItems[nextIdx]);
      } else if (e.key === 'ArrowLeft' && filteredItems.length > 1) {
        const prevIdx = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
        setLightboxItem(filteredItems[prevIdx]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem, currentIndex, filteredItems]);

  return (
    <section
      id="gallery"
      className="relative border-t border-white/10 bg-[#070708] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
              Studio Portfolio
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#F4F1EA] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Our Gallery
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              A curated showcase of mirror clearcoat finishes, ceramic water beading, interior tailoring, and studio craft.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter gallery images"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#111114] p-1"
          >
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#D4AF37] text-[#070708] font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                }`}
              >
                {category === 'All' ? 'All Work' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:auto-rows-[260px] md:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.2) }}
              className={`group relative flex min-h-[260px] w-full overflow-hidden rounded-lg border border-white/10 bg-[#111114] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                selectedCategory === 'All' ? item.spanClass : 'md:col-span-1 md:row-span-1'
              }`}
            >
              <StudioImage
                src={item.image}
                alt={item.title}
                className="h-full w-full"
                imgClassName={`${
                  item.imagePosition || 'object-center'
                } transition-transform duration-700 group-hover:scale-105`}
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070708]/90 via-[#070708]/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] text-[#E9CC6E] uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#F4F1EA] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 max-w-md text-xs text-[#C4C0B8]">
                    {item.caption}
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/20 bg-[#070708]/75 text-[#E9CC6E] transition-colors group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#070708]">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050506]/92 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-lg border border-white/15 bg-[#111114] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#D4AF37] uppercase">
                  {lightboxItem.category}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close gallery preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-[#D4D0C8] transition-colors hover:border-[#D4AF37] hover:text-[#E9CC6E] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full bg-[#070708]">
              <StudioImage
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="h-full w-full"
                imgClassName="object-contain"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => {
                      const prevIdx =
                        (currentIndex - 1 + filteredItems.length) % filteredItems.length;
                      setLightboxItem(filteredItems[prevIdx]);
                    }}
                    className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#070708]/80 text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:text-[#E9CC6E] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => {
                      const nextIdx = (currentIndex + 1) % filteredItems.length;
                      setLightboxItem(filteredItems[nextIdx]);
                    }}
                    className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#070708]/80 text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:text-[#E9CC6E] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-white/10 px-5 py-3.5">
              <p className="text-sm text-[#C4C0B8]">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
