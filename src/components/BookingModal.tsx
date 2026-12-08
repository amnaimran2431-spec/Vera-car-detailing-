import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  SERVICES_DATA,
  STUDIO_INFO,
} from '../data/studioData';

interface BookingModalProps {
  isOpen: boolean;
  initialServiceName?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialServiceName,
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState(
    initialServiceName || SERVICES_DATA[0].name
  );
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (initialServiceName) {
      setService(initialServiceName);
    }
  }, [initialServiceName]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!phone.trim() || phone.replace(/\s+/g, '').length < 7) {
      setError('Please provide a valid phone or WhatsApp number.');
      return;
    }
    if (!vehicle.trim()) {
      setError('Please enter your vehicle make and model.');
      return;
    }
    setError('');
    setConfirmed(true);
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hello Vera Detailing Studio, I would like to reserve a detailing appointment.\nName: ${
      name || 'Client'
    }\nPhone: ${phone || 'Provided'}\nVehicle: ${
      vehicle || 'Not specified'
    }\nService: ${service}${date ? `\nPreferred Date: ${date}` : ''}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book an Appointment at Vera Detailing Studio"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050506]/85 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-lg border border-white/15 bg-[#0E0E11] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FF2E38] uppercase">
              Vera · Car Detailing Concierge
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold text-white">
              Book Your Appointment
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-[#D4D4D8] hover:border-[#E11D24] hover:text-[#FF3B44] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {confirmed ? (
          <div className="mt-6 rounded-lg border border-[#E11D24]/45 bg-[#08080A] p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#FF3B44]" />
              <div>
                <h4 className="font-display text-2xl font-bold text-white">
                  Reservation Prepared
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                  We have prepared your booking details for{' '}
                  <strong className="text-[#FF3B44]">{service}</strong> ({vehicle}). Click below to dispatch directly to our WhatsApp desk or call{' '}
                  <span className="font-mono text-[#FF3B44]">{STUDIO_INFO.phoneDisplay}</span>.
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#E11D24] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase hover:bg-[#FF2E38]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase"
                  >
                    <Phone className="h-4 w-4" />
                    Call Studio
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className="mt-4 text-xs text-[#A1A1AA] underline underline-offset-4 hover:text-white cursor-pointer"
                >
                  Edit booking details
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-md border border-red-500/50 bg-red-950/40 px-3.5 py-2.5 text-xs text-red-200"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="modal-name"
                className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
              >
                Your Name *
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="h-11 w-full rounded-md border border-white/15 bg-[#050506] px-3.5 text-sm text-white placeholder:text-[#666670] focus:border-[#E11D24] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="modal-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03XX XXXXXXX"
                className="h-11 w-full rounded-md border border-white/15 bg-[#050506] px-3.5 font-mono text-sm text-white placeholder:text-[#666670] focus:border-[#E11D24] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-vehicle"
                className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
              >
                Vehicle Make &amp; Model *
              </label>
              <input
                id="modal-vehicle"
                type="text"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                placeholder="e.g. Mercedes C200 / Audi A5"
                className="h-11 w-full rounded-md border border-white/15 bg-[#050506] px-3.5 text-sm text-white placeholder:text-[#666670] focus:border-[#E11D24] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="modal-service"
                  className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                >
                  Service
                </label>
                <select
                  id="modal-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="h-11 w-full rounded-md border border-white/15 bg-[#050506] px-3 text-sm text-white focus:border-[#E11D24] focus:outline-none"
                >
                  {SERVICES_DATA.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="modal-date"
                  className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                >
                  Preferred Date
                </label>
                <input
                  id="modal-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-11 w-full rounded-md border border-white/15 bg-[#050506] px-3 text-sm text-white focus:border-[#E11D24] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-3 sm:flex-row">
              <button
                type="submit"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-md bg-[#E11D24] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#FF2E38] cursor-pointer"
              >
                Confirm Request
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#E11D24]/60 bg-[#E11D24]/10 px-4 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#E11D24]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
