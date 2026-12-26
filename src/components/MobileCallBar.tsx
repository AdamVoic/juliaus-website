import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/workshopData';

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/[0.1] bg-[#0C0D0F]/95 px-4 py-2 backdrop-blur-md md:hidden">
      <a
        href={BUSINESS_INFO.phoneHref}
        className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#E86A28] text-sm font-semibold text-[#0C0D0F] active:bg-[#D65C1E] transition-colors"
      >
        <Phone className="h-4 w-4" />
        <span>Skambinti:</span>
        <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
      </a>
    </div>
  );
}
