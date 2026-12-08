import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  SERVICES_DATA,
  STUDIO_INFO,
  type OpeningHourRow,
} from '../data/studioData';

interface ContactSectionProps {
  openingHours: OpeningHourRow[];
  onUpdateHour: (id: string, hours: string) => void;
  onResetHours: () => void;
}

export function ContactSection({
  openingHours,
  onUpdateHour,
  onResetHours,
}: ContactSectionProps) {
  const [editingHours, setEditingHours] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState(SERVICES_DATA[0].name);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\s+/g, '');
    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!cleanedPhone || cleanedPhone.length < 7) {
      setErrorMsg('Please enter a valid contact phone or WhatsApp number.');
      return;
    }
    if (!vehicle.trim()) {
      setErrorMsg('Please enter your vehicle make and model.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const whatsappDirectLink = buildWhatsAppUrl(
    `Hello Vera Detailing Studio, I would like to book an appointment.\nName: ${
      name || 'Client'
    }\nVehicle: ${vehicle || 'Not specified'}\nService: ${service}${
      preferredDate ? `\nPreferred Date: ${preferredDate}` : ''
    }`
  );

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#0A0A0C] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FF2E38] uppercase">
            Location &amp; Concierge
          </p>
          <h2
            className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Visit Vera Detailing Studio
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
            Conveniently situated on Main Road near Gourmet Bakers in Samanabad Town, Lahore. Call, message on WhatsApp, or reserve your bay directly below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Studio Info, Editable Hours, & Google Maps */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-lg border border-white/10 bg-[#0E0E11] p-6">
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-extrabold tracking-[0.16em] text-[#FF2E38] uppercase">
                  VERA
                </span>
                <span className="mt-1 text-xs font-semibold tracking-[0.22em] text-white uppercase">
                  CAR DETAILING STUDIO
                </span>
              </div>

              <div className="mt-5 space-y-4 text-sm text-[#D4D4D8]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2E38]" />
                  <div>
                    <p className="font-medium text-white">Studio Address</p>
                    <p className="mt-0.5 leading-relaxed text-[#A1A1AA]">
                      {STUDIO_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2E38]" />
                  <div>
                    <p className="font-medium text-white">Direct Studio Line</p>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="mt-0.5 inline-block font-mono text-sm text-[#FF3B44] tabular-nums hover:underline"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:border-[#E11D24] hover:text-[#FF3B44]"
                >
                  <Phone className="h-4 w-4" />
                  Call Studio
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Vera Detailing Studio, I would like to inquire about detailing services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#E11D24] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-all hover:bg-[#FF2E38] hover:shadow-[0_0_20px_rgba(225,29,36,0.4)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Booking
                </a>
              </div>
            </div>

            {/* Editable Opening Hours */}
            <div className="rounded-lg border border-white/10 bg-[#0E0E11] p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#FF2E38]" />
                  <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
                    Opening Hours
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  {editingHours && (
                    <button
                      type="button"
                      onClick={onResetHours}
                      aria-label="Reset opening hours"
                      className="inline-flex items-center gap-1 text-xs text-[#A1A1AA] hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditingHours((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded border border-white/15 px-2.5 py-1 text-xs text-[#FF4750] transition-colors hover:border-[#E11D24] cursor-pointer"
                  >
                    {editingHours ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Done
                      </>
                    ) : (
                      <>
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit Hours
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 divide-y divide-white/10">
                {openingHours.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between gap-4 py-2.5 text-xs sm:text-sm"
                  >
                    <span className="text-[#A1A1AA]">{row.days}</span>
                    {editingHours ? (
                      <input
                        type="text"
                        value={row.hours}
                        onChange={(e) => onUpdateHour(row.id, e.target.value)}
                        aria-label={`Opening hours for ${row.days}`}
                        className="w-44 rounded border border-[#E11D24]/60 bg-[#050506] px-2 py-1 text-right font-mono text-xs text-[#FF4750] focus:outline-none"
                      />
                    ) : (
                      <span className="font-mono text-xs text-white tabular-nums sm:text-sm">
                        {row.hours}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0E0E11]">
              <div className="relative h-56 w-full bg-[#0A0A0D]">
                <iframe
                  title="Vera Detailing Studio — Main Road, Samanabad Town, Lahore"
                  src={STUDIO_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale contrast-125 invert-[0.92] hue-rotate-180"
                />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
                <span className="text-xs text-[#A1A1AA]">
                  Samanabad Town · Lahore 54000
                </span>
                <a
                  href={STUDIO_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF3B44] hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Appointment Request Form */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-lg border border-white/10 bg-[#0E0E11] p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#FF2E38] uppercase">
                Studio Reservation
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold text-white">
                Request an Appointment
              </h3>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Share your vehicle details and preferred service. Our studio coordinator will confirm bay availability via call or WhatsApp.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-lg border border-[#E11D24]/45 bg-[#0A0A0C] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#FF3B44]" />
                    <div>
                      <h4 className="font-display text-2xl font-bold text-white">
                        Appointment Request Ready
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                        Thank you, <strong className="text-white">{name}</strong>. Your inquiry for{' '}
                        <strong className="text-[#FF3B44]">{service}</strong> ({vehicle}) has been prepared. For immediate confirmation, send your request directly to our studio WhatsApp desk or call{' '}
                        <span className="font-mono text-[#FF3B44]">{STUDIO_INFO.phoneDisplay}</span>.
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={whatsappDirectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#E11D24] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase hover:bg-[#FF2E38]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Confirm on WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setName('');
                            setPhone('');
                            setVehicle('');
                            setPreferredDate('');
                            setNotes('');
                          }}
                          className="inline-flex min-h-[44px] items-center rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-[#D4D4D8] hover:border-[#E11D24] hover:text-white cursor-pointer"
                        >
                          Submit Another Request
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-md border border-red-500/50 bg-red-950/40 px-4 py-3 text-xs text-red-200"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium tracking-wide text-[#D4D4D8]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="h-11 w-full rounded-md border border-white/15 bg-[#050506] px-3.5 text-sm text-white placeholder:text-[#666670] focus:border-[#E11D24] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-medium tracking-wide text-[#D4D4D8]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="03XX XXXXXXX"
                        className="h-11 w-full rounded-md border border-white/15 bg-[#050506] px-3.5 font-mono text-sm text-white placeholder:text-[#666670] focus:border-[#E11D24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-vehicle"
                        className="mb-1.5 block text-xs font-medium tracking-wide text-[#D4D4D8]"
                      >
                        Vehicle Make &amp; Model *
                      </label>
                      <input
                        id="contact-vehicle"
                        type="text"
                        required
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        placeholder="e.g. Porsche 911 / Honda Civic RS"
                        className="h-11 w-full rounded-md border border-white/15 bg-[#050506] px-3.5 text-sm text-white placeholder:text-[#666670] focus:border-[#E11D24] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="mb-1.5 block text-xs font-medium tracking-wide text-[#D4D4D8]"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="h-11 w-full rounded-md border border-white/15 bg-[#050506] px-3.5 text-sm text-white focus:border-[#E11D24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#D4D4D8]"
                    >
                      Desired Service
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="h-11 w-full rounded-md border border-white/15 bg-[#050506] px-3.5 text-sm text-white focus:border-[#E11D24] focus:outline-none"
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
                      htmlFor="contact-notes"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#D4D4D8]"
                    >
                      Condition Notes or Goals
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about paint condition, ceramic coating goals, or interior needs..."
                      className="w-full rounded-md border border-white/15 bg-[#050506] p-3.5 text-sm text-white placeholder:text-[#666670] focus:border-[#E11D24] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md bg-[#E11D24] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-all hover:bg-[#FF2E38] hover:shadow-[0_0_24px_rgba(225,29,36,0.45)] cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Submit Appointment Request
                    </button>

                    <a
                      href={whatsappDirectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#E11D24]/60 bg-[#E11D24]/10 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#E11D24]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Instant WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
