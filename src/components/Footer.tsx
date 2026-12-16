import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  SET_LANGUAGES,
} from '../data/bookingData';

export function Footer() {
  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface">
            DJ Vas
          </span>
          <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
            Exclusive for Bengaluru · {SET_LANGUAGES.join(' · ')}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={CONTACT_PHONE_HREF}
            className="font-mono text-[13px] leading-[18px] text-light-primary hover:underline whitespace-nowrap shrink-0"
          >
            {CONTACT_PHONE_DISPLAY}
          </a>
          <a
            href={CONTACT_EMAIL_HREF}
            className="font-mono text-[13px] leading-[18px] text-light-primary hover:underline whitespace-nowrap shrink-0"
          >
            {CONTACT_EMAIL}
          </a>
          <a
            href="#event-formats"
            className="font-label text-[13px] leading-[18px] font-medium text-light-on-surface-variant hover:text-light-primary whitespace-nowrap shrink-0"
          >
            Event Formats
          </a>
          <a
            href="#quote-request"
            className="font-label text-[13px] leading-[18px] font-medium text-light-on-surface-variant hover:text-light-primary whitespace-nowrap shrink-0"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </footer>
  );
}
