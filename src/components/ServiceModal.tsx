import { useEffect, useRef } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { ServiceItem } from '../data/workshopData';
import { ResilientImage } from './ResilientImage';
import { ServiceVisual } from './ServiceVisual';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}

export function ServiceModal({
  service,
  onClose,
  onBookService,
}: ServiceModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!service) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/[0.12] bg-[#14161A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#0C0D0F]/85 text-[#F3F4F6] hover:border-white/35 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28]"
          aria-label="Uždaryti langą"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Visual Header */}
        <div className="relative h-52 sm:h-60 w-full overflow-hidden border-b border-white/[0.08] bg-[#0C0D0F]">
          {service.image ? (
            <ResilientImage
              src={service.image}
              alt={service.imageAlt ?? service.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <ServiceVisual variant={service.blueprintVariant ?? 'maintenance'} />
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14161A] via-[#14161A]/30 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-5 left-6 right-16">
            <span className="tabular-nums text-xs font-semibold text-[#E86A28]">
              Paslauga {service.number}
            </span>
            <h2
              id="service-modal-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              {service.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="space-y-7 p-6 sm:p-8">
          <p className="text-sm sm:text-base leading-relaxed text-[#C8CDD6]">
            {service.shortDescription}
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                Kada verta kreiptis
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A8B0BC]">
                {service.symptoms.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E86A28]"
                      aria-hidden="true"
                    />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                Darbų pavyzdžiai
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A8B0BC]">
                {service.examplesOfWork.map((work) => (
                  <li key={work} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#E86A28]"
                      strokeWidth={2}
                    />
                    <span>{work}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <h3 className="font-display text-sm font-semibold text-white">
              Kaip vyksta darbai
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A8B0BC]">
              {service.processSummary}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#8B93A1]">
              Tiksli darbų apimtis ir kaina aptariamos po automobilio apžiūros
              bei susisiekus su autoservisu.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-[#D1D5DB] hover:border-white/30 hover:text-white transition-colors cursor-pointer"
            >
              Grįžti
            </button>
            <button
              type="button"
              onClick={() => onBookService(service.id)}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E86A28] px-6 py-2.5 text-sm font-semibold text-[#0C0D0F] hover:bg-[#F07B3D] transition-colors cursor-pointer"
            >
              <span>Registruotis vizitui</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
