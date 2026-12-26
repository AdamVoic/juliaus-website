import { BUSINESS_INFO, NAV_LINKS } from '../data/workshopData';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#090A0C] pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Business Column */}
          <div className="md:col-span-5">
            <a
              href="#pradzia"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
            >
              <span
                className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] border border-white/15 bg-[#14161A]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
                  <path
                    d="M7 5H15V13C15 16.3137 12.3137 19 9 19H6V15.5H8.8C10.2912 15.5 11.5 14.2912 11.5 12.8V8.5H7V5Z"
                    fill="#F3F4F6"
                  />
                  <rect x="17" y="5" width="2.5" height="14" rx="1.25" fill="#E86A28" />
                </svg>
              </span>
              <span>{BUSINESS_INFO.name}</span>
            </a>

            <p className="mt-3 text-sm text-[#9CA3AF]">
              {BUSINESS_INFO.legalName}
            </p>
            <p className="mt-1 text-sm text-[#9CA3AF]">
              {BUSINESS_INFO.address}
            </p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-2 inline-block tabular-nums text-sm font-semibold text-[#F3F4F6] hover:text-[#E86A28] transition-colors"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Navigacija</h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm text-[#9CA3AF]">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Notes Column */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Informacija</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9CA3AF]">
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Privatumo informacija
                </button>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Maršrutas žemėlapyje
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-[#7E8694] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="tabular-nums">{currentYear}</span>{' '}
            {BUSINESS_INFO.legalName}. Visos teisės saugomos.
          </p>
          <p>Svetainėje naudojamos dirbtuvių nuotraukos yra iliustracinės.</p>
        </div>
      </div>
    </footer>
  );
}
