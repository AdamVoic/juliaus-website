import { ExternalLink, MapPin, Star } from 'lucide-react';
import { BUSINESS_INFO, REVIEWS } from '../data/workshopData';

export function ReviewsSection() {
  const hasVerifiedReviews = REVIEWS.length > 0;

  return (
    <section
      aria-labelledby="atsiliepimai-heading"
      className="border-t border-white/[0.06] bg-[#0C0D0F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {hasVerifiedReviews ? (
          <>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#E86A28]">
                  Atsiliepimai
                </p>
                <h2
                  id="atsiliepimai-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
                >
                  Klientų patirtis
                </h2>
              </div>
              <a
                href={BUSINESS_INFO.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5E7EB] hover:text-[#E86A28] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Peržiūrėti Google atsiliepimus</span>
                <ExternalLink className="h-4 w-4 text-[#E86A28]" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col rounded-xl border border-white/[0.08] bg-[#14161A] p-6"
                >
                  <div
                    className="flex items-center gap-1 text-[#E86A28]"
                    aria-label={`Įvertinimas: ${review.rating} iš 5`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#C8CDD6]">
                    „{review.text}“
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-[#9CA3AF]">
                    <span className="font-semibold text-[#F3F4F6]">
                      {review.author}
                    </span>
                    <span className="tabular-nums">{review.date}</span>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-white/[0.08] bg-[#14161A] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#E86A28]">Atsiliepimai</p>
              <h2
                id="atsiliepimai-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
              >
                Tikri klientų atsiliepimai „Google“ žemėlapiuose
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A8B0BC]">
                Svetainėje neskelbiame išgalvotų komentarų ar įvertinimų.
                Kviečiame susipažinti su tikrais vairuotojų atsiliepimais apie
                „{BUSINESS_INFO.name}“ tiesiogiai „Google“.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-[#8B93A1]">
                <MapPin className="h-3.5 w-3.5 text-[#E86A28]" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.googleMapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-[#1A1D22] px-6 py-3.5 text-sm font-semibold text-white hover:border-[#E86A28] hover:text-[#E86A28] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28]"
            >
              <span>Peržiūrėti Google atsiliepimus</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
