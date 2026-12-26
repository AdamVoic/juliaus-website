import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Info,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  BOOKING_CONFIG,
  BUSINESS_INFO,
  SERVICES,
} from '../data/workshopData';

interface ContactSectionProps {
  selectedServiceId: string;
  onSelectedServiceChange: (serviceId: string) => void;
}

interface FormValues {
  name: string;
  phone: string;
  car: string;
  serviceId: string;
  description: string;
  preferredDate: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  car?: string;
}

/**
 * Lanksti lietuviško telefono numerio patikra:
 * priima +370 6XX XXXXX, 00370..., 8 6XX XXXXX, 0 6XX XXXXX ir pan.
 */
function isValidLithuanianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('370')) {
    return digits.length === 11 && /^370[3-9]\d{7}$/.test(digits);
  }
  if (digits.startsWith('00370')) {
    return digits.length === 13 && /^00370[3-9]\d{7}$/.test(digits);
  }
  if (digits.startsWith('8') || digits.startsWith('0')) {
    return digits.length === 9 && /^[80][3-9]\d{7}$/.test(digits);
  }
  // Jei įvestas trumpas vietinis mobilusis be prefikso (6XX XXXXX)
  if (digits.length === 8 && /^6\d{7}$/.test(digits)) {
    return true;
  }
  return false;
}

