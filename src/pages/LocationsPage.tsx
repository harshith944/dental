import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HeroReveal, HoverLift, LUXURY_EASE, Reveal } from '../components/MotionPrimitives';
import {
  CLINIC_LOCATIONS,
  ClinicLocation,
  ContactValidationResult,
  buildWhatsAppUrl,
  validateContactInquiry,
} from '../utils/bookingLogic';

interface LocationsPageProps {
  onOpenBooking: (opts?: {
    tab?: 'book' | 'appointments';
    treatmentId?: string;
    specialistId?: string;
    locationId?: string;
  }) => void;
}

function ClinicNeighborhoodMap({ location }: { location: ClinicLocation }) {
  const isJubilee = location.id === 'jubilee-hills';

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#CBE0F0] bg-[#EAF4FA] aspect-[16/10] w-full shadow-xs">
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full block"
        role="img"
        aria-label={`Neighborhood street map for ${location.name}`}
      >
        <rect width="640" height="400" fill="#EAF4FA" />

        {/* Subtle Urban Blocks */}
        <g fill="#D8EAF7" stroke="#CBE0F0" strokeWidth="1">
          <rect x="24" y="24" width="128" height="72" rx="8" />
          <rect x="180" y="24" width="144" height="72" rx="8" />
          <rect x="352" y="24" width="136" height="72" rx="8" />
          <rect x="514" y="24" width="102" height="72" rx="8" />

          <rect x="24" y="128" width="128" height="94" rx="8" />
          <rect x="180" y="128" width="144" height="94" rx="8" />
          <rect x="352" y="128" width="136" height="94" rx="8" />
          <rect x="514" y="128" width="102" height="94" rx="8" />

          <rect x="24" y="254" width="128" height="114" rx="8" />
          <rect x="180" y="254" width="144" height="114" rx="8" />
          <rect x="352" y="254" width="136" height="114" rx="8" />
          <rect x="514" y="254" width="102" height="114" rx="8" />
        </g>

        {/* Landmark Accent Block */}
        {isJubilee ? (
          <g>
            <rect x="514" y="24" width="102" height="72" rx="8" fill="#CBE0F0" stroke="#2878D0" />
            <text x="565" y="56" textAnchor="middle" fill="#102B46" fontSize="10" fontWeight="700">
              KBR PARK
            </text>
            <text x="565" y="71" textAnchor="middle" fill="#102B46" fontSize="9">
              5 min drive
            </text>
          </g>
        ) : (
          <g>
            <rect x="24" y="254" width="128" height="114" rx="8" fill="#CBE0F0" stroke="#2878D0" />
            <text x="88" y="306" textAnchor="middle" fill="#102B46" fontSize="10" fontWeight="700">
              VIRINCHI CIRCLE
            </text>
            <text x="88" y="322" textAnchor="middle" fill="#102B46" fontSize="9">
              Road No. 12 Link
            </text>
          </g>
        )}

        {/* Primary Roads */}
        <g stroke="#FFFFFF" strokeWidth="18" strokeLinecap="square">
          <line x1="0" y1="112" x2="640" y2="112" />
          <line x1="0" y1="238" x2="640" y2="238" />
          <line x1="166" y1="0" x2="166" y2="400" />
          <line x1="338" y1="0" x2="338" y2="400" />
          <line x1="500" y1="0" x2="500" y2="400" />
        </g>

        {/* Highlighted Main Arterial */}
        <line
          x1="0"
          y1="238"
          x2="640"
          y2="238"
          stroke="#CBE0F0"
          strokeWidth="6"
          strokeDasharray="10 8"
        />

        {/* Road Labels */}
        <g fill="#102B46" fontSize="10.5" fontWeight="700" fontFamily="Manrope, sans-serif">
          <text x="36" y="116" opacity="0.72">
            {isJubilee ? 'JUBILEE HILLS ROAD NO. 45' : 'BANJARA HILLS ROAD NO. 1'}
          </text>
          <text x="36" y="242">
            {isJubilee ? 'JUBILEE HILLS ROAD NO. 36' : 'BANJARA HILLS ROAD NO. 12'}
          </text>
          <text
            x="170"
            y="296"
            transform="rotate(-90 170 296)"
            textAnchor="middle"
            fontSize="9.5"
            opacity="0.72"
          >
            {isJubilee ? 'CHECK POST JN' : 'CARE HOSP RD'}
          </text>
          <text
            x="504"
            y="296"
            transform="rotate(-90 504 296)"
            textAnchor="middle"
            fontSize="9.5"
            opacity="0.72"
          >
            {isJubilee ? 'FILM NAGAR RD' : 'PANJAGUTTA RD'}
          </text>
        </g>

        {/* Metro / Transit Badge */}
        <g transform={isJubilee ? 'translate(122, 198)' : 'translate(454, 150)'}>
          <rect x="0" y="0" width="138" height="28" rx="8" fill="#102B46" />
          <circle cx="14" cy="14" r="5" fill="#6EB0F6" />
          <text x="26" y="18" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
            {isJubilee ? 'Check Post Metro' : 'Care Hospital (4m)'}
          </text>
        </g>

        {/* Parking Marker */}
        <g transform={isJubilee ? 'translate(372, 286)' : 'translate(362, 286)'}>
          <rect x="0" y="0" width="108" height="24" rx="6" fill="#FFFFFF" stroke="#2878D0" />
          <text x="54" y="15.5" textAnchor="middle" fill="#102B46" fontSize="9.5" fontWeight="700">
            {isJubilee ? 'P · Valet Parking' : 'P · Arcade Parking'}
          </text>
        </g>

        {/* Clinic Pin with subtle animated pulse ring */}
        <g transform="translate(338, 174)">
          <motion.circle
            cx="0"
            cy="0"
            r="26"
            fill="#2878D0"
            animate={{ scale: [1, 1.35, 1], opacity: [0.28, 0.06, 0.28] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '0px 0px' }}
          />
          <circle cx="0" cy="0" r="14" fill="#2878D0" stroke="#FFFFFF" strokeWidth="3.5" />
          <circle cx="0" cy="0" r="4.5" fill="#102B46" />
          <g transform="translate(-88, -56)">
            <rect
              x="0"
              y="0"
              width="176"
              height="36"
              rx="10"
              fill="#102B46"
              stroke="#2878D0"
              strokeWidth="1.4"
            />
            <text
              x="88"
              y="15"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="800"
            >
              COSMO DENT
            </text>
            <text
              x="88"
              y="28"
              textAnchor="middle"
              fill="#6EB0F6"
              fontSize="9"
              fontWeight="600"
            >
              {location.area}
            </text>
          </g>
        </g>
      </svg>

      {/* Bottom Coordinates Overlay */}
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-xs border border-[#CBE0F0] text-xs">
        <span className="font-bold text-[#102B46]">{location.shortName}, Hyderabad</span>
        <span className="text-[#102B46]/65 font-semibold tabular-nums">{location.coordinatesLabel}</span>
      </div>
    </div>
  );
}

