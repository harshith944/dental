import { motion } from 'motion/react';
import { HeroReveal, HoverLift, LUXURY_EASE, Reveal } from '../components/MotionPrimitives';
import { CLINIC_IMAGES, buildWhatsAppUrl } from '../utils/bookingLogic';

interface AboutPageProps {
  onOpenBooking: (opts?: {
    tab?: 'book' | 'appointments';
    treatmentId?: string;
    specialistId?: string;
    locationId?: string;
  }) => void;
  onNavigateLocations: () => void;
  onNavigateDoctors: () => void;
}

const CLINICAL_PILLARS = [
  {
    number: '01',
    title: '7-Step Class-B Sterilization Protocol',
    description:
      'Every instrument undergoes ultrasonic enzymatic cleaning, sealed sterilization pouching, and European Class-B vacuum autoclaving with biological spore testing logged daily.',
  },
  {
    number: '02',
    title: 'Direct Senior MDS Care, Never Delegated',
    description:
      'From initial 3D diagnosis through final placement, your care is personally delivered by Dr. Arjun Reddy or Dr. Ananya Rao—ensuring consistent clinical judgment and accountability.',
  },
  {
    number: '03',
    title: 'Upfront Written INR Estimates',
    description:
      'Before any procedure begins, you receive an itemized treatment plan in Indian Rupees with optional 0% No-Cost EMI and UPI convenience—with zero surprise charges.',
  },
  {
    number: '04',
    title: 'Painless, Calm Studio Hospitality',
    description:
      'Computer-assisted painless local anesthesia, warm acoustic suites, and unhurried 45-minute appointment blocks remove the rush and anxiety of conventional clinics.',
  },
];

const TECHNOLOGY_ITEMS = [
  {
    title: '3D CBCT & Digital OPG Imaging',
    subtitle: 'Ultra-low radiation volumetric bone & nerve mapping',
    description:
      'Captures sub-millimeter 3D views of jawbone density and nerve pathways in seconds, enabling safer guided titanium implant placement and complex wisdom tooth micro-surgery.',
    image: CLINIC_IMAGES.implantModel,
    alt: '3D dental implant model and digital clinical visualization at COSMO DENT Hyderabad',
  },
  {
    title: 'iTero® 5D Intraoral Optical Scanner',
    subtitle: 'Zero-putty 3D impressions & instant smile previews',
    description:
      'Replaces uncomfortable impression trays with a fast optical wand that models teeth in crisp 3D—letting you preview Invisalign® alignment and German zirconia crowns live on screen.',
    image: CLINIC_IMAGES.scannerTech,
    alt: 'Digital intraoral scanning and precision restorative equipment at COSMO DENT Hyderabad',
  },
];

const CLINIC_METRICS = [
  { value: '15+ Years', label: 'Serving Hyderabad families', accent: false },
  { value: '7,800+', label: 'Implants, veneers & aligners', accent: true },
  { value: 'Class-B', label: 'European autoclave sterilization', accent: false },
  { value: '2 Studios', label: 'Jubilee Hills & Banjara Hills', accent: false },
];

