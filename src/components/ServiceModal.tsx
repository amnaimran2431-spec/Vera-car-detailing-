import { useEffect } from 'react';
import { CalendarCheck, Check, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, type ServiceItem } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface ServiceModalProps {
  service: ServiceItem | null;
  price: string;
  onClose: () => void;
  onBookService: (service: ServiceItem) => void;
}

export function ServiceModal({
  service,
  price,
  onClose,
  onBookService,
}: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={service.name}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050506]/85 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-white/15 bg-[#0E0E11] shadow-2xl"
      >
        {/* Top Image */}
        <div className="relative aspect-[16/8] w-full overflow-hidden">
          <StudioImage
            src={service.image}
            alt={service.name}
            className="h-full w-full"
            imgClassName={service.imagePosition || 'object-center'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E11] via-[#0E0E11]/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-[#050506]/85 text-white hover:border-[#E11D24] hover:text-[#FF3B44] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#FF2E38] uppercase">
              {service.index} · {service.category}
            </p>
            <span className="font-mono text-xs font-medium text-[#FF4750] tabular-nums">
              Investment: {price || service.defaultPrice}
            </span>
          </div>

          <h3 className="mt-2 font-display text-3xl font-bold text-white">
            {service.name}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
            {service.fullDescription}
          </p>

          <div className="mt-6 border-t border-white/10 pt-5">
            <h4 className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
              Included Studio Process
            </h4>
            <ul className="mt-3 space-y-2.5">
              {service.deliverables.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2E38]" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onBookService(service)}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[#E11D24] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#FF2E38] cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" />
              Book This Service
            </button>
            <a
              href={buildWhatsAppUrl(
                `Hello Vera Detailing Studio, I would like a quote and booking availability for ${service.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#E11D24]/60 bg-[#E11D24]/10 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#E11D24]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
