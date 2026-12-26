import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/workshopData';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85svh] w-full max-w-lg overflow-y-auto rounded-xl border border-white/[0.12] bg-[#14161A] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-[#0C0D0F] text-[#F3F4F6] hover:border-white/35 transition-colors cursor-pointer"
          aria-label="Uždaryti privatumo informaciją"
        >
          <X className="h-4 w-4" />
        </button>

        <h2
          id="privacy-modal-title"
          className="font-display text-xl font-bold text-white pr-10"
        >
          Privatumo informacija
        </h2>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#A8B0BC]">
          <p>
            Šią svetainę administruoja{' '}
            <strong className="font-medium text-[#F3F4F6]">
              {BUSINESS_INFO.legalName}
            </strong>{' '}
            ({BUSINESS_INFO.address}, tel.{' '}
            <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>).
          </p>
          <p>
            Užklausos paruošimo formoje įvesti duomenys (vardas, telefono
            numeris, automobilio informacija) apdorojami tik jūsų naršyklėje,
            kad galėtumėte suformuoti ir nukopijuoti žinutės tekstą. Ši statinė
            svetainė automatiškai nesiunčia ir nesaugo formos duomenų jokiame
            serveryje.
          </p>
          <p>
            Svetainėje įterptas „Google Maps“ žemėlapis gali naudoti trečiųjų
            šalių techninius slapukus pagal „Google“ privatumo politiką. Jei
            ateityje bus įdiegta tiesioginė registracijos sistema, ši privatumo
            informacija bus atnaujinta prieš ją aktyvuojant.
          </p>
        </div>

        <div className="mt-6 border-t border-white/[0.08] pt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#E86A28] px-5 py-2 text-sm font-semibold text-[#0C0D0F] hover:bg-[#F07B3D] transition-colors cursor-pointer"
          >
            Supratau
          </button>
        </div>
      </div>
    </div>
  );
}