export function ContactSection({
  selectedServiceId,
  onSelectedServiceChange,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    car: '',
    serviceId: selectedServiceId || SERVICES[0].id,
    description: '',
    preferredDate: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    if (selectedServiceId) {
      setValues((prev) => ({ ...prev, serviceId: selectedServiceId }));
    }
  }, [selectedServiceId]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Įveskite savo vardą.';
    }
    if (!data.phone.trim()) {
      next.phone = 'Įveskite telefono numerį.';
    } else if (!isValidLithuanianPhone(data.phone)) {
      next.phone =
        'Patikrinkite numerio formatą (pvz., +370 670 00000 arba 067000000).';
    }
    if (!data.car.trim()) {
      next.car = 'Nurodykite automobilio markę ir modelį.';
    }
    return next;
  };

  const buildSummaryText = (data: FormValues) => {
    const serviceTitle =
      SERVICES.find((s) => s.id === data.serviceId)?.title ?? 'Kita paslauga';

    const lines = [
      `Užklausa vizitui – ${BUSINESS_INFO.name}`,
      `Vardas: ${data.name.trim()}`,
      `Telefonas: ${data.phone.trim()}`,
      `Automobilis: ${data.car.trim()}`,
      `Paslauga: ${serviceTitle}`,
    ];

    if (data.preferredDate) {
      lines.push(`Pageidaujama data: ${data.preferredDate}`);
    }
    if (data.description.trim()) {
      lines.push(`Aprašymas: ${data.description.trim()}`);
    }

    return lines.join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setCopied(false);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const summary = buildSummaryText(values);

    // Paruošta ateičiai: kai bus sukonfigūruotas backend endpoint'as,
    // užklausa galės būti siunčiama automatiškai per POST.
    if (BOOKING_CONFIG.endpointUrl) {
      try {
        await fetch(BOOKING_CONFIG.endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...values,
            serviceTitle:
              SERVICES.find((s) => s.id === values.serviceId)?.title ?? '',
          }),
        });
      } catch {
        // Fallback į paruoštą kopijavimo santrauką, jei serveris nepasiekiamas
      }
    }

    setPreparedSummary(summary);
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback jei naršyklė blokuoja clipboard API
      const textarea = document.createElement('textarea');
      textarea.value = preparedSummary;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const smsLink = preparedSummary
    ? `${BUSINESS_INFO.smsHref}?body=${encodeURIComponent(preparedSummary)}`
    : BUSINESS_INFO.smsHref;

  const inputBase =
    'mt-1.5 w-full rounded-md border border-white/[0.12] bg-[#0C0D0F] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder-[#6B7280] focus:border-[#E86A28] focus:outline-none focus:ring-1 focus:ring-[#E86A28] transition-colors';

  return (
    <section
      id="kontaktai"
      aria-labelledby="kontaktai-heading"
      className="border-t border-white/[0.06] bg-[#0C0D0F] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E86A28]">Kontaktai</p>
          <h2
            id="kontaktai-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Susisiekite ir suderinkite vizitą
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A8B0BC]">
            Greičiausiai vizito laiką suderinsite paskambinę telefonu. Žemiau
            taip pat galite paruošti užklausą su automobilio informacija.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Business Info + Map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-xl border border-white/[0.08] bg-[#14161A] p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                {BUSINESS_INFO.legalName}
              </p>

              <div className="mt-6 space-y-5 border-t border-white/[0.08] pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E86A28]" />
                  <div>
                    <p className="text-xs text-[#9CA3AF]">Adresas</p>
                    <p className="mt-0.5 text-base font-medium text-[#F3F4F6]">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E86A28]" />
                  <div>
                    <p className="text-xs text-[#9CA3AF]">Telefonas</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-0.5 inline-block tabular-nums text-lg font-semibold text-white hover:text-[#E86A28] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <p className="mt-1 text-xs text-[#8B93A1]">
                      Atvykimo laikas derinamas telefonu.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#E86A28] px-4 py-3 text-sm font-semibold text-[#0C0D0F] hover:bg-[#F07B3D] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" />
                  <span>Skambinti</span>
                </a>
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-white/20 bg-[#1A1D22] px-4 py-3 text-sm font-semibold text-[#F3F4F6] hover:border-white/40 transition-colors whitespace-nowrap"
                >
                  <Navigation className="h-4 w-4 text-[#E86A28]" />
                  <span>Gauti maršrutą</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map (free iframe, no API key required) */}
            <div className="relative h-64 sm:h-72 overflow-hidden rounded-xl border border-white/[0.08] bg-[#14161A]">
              {!mapError ? (
                <iframe
                  title="Juliaus autodirbtuvės vieta žemėlapyje – Savanorių pr. 174A-2, Vilnius"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  className="h-full w-full border-0 map-dark-filter"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onError={() => setMapError(true)}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <MapPin className="h-8 w-8 text-[#E86A28]" />
                  <p className="mt-3 text-sm font-medium text-white">
                    {BUSINESS_INFO.address}
                  </p>
                  <a
                    href={BUSINESS_INFO.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-2 text-xs font-semibold text-[#F3F4F6] hover:border-[#E86A28]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#E86A28]" />
                    <span>Atidaryti Google Maps</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right: Inquiry Preparation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/[0.08] bg-[#14161A] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Paruošti užklausą vizitui
                  </h3>
                  <p className="mt-1 text-sm text-[#9CA3AF]">
                    Užpildykite laukus – paruošime tvarkingą žinutės tekstą.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-lg border border-white/[0.08] bg-[#1A1D22]/70 p-3.5 text-xs leading-relaxed text-[#B0B7C3]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E86A28]" />
                <span>
                  Ši forma automatiškai neišsiunčia duomenų į serverį ir
                  nepatvirtina registracijos. Paruošę tekstą, galėsite jį
                  nukopijuoti, atidaryti SMS žinutėje arba tiesiog paskambinti
                  nr.{' '}
                  <strong className="font-semibold text-white tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </strong>
                  . Vizitą patvirtina autoservisas.
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-medium text-[#E5E7EB]"
                    >
                      Vardas <span className="text-[#E86A28]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Pvz., Tomas"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'booking-name-error' : undefined}
                      className={inputBase}
                    />
                    {errors.name && (
                      <p
                        id="booking-name-error"
                        className="mt-1.5 text-xs text-[#F59E0B]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-medium text-[#E5E7EB]"
                    >
                      Telefono numeris <span className="text-[#E86A28]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+370 6XX XXXXX"
                      value={values.phone}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                      className={`${inputBase} tabular-nums`}
                    />
                    {errors.phone && (
                      <p
                        id="booking-phone-error"
                        className="mt-1.5 text-xs text-[#F59E0B]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-car"
                      className="block text-sm font-medium text-[#E5E7EB]"
                    >
                      Automobilio markė ir modelis{' '}
                      <span className="text-[#E86A28]">*</span>
                    </label>
                    <input
                      id="booking-car"
                      name="car"
                      type="text"
                      placeholder="Pvz., Volkswagen Golf 2018"
                      value={values.car}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, car: e.target.value }));
                        if (errors.car) {
                          setErrors((prev) => ({ ...prev, car: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.car)}
                      aria-describedby={errors.car ? 'booking-car-error' : undefined}
                      className={inputBase}
                    />
                    {errors.car && (
                      <p
                        id="booking-car-error"
                        className="mt-1.5 text-xs text-[#F59E0B]"
                      >
                        {errors.car}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-medium text-[#E5E7EB]"
                    >
                      Paslauga
                    </label>
                    <select
                      id="booking-service"
                      name="serviceId"
                      value={values.serviceId}
                      onChange={(e) => {
                        const nextId = e.target.value;
                        setValues((prev) => ({ ...prev, serviceId: nextId }));
                        onSelectedServiceChange(nextId);
                      }}
                      className={inputBase}
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                      <option value="kita">Kita / nežinau tiksliai</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-description"
                      className="block text-sm font-medium text-[#E5E7EB]"
                    >
                      Gedimo aprašymas
                    </label>
                    <textarea
                      id="booking-description"
                      name="description"
                      rows={3}
                      placeholder="Trumpai aprašykite pastebėtus simptomus ar reikiamus darbus..."
                      value={values.description}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                      className={`${inputBase} resize-y`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-medium text-[#E5E7EB]"
                    >
                      Pageidaujama vizito data
                    </label>
                    <input
                      id="booking-date"
                      name="preferredDate"
                      type="date"
                      value={values.preferredDate}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          preferredDate: e.target.value,
                        }))
                      }
                      className={`${inputBase} tabular-nums [color-scheme:dark]`}
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-md bg-[#E86A28] px-7 py-3.5 text-sm font-semibold text-[#0C0D0F] hover:bg-[#F07B3D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14161A]"
                  >
                    Paruošti užklausą
                  </button>
                </div>
              </form>

              {/* Prepared Inquiry Output */}
              {preparedSummary && (
                <div
                  className="mt-7 rounded-lg border border-[#E86A28]/40 bg-[#0C0D0F] p-5"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-display text-base font-semibold text-white">
                        Užklausa paruošta – dar neišsiųsta
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                        Nukopijuokite tekstą ir išsiųskite SMS žinute arba
                        paskambinkite, kad suderintumėte vizito laiką.
                      </p>
                    </div>
                  </div>

                  <pre className="mt-4 whitespace-pre-wrap break-words rounded-md border border-white/[0.08] bg-[#14161A] p-4 font-sans text-sm leading-relaxed text-[#E5E7EB]">
                    {preparedSummary}
                  </pre>

                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E86A28] px-4 py-2.5 text-sm font-semibold text-[#0C0D0F] hover:bg-[#F07B3D] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Nukopijuota</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Kopijuoti užklausą</span>
                        </>
                      )}
                    </button>

                    <a
                      href={smsLink}
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-[#1A1D22] px-4 py-2.5 text-sm font-semibold text-[#F3F4F6] hover:border-white/40 transition-colors"
                    >
                      <MessageSquare className="h-4 w-4 text-[#E86A28]" />
                      <span>Atidaryti SMS</span>
                    </a>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-[#1A1D22] px-4 py-2.5 text-sm font-semibold text-[#F3F4F6] hover:border-white/40 transition-colors tabular-nums"
                    >
                      <Phone className="h-4 w-4 text-[#E86A28]" />
                      <span>{BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
