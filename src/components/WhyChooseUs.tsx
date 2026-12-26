import { Layers, MapPin, MessageSquare, Wrench } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/workshopData';

const ICON_MAP = {
  wrench: Wrench,
  message: MessageSquare,
  map: MapPin,
  layers: Layers,
};

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="kodel-mes-heading"
      className="border-t border-white/[0.06] bg-[#0C0D0F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E86A28]">Privalumai</p>
          <h2
            id="kodel-mes-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Kodėl verta rinktis mus
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <div
                key={item.id}
                className="flex flex-col rounded-xl border border-white/[0.08] bg-[#14161A] p-6 sm:p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#1A1D22] text-[#E86A28]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
