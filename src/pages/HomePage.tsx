import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CosmoDentBrandLockup } from '../components/CosmoDentLogo';
import { HeroReveal, HoverLift, LUXURY_EASE, Reveal } from '../components/MotionPrimitives';
import {
  BEFORE_AFTER_CASES,
  CLINIC_IMAGES,
  CLINIC_LOCATIONS,
  PATIENT_REVIEWS,
  SPECIALISTS,
  TREATMENTS,
  buildWhatsAppUrl,
  filterReviewsByDoctor,
} from '../utils/bookingLogic';

export type PageId = 'home' | 'services' | 'doctors' | 'about' | 'locations';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (opts?: {
    tab?: 'book' | 'appointments';
    treatmentId?: string;
    specialistId?: string;
    locationId?: string;
  }) => void;
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.95-4.3-5.1-4.5-.15-.2-1.22-1.62-1.22-3.09s.77-2.19 1.05-2.49c.28-.3.6-.38.8-.38.2 0 .4.01.58.01.19.01.44-.07.69.53.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.23.58.35.08.13.08.73-.17 1.41z" />
    </svg>
  );
}

function StarRow() {
  return (
    <div className="flex items-center gap-0.5 text-[#2878D0]" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((idx) => (
        <svg key={idx} width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.17c.969 0 1.371 1.24.588 1.81l-3.374 2.452a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.374-2.452a1 1 0 00-1.176 0l-3.374 2.452c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.17a1 1 0 00.95-.69l1.286-3.967z" />
        </svg>
      ))}
    </div>
  );
}

function ServiceIcon({ category }: { category: string }) {
  if (category === 'implants') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M7 4h10l-1 6H8L7 4z" strokeLinejoin="round" />
        <path d="M9 10l1 10h4l1-10" strokeLinejoin="round" />
        <path d="M9.5 14h5M10 17h4" strokeLinecap="round" />
      </svg>
    );
  }
  if (category === 'cosmetic') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3l2.2 5.3L19.5 10l-5.3 1.7L12 17l-2.2-5.3L4.5 10l5.3-1.7L12 3z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (category === 'orthodontics') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 12c2.5-3.5 5.2-5 8-5s5.5 1.5 8 5c-2.5 3.5-5.2 5-8 5s-5.5-1.5-8-5z" strokeLinejoin="round" />
        <path d="M8 12h8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7.5 4C5.4 4 4 5.7 4 8.1c0 3 1.6 5.6 2.6 9.1.4 1.4 1.3 1.8 2 1.8.8 0 1.4-1.1 1.9-3 .3-1.3.8-1.8 1.5-1.8s1.2.5 1.5 1.8c.5 1.9 1.1 3 1.9 3 .7 0 1.6-.4 2-1.8 1-3.5 2.6-6.1 2.6-9.1C20 5.7 18.6 4 16.5 4c-1.5 0-2.8.8-4.5.8S9 4 7.5 4z" strokeLinejoin="round" />
    </svg>
  );
}

const SMILE_GALLERY_HIGHLIGHTS = [
  {
    title: 'Naturally Radiant Enamel',
    caption: 'Bespoke porcelain veneers & conservative whitening crafted to match your facial harmony.',
    image: CLINIC_IMAGES.confidentSmile,
    alt: 'Radiant young Indian woman smiling naturally with bright healthy teeth at COSMO DENT Hyderabad',
  },
  {
    title: 'Confident Smiles for Every Generation',
    caption: 'Calm preventive checkups, Invisalign® aligners, and gentle family care in Hyderabad.',
    image: CLINIC_IMAGES.familySmiles,
    alt: 'Happy Indian couple sharing natural confident smiles in a calm studio setting',
  },
  {
    title: '3D Digital Smile Precision',
    caption: 'iTero® optical scanning and 3D CBCT diagnostics let you preview results before treatment.',
    image: CLINIC_IMAGES.scannerTech,
    alt: 'Modern digital intraoral scanning and restorative dental equipment at COSMO DENT',
  },
];

