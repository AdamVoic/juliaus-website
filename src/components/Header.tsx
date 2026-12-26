import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/workshopData';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0C0D0F]/95 border-b border-white/[0.08] backdrop-blur-md'
          : 'bg-[#0C0D0F]/80 border-b border-white/[0.05] backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-14 md:h-[72px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Custom single-element typographic wordmark */}
        <a
          href="#pradzia"
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28] rounded-sm"
          aria-label={`${BUSINESS_INFO.name} – į pradžią`}
        >
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-white/15 bg-[#14161A]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <path
                d="M7 5H15V13C15 16.3137 12.3137 19 9 19H6V15.5H8.8C10.2912 15.5 11.5 14.2912 11.5 12.8V8.5H7V5Z"
                fill="#F3F4F6"
              />
              <rect x="17" y="5" width="2.5" height="14" rx="1.25" fill="#E86A28" />
            </svg>
          </span>
          <span className="font-display text-[15px] sm:text-[17px] font-bold tracking-tight text-[#F3F4F6] group-hover:text-white transition-colors">
            {BUSINESS_INFO.name}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Pagrindinė navigacija"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#B0B7C3]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#E86A28] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#E86A28] px-4 py-2.5 text-sm font-semibold text-[#0C0D0F] whitespace-nowrap shrink-0 hover:bg-[#F07B3D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0D0F]"
          >
            Registruotis vizitui
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-white/12 bg-[#14161A] text-[#F3F4F6] hover:border-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28]"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-white/[0.08] bg-[#101216]"
        >
          <nav
            aria-label="Mobilioji navigacija"
            className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavLinkClick}
                className="border-b border-white/[0.06] py-3.5 text-base font-medium text-[#E5E7EB] hover:text-[#E86A28] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onBookClick();
              }}
              className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-[#E86A28] px-5 py-3 text-sm font-semibold text-[#0C0D0F] hover:bg-[#F07B3D] transition-colors cursor-pointer"
            >
              Registruotis vizitui
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
