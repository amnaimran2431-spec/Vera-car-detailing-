import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { TRANSFORMATIONS } from '../data/studioData';
import { StudioImage } from './StudioImage';

export function TransformationSection() {
  const [activePresetIdx, setActivePresetIdx] = useState(0);
  const [sliderPercent, setSliderPercent] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const preset = TRANSFORMATIONS[activePresetIdx];

  const updatePositionFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPercent));
    setSliderPercent(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPercent((prev) => Math.max(4, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPercent((prev) => Math.min(96, prev + 4));
    }
  };

  return (
    <section className="relative border-t border-white/10 bg-[#0A0A0C] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#FF2E38] uppercase">
              Before &amp; After Transformation
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Visible Optical Clarity
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              {preset.summary}
            </p>
          </div>

          {/* Preset Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Transformation comparison presets"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0E0E11] p-1"
          >
            {TRANSFORMATIONS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activePresetIdx === idx}
                onClick={() => setActivePresetIdx(idx)}
                className={`min-h-[38px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePresetIdx === idx
                    ? 'bg-[#E11D24] text-white font-semibold'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Split Comparison Viewport */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 overflow-hidden rounded-lg border border-white/15 bg-[#0E0E11]"
        >
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={`Before and after comparison for ${preset.title}. Use left and right arrow keys or drag to compare.`}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPercent)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden sm:aspect-[16/8.5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D24]"
          >
            {/* AFTER LAYER */}
            <div className="absolute inset-0">
              <StudioImage
                src={preset.image}
                alt={`${preset.title} — After studio detailing`}
                className="h-full w-full"
                imgClassName="object-cover object-center"
              />
            </div>

            {/* BEFORE LAYER */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
            >
              <div
                className="h-full w-full"
                style={{ filter: preset.beforeFilter }}
              >
                <StudioImage
                  src={preset.image}
                  alt={`${preset.title} — Before studio detailing`}
                  className="h-full w-full"
                  imgClassName="object-cover object-center"
                />
              </div>

              {preset.showSwirls && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-55 mix-blend-screen"
                  style={{
                    backgroundImage: `
                      repeating-radial-gradient(circle at 38% 42%, transparent 0, transparent 14px, rgba(255,255,255,0.09) 14.5px, transparent 15.5px),
                      repeating-radial-gradient(circle at 62% 55%, transparent 0, transparent 19px, rgba(255,255,255,0.07) 19.5px, transparent 20.5px),
                      radial-gradient(circle at 45% 45%, rgba(210,205,190,0.16), transparent 65%)
                    `,
                  }}
                />
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#1B1A17]/25"
              />
            </div>

            {/* Labels */}
            <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-6 sm:top-6">
              <span className="rounded bg-[#050506]/85 px-3 py-1.5 text-xs font-medium tracking-wide text-[#D4D4D8] backdrop-blur-md">
                {preset.beforeLabel}
              </span>
              <span className="rounded bg-[#050506]/85 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#FF3B44] backdrop-blur-md">
                {preset.afterLabel}
              </span>
            </div>

            {/* Divider Line & Crimson Drag Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-px bg-[#FF3B44] shadow-[0_0_16px_rgba(225,29,36,0.9)]"
              style={{ left: `${sliderPercent}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FF3B44] bg-[#050506]/95 text-white shadow-[0_0_24px_rgba(0,0,0,0.85)]">
                <MoveHorizontal className="h-4 w-4 text-[#FF3B44]" />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="text-sm font-semibold text-white">{preset.title}</p>
              <p className="text-xs text-[#A1A1AA]">{preset.subtitle}</p>
            </div>
            <p className="font-mono text-xs text-[#FF3B44] tabular-nums">
              Split Comparison · {Math.round(sliderPercent)}% Corrected View
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
