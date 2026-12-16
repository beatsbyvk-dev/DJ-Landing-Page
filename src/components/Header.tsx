export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-headline text-[15px] font-semibold shrink-0"
          >
            V
          </span>
          <span className="font-headline text-[20px] leading-none font-semibold text-light-on-surface whitespace-nowrap shrink-0">
            DJ Vas
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          <a
            href="#event-formats"
            className="font-label text-[14px] font-medium text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Event Formats
          </a>
          <a
            href="#rig-setup"
            className="font-label text-[14px] font-medium text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Rig &amp; Setup
          </a>
          <a
            href="#quote-request"
            className="font-label text-[14px] font-medium text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#quote-request"
            className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </header>
  );
}
