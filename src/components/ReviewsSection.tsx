import { useState } from 'react';
import { Check, Edit3, Quote, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { type SampleReview } from '../data/studioData';

interface ReviewsSectionProps {
  reviews: SampleReview[];
  onUpdateReview: (id: string, patch: Partial<SampleReview>) => void;
  onResetReviews: () => void;
}

export function ReviewsSection({
  reviews,
  onUpdateReview,
  onResetReviews,
}: ReviewsSectionProps) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <section className="relative border-t border-white/10 bg-[#070708] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
              Client Testimonials <span className="mx-2 text-white/30">·</span> Sample Placeholders
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#F4F1EA] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Client Impressions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Sample review placeholders are displayed below for studio layout preview and can be customized directly by the business owner with verified client testimonials.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isEditing && (
              <button
                type="button"
                onClick={onResetReviews}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-white/15 bg-[#111114] px-4 py-2 text-xs font-medium text-[#D4D0C8] transition-colors hover:border-white/30 hover:text-[#F4F1EA] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Samples
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-md border px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isEditing
                  ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E9CC6E]'
                  : 'border-white/15 bg-[#111114] text-[#D4D0C8] hover:border-[#D4AF37]/50 hover:text-[#E9CC6E]'
              }`}
            >
              {isEditing ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Save Testimonials
                </>
              ) : (
                <>
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit Sample Reviews
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#111114] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Quote className="h-5 w-5 text-[#D4AF37]/75" aria-hidden="true" />
                  <span className="text-[11px] font-medium tracking-[0.12em] text-[#8E8E98] uppercase">
                    Editable Sample
                  </span>
                </div>

                {isEditing ? (
                  <div className="mt-4 space-y-3">
                    <label className="block">
                      <span className="mb-1 block text-[11px] text-[#A1A1AA]">
                        Review Text
                      </span>
                      <textarea
                        rows={4}
                        value={review.quote}
                        onChange={(e) =>
                          onUpdateReview(review.id, { quote: e.target.value })
                        }
                        className="w-full rounded border border-white/15 bg-[#070708] p-2.5 text-sm leading-relaxed text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-[11px] text-[#A1A1AA]">
                        Client Name / Label
                      </span>
                      <input
                        type="text"
                        value={review.authorLabel}
                        onChange={(e) =>
                          onUpdateReview(review.id, { authorLabel: e.target.value })
                        }
                        className="w-full rounded border border-white/15 bg-[#070708] px-2.5 py-1.5 text-xs text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-[11px] text-[#A1A1AA]">
                        Vehicle &amp; Service
                      </span>
                      <input
                        type="text"
                        value={review.vehicleLabel}
                        onChange={(e) =>
                          onUpdateReview(review.id, { vehicleLabel: e.target.value })
                        }
                        className="w-full rounded border border-white/15 bg-[#070708] px-2.5 py-1.5 text-xs text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </label>
                  </div>
                ) : (
                  <blockquote className="mt-5 text-sm leading-relaxed text-[#D4D0C8] sm:text-base">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                )}
              </div>

              {!isEditing && (
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-sm font-semibold text-[#F4F1EA]">
                    {review.authorLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">
                    {review.vehicleLabel}
                  </p>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