export function LocationsPage({ onOpenBooking }: LocationsPageProps) {
  const [selectedLocId, setSelectedLocId] = useState<string>(CLINIC_LOCATIONS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryLocationId, setInquiryLocationId] = useState<string>(CLINIC_LOCATIONS[0].id);
  const [message, setMessage] = useState('');
  const [formErrors, setFormErrors] = useState<ContactValidationResult['errors']>({});
  const [submittedReceipt, setSubmittedReceipt] = useState<string | null>(null);

  const activeLocation =
    CLINIC_LOCATIONS.find((loc) => loc.id === selectedLocId) ?? CLINIC_LOCATIONS[0];

  const handleCopyAddress = (loc: ClinicLocation) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(loc.fullAddress).catch(() => {});
    }
    setCopiedId(loc.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === loc.id ? null : prev));
    }, 2400);
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateContactInquiry({
      name,
      email,
      phone,
      locationId: inquiryLocationId,
      message,
    });
    if (!result.valid) {
      setFormErrors(result.errors);
      setSubmittedReceipt(null);
      return;
    }

    const targetBranch =
      CLINIC_LOCATIONS.find((l) => l.id === inquiryLocationId)?.shortName ?? 'Jubilee Hills';
    setFormErrors({});
    setSubmittedReceipt(
      `Thank you, ${name.trim()}. Our ${targetBranch} patient desk has received your message and will call or WhatsApp you within 2 working hours.`
    );
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="bg-[#EAF4FA] text-[#102B46]">
      {/* Page Header */}
      <section className="bg-[radial-gradient(ellipse_at_top_right,_rgba(40,120,208,0.16),_transparent_55%),linear-gradient(to_bottom,#FFFFFF,#EAF4FA)] border-b border-[#CBE0F0] py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <HeroReveal delay={0}>
              <p className="text-xs font-bold text-[#2878D0] tracking-wide">
                HYDERABAD CLINIC LOCATIONS &amp; CONTACT
              </p>
            </HeroReveal>
            <HeroReveal delay={0.07}>
              <h1 className="mt-2 text-3xl md:text-5xl font-extrabold text-[#102B46] tracking-tight text-balance">
                Visit COSMO DENT in Jubilee Hills or Banjara Hills
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.14}>
              <p className="mt-3 text-base md:text-lg text-[#102B46]/75 leading-relaxed">
                Two serene, easy-to-reach specialist dental studios in Hyderabad with dedicated patient parking, metro connectivity, and direct WhatsApp reception support.
              </p>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Interactive Branch Explorer + Neighborhood Map */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Spring-Animated Branch Switcher Tabs */}
          <div
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white border border-[#CBE0F0] shadow-xs mb-8"
            role="tablist"
            aria-label="Select Hyderabad clinic location"
          >
            {CLINIC_LOCATIONS.map((loc) => {
              const active = loc.id === activeLocation.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedLocId(loc.id);
                    setInquiryLocationId(loc.id);
                  }}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    active ? 'text-white' : 'text-[#102B46]/75 hover:text-[#102B46]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="location-branch-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#102B46] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{loc.shortName}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeLocation.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Selected Branch Map & Landmarks */}
              <div className="lg:col-span-6 space-y-4">
                <ClinicNeighborhoodMap location={activeLocation} />
                <div className="p-5 rounded-2xl bg-white border border-[#CBE0F0]">
                  <p className="text-xs font-bold text-[#2878D0]">NEARBY LANDMARKS</p>
                  <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#102B46]/85">
                    {activeLocation.landmarks.map((lm) => (
                      <li key={lm} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2878D0] shrink-0" />
                        <span>{lm}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Selected Branch Full Details Card */}
              <div className="lg:col-span-6 p-6 md:p-8 rounded-3xl bg-white border border-[#CBE0F0] shadow-[0_20px_50px_-28px_rgba(16,43,70,0.18)] space-y-6">
                <div>
                  <p className="text-xs font-bold text-[#2878D0]">{activeLocation.area}</p>
                  <h2 className="mt-1 text-2xl md:text-3xl font-extrabold text-[#102B46] tracking-tight">
                    {activeLocation.name}
                  </h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="p-4 rounded-2xl bg-[#EAF4FA]/75 border border-[#CBE0F0]">
                    <p className="text-xs font-bold text-[#102B46]/60">CLINIC ADDRESS</p>
                    <p className="mt-1 font-bold text-[#102B46]">{activeLocation.street}</p>
                    <p className="text-[#102B46]/80">{activeLocation.building}</p>
                    <p className="text-[#102B46]/80">{activeLocation.cityStatePin}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#EAF4FA]/75 border border-[#CBE0F0]">
                      <p className="text-xs font-bold text-[#102B46]/60">PHONE &amp; WHATSAPP</p>
                      <p className="mt-1 font-bold text-[#102B46] tabular-nums">
                        {activeLocation.phone}
                      </p>
                      <p className="text-xs text-[#2878D0] font-semibold mt-0.5 tabular-nums">
                        WhatsApp: {activeLocation.whatsappDisplay}
                      </p>
                      <p className="text-xs text-[#102B46]/65 mt-1">{activeLocation.email}</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#EAF4FA]/75 border border-[#CBE0F0]">
                      <p className="text-xs font-bold text-[#102B46]/60">CLINIC HOURS</p>
                      <p className="mt-1 font-bold text-[#102B46] tabular-nums">
                        {activeLocation.weekdayHours}
                      </p>
                      <p className="text-xs text-[#102B46]/75 mt-1 tabular-nums">
                        {activeLocation.sundayHours}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1 text-xs sm:text-sm text-[#102B46]/80">
                    <p>
                      <span className="font-bold text-[#102B46]">Metro &amp; Transit:</span>{' '}
                      {activeLocation.metroAccess}
                    </p>
                    <p>
                      <span className="font-bold text-[#102B46]">Parking:</span>{' '}
                      {activeLocation.parking}
                    </p>
                    <p>
                      <span className="font-bold text-[#102B46]">Accessibility:</span>{' '}
                      {activeLocation.accessibility}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: LUXURY_EASE }}
                    onClick={() =>
                      onOpenBooking({
                        locationId: activeLocation.id,
                        treatmentId: 'consultation',
                      })
                    }
                    className="px-6 py-3.5 rounded-xl bg-[#102B46] hover:bg-[#193F66] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(16,43,70,0.45)] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Book at {activeLocation.shortName}
                  </motion.button>

                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: LUXURY_EASE }}
                    href={buildWhatsAppUrl(
                      `Hello COSMO DENT ${activeLocation.shortName}, I would like to book an appointment or ask for directions.`,
                      activeLocation.whatsappDigits
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm font-bold shadow-[0_10px_22px_-10px_rgba(40,120,208,0.5)] transition-colors whitespace-nowrap"
                  >
                    WhatsApp Branch
                  </motion.a>

                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: LUXURY_EASE }}
                    onClick={() => handleCopyAddress(activeLocation)}
                    className="px-4 py-3.5 rounded-xl bg-[#EAF4FA] border border-[#CBE0F0] hover:border-[#2878D0] text-[#102B46] text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedId === activeLocation.id ? 'Address Copied ✓' : 'Copy Address'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Side-by-Side Directory of Both Branches */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLINIC_LOCATIONS.map((loc, idx) => (
              <Reveal key={loc.id} delay={idx * 0.07}>
                <HoverLift lift={-3} className="h-full">
                  <article className="h-full p-6 rounded-2xl bg-white border border-[#CBE0F0] hover:border-[#2878D0]/55 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-[#2878D0]">{loc.shortName}</p>
                      <h3 className="text-base font-extrabold text-[#102B46] mt-0.5">{loc.street}</h3>
                      <p className="text-xs text-[#102B46]/75 mt-0.5">
                        {loc.building}, {loc.cityStatePin}
                      </p>
                      <p className="text-xs text-[#102B46]/65 mt-1 tabular-nums">
                        {loc.phone} · {loc.weekdayHours}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedLocId(loc.id);
                        setInquiryLocationId(loc.id);
                      }}
                      className={`self-start sm:self-center px-4 py-2.5 rounded-xl border text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        selectedLocId === loc.id
                          ? 'bg-[#102B46] border-[#102B46] text-white'
                          : 'bg-[#EAF4FA] border-[#CBE0F0] hover:border-[#2878D0] text-[#102B46]'
                      }`}
                    >
                      {selectedLocId === loc.id ? 'Viewing on Map' : 'View on Map'}
                    </button>
                  </article>
                </HoverLift>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Reception Inquiry Form */}
      <section className="py-14 md:py-20 bg-white border-t border-[#CBE0F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-bold text-[#2878D0] tracking-wide">DIRECT PATIENT DESK</p>
              <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-[#102B46] tracking-tight">
                Send a message to our Hyderabad reception
              </h2>
              <p className="mt-2 text-sm md:text-base text-[#102B46]/75">
                Ask about INR treatment plans, 0% No-Cost EMI options, corporate mediclaim receipts, or second opinions.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form
              onSubmit={handleInquirySubmit}
              noValidate
              className="p-6 md:p-8 rounded-3xl bg-[#EAF4FA]/75 border border-[#CBE0F0] space-y-5"
            >
              <AnimatePresence>
                {submittedReceipt && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: LUXURY_EASE }}
                    role="status"
                    className="p-4 rounded-xl bg-white border border-[#2878D0] text-[#102B46] text-sm font-semibold shadow-xs"
                  >
                    {submittedReceipt}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-[#102B46]/80 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Srinivas Reddy"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBE0F0] text-sm text-[#102B46] focus:border-[#2878D0] focus:outline-none transition-colors"
                  />
                  {formErrors.name && (
                    <p className="text-xs text-rose-700 mt-1">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold text-[#102B46]/80 mb-1.5"
                  >
                    Indian Mobile Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98490 00000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBE0F0] text-sm text-[#102B46] focus:border-[#2878D0] focus:outline-none transition-colors"
                  />
                  {formErrors.phone && (
                    <p className="text-xs text-rose-700 mt-1">{formErrors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold text-[#102B46]/80 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="srinivas@example.in"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBE0F0] text-sm text-[#102B46] focus:border-[#2878D0] focus:outline-none transition-colors"
                  />
                  {formErrors.email && (
                    <p className="text-xs text-rose-700 mt-1">{formErrors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-branch"
                    className="block text-xs font-bold text-[#102B46]/80 mb-1.5"
                  >
                    Preferred Hyderabad Branch
                  </label>
                  <select
                    id="contact-branch"
                    value={inquiryLocationId}
                    onChange={(e) => setInquiryLocationId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBE0F0] text-sm text-[#102B46] focus:border-[#2878D0] focus:outline-none transition-colors"
                  >
                    {CLINIC_LOCATIONS.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.shortName} — {loc.area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-[#102B46]/80 mb-1.5"
                >
                  How can our doctors help?
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your dental concern, preferred timing, or question about implants, aligners, or veneers..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBE0F0] text-sm text-[#102B46] focus:border-[#2878D0] focus:outline-none resize-none transition-colors"
                />
                {formErrors.message && (
                  <p className="text-xs text-rose-700 mt-1">{formErrors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#102B46]/70">
                  Urgent toothache? Call or WhatsApp{' '}
                  <span className="font-bold text-[#102B46] tabular-nums">
                    {CLINIC_LOCATIONS[0].whatsappDisplay}
                  </span>
                </p>
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="px-7 py-3.5 rounded-xl bg-[#102B46] hover:bg-[#193F66] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(16,43,70,0.4)] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Send Inquiry
                </motion.button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
