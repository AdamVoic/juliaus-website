import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/workshopData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="duk"
      aria-labelledby="duk-heading"
      className="border-t border-white/[0.06] bg-[#101216] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-left sm:text-center">
          <p className="text-sm font-medium text-[#E86A28]">DUK</p>
          <h2
            id="duk-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Dažniausiai užduodami klausimai
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#9CA3AF]">
            Trumpai apie registraciją, diagnostiką ir kainos derinimą.
          </p>
        </div>

        <div className="mt-12 border-t border-white/[0.08]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div key={item.id} className="border-b border-white/[0.08]">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base sm:text-lg font-medium text-[#F3F4F6] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28] focus-visible:ring-inset"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#E86A28] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#A8B0BC]"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
