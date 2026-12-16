import { ArrowRight } from 'lucide-react';
import { EVENT_FORMATS, type EventFormatItem } from '../data/bookingData';

interface EventFormatsSectionProps {
  selectedEventType: string;
  onSelectFormat: (format: EventFormatItem) => void;
}

export function EventFormatsSection({
  selectedEventType,
  onSelectFormat,
}: EventFormatsSectionProps) {
  return (
    <section
      id="event-formats"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-8 scroll-mt-20"
    >
      <div className="flex flex-col gap-2 max-w-2xl">
        <h2 className="font-headline text-[26px] leading-[32px] md:text-[34px] md:leading-[40px] tracking-[-0.012em] font-semibold text-light-on-surface text-balance">
          Tailored for every room in Bengaluru.
        </h2>
        <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant text-pretty">
          Select an event format below to pre-fill your booking quote with the
          right set pacing and setup notes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {EVENT_FORMATS.map((format) => {
          const isSelected = selectedEventType === format.eventValue;

          return (
            <button
              key={format.id}
              type="button"
              onClick={() => onSelectFormat(format)}
              aria-pressed={isSelected}
              className={`h-full text-left flex flex-col justify-between gap-4 rounded-xl bg-light-surface-container-lowest p-6 shadow-sm transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer ${
                isSelected
                  ? 'border-2 border-light-primary'
                  : 'border border-light-outline-variant hover:border-light-primary'
              }`}
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                    {format.title}
                  </h3>
                  <ArrowRight
                    className="w-4 h-4 text-light-primary shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant text-pretty">
                  {format.description}
                </p>
              </div>
              <span className="font-mono text-[13px] leading-[18px] text-light-on-surface-variant tabular-nums">
                {format.duration}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
