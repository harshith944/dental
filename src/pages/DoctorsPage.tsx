import { motion } from 'motion/react';
import { HeroReveal, HoverLift, LUXURY_EASE, Reveal } from '../components/MotionPrimitives';
import {
  PATIENT_REVIEWS,
  SPECIALISTS,
  buildWhatsAppUrl,
} from '../utils/bookingLogic';

interface DoctorsPageProps {
  onOpenBooking: (opts?: {
    specialistId?: string;
    locationId?: string;
  }) => void;
}

export function DoctorsPage({ onOpenBooking }: DoctorsPageProps) {
  return (
    <div className="bg-[#EAF4FA] text-[#102B46]">
      {/* Header */}
      <section className="py-12 md:py-16 bg-[radial-gradient(ellipse_at_top_right,_rgba(40,120,208,0.14),_transparent_55%),linear-gradient(to_bottom,#FFFFFF,#EAF4FA)] border-b border-[#CBE0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HeroReveal delay={0}>
            <p className="text-xs font-bold text-[#2878D0] tracking-wide">
              COSMO DENT HYDERABAD · OUR DOCTORS
            </p>
          </HeroReveal>
          <HeroReveal delay={0.07}>
            <h1 className="mt-2 text-3xl md:text-5xl font-extrabold text-[#102B46] tracking-tight max-w-3xl text-balance">
              Meet Our Two Founding MDS Specialists
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.14}>
            <p className="mt-3 text-base text-[#102B46]/75 max-w-2xl leading-relaxed">
              At COSMO DENT, you are always examined and treated directly by our two senior Indian MDS specialists—ensuring continuity of care, gentle precision, and trusted long-term outcomes.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Executive 2-Doctor Showcase */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {SPECIALISTS.map((doc, index) => {
            const docReviews = PATIENT_REVIEWS.filter((r) => r.doctorId === doc.id).slice(0, 2);
            return (
              <Reveal key={doc.id} delay={index * 0.08}>
                <HoverLift lift={-3}>
                  <article className="group rounded-3xl bg-white border border-[#CBE0F0] shadow-[0_24px_60px_-30px_rgba(16,43,70,0.18)] hover:border-[#2878D0]/55 transition-colors overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-4 bg-[#EAF4FA] min-h-[340px] overflow-hidden">
                      <img
                        src={doc.photo}
                        alt={`${doc.name}, ${doc.role}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="lg:col-span-8 p-6 md:p-9 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-bold text-[#2878D0] tracking-wide">{doc.role}</p>
                          <span className="text-xs font-semibold text-[#102B46]/60 tabular-nums">
                            {doc.registrationNo}
                          </span>
                        </div>

                        <h2 className="mt-1.5 text-2xl md:text-3xl font-extrabold text-[#102B46] tracking-tight">
                          {doc.name}
                        </h2>
                        <p className="text-sm font-semibold text-[#102B46]/75 mt-1">
                          {doc.degrees} · {doc.institution}
                        </p>
                        <p className="text-xs font-bold text-[#2878D0] mt-1">{doc.fellowship}</p>

                        <p className="mt-4 text-sm md:text-base text-[#102B46]/80 leading-relaxed">
                          {doc.bio}
                        </p>

                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#EAF4FA] text-xs sm:text-sm">
                          <div>
                            <p className="text-xs text-[#102B46]/60">Clinical Experience</p>
                            <p className="font-bold text-[#102B46] mt-0.5 tabular-nums">
                              {doc.yearsExperience}+ Years ({doc.casesCompleted})
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-[#102B46]/60">Consultation Schedule</p>
                            <p className="font-bold text-[#102B46] mt-0.5 tabular-nums">
                              {doc.availability}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-[#102B46]/60">Primary Clinic</p>
                            <p className="font-bold text-[#102B46] mt-0.5">{doc.locationLabel}</p>
                          </div>
                          <div>
                            <p className="text-xs text-[#102B46]/60">Languages Spoken</p>
                            <p className="font-bold text-[#102B46] mt-0.5">
                              {doc.languages.join(', ')}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#EAF4FA]">
                          <p className="text-xs font-bold text-[#102B46]/60 mb-2">Core Areas of Focus</p>
                          <p className="text-sm font-semibold text-[#102B46]">
                            {doc.specialties.join(' · ')}
                          </p>
                        </div>

                        {/* Patient Highlight Quotes for this Doctor */}
                        <div className="mt-5 pt-4 border-t border-[#EAF4FA] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {docReviews.map((rev) => (
                            <div
                              key={rev.id}
                              className="p-4 rounded-xl bg-[#EAF4FA]/75 border border-[#CBE0F0] text-xs"
                            >
                              <p className="text-[#102B46]/85 leading-relaxed">
                                &ldquo;{rev.quote}&rdquo;
                              </p>
                              <p className="mt-2 font-bold text-[#102B46]">
                                — {rev.patientName} ·{' '}
                                <span className="text-[#102B46]/65 font-medium">{rev.treatment}</span>
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <motion.button
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ duration: 0.2, ease: LUXURY_EASE }}
                          onClick={() =>
                            onOpenBooking({
                              specialistId: doc.id,
                              locationId: doc.locationId,
                            })
                          }
                          className="px-6 py-3.5 rounded-xl bg-[#102B46] hover:bg-[#193F66] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(16,43,70,0.45)] transition-colors cursor-pointer"
                        >
                          Book Appointment with {doc.shortName}
                        </motion.button>
                        <motion.a
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ duration: 0.2, ease: LUXURY_EASE }}
                          href={buildWhatsAppUrl(
                            `Hello COSMO DENT, I would like to book a consultation with ${doc.name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-3.5 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm font-bold shadow-[0_10px_22px_-10px_rgba(40,120,208,0.5)] transition-colors"
                        >
                          WhatsApp Inquiry
                        </motion.a>
                      </div>
                    </div>
                  </article>
                </HoverLift>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
