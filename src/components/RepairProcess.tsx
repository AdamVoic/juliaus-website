import { REPAIR_PROCESS } from '../data/workshopData';

export function RepairProcess() {
  return (
    <section
      aria-labelledby="procesas-heading"
      className="border-t border-white/[0.06] bg-[#101216] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E86A28]">Remonto eiga</p>
            <h2
              id="procesas-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              Keturi aiškūs žingsniai iki sutvarkyto automobilio
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
            Jokių netikėtumų – kiekvieną etapą deriname iš anksto.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {REPAIR_PROCESS.map((item, idx) => (
            <li
              key={item.step}
              className="relative flex flex-col rounded-xl border border-white/[0.08] bg-[#14161A] p-6 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="tabular-nums font-display text-2xl font-bold text-[#E86A28]">
                  {item.step}
                </span>
                <span
                  className="h-px flex-1 bg-white/[0.08]"
                  aria-hidden="true"
                />
                {idx < REPAIR_PROCESS.length - 1 && (
                  <span
                    className="hidden lg:inline-block text-xs text-[#6B7280]"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
