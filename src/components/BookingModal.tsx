import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LUXURY_EASE } from './MotionPrimitives';
import {
  CLINIC_LOCATIONS,
  SPECIALISTS,
  TIME_SLOTS,
  TREATMENTS,
  buildWhatsAppUrl,
  createAppointment,
  getUpcomingDates,
  isSlotAvailable,
  type AppointmentRecord,
  type BookingFormInput,
  type ValidationResult,
} from '../utils/bookingLogic';

interface BookingModalProps {
  isOpen: boolean;
  initialTab?: 'book' | 'appointments';
  initialTreatmentId?: string;
  initialSpecialistId?: string;
  initialLocationId?: string;
  appointments: AppointmentRecord[];
  onClose: () => void;
  onAddAppointment: (record: AppointmentRecord) => void;
  onCancelAppointment: (id: string) => void;
}

export function BookingModal({
  isOpen,
  initialTab = 'book',
  initialTreatmentId = 'consultation',
  initialSpecialistId = 'dr-arjun',
  initialLocationId = 'jubilee-hills',
  appointments,
  onClose,
  onAddAppointment,
  onCancelAppointment,
}: BookingModalProps) {
  const upcomingDates = useMemo(() => getUpcomingDates(6), []);
  const [activeTab, setActiveTab] = useState<'book' | 'appointments'>(initialTab);
  const [confirmedRecord, setConfirmedRecord] = useState<AppointmentRecord | null>(null);
  const [errors, setErrors] = useState<ValidationResult['errors']>({});

  const [form, setForm] = useState<BookingFormInput>({
    locationId: initialLocationId,
    treatmentId: initialTreatmentId,
    specialistId: initialSpecialistId,
    dateIso: upcomingDates[0]?.iso ?? '',
    timeSlot: TIME_SLOTS[1],
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    notes: '',
  });

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setConfirmedRecord(null);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      locationId: initialLocationId || prev.locationId,
      treatmentId: initialTreatmentId || prev.treatmentId,
      specialistId: initialSpecialistId || prev.specialistId,
      dateIso: prev.dateIso || upcomingDates[0]?.iso || '',
    }));
  }, [isOpen, initialTab, initialTreatmentId, initialSpecialistId, initialLocationId, upcomingDates]);

  useEffect(() => {
    if (!isOpen || confirmedRecord) return;
    if (isSlotAvailable(appointments, form.specialistId, form.dateIso, form.timeSlot)) return;
    const nextFreeSlot =
      TIME_SLOTS.find((slot) =>
        isSlotAvailable(appointments, form.specialistId, form.dateIso, slot)
      ) ?? '';
    if (nextFreeSlot !== form.timeSlot) {
      setForm((prev) => ({ ...prev, timeSlot: nextFreeSlot }));
    }
  }, [isOpen, confirmedRecord, appointments, form.specialistId, form.dateIso, form.timeSlot]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const selectedLocation =
    CLINIC_LOCATIONS.find((loc) => loc.id === form.locationId) ?? CLINIC_LOCATIONS[0];
  const selectedTreatment =
    TREATMENTS.find((t) => t.id === form.treatmentId) ?? TREATMENTS[0];
  const selectedSpecialist =
    SPECIALISTS.find((s) => s.id === form.specialistId) ?? SPECIALISTS[0];
  const selectedDate =
    upcomingDates.find((d) => d.iso === form.dateIso) ?? upcomingDates[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = createAppointment(form, appointments);
    if (result.errors) {
      setErrors(result.errors);
      return;
    }
    if (result.record) {
      onAddAppointment(result.record);
      setConfirmedRecord(result.record);
      setErrors({});
      setForm((prev) => ({
        ...prev,
        patientName: '',
        patientEmail: '',
        patientPhone: '',
        notes: '',
      }));
    }
  };

  const getTreatmentLabel = (id: string) =>
    TREATMENTS.find((t) => t.id === id)?.displayLabel ?? id;

  const getSpecialistName = (id: string) =>
    SPECIALISTS.find((s) => s.id === id)?.name ?? id;

  const getLocationShortName = (id: string) =>
    CLINIC_LOCATIONS.find((l) => l.id === id)?.shortName ?? id;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-0 bg-[#102B46]/65 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden rounded-3xl bg-white border border-[#CBE0F0] shadow-[0_32px_80px_-20px_rgba(16,43,70,0.42)] text-[#102B46]"
          >
            {/* Pinned Header + Mode Tabs */}
            <div className="shrink-0 bg-[#EAF4FA] border-b border-[#CBE0F0]">
              <div className="flex items-center justify-between gap-4 px-5 md:px-7 py-5">
                <div>
                  <p className="text-xs font-bold text-[#2878D0] tracking-wide">
                    COSMO DENT HYDERABAD · Online Booking
                  </p>
                  <h2
                    id="booking-modal-title"
                    className="text-xl md:text-2xl font-extrabold text-[#102B46] tracking-tight mt-0.5"
                  >
                    Book Your Consultation
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close appointment portal"
                  className="w-10 h-10 rounded-full border border-[#CBE0F0] bg-white hover:border-[#2878D0] text-[#102B46] hover:text-[#2878D0] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="px-5 md:px-7 pb-4">
                <div
                  className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#CBE0F0]/55"
                  role="tablist"
                  aria-label="Appointment portal sections"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'book'}
                    onClick={() => {
                      setActiveTab('book');
                      setConfirmedRecord(null);
                    }}
                    className={`relative py-2.5 px-4 rounded-lg text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === 'book'
                        ? 'text-white'
                        : 'text-[#102B46]/75 hover:text-[#102B46]'
                    }`}
                  >
                    {activeTab === 'book' && (
                      <motion.span
                        layoutId="modal-mode-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-[#102B46] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">Book Appointment</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'appointments'}
                    onClick={() => setActiveTab('appointments')}
                    className={`relative py-2.5 px-4 rounded-lg text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === 'appointments'
                        ? 'text-white'
                        : 'text-[#102B46]/75 hover:text-[#102B46]'
                    }`}
                  >
                    {activeTab === 'appointments' && (
                      <motion.span
                        layoutId="modal-mode-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-[#102B46] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">My Appointments ({appointments.length})</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 md:px-7 py-5">
              {activeTab === 'book' ? (
                confirmedRecord ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    className="py-4 text-center space-y-6"
                    data-testid="booking-confirmation"
                  >
                    <div className="mx-auto w-14 h-14 rounded-2xl bg-[#EAF4FA] border border-[#2878D0] flex items-center justify-center">
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-[#2878D0]"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 13l4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="2.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-[#2878D0]">
                        Booking Reference · <span className="tabular-nums">{confirmedRecord.referenceCode}</span>
                      </p>
                      <h3 className="mt-1 text-2xl font-extrabold text-[#102B46]">
                        Appointment Confirmed
                      </h3>
                      <p className="mt-2 text-sm text-[#102B46]/75 max-w-md mx-auto">
                        Your visit is reserved at COSMO DENT Hyderabad. You can also send your confirmation code directly to our front desk on WhatsApp.
                      </p>
                    </div>

                    <div className="text-left rounded-2xl bg-[#EAF4FA] border border-[#CBE0F0] p-4 md:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
                      <div>
                        <p className="text-xs text-[#102B46]/60">Hyderabad Clinic</p>
                        <p className="font-bold text-[#102B46]">
                          {getLocationShortName(confirmedRecord.locationId)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#102B46]/60">Treatment</p>
                        <p className="font-bold text-[#102B46]">
                          {getTreatmentLabel(confirmedRecord.treatmentId)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#102B46]/60">Doctor</p>
                        <p className="font-bold text-[#102B46]">
                          {getSpecialistName(confirmedRecord.specialistId)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#102B46]/60">Date &amp; Time</p>
                        <p className="font-bold text-[#2878D0] tabular-nums">
                          {confirmedRecord.dateIso} · {confirmedRecord.timeSlot}
                        </p>
                      </div>
                      <div className="sm:col-span-2 pt-2 border-t border-[#CBE0F0]">
                        <p className="text-xs text-[#102B46]/60">Patient</p>
                        <p className="font-bold text-[#102B46]">
                          {confirmedRecord.patientName} · {confirmedRecord.patientPhone}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveTab('appointments')}
                        className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm font-bold transition-colors cursor-pointer"
                      >
                        View My Appointments
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello COSMO DENT, I just booked appointment ${confirmedRecord.referenceCode} for ${getTreatmentLabel(confirmedRecord.treatmentId)} with ${getSpecialistName(confirmedRecord.specialistId)} on ${confirmedRecord.dateIso} at ${confirmedRecord.timeSlot} (${getLocationShortName(confirmedRecord.locationId)}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#102B46] hover:bg-[#173C61] text-white text-sm font-bold transition-colors text-center"
                      >
                        Share on WhatsApp
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Step 1: Clinic Location */}
                    <fieldset>
                      <legend className="text-xs font-bold text-[#102B46]/65 mb-2.5">
                        01. Select Hyderabad Branch
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {CLINIC_LOCATIONS.map((loc) => {
                          const active = form.locationId === loc.id;
                          return (
                            <button
                              key={loc.id}
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({ ...prev, locationId: loc.id }))
                              }
                              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#EAF4FA] border-[#2878D0] ring-1 ring-[#2878D0]'
                                  : 'bg-white border-[#CBE0F0] hover:border-[#2878D0]'
                              }`}
                            >
                              <p className="font-extrabold text-sm text-[#102B46]">{loc.shortName}</p>
                              <p className="text-xs text-[#102B46]/70 mt-0.5">{loc.area}</p>
                              <p className="text-xs text-[#2878D0] font-semibold mt-1.5 tabular-nums">
                                {loc.phone}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* Step 2: Treatment & Indian Specialist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="booking-service"
                          className="block text-xs font-bold text-[#102B46]/65 mb-1.5"
                        >
                          02. Dental Treatment (INR)
                        </label>
                        <select
                          id="booking-service"
                          value={form.treatmentId}
                          onChange={(e) => {
                            const nextId = e.target.value;
                            const matched = TREATMENTS.find((t) => t.id === nextId);
                            setForm((prev) => ({
                              ...prev,
                              treatmentId: nextId,
                              specialistId: matched?.recommendedDoctorId ?? prev.specialistId,
                            }));
                            setErrors((prev) => ({ ...prev, treatmentId: undefined }));
                          }}
                          className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBE0F0] focus:border-[#2878D0] text-sm text-[#102B46] font-semibold"
                        >
                          {TREATMENTS.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.displayLabel} ({t.priceInr})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-doctor"
                          className="block text-xs font-bold text-[#102B46]/65 mb-1.5"
                        >
                          03. Preferred Specialist
                        </label>
                        <select
                          id="booking-doctor"
                          value={form.specialistId}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, specialistId: e.target.value }));
                            setErrors((prev) => ({ ...prev, specialistId: undefined, slot: undefined }));
                          }}
                          className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBE0F0] focus:border-[#2878D0] text-sm text-[#102B46] font-semibold"
                        >
                          {SPECIALISTS.map((doc) => (
                            <option key={doc.id} value={doc.id}>
                              {doc.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Step 3: Date & Time */}
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-[#102B46]/65">
                        04. Choose Date &amp; Preferred Slot
                      </p>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {upcomingDates.map((d) => {
                          const active = form.dateIso === d.iso;
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              onClick={() => {
                                setForm((prev) => ({ ...prev, dateIso: d.iso }));
                                setErrors((prev) => ({ ...prev, dateIso: undefined, slot: undefined }));
                              }}
                              className={`py-2.5 px-2 rounded-xl border text-center transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#2878D0] text-white border-[#2878D0] font-bold shadow-sm'
                                  : 'bg-white border-[#CBE0F0] text-[#102B46] hover:border-[#2878D0]'
                              }`}
                            >
                              <span className="block text-[11px] opacity-85">{d.weekday}</span>
                              <span className="block text-lg font-extrabold leading-tight tabular-nums">
                                {d.dayNum}
                              </span>
                              <span className="block text-[11px] opacity-85">{d.month}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {TIME_SLOTS.map((slot) => {
                          const available = isSlotAvailable(
                            appointments,
                            form.specialistId,
                            form.dateIso,
                            slot
                          );
                          const active = form.timeSlot === slot && available;
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={!available}
                              onClick={() => {
                                setForm((prev) => ({ ...prev, timeSlot: slot }));
                                setErrors((prev) => ({ ...prev, timeSlot: undefined, slot: undefined }));
                              }}
                              className={`py-2.5 px-3 rounded-xl border text-sm font-bold tabular-nums transition-all ${
                                !available
                                  ? 'bg-slate-100 border-slate-200 text-slate-400 line-through cursor-not-allowed'
                                  : active
                                  ? 'bg-[#2878D0] text-white border-[#2878D0] cursor-pointer'
                                  : 'bg-white border-[#CBE0F0] text-[#102B46] hover:border-[#2878D0] cursor-pointer'
                              }`}
                            >
                              {available ? slot : `${slot} (Booked)`}
                            </button>
                          );
                        })}
                      </div>
                      {(errors.timeSlot || errors.slot) && (
                        <p className="text-xs text-rose-700 font-semibold" role="alert">
                          {errors.slot || errors.timeSlot}
                        </p>
                      )}
                    </div>

                    {/* Step 4: Patient Details */}
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-[#102B46]/65">
                        05. Patient Contact Information
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="booking-name"
                            className="block text-xs font-semibold text-[#102B46]/80 mb-1"
                          >
                            Full Name
                          </label>
                          <input
                            id="booking-name"
                            type="text"
                            required
                            placeholder="e.g., Karthikeya Naidu"
                            value={form.patientName}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, patientName: e.target.value }));
                              setErrors((prev) => ({ ...prev, patientName: undefined }));
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBE0F0] focus:border-[#2878D0] text-sm text-[#102B46] placeholder:text-[#102B46]/40"
                          />
                          {errors.patientName && (
                            <p className="mt-1 text-xs text-rose-700 font-semibold" role="alert">
                              {errors.patientName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="booking-email"
                            className="block text-xs font-semibold text-[#102B46]/80 mb-1"
                          >
                            Email Address
                          </label>
                          <input
                            id="booking-email"
                            type="email"
                            required
                            placeholder="name@example.in"
                            value={form.patientEmail}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, patientEmail: e.target.value }));
                              setErrors((prev) => ({ ...prev, patientEmail: undefined }));
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBE0F0] focus:border-[#2878D0] text-sm text-[#102B46] placeholder:text-[#102B46]/40"
                          />
                          {errors.patientEmail && (
                            <p className="mt-1 text-xs text-rose-700 font-semibold" role="alert">
                              {errors.patientEmail}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="booking-phone"
                            className="block text-xs font-semibold text-[#102B46]/80 mb-1"
                          >
                            Mobile / WhatsApp Number
                          </label>
                          <input
                            id="booking-phone"
                            type="tel"
                            required
                            placeholder="+91 98490 12345"
                            value={form.patientPhone}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, patientPhone: e.target.value }));
                              setErrors((prev) => ({ ...prev, patientPhone: undefined }));
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBE0F0] focus:border-[#2878D0] text-sm text-[#102B46] placeholder:text-[#102B46]/40"
                          />
                          {errors.patientPhone && (
                            <p className="mt-1 text-xs text-rose-700 font-semibold" role="alert">
                              {errors.patientPhone}
                            </p>
                          )}
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="booking-notes"
                            className="block text-xs font-semibold text-[#102B46]/80 mb-1"
                          >
                            Clinical Notes or Questions (Optional)
                          </label>
                          <textarea
                            id="booking-notes"
                            rows={2}
                            placeholder="Share symptoms, EMI inquiry, or preferred language..."
                            value={form.notes}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, notes: e.target.value }))
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBE0F0] focus:border-[#2878D0] text-sm text-[#102B46] placeholder:text-[#102B46]/40 resize-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Sticky Summary & Submit Footer */}
                    <div className="sticky -bottom-5 -mx-5 md:-mx-7 px-5 md:px-7 py-4 bg-white/95 backdrop-blur-md border-t border-[#CBE0F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-xs text-[#102B46]/75">
                        <p className="font-bold text-[#102B46]">
                          {selectedTreatment.displayLabel} ({selectedTreatment.priceInr})
                        </p>
                        <p className="text-[#2878D0] font-semibold tabular-nums mt-0.5">
                          {selectedSpecialist.shortName} · {selectedLocation.shortName} · {selectedDate?.fullLabel} · {form.timeSlot}
                        </p>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="px-6 py-3 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(40,120,208,0.5)] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Confirm Appointment
                      </motion.button>
                    </div>
                  </form>
                )
              ) : (
                <div className="space-y-4" data-testid="appointments-list">
                  {appointments.length === 0 ? (
                    <div className="py-12 text-center space-y-4 rounded-2xl bg-[#EAF4FA] border border-[#CBE0F0] px-6">
                      <p className="text-lg font-extrabold text-[#102B46]">No Upcoming Visits Yet</p>
                      <p className="text-sm text-[#102B46]/75 max-w-sm mx-auto">
                        Book a consultation with Dr. Arjun Reddy or Dr. Ananya Rao online, or message our Hyderabad desk on WhatsApp.
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveTab('book')}
                        className="px-6 py-3 rounded-xl bg-[#2878D0] hover:bg-[#1E63B3] text-white text-sm font-bold transition-colors cursor-pointer"
                      >
                        Schedule Your Visit
                      </button>
                    </div>
                  ) : (
                    <AnimatePresence mode="popLayout">
                      {appointments.map((appt) => (
                        <motion.div
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          key={appt.id}
                          className="p-4 md:p-5 rounded-2xl bg-[#EAF4FA] border border-[#CBE0F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs text-[#102B46]/65">
                              <span className="font-bold text-[#102B46] tabular-nums">
                                {appt.referenceCode}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#2878D0] font-bold">{appt.status}</span>
                              <span aria-hidden="true">·</span>
                              <span>{getLocationShortName(appt.locationId)}</span>
                            </div>
                            <h3 className="text-base font-extrabold text-[#102B46]">
                              {getTreatmentLabel(appt.treatmentId)}
                            </h3>
                            <p className="text-xs text-[#102B46]/80">
                              {getSpecialistName(appt.specialistId)} ·{' '}
                              <span className="text-[#2878D0] tabular-nums font-bold">
                                {appt.dateIso} at {appt.timeSlot}
                              </span>
                            </p>
                            <p className="text-xs text-[#102B46]/65">
                              {appt.patientName} · {appt.patientPhone}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onCancelAppointment(appt.id)}
                            aria-label={`Cancel appointment ${appt.referenceCode}`}
                            className="self-start sm:self-center px-4 py-2 rounded-xl border border-rose-200 bg-white text-rose-700 hover:bg-rose-50 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Cancel Visit
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
