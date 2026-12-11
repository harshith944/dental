import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BookingModal } from './components/BookingModal';
import { CosmoDentBrandLockup } from './components/CosmoDentLogo';
import { LUXURY_EASE } from './components/MotionPrimitives';
import { AboutPage } from './pages/AboutPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { HomePage, type PageId } from './pages/HomePage';
import { LocationsPage } from './pages/LocationsPage';
import { ServicesPage } from './pages/ServicesPage';
import {
  CLINIC_LOCATIONS,
  STORAGE_KEY,
  buildWhatsAppUrl,
  parseStoredAppointments,
  removeAppointmentById,
  type AppointmentRecord,
} from './utils/bookingLogic';

interface BookingTriggerOptions {
  tab?: 'book' | 'appointments';
  treatmentId?: string;
  specialistId?: string;
  locationId?: string;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'about', label: 'About' },
  { id: 'locations', label: 'Locations' },
];

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.95-4.3-5.1-4.5-.15-.2-1.22-1.62-1.22-3.09s.77-2.19 1.05-2.49c.28-.3.6-.38.8-.38.2 0 .4.01.58.01.19.01.44-.07.69.53.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.23.58.35.08.13.08.73-.17 1.41z" />
    </svg>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() => {
    if (typeof window === 'undefined') return [];
    return parseStoredAppointments(window.localStorage.getItem(STORAGE_KEY));
  });

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingTab, setBookingTab] = useState<'book' | 'appointments'>('book');
  const [bookingTreatmentId, setBookingTreatmentId] = useState<string>('consultation');
  const [bookingSpecialistId, setBookingSpecialistId] = useState<string>('dr-arjun');
  const [bookingLocationId, setBookingLocationId] = useState<string>('jubilee-hills');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [appointments]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleOpenBooking = (opts?: BookingTriggerOptions) => {
    setBookingTab(opts?.tab ?? 'book');
    setBookingTreatmentId(opts?.treatmentId ?? 'consultation');
    setBookingSpecialistId(opts?.specialistId ?? 'dr-arjun');
    setBookingLocationId(opts?.locationId ?? 'jubilee-hills');
    setMobileMenuOpen(false);
    setBookingModalOpen(true);
  };

  const handleAddAppointment = (record: AppointmentRecord) => {
    setAppointments((prev) => [record, ...prev]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => removeAppointmentById(prev, id));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#EAF4FA] text-[#102B46]">
        {/* CLEAN 3-ZONE STICKY HEADER WITH ANIMATED NAV INDICATOR */}
        <header className="sticky top-0 z-40 h-[74px] bg-white/95 backdrop-blur-md border-b border-[#CBE0F0] shadow-[0_6px_24px_-16px_rgba(16,43,70,0.2)]">
          <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            {/* Zone 1: Highlighted COSMO DENT Brand Lockup */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => handleNavigate('home')}
              className="text-left shrink-0 cursor-pointer"
              aria-label="COSMO DENT Hyderabad Home"
            >
              <CosmoDentBrandLockup variant="header" />
            </motion.button>

            {/* Zone 2: Desktop Single-Line Navigation with Spring Underline */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-1 lg:gap-2 h-full"
            >
              {NAV_ITEMS.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative h-full px-3.5 inline-flex items-center text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'text-[#2878D0]'
                        : 'text-[#102B46]/70 hover:text-[#102B46]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="header-nav-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-[#2878D0]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Primary CTA + Mobile Controls */}
            <div className="flex items-center gap-2.5 shrink-0">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOpenBooking({ tab: 'book' })}
                className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm font-bold shadow-[0_10px_22px_-8px_rgba(40,120,208,0.55)] transition-colors whitespace-nowrap cursor-pointer"
              >
                Book Appointment
              </motion.button>

              <button
                type="button"
                onClick={() => handleOpenBooking({ tab: 'book' })}
                className="md:hidden inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-[#2878D0] hover:bg-[#1E63B3] text-white text-xs font-bold whitespace-nowrap cursor-pointer"
              >
                Book
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="md:hidden w-10 h-10 rounded-lg border border-[#CBE0F0] bg-[#EAF4FA] text-[#102B46] flex items-center justify-center cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* ANIMATED MOBILE NAVIGATION DRAWER */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: LUXURY_EASE }}
              className="md:hidden fixed inset-x-0 top-[74px] z-30 bg-white border-b border-[#CBE0F0] shadow-xl"
            >
              <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EAF4FA] text-[#2878D0] border border-[#CBE0F0]'
                          : 'text-[#102B46]/80 hover:bg-[#EAF4FA]/70'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}

                <div className="pt-3 mt-3 border-t border-[#CBE0F0] space-y-2">
                  <button
                    type="button"
                    onClick={() => handleOpenBooking({ tab: 'appointments' })}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#EAF4FA] hover:bg-[#CBE0F0]/50 text-sm font-bold text-[#102B46] cursor-pointer"
                  >
                    <span>My Appointments</span>
                    <span className="px-2 py-0.5 rounded-md bg-[#2878D0] text-white text-xs font-extrabold tabular-nums">
                      {appointments.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenBooking({ tab: 'book' })}
                    className="w-full py-3 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm font-bold cursor-pointer"
                  >
                    Book Appointment · ₹800
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      'Hello COSMO DENT Hyderabad, I would like to book a dental appointment.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-[#102B46] hover:bg-[#173C61] text-white text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#4ADE80]" />
                    <span>WhatsApp Clinic</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ANIMATED MAIN PAGE TRANSITIONS */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
            >
              {currentPage === 'home' && (
                <HomePage onNavigate={handleNavigate} onOpenBooking={handleOpenBooking} />
              )}
              {currentPage === 'services' && <ServicesPage onOpenBooking={handleOpenBooking} />}
              {currentPage === 'doctors' && <DoctorsPage onOpenBooking={handleOpenBooking} />}
              {currentPage === 'about' && (
                <AboutPage
                  onOpenBooking={handleOpenBooking}
                  onNavigateLocations={() => handleNavigate('locations')}
                  onNavigateDoctors={() => handleNavigate('doctors')}
                />
              )}
              {currentPage === 'locations' && <LocationsPage onOpenBooking={handleOpenBooking} />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* DEEP NAVY HYDERABAD FOOTER */}
        <footer className="bg-[#102B46] text-[#EAF4FA]/85 border-t border-[#2878D0]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
              {/* Highlighted Brand Column */}
              <div className="lg:col-span-4 space-y-4">
                <CosmoDentBrandLockup variant="footer" />
                <p className="text-sm text-[#EAF4FA]/75 leading-relaxed max-w-sm">
                  Specialist Indian dental studio in Jubilee Hills &amp; Banjara Hills delivering 3D-guided implants, Invisalign® clear aligners, E-Max veneers, and painless restorative care.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleOpenBooking({ tab: 'appointments' })}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    My Appointments ({appointments.length})
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello COSMO DENT Hyderabad, I have a question regarding dental treatment.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-xs font-bold transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>

              {/* Quick Navigation */}
              <div className="lg:col-span-2 space-y-3">
                <p className="text-xs font-bold text-[#6EB0F6] tracking-wide">EXPLORE</p>
                <ul className="space-y-2 text-sm">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavigate(item.id)}
                        className="text-[#EAF4FA]/80 hover:text-white font-medium transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hyderabad Branches */}
              {CLINIC_LOCATIONS.map((loc) => (
                <div key={loc.id} className="lg:col-span-3 space-y-2.5 text-sm">
                  <p className="text-xs font-bold text-[#6EB0F6] tracking-wide">
                    {loc.shortName.toUpperCase()}
                  </p>
                  <p className="font-bold text-white">{loc.street}</p>
                  <p className="text-xs text-[#EAF4FA]/75 leading-relaxed">
                    {loc.building}, {loc.cityStatePin}
                  </p>
                  <p className="text-xs text-[#EAF4FA]/70 tabular-nums">{loc.weekdayHours}</p>
                  <p className="text-xs text-white font-bold tabular-nums">{loc.phone}</p>
                  <p className="text-xs text-[#6EB0F6] font-semibold tabular-nums">
                    WhatsApp: {loc.whatsappDisplay}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#EAF4FA]/60">
              <p>© {new Date().getFullYear()} COSMO DENT Dental Studios, Hyderabad. All rights reserved.</p>
              <p className="font-medium text-[#EAF4FA]/80">
                ISO 9001:2015 Certified · DCI Registered MDS Specialists · UPI &amp; 0% EMI Accepted
              </p>
            </div>
          </div>
        </footer>

        {/* FLOATING WHATSAPP SHORTCUT WITH TACTILE SPRING */}
        <motion.a
          href={buildWhatsAppUrl(
            'Hello COSMO DENT Hyderabad, I would like to book an appointment or inquire about INR pricing.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with COSMO DENT Hyderabad"
          title="WhatsApp COSMO DENT Hyderabad"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.35, ease: LUXURY_EASE }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.94 }}
          className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#2878D0] hover:bg-[#1E63B3] text-white border-2 border-white shadow-[0_14px_30px_-6px_rgba(16,43,70,0.45)] flex items-center justify-center"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </motion.a>

        {/* ONLINE BOOKING & APPOINTMENTS MODAL */}
        <BookingModal
          isOpen={bookingModalOpen}
          initialTab={bookingTab}
          initialTreatmentId={bookingTreatmentId}
          initialSpecialistId={bookingSpecialistId}
          initialLocationId={bookingLocationId}
          appointments={appointments}
          onClose={() => setBookingModalOpen(false)}
          onAddAppointment={handleAddAppointment}
          onCancelAppointment={handleCancelAppointment}
        />
      </div>
    </MotionConfig>
  );
}
