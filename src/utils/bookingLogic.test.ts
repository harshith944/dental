import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLINIC_LOCATIONS,
  PATIENT_REVIEWS,
  SPECIALISTS,
  TREATMENTS,
  buildWhatsAppUrl,
  createAppointment,
  filterReviewsByDoctor,
  filterTreatmentsByCategory,
  getUpcomingDates,
  isSlotAvailable,
  parseStoredAppointments,
  removeAppointmentById,
  validateBookingInput,
  validateContactInquiry,
  type BookingFormInput,
} from './bookingLogic';

test('Hyderabad clinic data has exactly 2 Indian doctors, 2 Hyderabad branches, INR pricing, and 6 reviews', () => {
  assert.equal(SPECIALISTS.length, 2);
  assert.equal(CLINIC_LOCATIONS.length, 2);
  assert.ok(CLINIC_LOCATIONS.every((l) => l.fullAddress.includes('Hyderabad')));
  assert.ok(TREATMENTS.every((t) => t.priceInr.startsWith('₹')));
  assert.ok(PATIENT_REVIEWS.length >= 6);
});

test('category and doctor review filters work accurately', () => {
  const cosmetic = filterTreatmentsByCategory(TREATMENTS, 'cosmetic');
  assert.ok(cosmetic.length >= 2);
  assert.ok(cosmetic.every((t) => t.category === 'cosmetic'));

  const arjunReviews = filterReviewsByDoctor(PATIENT_REVIEWS, 'dr-arjun');
  assert.ok(arjunReviews.length >= 2);
  assert.ok(arjunReviews.every((r) => r.doctorId === 'dr-arjun'));
  assert.equal(filterReviewsByDoctor(PATIENT_REVIEWS, 'all').length, PATIENT_REVIEWS.length);
});

test('buildWhatsAppUrl encodes message cleanly for Indian WhatsApp number', () => {
  const url = buildWhatsAppUrl('Hello COSMO DENT');
  assert.equal(url, 'https://wa.me/919849045810?text=Hello%20COSMO%20DENT');
});

test('getUpcomingDates skips Sundays and produces requested count', () => {
  const base = new Date(2026, 11, 12); // Saturday
  const dates = getUpcomingDates(5, base);
  assert.equal(dates.length, 5);
  assert.equal(dates[0].iso, '2026-12-14');
  assert.ok(dates.every((d) => d.weekday !== 'Sun'));
});

test('validateBookingInput and createAppointment enforce Indian mobile validation & prevent double booking', () => {
  const invalid: BookingFormInput = {
    locationId: 'jubilee-hills',
    treatmentId: 'implants',
    specialistId: 'dr-arjun',
    dateIso: '2026-12-14',
    timeSlot: '11:30 AM',
    patientName: 'A',
    patientEmail: 'bad',
    patientPhone: '12345',
    notes: '',
  };
  const errRes = validateBookingInput(invalid);
  assert.equal(errRes.valid, false);
  assert.ok(errRes.errors.patientName);
  assert.ok(errRes.errors.patientEmail);
  assert.ok(errRes.errors.patientPhone);

  const valid: BookingFormInput = {
    locationId: 'jubilee-hills',
    treatmentId: 'implants',
    specialistId: 'dr-arjun',
    dateIso: '2026-12-14',
    timeSlot: '11:30 AM',
    patientName: 'Karthikeya Naidu',
    patientEmail: 'karthik@example.in',
    patientPhone: '+91 98490 12345',
    notes: 'Molar implant consultation',
  };

  const created = createAppointment(valid, [], new Date('2026-12-11T10:00:00Z'));
  assert.ok(created.record);
  assert.match(created.record.referenceCode, /^CD-\d{4}$/);

  const list = [created.record];
  assert.equal(isSlotAvailable(list, 'dr-arjun', '2026-12-14', '11:30 AM'), false);
  const dup = createAppointment(valid, list, new Date('2026-12-11T10:05:00Z'));
  assert.equal(dup.record, undefined);
  assert.ok(dup.errors?.slot);

  const afterCancel = removeAppointmentById(list, created.record.id);
  assert.equal(afterCancel.length, 0);
  assert.equal(isSlotAvailable(afterCancel, 'dr-arjun', '2026-12-14', '11:30 AM'), true);
});

test('validateContactInquiry and parseStoredAppointments handle edge cases', () => {
  assert.equal(
    validateContactInquiry({
      name: 'Sneha',
      email: 'sneha@example.in',
      phone: '9849011223',
      locationId: 'banjara-hills',
      message: 'Looking for Invisalign pricing details.',
    }).valid,
    true
  );
  assert.deepEqual(parseStoredAppointments(null), []);
  assert.deepEqual(parseStoredAppointments('{bad'), []);
});
