import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  EVENT_FORMATS,
  VIBE_OPTIONS,
  type EventTypeOption,
  type VibeOption,
} from '../data/bookingData';

export interface SubmittedQuote {
  name: string;
  contact: string;
  eventType: EventTypeOption;
  date: string;
  venue: string;
  guests: string;
  notes: string;
  vibes: VibeOption[];
  submittedAt: string;
}

interface QuoteRequestSectionProps {
  selectedEventType: EventTypeOption;
  onEventTypeChange: (value: EventTypeOption) => void;
  selectedVibes: VibeOption[];
  onToggleVibe: (vibe: VibeOption) => void;
  notes: string;
  onNotesChange: (value: string) => void;
  submittedQuote: SubmittedQuote | null;
  onSubmitSuccess: (quote: SubmittedQuote) => void;
  onClearSubmittedQuote: () => void;
}

function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const digitsOnly = trimmed.replace(/[\s\-+().]/g, '');
  const phoneRegex = /^\d{10,15}$/;
  return emailRegex.test(trimmed) || phoneRegex.test(digitsOnly);
}

export function QuoteRequestSection({
  selectedEventType,
  onEventTypeChange,
  selectedVibes,
  onToggleVibe,
  notes,
  onNotesChange,
  submittedQuote,
  onSubmitSuccess,
  onClearSubmittedQuote,
}: QuoteRequestSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [venue, setVenue] = useState('');
  const [guests, setGuests] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    contact?: string;
    eventDate?: string;
    guests?: string;
  }>({});
  const [copied, setCopied] = useState(false);

  const todayIso = new Date().toISOString().split('T')[0];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors: {
      name?: string;
      contact?: string;
      eventDate?: string;
      guests?: string;
    } = {};

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedVenue = venue.trim() || 'Bengaluru';

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!isValidEmailOrPhone(trimmedContact)) {
      nextErrors.contact = 'Enter a valid email address or 10-digit WhatsApp number.';
    }

    if (!eventDate) {
      nextErrors.eventDate = 'Please select an event date.';
    }

    if (guests.trim() !== '') {
      const guestNum = Number(guests);
      if (Number.isNaN(guestNum) || guestNum < 10) {
        nextErrors.guests = 'Guest count must be at least 10.';
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmitSuccess({
      name: trimmedName,
      contact: trimmedContact,
      eventType: selectedEventType,
      date: eventDate,
      venue: trimmedVenue,
      guests: guests.trim(),
      notes: notes.trim(),
      vibes: selectedVibes,
      submittedAt: new Date().toISOString(),
    });
  }

  function buildSummaryText(quote: SubmittedQuote): string {
    const lines = [
      `Booking Inquiry for DJ Vas`,
      `Name: ${quote.name}`,
      `Contact: ${quote.contact}`,
      `Event Type: ${quote.eventType}`,
      `Date: ${quote.date}`,
      `Bengaluru Venue/Area: ${quote.venue}`,
    ];
    if (quote.guests) {
      lines.push(`Estimated Guests: ${quote.guests}`);
    }
    if (quote.vibes.length > 0) {
      lines.push(`Vibes: ${quote.vibes.join(', ')}`);
    }
    if (quote.notes) {
      lines.push(`Notes: ${quote.notes}`);
    }
    return lines.join('\n');
  }

  async function handleCopySummary() {
    if (!submittedQuote) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submittedQuote));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const mailtoHref = submittedQuote
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `DJ Vas Booking Quote — ${submittedQuote.eventType} (${submittedQuote.date})`
      )}&body=${encodeURIComponent(buildSummaryText(submittedQuote))}`
    : CONTACT_EMAIL_HREF;

  return (
    <section
      id="quote-request"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[13px] leading-[18px] text-light-primary">
              BOOKING INQUIRY
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[34px] md:leading-[40px] tracking-[-0.012em] font-semibold text-light-on-surface text-balance">
              Request a booking quote.
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant text-pretty">
              Tell DJ Vas about your date, venue area in Bengaluru, and the
              energy you want. You will receive a clear quote and availability
              confirmation within 12 hours.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-label text-[13px] leading-[18px] font-medium text-light-on-surface">
              Tap vibes to include in your quote:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {VIBE_OPTIONS.map((vibe) => {
                const isActive = selectedVibes.includes(vibe);
                return (
                  <button
                    key={vibe}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onToggleVibe(vibe)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-label text-[13px] leading-[18px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span>{vibe}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                Contact directly for a quotation
              </span>
              <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant text-pretty">
                Call or WhatsApp with your event date, Bengaluru area, and party
                size for a quick quote at reasonable prices.
              </p>
            </div>

            <div className="pt-2 border-t border-light-outline-variant flex flex-col gap-2">
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex items-center gap-2 font-mono text-[13px] leading-[18px] text-light-primary hover:underline w-fit"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
              <a
                href={CONTACT_EMAIL_HREF}
                className="inline-flex items-center gap-2 font-mono text-[13px] leading-[18px] text-light-primary hover:underline w-fit"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 md:p-8 shadow-sm flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-medium text-light-on-surface">
                  Your name
                </span>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="e.g. Ananya Rao"
                  className={`w-full rounded bg-light-surface-container-lowest border px-4 py-2.5 font-body text-[15px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant/75 focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-light-error focus:ring-light-error/25'
                      : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary/20'
                  }`}
                />
                {errors.name && (
                  <span className="inline-flex items-center gap-1 font-body text-[12px] text-light-error">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-medium text-light-on-surface">
                  Email or WhatsApp
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 absolute left-3.5 text-light-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="quote-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (errors.contact) {
                        setErrors((prev) => ({ ...prev, contact: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.contact)}
                    placeholder="ananya@studio.in or +91 98..."
                    className={`w-full rounded bg-light-surface-container-lowest border pl-10 pr-4 py-2.5 font-body text-[15px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant/75 focus:outline-none focus:ring-2 ${
                      errors.contact
                        ? 'border-light-error focus:ring-light-error/25'
                        : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary/20'
                    }`}
                  />
                </div>
                {errors.contact && (
                  <span className="inline-flex items-center gap-1 font-body text-[12px] text-light-error">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.contact}</span>
                  </span>
                )}
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-medium text-light-on-surface">
                  Event type
                </span>
                <select
                  id="quote-event-type"
                  value={selectedEventType}
                  onChange={(e) =>
                    onEventTypeChange(e.target.value as EventTypeOption)
                  }
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 font-body text-[15px] leading-[22px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
                >
                  {EVENT_FORMATS.map((format) => (
                    <option key={format.id} value={format.eventValue}>
                      {format.eventValue}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-medium text-light-on-surface">
                  Event date
                </span>
                <input
                  id="quote-date"
                  type="date"
                  required
                  min={todayIso}
                  value={eventDate}
                  onChange={(e) => {
                    setEventDate(e.target.value);
                    if (errors.eventDate) {
                      setErrors((prev) => ({ ...prev, eventDate: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.eventDate)}
                  className={`w-full rounded bg-light-surface-container-lowest border px-4 py-2.5 font-body text-[15px] leading-[22px] text-light-on-surface tabular-nums focus:outline-none focus:ring-2 ${
                    errors.eventDate
                      ? 'border-light-error focus:ring-light-error/25'
                      : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary/20'
                  }`}
                />
                {errors.eventDate && (
                  <span className="inline-flex items-center gap-1 font-body text-[12px] text-light-error">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.eventDate}</span>
                  </span>
                )}
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-medium text-light-on-surface">
                  Bengaluru area or venue
                </span>
                <input
                  id="quote-venue"
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g. Indiranagar 100ft Rd"
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 font-body text-[15px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant/75 focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] font-medium text-light-on-surface">
                  Estimated guest count
                </span>
                <input
                  id="quote-guests"
                  type="number"
                  min={10}
                  value={guests}
                  onChange={(e) => {
                    setGuests(e.target.value);
                    if (errors.guests) {
                      setErrors((prev) => ({ ...prev, guests: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.guests)}
                  placeholder="e.g. 120"
                  className={`w-full rounded bg-light-surface-container-lowest border px-4 py-2.5 font-body text-[15px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant/75 tabular-nums focus:outline-none focus:ring-2 ${
                    errors.guests
                      ? 'border-light-error focus:ring-light-error/25'
                      : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary/20'
                  }`}
                />
                {errors.guests && (
                  <span className="inline-flex items-center gap-1 font-body text-[12px] text-light-error">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.guests}</span>
                  </span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] leading-[18px] font-medium text-light-on-surface">
                Music vibe &amp; setup notes
              </span>
              <textarea
                id="quote-notes"
                rows={3}
                value={notes}
                onChange={(e) => onNotesChange(e.target.value)}
                placeholder="Share preferred genres, set duration, or whether PA speakers are needed..."
                className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 font-body text-[15px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant/75 focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                Direct inquiry · No agency fees
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Request a Booking Quote</span>
              </button>
            </div>

            {submittedQuote && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl bg-light-surface-container-low border border-light-primary p-4 flex flex-col gap-3"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                      Quote request received for DJ Vas
                    </span>
                    <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                      Thanks {submittedQuote.name} — DJ Vas will send a tailored{' '}
                      {submittedQuote.eventType} quote for{' '}
                      {submittedQuote.venue} ({submittedQuote.date}) within 12
                      hours.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pl-8">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-1.5 font-label text-[12px] font-semibold text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copied ? 'Summary Copied' : 'Copy Summary'}</span>
                  </button>

                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-1.5 font-label text-[12px] font-semibold text-light-primary hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={onClearSubmittedQuote}
                    className="font-label text-[12px] font-medium text-light-on-surface-variant hover:text-light-on-surface underline underline-offset-4 ml-auto cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
