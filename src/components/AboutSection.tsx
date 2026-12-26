import { ABOUT_IMAGE, WORKSHOP_PRINCIPLES } from '../data/workshopData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section
      id="apie-mus"
      className="border-t border-white/[0.06] bg-[#101216] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[400px] overflow-hidden rounded-xl border border-white/[0.08] bg-[#14161A]">
              <ResilientImage
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0D0F]/50 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Content Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#E86A28]">Apie mus</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Apie Juliaus autodirbtuves
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#A8B0BC]">
              <p>
                „Juliaus autodirbtuvės“ – tai Vilniuje, Savanorių prospekte,
                įsikūręs autoservisas, skirtas kasdienei automobilių priežiūrai,
                gedimų diagnostikai ir įvairaus pobūdžio remonto darbams.
              </p>
              <p>
                Dirbame paprastai ir atsakingai: pirmiausia įsigiliname į
                automobilio būklę, paaiškiname situaciją žmogui suprantama kalba
                ir tik suderinę darbų eigą pradedame remontą.
              </p>
            </div>

            <div className="mt-8 border-t border-white/[0.08]">
              {WORKSHOP_PRINCIPLES.map((principle, idx) => (
                <div
                  key={principle.title}
                  className="grid grid-cols-[28px_1fr] gap-4 border-b border-white/[0.08] py-5"
                >
                  <span className="tabular-nums text-xs font-semibold text-[#E86A28] pt-1">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
