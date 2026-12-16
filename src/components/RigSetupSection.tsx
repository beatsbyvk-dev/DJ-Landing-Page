import { ListMusic, Speaker } from 'lucide-react';
import { StudioImage } from './StudioImage';
import mackieSetupImg from '../assets/images/setup_mackie_16ch_1797459663474.jpg';

const RIG_IMAGE_URL = mackieSetupImg;

export function RigSetupSection() {
  return (
    <section
      id="rig-setup"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-12 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-6">
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
            <StudioImage
              src={RIG_IMAGE_URL}
              alt="Mackie 16-channel analog audio mixing console on a studio table"
              fallbackTitle="Mackie 16-Channel Analog Console"
              fallbackSubtitle="Clean routing & venue handoffs"
              aspectClassName="aspect-video"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[13px] leading-[18px] text-light-primary">
              NEW SEASON · COMPACT RIG
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[34px] md:leading-[40px] tracking-[-0.012em] font-semibold text-light-on-surface text-balance">
              Prepared like a headliner, priced for a debut season.
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant text-pretty">
              Starting out means every booking matters more. You get full
              attention to your playlist, early soundcheck arrival, and direct
              pricing with zero agency markup.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <article className="flex flex-col gap-2 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4">
              <div className="flex items-center gap-2">
                <Speaker
                  className="w-5 h-5 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                  Traktor S2 + Mackie 16-Ch
                </h3>
              </div>
              <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                Traktor Kontrol S2 paired with a 16-channel Mackie mixer for
                crisp routing, live mics, and clean venue handoffs.
              </p>
            </article>

            <article className="flex flex-col gap-2 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4">
              <div className="flex items-center gap-2">
                <ListMusic
                  className="w-5 h-5 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                  1-on-1 Music Brief
                </h3>
              </div>
              <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                Share your must-play tracks and do-not-play list ahead of the
                event.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
