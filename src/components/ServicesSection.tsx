import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/workshopData';
import { ResilientImage } from './ResilientImage';
import { ServiceVisual } from './ServiceVisual';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const featuredServices = SERVICES.filter((s) => Boolean(s.image));
  const secondaryServices = SERVICES.filter((s) => !s.image);

  return (
    <section
      id="paslaugos"
      className="border-t border-white/[0.06] bg-[#0C0D0F] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E86A28]">Paslaugos</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Automobilių remontas ir priežiūra
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#9CA3AF]">
            Pasirinkite dominančią sritį ir sužinokite, kada verta kreiptis
            bei kaip vyksta darbų derinimas.
          </p>
        </div>

        {/* Tier 1: 4 Photo-Backed Core Services (2x2 Balanced Grid) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#14161A] transition-colors duration-200 hover:border-white/[0.18]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1A1D22]">
                <ResilientImage
                  src={service.image!}
                  alt={service.imageAlt ?? service.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14161A]/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <span className="tabular-nums text-xs font-medium text-[#8B93A1]">
                    {service.number}
                  </span>
                </div>

                <p className="mt-3 flex-1 text-sm sm:text-[15px] leading-relaxed text-[#A8B0BC]">
                  {service.shortDescription}
                </p>

                <div className="mt-6 pt-5 border-t border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F3F4F6] hover:text-[#E86A28] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28] rounded-sm"
                  >
                    <span>Plačiau</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E86A28] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Tier 2: 2 Horizontal Architectural Blueprint Service Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {secondaryServices.map((service) => (
            <article
              key={service.id}
              className="group grid grid-cols-1 overflow-hidden rounded-xl border border-white/[0.08] bg-[#14161A] transition-colors duration-200 hover:border-white/[0.18] sm:grid-cols-[200px_1fr]"
            >
              <div className="aspect-[16/9] sm:aspect-auto sm:h-full border-b sm:border-b-0 sm:border-r border-white/[0.07]">
                <ServiceVisual variant={service.blueprintVariant ?? 'maintenance'} />
              </div>

              <div className="flex flex-col p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <span className="tabular-nums text-xs font-medium text-[#8B93A1]">
                    {service.number}
                  </span>
                </div>

                <p className="mt-3 flex-1 text-sm sm:text-[15px] leading-relaxed text-[#A8B0BC]">
                  {service.shortDescription}
                </p>

                <div className="mt-5 pt-4 border-t border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F3F4F6] hover:text-[#E86A28] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28] rounded-sm"
                  >
                    <span>Plačiau</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E86A28] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