export function HomePage({ onNavigate, onOpenBooking }: HomePageProps) {
  const [reviewFilter, setReviewFilter] = useState<string>('all');
  const [activeCaseId, setActiveCaseId] = useState<string>(BEFORE_AFTER_CASES[0].id);

  const featuredServices = TREATMENTS.filter((t) => t.featuredOnHome);
  const visibleReviews = filterReviewsByDoctor(PATIENT_REVIEWS, reviewFilter);
  const activeCase =
    BEFORE_AFTER_CASES.find((c) => c.id === activeCaseId) ?? BEFORE_AFTER_CASES[0];
  const jubilee = CLINIC_LOCATIONS[0];
  const banjara = CLINIC_LOCATIONS[1];

  return (
    <div className="bg-[#EAF4FA] text-[#102B46]">
      {/* DEEP NAVY, ROYAL BLUE & ICE BLUE LUXURY HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_rgba(40,120,208,0.16),_transparent_58%),linear-gradient(to_bottom,#FFFFFF,#EAF4FA)] pt-10 pb-16 md:pt-14 md:pb-22 border-b border-[#CBE0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content with Choreographed Hero Stagger */}
            <div className="lg:col-span-6 space-y-6">
              <HeroReveal delay={0.04}>
                <CosmoDentBrandLockup variant="hero" />
              </HeroReveal>

              <HeroReveal delay={0.1}>
                <h1 className="text-[clamp(2.1rem,4vw,3.5rem)] font-extrabold text-[#102B46] leading-[1.08] tracking-[-0.025em] text-balance">
                  ADVANCED CARE TO NATURALLY CONFIDENT SMILE.
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.16}>
                <p className="text-base md:text-lg text-[#102B46]/75 leading-relaxed max-w-xl">
                  Hyderabad&rsquo;s specialist boutique clinic for 3D-guided dental implants, Invisalign® aligners, E-Max smile veneers, and painless single-sitting root canals—led by senior MDS specialists with transparent INR pricing.
                </p>
              </HeroReveal>

              <HeroReveal delay={0.22}>
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onOpenBooking({ treatmentId: 'consultation' })}
                    className="px-7 py-4 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm md:text-base font-bold shadow-[0_14px_30px_-10px_rgba(40,120,208,0.55)] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Book Appointment · ₹800
                  </motion.button>
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    href={buildWhatsAppUrl(
                      'Hello COSMO DENT Hyderabad, I would like to book a dental consultation.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-[#102B46] hover:bg-[#173C61] text-white text-sm md:text-base font-bold shadow-[0_12px_26px_-10px_rgba(16,43,70,0.45)] transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#4ADE80] shrink-0" />
                    <span>WhatsApp Clinic</span>
                  </motion.a>
                </div>
              </HeroReveal>

              {/* Clean Trust Metrics Strip */}
              <HeroReveal delay={0.28}>
                <div className="pt-6 border-t border-[#CBE0F0] grid grid-cols-2 sm:grid-cols-4 gap-5">
                  <div>
                    <p className="text-2xl font-extrabold text-[#102B46] tabular-nums">15+ yrs</p>
                    <p className="text-xs font-medium text-[#102B46]/65 mt-0.5">MDS Specialist Care</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-[#102B46] tabular-nums">7,800+</p>
                    <p className="text-xs font-medium text-[#102B46]/65 mt-0.5">Smiles Restored</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-[#2878D0] tabular-nums">4.9 / 5</p>
                    <p className="text-xs font-medium text-[#102B46]/65 mt-0.5">640+ Google Reviews</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-[#102B46]">0% EMI</p>
                    <p className="text-xs font-medium text-[#102B46]/65 mt-0.5">Implants &amp; Aligners</p>
                  </div>
                </div>
              </HeroReveal>
            </div>

            {/* Right Elevated Clinic + Natural Smiles Editorial Frame */}
            <HeroReveal delay={0.18} y={24} className="lg:col-span-6">
              <div className="rounded-3xl bg-white p-2.5 border border-[#CBE0F0] shadow-[0_28px_70px_-24px_rgba(16,43,70,0.22)] space-y-2.5">
                <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#EAF4FA] group">
                  <img
                    src={CLINIC_IMAGES.heroLuxurySuite}
                    alt="COSMO DENT Hyderabad luxury dental treatment suite"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#EAF4FA] group">
                    <img
                      src={CLINIC_IMAGES.confidentSmile}
                      alt="Confident natural Indian smile crafted at COSMO DENT Hyderabad"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#EAF4FA] group">
                    <img
                      src={CLINIC_IMAGES.familySmiles}
                      alt="Happy Indian couple smiling after dental care at COSMO DENT"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
                <div className="px-2.5 pt-1.5 pb-1 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-[#102B46]/75 font-medium">
                    <span className="font-bold text-[#102B46]">ISO 9001:2015 Certified</span>
                    <span aria-hidden="true">·</span>
                    <span>3D CBCT &amp; iTero Digital Studio</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('locations')}
                    className="font-bold text-[#2878D0] hover:text-[#102B46] transition-colors cursor-pointer"
                  >
                    Jubilee Hills &amp; Banjara Hills →
                  </button>
                </div>
              </div>
            </HeroReveal>
          </div>

          {/* Refined 3-Column Hyderabad Info Strip */}
          <Reveal delay={0.12} className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            <HoverLift lift={-3} className="p-5 rounded-2xl bg-white border border-[#CBE0F0] shadow-[0_10px_24px_-16px_rgba(16,43,70,0.14)]">
              <p className="text-xs font-bold text-[#2878D0]">Jubilee Hills Flagship</p>
              <p className="mt-1.5 text-sm font-bold text-[#102B46]">
                {jubilee.street}
              </p>
              <p className="text-xs text-[#102B46]/70 mt-0.5 tabular-nums">
                {jubilee.weekdayHours} · {jubilee.phone}
              </p>
            </HoverLift>

            <HoverLift lift={-3} className="p-5 rounded-2xl bg-white border border-[#CBE0F0] shadow-[0_10px_24px_-16px_rgba(16,43,70,0.14)]">
              <p className="text-xs font-bold text-[#2878D0]">Banjara Hills Studio</p>
              <p className="mt-1.5 text-sm font-bold text-[#102B46]">
                {banjara.street}
              </p>
              <p className="text-xs text-[#102B46]/70 mt-0.5 tabular-nums">
                {banjara.weekdayHours} · {banjara.phone}
              </p>
            </HoverLift>

            <HoverLift lift={-3} className="p-5 rounded-2xl bg-white border border-[#CBE0F0] shadow-[0_10px_24px_-16px_rgba(16,43,70,0.14)] flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#2878D0]">Instant WhatsApp Desk</p>
                <p className="mt-1.5 text-sm font-bold text-[#102B46] tabular-nums">
                  {jubilee.whatsappDisplay}
                </p>
                <p className="text-xs text-[#102B46]/70 mt-0.5">
                  Same-day toothache &amp; emergency slots
                </p>
              </div>
              <a
                href={buildWhatsAppUrl('Hello COSMO DENT, I need help booking an appointment.')}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-[#EAF4FA] hover:bg-[#2878D0] border border-[#CBE0F0] hover:border-[#2878D0] text-[#102B46] hover:text-white text-xs font-bold whitespace-nowrap transition-colors"
              >
                Chat Now
              </a>
            </HoverLift>
          </Reveal>
        </div>
      </section>

      {/* REAL SMILE TRANSFORMATIONS — BEFORE & AFTER CLINICAL RESULTS */}
      <section className="py-18 md:py-24 bg-white border-b border-[#CBE0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#2878D0] tracking-wide">
                REAL CLINICAL RESULTS · BEFORE &amp; AFTER GALLERY
              </p>
              <h2 className="mt-2 text-2xl md:text-4xl font-extrabold text-[#102B46] tracking-tight text-balance">
                Visible smile transformations crafted at COSMO DENT
              </h2>
              <p className="mt-2.5 text-sm md:text-base text-[#102B46]/75 leading-relaxed">
                Explore authentic cosmetic, aligner, and enamel brightening outcomes designed to preserve natural tooth structure and facial harmony.
              </p>
            </div>

            {/* Interactive Case Selector Tabs with Spring Glide */}
            <div
              className="inline-flex flex-wrap lg:flex-nowrap shrink-0 gap-1.5 p-1.5 rounded-2xl bg-[#EAF4FA] border border-[#CBE0F0] self-start lg:self-auto"
              role="tablist"
              aria-label="Select before and after transformation case"
            >
              {BEFORE_AFTER_CASES.map((item) => {
                const selected = item.id === activeCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCaseId(item.id)}
                    className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'text-white'
                        : 'text-[#102B46]/75 hover:text-[#102B46]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="before-after-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#102B46] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{item.categoryLabel}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Animated Spotlight Featured Before & After Case */}
          <Reveal delay={0.08}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
                className="rounded-3xl bg-[#EAF4FA]/75 border border-[#CBE0F0] p-5 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center shadow-[0_24px_60px_-32px_rgba(16,43,70,0.2)]"
              >
                <div className="lg:col-span-7">
                  <div className="relative rounded-2xl overflow-hidden border border-[#CBE0F0] bg-white aspect-[16/9] shadow-sm">
                    <img
                      src={activeCase.image}
                      alt={activeCase.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-[#102B46]/90 text-white text-[11px] font-extrabold tracking-wider">
                      BEFORE
                    </span>
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-lg bg-[#2878D0] text-white text-[11px] font-extrabold tracking-wider shadow-xs">
                      AFTER
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <p className="text-xs font-bold text-[#2878D0]">{activeCase.patientProfile}</p>
                    <h3 className="mt-1 text-2xl md:text-3xl font-extrabold text-[#102B46] tracking-tight">
                      {activeCase.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-bold text-[#102B46]/75 tabular-nums">
                      {activeCase.durationLabel} · <span className="text-[#2878D0]">{activeCase.priceInr}</span>
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="p-3.5 rounded-xl bg-white border border-[#CBE0F0]">
                      <p className="text-[11px] font-extrabold text-[#102B46]/60 tracking-wider">
                        BEFORE TREATMENT
                      </p>
                      <p className="mt-1 text-[#102B46]/85 leading-relaxed">
                        {activeCase.beforeSummary}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-[#2878D0]/50">
                      <p className="text-[11px] font-extrabold text-[#2878D0] tracking-wider">
                        AFTER RESULT
                      </p>
                      <p className="mt-1 text-[#102B46] font-medium leading-relaxed">
                        {activeCase.afterSummary}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-[#102B46]/70">
                    Performed by <span className="font-bold text-[#102B46]">{activeCase.doctorName}</span>
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() =>
                        onOpenBooking({
                          treatmentId: activeCase.treatmentId,
                          specialistId: activeCase.doctorId,
                        })
                      }
                      className="px-6 py-3.5 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(40,120,208,0.5)] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Book Similar Result
                    </motion.button>
                    <motion.a
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      href={buildWhatsAppUrl(
                        `Hello COSMO DENT, I saw the ${activeCase.title} before & after result and would like a consultation.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3.5 rounded-xl bg-[#102B46] hover:bg-[#173C61] text-white text-sm font-bold transition-colors whitespace-nowrap"
                    >
                      WhatsApp Estimate
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          {/* All 3 Before & After Quick Comparison Strip */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {BEFORE_AFTER_CASES.map((item, index) => {
              const selected = item.id === activeCase.id;
              return (
                <Reveal key={item.id} delay={index * 0.06}>
                  <motion.button
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    type="button"
                    onClick={() => setActiveCaseId(item.id)}
                    className={`w-full text-left rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#EAF4FA] border-[#2878D0] ring-1 ring-[#2878D0] shadow-md'
                        : 'bg-white border-[#CBE0F0] hover:border-[#2878D0]'
                    }`}
                  >
                    <div className="relative aspect-[16/9] bg-[#EAF4FA]">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#102B46]/85 text-white text-[10px] font-bold">
                        BEFORE
                      </span>
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#2878D0] text-white text-[10px] font-bold">
                        AFTER
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-xs font-bold text-[#2878D0]">{item.categoryLabel}</p>
                      <p className="text-sm font-extrabold text-[#102B46] mt-0.5">{item.title}</p>
                      <p className="text-xs text-[#102B46]/65 mt-1 tabular-nums">
                        {item.durationLabel} · {item.priceInr}
                      </p>
                    </div>
                  </motion.button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIGNATURE DENTAL SERVICES & INR PRICING */}
      <section className="py-18 md:py-24 bg-[#EAF4FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#2878D0] tracking-wide">
                SPECIALIST TREATMENTS &amp; TRANSPARENT INR PRICING
              </p>
              <h2 className="mt-2 text-2xl md:text-4xl font-extrabold text-[#102B46] tracking-tight text-balance">
                Signature dental care with upfront Indian pricing
              </h2>
              <p className="mt-2.5 text-sm md:text-base text-[#102B46]/75 leading-relaxed">
                International-grade Swiss &amp; German dental materials, painless protocols, and clear INR fee plans before treatment begins.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="self-start md:self-auto px-5 py-3 rounded-xl bg-white border border-[#CBE0F0] hover:border-[#2878D0] text-[#102B46] hover:text-[#2878D0] text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              View All 10 Treatments →
            </button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service, idx) => (
              <Reveal key={service.id} delay={(idx % 3) * 0.06} className="h-full">
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  className="h-full group p-6 md:p-7 rounded-2xl bg-white border border-[#CBE0F0] hover:border-[#2878D0] hover:shadow-[0_22px_48px_-22px_rgba(40,120,208,0.28)] transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#EAF4FA] border border-[#CBE0F0] text-[#2878D0] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#2878D0] group-hover:text-white">
                        <ServiceIcon category={service.category} />
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-extrabold text-[#102B46] tabular-nums leading-none">
                          {service.priceInr}
                        </p>
                        <p className="text-[11px] font-semibold text-[#102B46]/60 mt-1 tabular-nums">
                          {service.duration}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-xs font-bold text-[#2878D0]">{service.categoryLabel}</p>
                    <h3 className="mt-1 text-lg font-extrabold text-[#102B46] tracking-tight">
                      {service.displayLabel}
                    </h3>
                    <p className="mt-2 text-sm text-[#102B46]/75 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EAF4FA] flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#102B46]/60">
                      {service.emiNote ?? 'UPI · Cards · Insurance'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking({
                          treatmentId: service.id,
                          specialistId: service.recommendedDoctorId,
                        })
                      }
                      className="text-sm font-bold text-[#2878D0] hover:text-[#102B46] whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Book visit →
                    </button>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONFIDENT SMILES EDITORIAL GALLERY */}
      <section className="py-16 md:py-22 bg-white border-t border-[#CBE0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <p className="text-xs font-bold text-[#2878D0] tracking-wide">
              THE COSMO DENT SMILE EXPERIENCE
            </p>
            <h2 className="mt-2 text-2xl md:text-4xl font-extrabold text-[#102B46] tracking-tight text-balance">
              Natural smiles designed for everyday confidence
            </h2>
            <p className="mt-2.5 text-sm md:text-base text-[#102B46]/75 leading-relaxed">
              We focus on authentic, balanced aesthetics and gentle care—so your smile looks effortlessly yours, never artificial.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SMILE_GALLERY_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08} className="h-full">
                <HoverLift lift={-4} className="h-full">
                  <figure className="h-full group rounded-2xl overflow-hidden bg-[#EAF4FA]/70 border border-[#CBE0F0] hover:border-[#2878D0] transition-colors flex flex-col">
                    <div className="aspect-[4/3] bg-[#EAF4FA] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="p-5 flex-1">
                      <h3 className="text-base font-extrabold text-[#102B46]">{item.title}</h3>
                      <p className="mt-1.5 text-sm text-[#102B46]/75 leading-relaxed">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                </HoverLift>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MEET OUR 2 LEAD INDIAN DOCTORS */}
      <section className="py-18 md:py-24 bg-[#EAF4FA] border-y border-[#CBE0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#2878D0] tracking-wide">
                FOUNDING MDS SPECIALISTS
              </p>
              <h2 className="mt-2 text-2xl md:text-4xl font-extrabold text-[#102B46] tracking-tight text-balance">
                Cared for directly by Hyderabad&rsquo;s senior specialists
              </h2>
              <p className="mt-2.5 text-sm md:text-base text-[#102B46]/75 leading-relaxed">
                Every consultation and procedure is personally performed by our two founding MDS doctors—never delegated to junior associates.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              className="self-start md:self-auto px-5 py-3 rounded-xl bg-white border border-[#CBE0F0] hover:border-[#2878D0] text-[#102B46] hover:text-[#2878D0] text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              View Full Doctor Profiles →
            </button>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SPECIALISTS.map((doc, idx) => (
              <Reveal key={doc.id} delay={idx * 0.1}>
                <HoverLift lift={-4}>
                  <article className="group rounded-3xl bg-white border border-[#CBE0F0] hover:border-[#2878D0] shadow-[0_20px_50px_-28px_rgba(16,43,70,0.18)] overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-colors">
                    <div className="sm:col-span-5 bg-[#EAF4FA] min-h-[290px] sm:min-h-full overflow-hidden">
                      <img
                        src={doc.photo}
                        alt={`${doc.name} — ${doc.role}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="sm:col-span-7 p-6 md:p-7 flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-xs font-bold text-[#2878D0]">{doc.role}</p>
                        <h3 className="mt-1 text-2xl font-extrabold text-[#102B46] tracking-tight">
                          {doc.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#102B46]/65 mt-1">
                          {doc.degrees} · {doc.registrationNo}
                        </p>
                        <p className="mt-3 text-sm text-[#102B46]/80 leading-relaxed">{doc.bio}</p>

                        <div className="mt-4 pt-4 border-t border-[#EAF4FA] space-y-1.5 text-xs">
                          <p className="text-[#102B46]/80">
                            <span className="font-bold text-[#102B46]">{doc.yearsExperience}+ yrs experience</span> · {doc.casesCompleted}
                          </p>
                          <p className="text-[#102B46]/80">
                            <span className="font-bold text-[#102B46]">Languages:</span> {doc.languages.join(', ')}
                          </p>
                          <p className="text-[#102B46]/80">
                            <span className="font-bold text-[#102B46]">Branch:</span> {doc.locationLabel}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <motion.button
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={() =>
                            onOpenBooking({
                              specialistId: doc.id,
                              locationId: doc.locationId,
                            })
                          }
                          className="flex-1 py-3 px-4 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-xs sm:text-sm font-bold shadow-[0_8px_18px_-8px_rgba(40,120,208,0.5)] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Book with {doc.shortName}
                        </motion.button>
                      </div>
                    </div>
                  </article>
                </HoverLift>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DEEP NAVY LUXURY PATIENT REVIEWS SECTION */}
      <section className="py-18 md:py-24 bg-[#102B46] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#6EB0F6] tracking-wide">
                VERIFIED HYDERABAD PATIENT REVIEWS · 4.9 / 5.0 RATING
              </p>
              <h2 className="mt-2 text-2xl md:text-4xl font-extrabold text-white tracking-tight text-balance">
                Stories from families across Jubilee Hills &amp; Banjara Hills
              </h2>
              <p className="mt-2.5 text-sm md:text-base text-[#EAF4FA]/80 leading-relaxed">
                Over 640 five-star reviews praising our painless procedures, clear INR pricing, and spotless clinical hygiene.
              </p>
            </div>

            {/* Interactive Doctor Filter for Reviews with Spring Indicator */}
            <div
              className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/10 border border-white/15 self-start lg:self-auto"
              role="tablist"
              aria-label="Filter patient reviews by doctor"
            >
              <button
                type="button"
                role="tab"
                aria-selected={reviewFilter === 'all'}
                onClick={() => setReviewFilter('all')}
                className={`relative px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  reviewFilter === 'all'
                    ? 'text-[#102B46]'
                    : 'text-[#EAF4FA]/85 hover:text-white'
                }`}
              >
                {reviewFilter === 'all' && (
                  <motion.span
                    layoutId="review-filter-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-white"
                  />
                )}
                <span className="relative z-10">All Reviews ({PATIENT_REVIEWS.length})</span>
              </button>
              {SPECIALISTS.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  role="tab"
                  aria-selected={reviewFilter === doc.id}
                  onClick={() => setReviewFilter(doc.id)}
                  className={`relative px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    reviewFilter === doc.id
                      ? 'text-[#102B46]'
                      : 'text-[#EAF4FA]/85 hover:text-white'
                  }`}
                >
                  {reviewFilter === doc.id && (
                    <motion.span
                      layoutId="review-filter-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white"
                    />
                  )}
                  <span className="relative z-10">{doc.shortName}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {visibleReviews.map((review) => (
                <motion.blockquote
                  layout
                  key={review.id}
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  whileHover={{ y: -4 }}
                  className="p-6 md:p-7 rounded-2xl bg-white text-[#102B46] border border-[#EAF4FA] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <StarRow />
                      <span className="text-xs font-semibold text-[#102B46]/50">
                        {review.dateLabel}
                      </span>
                    </div>
                    <p className="text-sm text-[#102B46]/85 leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <footer className="pt-4 border-t border-[#EAF4FA]">
                    <p className="text-sm font-extrabold text-[#102B46]">{review.patientName}</p>
                    <p className="text-xs text-[#102B46]/65 mt-0.5">
                      {review.neighborhood} · {review.treatment}
                    </p>
                    <p className="text-xs font-bold text-[#2878D0] mt-1">
                      Treated by {review.doctorName}
                    </p>
                  </footer>
                </motion.blockquote>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* BOTTOM CONVERSION CTA */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="p-8 md:p-12 rounded-3xl bg-[linear-gradient(135deg,#EAF4FA_0%,#FFFFFF_55%,#D5E9F7_130%)] border border-[#CBE0F0] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-[0_20px_50px_-28px_rgba(16,43,70,0.15)]">
              <div className="max-w-xl">
                <p className="text-xs font-bold text-[#2878D0] tracking-wide">
                  BOOK ONLINE OR ON WHATSAPP
                </p>
                <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-[#102B46] tracking-tight text-balance">
                  Ready for gentle, transparent dental care in Hyderabad?
                </h2>
                <p className="mt-2.5 text-sm md:text-base text-[#102B46]/75">
                  Reserve your consultation with Dr. Arjun Reddy or Dr. Ananya Rao at Jubilee Hills or Banjara Hills. No-Cost EMI &amp; UPI accepted.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onOpenBooking({ treatmentId: 'consultation' })}
                  className="px-7 py-4 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm font-bold shadow-[0_12px_24px_-8px_rgba(40,120,208,0.5)] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book Appointment Online
                </motion.button>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={buildWhatsAppUrl(
                    'Hello COSMO DENT Hyderabad, I would like to schedule an appointment.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#102B46] hover:bg-[#173C61] text-white text-sm font-bold transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#4ADE80]" />
                  <span>WhatsApp Desk</span>
                </motion.a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
