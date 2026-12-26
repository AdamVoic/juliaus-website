import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/workshopData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section
      id="pradzia"
      className="relative flex min-h-[calc(100svh-56px)] md:min-h-[680px] lg:min-h-[760px] w-full items-end md:items-center overflow-hidden bg-[#0C0D0F]"
    >
      {/* Full-bleed background workshop photograph */}
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          loading="eager"
          containerClassName="h-full w-full bg-[#0C0D0F]"
          className="h-full w-full object-cover object-center"
        />
        {/* Measured contrast scrims for crisp WCAG AA+ legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0C0D0F]/95 via-[#0C0D0F]/75 to-[#0C0D0F]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0C0D0F] via-transparent to-[#0C0D0F]/55"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          {/* Quiet unboxed location indicator */}
          <a
            href={BUSINESS_INFO.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#C8CDD6] hover:text-white transition-colors"
          >
            <MapPin className="h-4 w-4 text-[#E86A28] shrink-0" />
            <span>{BUSINESS_INFO.address}</span>
          </a>

          <h1 className="font-display text-[clamp(2.1rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
            Juliaus autodirbtuvės – autoservisas Vilniuje
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#C8CDD6]">
            Automobilių diagnostika, remontas ir techninė priežiūra vienoje
            vietoje. Susisiekite ir suderinkite jums patogų vizito laiką.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E86A28] px-6 py-3.5 text-sm font-semibold text-[#0C0D0F] hover:bg-[#F07B3D] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0D0F]"
            >
              <span>Registruotis vizitui</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-[#14161A]/70 px-6 py-3.5 text-sm font-semibold text-[#F3F4F6] backdrop-blur-sm hover:border-white/40 hover:bg-[#1C1F25]/90 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="h-4 w-4 text-[#E86A28]" />
              <span>Skambinti dabar</span>
            </a>
          </div>

          {/* Direct phone line cue (unboxed) */}
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#9CA3AF]">
            <span className="tabular-nums text-[#E5E7EB] font-medium">
              {BUSINESS_INFO.phoneDisplay}
            </span>
            <span aria-hidden="true">·</span>
            <span>{BUSINESS_INFO.legalName}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
