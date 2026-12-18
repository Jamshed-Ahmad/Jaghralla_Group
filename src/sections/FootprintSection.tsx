import { MapPin } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { GEOGRAPHIC_FOOTPRINT } from '@/data/company';

export function FootprintSection() {
  const [selectedId, setSelectedId] = useState(GEOGRAPHIC_FOOTPRINT[0].id);
  const selected =
    GEOGRAPHIC_FOOTPRINT.find((loc) => loc.id === selectedId) ?? GEOGRAPHIC_FOOTPRINT[0];

  return (
    <section className="bg-[#F2EFE8] text-[#171A1B] py-20 sm:py-24 lg:py-28 border-b border-[#171A1B]/10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Regional Presence"
          heading="A Development Presence Across Mumbai"
          description="Select a locality below to review our developments and regional associations across Mumbai and Navi Mumbai."
          tone="light"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <Reveal className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GEOGRAPHIC_FOOTPRINT.map((loc) => {
              const active = loc.id === selected.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedId(loc.id)}
                  className={`flex items-start justify-between rounded-xl border p-5 text-left transition-all duration-200 ${
                    active
                      ? 'border-[#171A1B] bg-[#171A1B] text-[#F2EFE8]'
                      : 'border-[#171A1B]/14 bg-[#FFFFFF] text-[#171A1B] hover:border-[#A58B65]'
                  }`}
                >
                  <div>
                    <p className="font-display text-2xl font-medium">{loc.name}</p>
                    <p
                      className={`mt-1 text-xs uppercase tracking-[0.14em] ${
                        active ? 'text-[#A58B65]' : 'text-[#77766F]'
                      }`}
                    >
                      {loc.region}
                    </p>
                  </div>
                  <MapPin
                    className={`mt-1 h-4 w-4 shrink-0 ${
                      active ? 'text-[#A58B65]' : 'text-[#77766F]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-[#171A1B]/15 bg-[#FFFFFF] p-7 sm:p-9">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A58B65]">
                  Selected Locality
                </span>
                <h3 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-[#171A1B]">
                  {selected.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#77766F]">
                  {selected.region}
                </p>
                <div className="my-6 h-px bg-[#171A1B]/12" />
                <p className="text-base leading-relaxed text-[#77766F]">{selected.context}</p>
              </div>

              <p className="mt-8 border-t border-[#171A1B]/10 pt-4 text-xs text-[#77766F]">
                Note: Locations represent key neighbourhoods across our development footprint rather
                than exact street plot coordinates.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
