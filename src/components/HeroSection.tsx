import { Phone } from 'lucide-react';
import {
  BENGALURU_AREAS,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  SET_LANGUAGES,
} from '../data/bookingData';
import { StudioImage } from './StudioImage';
import heroTraktorImg from '../assets/images/hero_traktor_s2_1797459662686.jpg';

const HERO_IMAGE_URL = heroTraktorImg;

export function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 md:pt-12 pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 self-start">
            <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-light-primary font-normal">
              OPEN FOR BENGALURU BOOKINGS
            </span>
          </div>

          <h1 className="font-display font-bold text-[34px] leading-[38px] sm:text-[48px] sm:leading-[52px] md:text-[64px] md:leading-[68px] tracking-[-0.025em] text-light-on-surface text-balance">
            Open-format sets built for Bengaluru nights.
          </h1>

          <p className="font-body text-[17px] md:text-[18px] leading-[28px] text-light-on-surface-variant max-w-prose text-pretty">
            From small birthday and family parties to corporate mixers and club
            nights, DJ Vas plays live on a Traktor S2 &amp; Mackie 16-channel
            setup at reasonable prices. Call or message directly to get a
            quotation for your date.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href={CONTACT_PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call {CONTACT_PHONE_DISPLAY}</span>
            </a>

            <a
              href="#quote-request"
              className="inline-flex items-center justify-center rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-6 py-3 font-label text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Request a Quotation
            </a>
          </div>

          <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono text-[13px] leading-[18px] text-light-on-surface-variant">
                BENGALURU:
              </span>
              {BENGALURU_AREAS.map((area, index) => (
                <span key={area} className="inline-flex items-center gap-3">
                  <span className="font-label text-[13px] font-medium text-light-on-surface">
                    {area}
                  </span>
                  {index < BENGALURU_AREAS.length - 1 && (
                    <span
                      className="text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono text-[13px] leading-[18px] text-light-on-surface-variant">
                SETS IN:
              </span>
              <span className="font-label text-[13px] font-medium text-light-on-surface">
                {SET_LANGUAGES.join(' · ')}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm flex flex-col gap-4">
            <StudioImage
              src={HERO_IMAGE_URL}
              alt="Traktor S2 DJ controller and studio headphones on a sunlit Bengaluru studio table"
              fallbackTitle="Traktor S2 DJ Controller"
              fallbackSubtitle="Sunlit Bengaluru studio rig"
              aspectClassName="aspect-[4/3]"
            />
            <div className="flex items-center justify-between gap-4 px-1">
              <div className="flex flex-col">
                <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                  Traktor S2 + Mackie 16-Ch
                </span>
                <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                  Small to large parties · Reasonable prices
                </span>
              </div>
              <span className="font-mono text-[12px] leading-[16px] text-light-primary tabular-nums whitespace-nowrap shrink-0">
                DIRECT BOOKING
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
