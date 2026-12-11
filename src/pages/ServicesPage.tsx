import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HeroReveal, HoverLift, LUXURY_EASE, Reveal } from '../components/MotionPrimitives';
import {
  BEFORE_AFTER_CASES,
  SERVICE_CATEGORIES,
  SPECIALISTS,
  TREATMENTS,
  buildWhatsAppUrl,
  filterTreatmentsByCategory,
  type ServiceCategory,
} from '../utils/bookingLogic';

interface ServicesPageProps {
  onOpenBooking: (opts?: {
    treatmentId?: string;
    specialistId?: string;
  }) => void;
}

const PAYMENT_OPTIONS = [
  'UPI (GPay, PhonePe, Paytm)',
  '0% No-Cost EMI Plans',
  'All Credit & Debit Cards',
  'Corporate Mediclaim Invoices',
  'Written Pre-Treatment Quote',
  'Senior Citizen Privilege Care',
];

export function ServicesPage({ onOpenBooking }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const visibleServices = filterTreatmentsByCategory(TREATMENTS, selectedCategory);

  const getDoctorName = (id: string) =>
    SPECIALISTS.find((d) => d.id === id)?.name ?? 'COSMO DENT Specialist';

  return (
    <div className="bg-[#EAF4FA] text-[#102B46]">
      {/* Page Header */}
      <section className="py-12 md:py-16 bg-white border-b border-[#CBE0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HeroReveal delay={0.04}>
            <p className="text-xs font-bold text-[#2878D0] tracking-wide">
              COSMO DENT HYDERABAD · TREATMENT MENU
            </p>
            <h1 className="mt-2 text-3xl md:text-5xl font-extrabold text-[#102B46] tracking-tight max-w-3xl text-balance">
              Dental Services &amp; Transparent INR Pricing
            </h1>
            <p className="mt-3 text-base text-[#102B46]/75 max-w-2xl leading-relaxed">
              Compare all 10 specialist treatments offered at our Jubilee Hills and Banjara Hills clinics. Every procedure uses international CE/FDA-certified materials with clear upfront pricing in Indian Rupees.
            </p>
          </HeroReveal>

          {/* Category Filter Tabs with Spring Indicator */}
          <HeroReveal delay={0.12}>
            <div
              className="mt-8 inline-flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#EAF4FA] border border-[#CBE0F0]"
              role="tablist"
              aria-label="Filter dental services by category"
            >
              {SERVICE_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`relative px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'text-[#102B46]/75 hover:text-[#102B46]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="service-category-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#2878D0] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold text-[#102B46]/65 mb-6 tabular-nums">
            Showing {visibleServices.length} dental {visibleServices.length === 1 ? 'treatment' : 'treatments'}
          </p>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleServices.map((service) => (
                <motion.article
                  layout
                  key={service.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: LUXURY_EASE }}
                  whileHover={{ y: -4 }}
                  className="p-6 md:p-7 rounded-2xl bg-white border border-[#CBE0F0] hover:border-[#2878D0] shadow-[0_12px_32px_-20px_rgba(16,43,70,0.16)] transition-all flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#2878D0]">
                        {service.categoryLabel}
                      </span>
                      <div className="text-right">
                        <span className="text-xl font-extrabold text-[#102B46] tabular-nums">
                          {service.priceInr}
                        </span>
                        <span className="text-xs text-[#102B46]/60 ml-2 tabular-nums">
                          · {service.duration}
                        </span>
                      </div>
                    </div>

                    <h2 className="mt-2.5 text-xl font-extrabold text-[#102B46] tracking-tight">
                      {service.displayLabel}
                    </h2>
                    {service.emiNote && (
                      <p className="mt-1 text-xs font-semibold text-[#2878D0]">{service.emiNote}</p>
                    )}
                    <p className="mt-2.5 text-sm text-[#102B46]/75 leading-relaxed">
                      {service.summary}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#EAF4FA]">
                      <p className="text-xs font-bold text-[#102B46]/80 mb-2">Included in your visit</p>
                      <ul className="space-y-1.5 text-sm text-[#102B46]/75">
                        {service.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#2878D0] font-bold shrink-0" aria-hidden="true">
                              ✓
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EAF4FA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs text-[#102B46]/65">
                      Specialist:{' '}
                      <span className="font-bold text-[#102B46]">
                        {getDoctorName(service.recommendedDoctorId)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello COSMO DENT, I would like to enquire about ${service.displayLabel} (${service.priceInr}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl border border-[#CBE0F0] bg-[#EAF4FA] hover:bg-[#102B46] hover:text-white text-[#102B46] text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        WhatsApp
                      </a>
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() =>
                          onOpenBooking({
                            treatmentId: service.id,
                            specialistId: service.recommendedDoctorId,
                          })
                        }
                        className="px-5 py-2.5 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Book Treatment
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Before & After Clinical Outcomes Strip */}
      <section className="py-14 md:py-18 bg-white border-t border-[#CBE0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-8">
            <p className="text-xs font-bold text-[#2878D0] tracking-wide">
              CLINICAL BEFORE &amp; AFTER OUTCOMES
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-[#102B46] tracking-tight">
              Real smile transformations achieved by our MDS doctors
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BEFORE_AFTER_CASES.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <HoverLift lift={-4} className="h-full">
                  <div className="h-full rounded-2xl overflow-hidden bg-[#EAF4FA]/75 border border-[#CBE0F0] hover:border-[#2878D0] transition-colors flex flex-col justify-between">
                    <div>
                      <div className="relative aspect-[16/9] bg-[#EAF4FA]">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-[#102B46]/90 text-white text-[10px] font-extrabold tracking-wider">
                          BEFORE
                        </span>
                        <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded bg-[#2878D0] text-white text-[10px] font-extrabold tracking-wider">
                          AFTER
                        </span>
                      </div>
                      <div className="p-5">
                        <p className="text-xs font-bold text-[#2878D0]">{item.durationLabel}</p>
                        <h3 className="mt-1 text-base font-extrabold text-[#102B46]">{item.title}</h3>
                        <p className="mt-1.5 text-xs text-[#102B46]/75 leading-relaxed">
                          {item.afterSummary}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5 flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#102B46] tabular-nums">
                        {item.priceInr}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenBooking({
                            treatmentId: item.treatmentId,
                            specialistId: item.doctorId,
                          })
                        }
                        className="text-xs font-bold text-[#2878D0] hover:text-[#102B46] transition-colors cursor-pointer"
                      >
                        Book consultation →
                      </button>
                    </div>
                  </div>
                </HoverLift>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Payments, EMI & Corporate Invoices */}
      <section className="py-14 md:py-18 bg-[#EAF4FA] border-t border-[#CBE0F0]">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold text-[#2878D0] tracking-wide">
              FLEXIBLE PAYMENTS &amp; 0% EMI
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-[#102B46] tracking-tight">
              Transparent INR billing with No-Cost EMI options
            </h2>
            <p className="mt-2.5 text-sm text-[#102B46]/75 leading-relaxed">
              Every patient receives a detailed printed treatment plan before any procedure. Split dental implants, veneers, or Invisalign aligners into easy 3 to 12 month No-Cost EMI installments.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {PAYMENT_OPTIONS.map((opt) => (
              <div
                key={opt}
                className="p-4 rounded-xl bg-white border border-[#CBE0F0] text-xs sm:text-sm font-bold text-[#102B46]"
              >
                {opt}
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