export function AboutPage({
  onOpenBooking,
  onNavigateLocations,
  onNavigateDoctors,
}: AboutPageProps) {
  return (
    <div className="bg-[#EAF4FA] text-[#102B46]">
      {/* Page Header */}
      <section className="bg-[radial-gradient(ellipse_at_top_right,_rgba(40,120,208,0.16),_transparent_55%),linear-gradient(to_bottom,#FFFFFF,#EAF4FA)] border-b border-[#CBE0F0] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <HeroReveal delay={0}>
              <p className="text-xs font-bold text-[#2878D0] tracking-wide">
                ABOUT COSMO DENT HYDERABAD · EST. 2011
              </p>
            </HeroReveal>
            <HeroReveal delay={0.08}>
              <h1 className="text-3xl md:text-5xl font-extrabold text-[#102B46] leading-[1.1] tracking-tight text-balance">
                Specialist Indian dentistry built on precision, hygiene, and calm care
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.14}>
              <p className="text-base md:text-lg text-[#102B46]/75 leading-relaxed">
                Founded in Jubilee Hills in 2011 and expanded to Banjara Hills, COSMO DENT was created to give Hyderabad families international-grade implantology, orthodontics, and cosmetic care in a peaceful, transparent studio setting.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  onClick={() => onOpenBooking({ treatmentId: 'consultation' })}
                  className="px-6 py-3.5 rounded-xl bg-[#102B46] hover:bg-[#193F66] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(16,43,70,0.45)] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book Consultation · ₹800
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  onClick={onNavigateDoctors}
                  className="px-5 py-3.5 rounded-xl bg-white border border-[#CBE0F0] hover:border-[#2878D0] text-[#102B46] text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Meet Our 2 MDS Doctors
                </motion.button>
              </div>
            </HeroReveal>
          </div>

          <div className="lg:col-span-6">
            <HeroReveal delay={0.14} y={24}>
              <div className="group rounded-3xl bg-white p-2.5 border border-[#CBE0F0] shadow-[0_24px_60px_-24px_rgba(16,43,70,0.2)]">
                <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#EAF4FA]">
                  <img
                    src={CLINIC_IMAGES.receptionLounge}
                    alt="COSMO DENT Hyderabad calm reception and patient waiting lounge"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-3 pt-3 pb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#102B46]/75 font-medium">
                  <span>Jubilee Hills Flagship · Pearl Medical Chambers</span>
                  <span className="font-bold text-[#2878D0]">ISO 9001:2015 · DCI Compliant</span>
                </div>
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Clinical Credentials Metrics Strip */}
      <section className="py-12 bg-white border-b border-[#CBE0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {CLINIC_METRICS.map((metric, idx) => (
            <Reveal key={metric.label} delay={idx * 0.06}>
              <HoverLift lift={-3} className="h-full">
                <div className="h-full p-5 rounded-2xl bg-[#EAF4FA] border border-[#CBE0F0] hover:border-[#2878D0]/55 transition-colors">
                  <p
                    className={`text-2xl md:text-3xl font-extrabold tabular-nums ${
                      metric.accent ? 'text-[#2878D0]' : 'text-[#102B46]'
                    }`}
                  >
                    {metric.value}
                  </p>
                  <p className="text-xs font-semibold text-[#102B46]/65 mt-1">{metric.label}</p>
                </div>
              </HoverLift>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4 Care Charter Pillars */}
      <section className="py-16 md:py-22 bg-[#EAF4FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-bold text-[#2878D0] tracking-wide">OUR CLINICAL CHARTER</p>
              <h2 className="mt-2 text-2xl md:text-4xl font-extrabold text-[#102B46] tracking-tight text-balance">
                Four promises behind every appointment
              </h2>
              <p className="mt-2.5 text-sm md:text-base text-[#102B46]/75 leading-relaxed">
                Whether you visit for a routine ₹800 checkup or full-mouth guided implants, our sterilization, communication, and follow-up standards remain uncompromising.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLINICAL_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.06}>
                <HoverLift lift={-4} className="h-full">
                  <article className="h-full p-7 rounded-2xl bg-white border border-[#CBE0F0] hover:border-[#2878D0]/55 shadow-[0_12px_30px_-20px_rgba(16,43,70,0.16)] transition-colors">
                    <span className="text-xs font-extrabold text-[#2878D0] tabular-nums">
                      {pillar.number}
                    </span>
                    <h3 className="mt-2 text-lg md:text-xl font-extrabold text-[#102B46] tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#102B46]/75 leading-relaxed">
                      {pillar.description}
                    </p>
                  </article>
                </HoverLift>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Dentistry & Technology */}
      <section className="py-16 md:py-22 bg-white border-y border-[#CBE0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-bold text-[#2878D0] tracking-wide">
                MODERN DIAGNOSTICS &amp; MATERIALS
              </p>
              <h2 className="mt-2 text-2xl md:text-4xl font-extrabold text-[#102B46] tracking-tight text-balance">
                Digital precision for faster, gentler visits
              </h2>
              <p className="mt-2.5 text-sm md:text-base text-[#102B46]/75 leading-relaxed">
                We pair Swiss Nobel Biocare implants, German E-Max ceramics, and Philips Zoom whitening with in-house 3D diagnostics.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {TECHNOLOGY_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <HoverLift lift={-4} className="h-full">
                  <article className="group h-full rounded-3xl bg-[#EAF4FA]/75 border border-[#CBE0F0] hover:border-[#2878D0]/55 overflow-hidden flex flex-col transition-colors">
                    <div className="aspect-[16/10] bg-[#EAF4FA] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-6 md:p-7 space-y-2.5 flex-1">
                      <p className="text-xs font-bold text-[#2878D0]">{item.subtitle}</p>
                      <h3 className="text-xl font-extrabold text-[#102B46] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#102B46]/75 leading-relaxed">{item.description}</p>
                    </div>
                  </article>
                </HoverLift>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Navy Visit Invitation */}
      <section className="py-16 md:py-20 bg-[#102B46] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-xs font-bold text-[#6EB0F6] tracking-wide">
                  VISIT OUR HYDERABAD STUDIOS
                </p>
                <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-white tracking-tight text-balance">
                  Experience dentistry designed around your comfort
                </h2>
                <p className="mt-2.5 text-sm md:text-base text-[#EAF4FA]/85 leading-relaxed">
                  Schedule a 30-minute consultation and digital scan at Jubilee Hills Road No. 36 or Banjara Hills Road No. 12.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  onClick={() => onOpenBooking({ treatmentId: 'consultation' })}
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#EAF4FA] text-[#102B46] text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book Online
                </motion.button>
                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  href={buildWhatsAppUrl(
                    'Hello COSMO DENT Hyderabad, I would like to learn more and book a consultation.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(40,120,208,0.55)] transition-colors whitespace-nowrap"
                >
                  WhatsApp Clinic
                </motion.a>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  onClick={onNavigateLocations}
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-[#EAF4FA]/30 text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  View Locations
                </motion.button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
