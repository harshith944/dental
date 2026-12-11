export type ServiceCategory = 'all' | 'preventive' | 'cosmetic' | 'implants' | 'orthodontics';

export interface ClinicLocation {
  id: string;
  name: string;
  shortName: string;
  area: string;
  street: string;
  building: string;
  cityStatePin: string;
  fullAddress: string;
  phone: string;
  whatsappDigits: string;
  whatsappDisplay: string;
  email: string;
  weekdayHours: string;
  sundayHours: string;
  metroAccess: string;
  parking: string;
  accessibility: string;
  coordinatesLabel: string;
  landmarks: string[];
}

export interface Treatment {
  id: string;
  displayLabel: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  priceInr: string;
  emiNote?: string;
  summary: string;
  includes: string[];
  recommendedDoctorId: string;
  featuredOnHome: boolean;
}

export interface Specialist {
  id: string;
  name: string;
  shortName: string;
  role: string;
  degrees: string;
  registrationNo: string;
  institution: string;
  fellowship: string;
  yearsExperience: number;
  casesCompleted: string;
  languages: string[];
  locationId: string;
  locationLabel: string;
  availability: string;
  specialties: string[];
  bio: string;
  photo: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  neighborhood: string;
  treatment: string;
  doctorId: string;
  doctorName: string;
  rating: number;
  dateLabel: string;
  quote: string;
}

export interface SmileTransformationCase {
  id: string;
  title: string;
  categoryLabel: string;
  treatmentId: string;
  doctorId: string;
  doctorName: string;
  durationLabel: string;
  priceInr: string;
  patientProfile: string;
  beforeSummary: string;
  afterSummary: string;
  image: string;
  imageAlt: string;
}

export interface DateOption {
  iso: string;
  weekday: string;
  dayNum: string;
  month: string;
  fullLabel: string;
}

export interface BookingFormInput {
  locationId: string;
  treatmentId: string;
  specialistId: string;
  dateIso: string;
  timeSlot: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  notes: string;
}

export interface AppointmentRecord extends BookingFormInput {
  id: string;
  referenceCode: string;
  createdAt: string;
  status: 'Confirmed';
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BookingFormInput | 'slot', string>>;
}

export interface ContactInquiryInput {
  name: string;
  email: string;
  phone: string;
  locationId: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactInquiryInput, string>>;
}

export const STORAGE_KEY = 'cosmo_dent_hyd_appointments_v1';

export const CLINIC_IMAGES = {
  heroLuxurySuite: '/src/assets/images/hyderabad_luxury_dental_suite_1796987235553.jpg',
  receptionLounge: '/src/assets/images/clinic_reception_lounge_1796982783863.jpg',
  scannerTech: '/src/assets/images/cosmo_restoration_tech_1796981746443.jpg',
  implantModel: '/src/assets/images/cosmo_implant_proc_1796981744535.jpg',
  drArjunReddy: '/src/assets/images/doctor_arjun_reddy_1796987236315.jpg',
  drAnanyaRao: '/src/assets/images/doctor_ananya_rao_1796987235392.jpg',
  confidentSmile: '/src/assets/images/indian_confident_smile_1796989049369.jpg',
  familySmiles: '/src/assets/images/indian_family_smiles_1796989067491.jpg',
  beforeAfterVeneers: '/src/assets/images/before_after_veneers_1796989048282.jpg',
  beforeAfterAligners: '/src/assets/images/before_after_aligners_1796989049135.jpg',
  beforeAfterWhitening: '/src/assets/images/before_after_whitening_1796989049694.jpg',
};

export const BEFORE_AFTER_CASES: SmileTransformationCase[] = [
  {
    id: 'case-veneers',
    title: 'E-Max Porcelain Smile Veneers',
    categoryLabel: 'Cosmetic Smile Design',
    treatmentId: 'veneers',
    doctorId: 'dr-ananya',
    doctorName: 'Dr. Ananya Rao, MDS',
    durationLabel: '2 Studio Visits · 7 Days',
    priceInr: '₹16,000 / tooth',
    patientProfile: 'Bride-to-be · Jubilee Hills',
    beforeSummary: 'Chipped front incisor edges, uneven tooth proportions, and dull enamel tone.',
    afterSummary: '6 ultra-thin German E-Max ceramic veneers with lifelike natural translucency and symmetrical smile arc.',
    image: CLINIC_IMAGES.beforeAfterVeneers,
    imageAlt: 'Before and after clinical smile transformation with E-Max porcelain veneers at COSMO DENT Hyderabad',
  },
  {
    id: 'case-aligners',
    title: 'Invisalign® Clear Aligners',
    categoryLabel: 'Digital Orthodontics',
    treatmentId: 'invisalign',
    doctorId: 'dr-ananya',
    doctorName: 'Dr. Ananya Rao, MDS',
    durationLabel: '9 Months · iTero® 3D Planned',
    priceInr: '₹1,10,000 · 0% EMI',
    patientProfile: 'Software Architect · Banjara Hills',
    beforeSummary: 'Rotated lateral incisors, crowding in lower arch, and visible mid-line spacing.',
    afterSummary: 'Harmoniously aligned upper and lower arches achieved comfortably without metal brackets.',
    image: CLINIC_IMAGES.beforeAfterAligners,
    imageAlt: 'Before and after orthodontic smile alignment using Invisalign clear aligners at COSMO DENT Hyderabad',
  },
  {
    id: 'case-whitening',
    title: 'Philips Zoom Laser Whitening',
    categoryLabel: 'Enamel Brightening',
    treatmentId: 'whitening',
    doctorId: 'dr-arjun',
    doctorName: 'Dr. Arjun Reddy, MDS',
    durationLabel: '1 Visit · 60 Minutes',
    priceInr: '₹14,000',
    patientProfile: 'Entrepreneur · Jubilee Hills',
    beforeSummary: 'Deep coffee and tea extrinsic staining across anterior enamel surfaces.',
    afterSummary: '7-shade natural brightening in a single gentle session with sensitivity-free mineral protection.',
    image: CLINIC_IMAGES.beforeAfterWhitening,
    imageAlt: 'Before and after professional Philips Zoom laser teeth whitening result at COSMO DENT Hyderabad',
  },
];

export const WHATSAPP_DEFAULT_NUMBER = '919849045810';

export function buildWhatsAppUrl(message: string, phoneDigits = WHATSAPP_DEFAULT_NUMBER): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: 'jubilee-hills',
    name: 'COSMO DENT — Jubilee Hills Flagship',
    shortName: 'Jubilee Hills',
    area: 'Road No. 36, Jubilee Hills',
    street: 'Plot No. 412, Road No. 36',
    building: '2nd Floor, Pearl Medical Chambers',
    cityStatePin: 'Jubilee Hills, Hyderabad, Telangana 500033',
    fullAddress: 'Plot No. 412, Road No. 36, 2nd Floor, Pearl Medical Chambers, Jubilee Hills, Hyderabad, Telangana 500033',
    phone: '+91 40 2355 4810',
    whatsappDigits: '919849045810',
    whatsappDisplay: '+91 98490 45810',
    email: 'jubileehills@cosmodent.in',
    weekdayHours: 'Mon – Sat: 9:30 AM – 8:00 PM',
    sundayHours: 'Sunday: 10:00 AM – 2:00 PM (By Appointment)',
    metroAccess: '3-minute walk from Jubilee Hills Check Post Metro Station (Blue Line)',
    parking: 'Complimentary valet & basement patient parking on Road No. 36',
    accessibility: 'Lift access to 2nd floor, wheelchair-friendly entry & private recovery lounge',
    coordinatesLabel: '17.4319° N, 78.4073° E',
    landmarks: ['Jubilee Hills Check Post Metro (3 min)', 'KBR National Park (5 min)', 'Apollo Health City (6 min)'],
  },
  {
    id: 'banjara-hills',
    name: 'COSMO DENT — Banjara Hills Studio',
    shortName: 'Banjara Hills',
    area: 'Road No. 12, Banjara Hills',
    street: '3rd Floor, Lotus Medical Arcade, Road No. 12',
    building: 'Near Virinchi Circle',
    cityStatePin: 'Banjara Hills, Hyderabad, Telangana 500034',
    fullAddress: '3rd Floor, Lotus Medical Arcade, Road No. 12, Banjara Hills, Hyderabad, Telangana 500034',
    phone: '+91 40 2331 9240',
    whatsappDigits: '919849045812',
    whatsappDisplay: '+91 98490 45812',
    email: 'banjarahills@cosmodent.in',
    weekdayHours: 'Mon – Sat: 10:00 AM – 7:30 PM',
    sundayHours: 'Sunday: Closed',
    metroAccess: '6-minute drive from Panjagutta & Irrum Manzil Metro Stations',
    parking: 'Dedicated ground-level patient parking bays inside Lotus Medical Arcade',
    accessibility: 'Wide medical elevator, calm family lounge & senior-friendly seating',
    coordinatesLabel: '17.4126° N, 78.4483° E',
    landmarks: ['Road No. 12 Junction (2 min)', 'Care Hospital Banjara Hills (4 min)', 'GVK One Mall (5 min)'],
  },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Treatments' },
  { id: 'preventive', label: 'General & Preventive' },
  { id: 'cosmetic', label: 'Cosmetic & Smile Design' },
  { id: 'implants', label: 'Implants & Restorative' },
  { id: 'orthodontics', label: 'Aligners & Kids' },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'consultation',
    displayLabel: 'Consultation & 3D Digital Checkup',
    category: 'preventive',
    categoryLabel: 'General & Preventive',
    duration: '30 min',
    priceInr: '₹800',
    summary: 'Comprehensive specialist exam, digital intraoral scan, RVG X-ray assessment, and a clear written treatment plan.',
    includes: ['Specialist oral examination', 'Digital intraoral camera walkthrough', 'Transparent written INR estimate'],
    recommendedDoctorId: 'dr-arjun',
    featuredOnHome: true,
  },
  {
    id: 'implants',
    displayLabel: '3D-Guided Titanium Dental Implants',
    category: 'implants',
    categoryLabel: 'Implants & Restorative',
    duration: '90 min',
    priceInr: '₹35,000',
    emiNote: 'No-Cost EMI from ₹2,917/mo',
    summary: 'Swiss & Nobel Biocare titanium implants placed via 3D CBCT computer guidance for permanent, natural tooth replacement.',
    includes: ['3D CBCT bone & nerve mapping', 'Internationally certified titanium fixture', 'Lifetime warranty certificate on implant'],
    recommendedDoctorId: 'dr-arjun',
    featuredOnHome: true,
  },
  {
    id: 'invisalign',
    displayLabel: 'Invisalign® Clear Aligners',
    category: 'orthodontics',
    categoryLabel: 'Aligners & Kids',
    duration: '45 min',
    priceInr: '₹1,10,000',
    emiNote: 'No-Cost EMI available',
    summary: 'Virtually invisible custom clear aligners planned with iTero 3D digital smile simulation—comfortable and removable.',
    includes: ['iTero 3D bite & smile preview', 'Complete series of custom aligner trays', 'Post-treatment Vivera retainers'],
    recommendedDoctorId: 'dr-ananya',
    featuredOnHome: true,
  },
  {
    id: 'veneers',
    displayLabel: 'E-Max Porcelain Smile Veneers',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic & Smile Design',
    duration: '90 min',
    priceInr: '₹16,000',
    emiNote: 'Per tooth · Smile design included',
    summary: 'Ultra-thin German E-Max ceramic shells crafted to transform chipped, gapped, or stained teeth with lifelike enamel luster.',
    includes: ['Digital Smile Design trial mockup', 'Minimal enamel preparation', 'Stain-resistant German ceramic bonding'],
    recommendedDoctorId: 'dr-ananya',
    featuredOnHome: true,
  },
  {
    id: 'rct',
    displayLabel: 'Painless Single-Sitting Root Canal',
    category: 'preventive',
    categoryLabel: 'General & Preventive',
    duration: '60 min',
    priceInr: '₹6,500',
    summary: 'Microscope-assisted rotary endodontic therapy that removes deep tooth infection painlessly in a single appointment.',
    includes: ['Electronic apex locator precision', 'Gentle computer-assisted anesthesia', 'Bioceramic airtight canal sealing'],
    recommendedDoctorId: 'dr-arjun',
    featuredOnHome: true,
  },
  {
    id: 'whitening',
    displayLabel: 'Philips Zoom Laser Whitening',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic & Smile Design',
    duration: '60 min',
    priceInr: '₹14,000',
    summary: 'Clinically proven blue-LED enamel brightening treatment that safely lifts stains by 6 to 8 shades in one studio visit.',
    includes: ['Protective gingival barrier seal', 'Sensitivity-free ACP mineral gel', 'Post-whitening shade care kit'],
    recommendedDoctorId: 'dr-ananya',
    featuredOnHome: true,
  },
  {
    id: 'scaling-airflow',
    displayLabel: 'Ultrasonic Scaling & Swiss Airflow',
    category: 'preventive',
    categoryLabel: 'General & Preventive',
    duration: '45 min',
    priceInr: '₹2,500',
    summary: 'Gentle deep cleaning using warm-water Swiss Airflow technology to clear plaque, tea/coffee stains, and protect gum health.',
    includes: ['Painless ultrasonic tartar removal', 'Warm Airflow stain polishing', 'Complete gum pocket charting'],
    recommendedDoctorId: 'dr-ananya',
    featuredOnHome: false,
  },
  {
    id: 'zirconia-crowns',
    displayLabel: 'German Zirconia Crowns & Bridges',
    category: 'implants',
    categoryLabel: 'Implants & Restorative',
    duration: '60 min',
    priceInr: '₹11,500',
    emiNote: 'Per crown · 10-yr warranty',
    summary: 'Metal-free monolithic zirconia crowns milled via CAD/CAM optical scanning for superior strength and natural translucency.',
    includes: ['Zero-putty 3D optical scan', 'Natural enamel shade matching', '10-year manufacturer warranty card'],
    recommendedDoctorId: 'dr-arjun',
    featuredOnHome: false,
  },
  {
    id: 'wisdom-tooth',
    displayLabel: 'Wisdom Tooth Micro-Surgery',
    category: 'implants',
    categoryLabel: 'Implants & Restorative',
    duration: '45 min',
    priceInr: '₹5,500',
    summary: 'Atraumatic removal of impacted or painful wisdom teeth with minimal swelling and dedicated post-operative follow-up.',
    includes: ['Digital OPG nerve evaluation', 'Painless local anesthesia protocol', 'Complimentary healing checkup'],
    recommendedDoctorId: 'dr-arjun',
    featuredOnHome: false,
  },
  {
    id: 'kids-dentistry',
    displayLabel: 'Kids Preventive Care & Sealants',
    category: 'orthodontics',
    categoryLabel: 'Aligners & Kids',
    duration: '40 min',
    priceInr: '₹1,800',
    summary: 'Gentle, fear-free dental checkups, fluoride varnish, and molar cavity sealants tailored for children and teenagers.',
    includes: ['Child-friendly cavity screening', 'Protective fluoride mineral shield', 'Jaw growth & alignment tracking'],
    recommendedDoctorId: 'dr-ananya',
    featuredOnHome: false,
  },
];

// Exactly 2 Indian lead doctors as requested
export const SPECIALISTS: Specialist[] = [
  {
    id: 'dr-arjun',
    name: 'Dr. Arjun Reddy, MDS',
    shortName: 'Dr. Arjun Reddy',
    role: 'Founder, Chief Implantologist & Prosthodontist',
    degrees: 'BDS, MDS (Prosthodontics & Implantology)',
    registrationNo: 'TSDC Reg. No. A-14892',
    institution: 'Osmania Government Dental College, Hyderabad',
    fellowship: 'Fellow, International Congress of Oral Implantologists (ICOI)',
    yearsExperience: 15,
    casesCompleted: '4,200+ implants & restorations',
    languages: ['English', 'Telugu', 'Hindi'],
    locationId: 'jubilee-hills',
    locationLabel: 'Jubilee Hills Flagship',
    availability: 'Mon – Sat · 9:30 AM – 7:30 PM',
    specialties: ['3D-Guided Implants', 'Full-Mouth Rehabilitation', 'Zirconia Crowns', 'Single-Sitting RCT'],
    bio: 'With over 15 years of clinical excellence in Hyderabad, Dr. Arjun Reddy leads complex implantology and painless restorative dentistry using computer-guided 3D CBCT precision.',
    photo: CLINIC_IMAGES.drArjunReddy,
  },
  {
    id: 'dr-ananya',
    name: 'Dr. Ananya Rao, MDS',
    shortName: 'Dr. Ananya Rao',
    role: 'Clinical Director, Cosmetic Dentist & Orthodontist',
    degrees: 'BDS, MDS (Orthodontics & Aesthetic Dentistry)',
    registrationNo: 'TSDC Reg. No. A-17340',
    institution: 'Manipal College of Dental Sciences (MCODS)',
    fellowship: 'Diamond Invisalign® & Digital Smile Design Specialist',
    yearsExperience: 12,
    casesCompleted: '3,600+ smiles & aligner plans',
    languages: ['English', 'Telugu', 'Hindi', 'Tamil'],
    locationId: 'banjara-hills',
    locationLabel: 'Banjara Hills & Jubilee Hills',
    availability: 'Mon – Sat · 10:00 AM – 7:00 PM',
    specialties: ['Invisalign® Aligners', 'E-Max Porcelain Veneers', 'Laser Whitening', 'Kids Orthodontics'],
    bio: 'Known for her calm chairside manner and natural aesthetic eye, Dr. Ananya Rao specializes in bespoke Digital Smile Design, Invisalign clear aligners, and gentle family dentistry.',
    photo: CLINIC_IMAGES.drAnanyaRao,
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    patientName: 'Karthikeya Naidu',
    neighborhood: 'Jubilee Hills, Hyderabad',
    treatment: '3D-Guided Dental Implant',
    doctorId: 'dr-arjun',
    doctorName: 'Dr. Arjun Reddy',
    rating: 5.0,
    dateLabel: '2 weeks ago',
    quote:
      'I had been postponing my molar implant out of fear for two years. Dr. Arjun Reddy walked me through the 3D CBCT scan step by step and completed the placement without a hint of pain. The Jubilee Hills clinic feels like a five-star suite.',
  },
  {
    id: 'rev-2',
    patientName: 'Sneha Deshmukh',
    neighborhood: 'Banjara Hills, Hyderabad',
    treatment: 'Invisalign® Clear Aligners',
    doctorId: 'dr-ananya',
    doctorName: 'Dr. Ananya Rao',
    rating: 5.0,
    dateLabel: '1 month ago',
    quote:
      'Dr. Ananya showed me my exact 3D smile simulation on day one and explained the complete INR cost transparently with zero hidden charges. Ten months in, my teeth are aligned naturally and every follow-up runs right on time.',
  },
  {
    id: 'rev-3',
    patientName: 'Vikramaditya Varma',
    neighborhood: 'Madhapur, Hyderabad',
    treatment: 'Single-Sitting Root Canal & Crown',
    doctorId: 'dr-arjun',
    doctorName: 'Dr. Arjun Reddy',
    rating: 5.0,
    dateLabel: '3 weeks ago',
    quote:
      'Booked via WhatsApp after waking up with severe tooth pain and got a same-day slot within two hours. Dr. Arjun finished the root canal in a single calm sitting and the German zirconia crown matches my tooth shade perfectly.',
  },
  {
    id: 'rev-4',
    patientName: 'Meghana Kulkarni',
    neighborhood: 'Gachibowli, Hyderabad',
    treatment: 'E-Max Porcelain Veneers',
    doctorId: 'dr-ananya',
    doctorName: 'Dr. Ananya Rao',
    rating: 5.0,
    dateLabel: '1 month ago',
    quote:
      'I wanted subtle, natural veneers before my wedding—not an overly bright fake look. Dr. Ananya designed 6 ultra-thin veneers that look completely like my natural enamel. My entire family now visits COSMO DENT.',
  },
  {
    id: 'rev-5',
    patientName: 'Rohan Chakravarthy',
    neighborhood: 'Film Nagar, Hyderabad',
    treatment: 'Wisdom Tooth Micro-Surgery',
    doctorId: 'dr-arjun',
    doctorName: 'Dr. Arjun Reddy',
    rating: 5.0,
    dateLabel: '2 months ago',
    quote:
      'Spotless sterilization standards and genuinely caring doctors. My impacted wisdom tooth extraction took less than 30 minutes and I had almost zero swelling the next morning.',
  },
  {
    id: 'rev-6',
    patientName: 'Lakshmi Narayanan',
    neighborhood: 'Somajiguda, Hyderabad',
    treatment: 'Kids Checkup & Laser Whitening',
    doctorId: 'dr-ananya',
    doctorName: 'Dr. Ananya Rao',
    rating: 5.0,
    dateLabel: '2 months ago',
    quote:
      'My 8-year-old actually looks forward to visiting Dr. Ananya now! She is patient, gentle, and never rushes. I also did Philips Zoom whitening the same afternoon with zero sensitivity.',
  },
];

export const TIME_SLOTS: string[] = [
  '10:00 AM',
  '11:30 AM',
  '01:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
];

export function filterTreatmentsByCategory(
  treatments: Treatment[],
  category: ServiceCategory
): Treatment[] {
  if (category === 'all') return treatments;
  return treatments.filter((t) => t.category === category);
}

export function filterReviewsByDoctor(
  reviews: PatientReview[],
  doctorId: string
): PatientReview[] {
  if (doctorId === 'all') return reviews;
  return reviews.filter((r) => r.doctorId === doctorId);
}

export function getUpcomingDates(count = 6, baseDate: Date = new Date()): DateOption[] {
  const dates: DateOption[] = [];
  const cursor = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  while (dates.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    if (cursor.getDay() === 0) {
      continue;
    }
    const yyyy = cursor.getFullYear();
    const mm = String(cursor.getMonth() + 1).padStart(2, '0');
    const dd = String(cursor.getDate()).padStart(2, '0');
    const weekday = weekdays[cursor.getDay()];
    const month = months[cursor.getMonth()];
    dates.push({
      iso: `${yyyy}-${mm}-${dd}`,
      weekday,
      dayNum: dd,
      month,
      fullLabel: `${weekday}, ${cursor.getDate()} ${month} ${yyyy}`,
    });
  }
  return dates;
}

export function isSlotAvailable(
  appointments: AppointmentRecord[],
  specialistId: string,
  dateIso: string,
  timeSlot: string
): boolean {
  return !appointments.some(
    (appt) =>
      appt.specialistId === specialistId &&
      appt.dateIso === dateIso &&
      appt.timeSlot === timeSlot
  );
}

export function validateBookingInput(
  input: BookingFormInput,
  existingAppointments: AppointmentRecord[] = []
): ValidationResult {
  const errors: Partial<Record<keyof BookingFormInput | 'slot', string>> = {};

  if (!input.locationId.trim()) {
    errors.locationId = 'Please choose Jubilee Hills or Banjara Hills.';
  }
  if (!input.treatmentId.trim()) {
    errors.treatmentId = 'Please select a dental treatment.';
  }
  if (!input.specialistId.trim()) {
    errors.specialistId = 'Please choose a doctor.';
  }
  if (!input.dateIso.trim()) {
    errors.dateIso = 'Please select an appointment date.';
  }
  if (!input.timeSlot.trim()) {
    errors.timeSlot = 'Please pick an available time slot.';
  } else if (
    input.specialistId &&
    input.dateIso &&
    !isSlotAvailable(existingAppointments, input.specialistId, input.dateIso, input.timeSlot)
  ) {
    errors.slot = 'This time slot is already booked for this doctor. Please select another slot.';
  }

  if (input.patientName.trim().length < 2) {
    errors.patientName = 'Enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.patientEmail.trim())) {
    errors.patientEmail = 'Enter a valid email address.';
  }

  const digits = input.patientPhone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.patientPhone = 'Enter a valid 10-digit Indian mobile number.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactInquiry(input: ContactInquiryInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactInquiryInput, string>> = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }
  if (input.message.trim().length < 8) {
    errors.message = 'Please enter a brief note (at least 8 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateReferenceCode(seedInput: string): string {
  let hash = 2166136261;
  for (let i = 0; i < seedInput.length; i++) {
    hash ^= seedInput.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = (Math.abs(hash) % 9000) + 1000;
  return `CD-${num}`;
}

export function createAppointment(
  input: BookingFormInput,
  existingAppointments: AppointmentRecord[],
  now: Date = new Date()
): { record?: AppointmentRecord; errors?: ValidationResult['errors'] } {
  const validation = validateBookingInput(input, existingAppointments);
  if (!validation.valid) {
    return { errors: validation.errors };
  }

  const createdAt = now.toISOString();
  const seed = `${input.patientEmail}-${input.dateIso}-${input.timeSlot}-${createdAt}`;
  const referenceCode = generateReferenceCode(seed);

  const record: AppointmentRecord = {
    ...input,
    patientName: input.patientName.trim(),
    patientEmail: input.patientEmail.trim(),
    patientPhone: input.patientPhone.trim(),
    notes: input.notes.trim(),
    id: `appt_${now.getTime()}_${Math.abs(seed.length)}`,
    referenceCode,
    createdAt,
    status: 'Confirmed',
  };

  return { record };
}

export function removeAppointmentById(
  appointments: AppointmentRecord[],
  id: string
): AppointmentRecord[] {
  return appointments.filter((item) => item.id !== id);
}

export function parseStoredAppointments(raw: string | null): AppointmentRecord[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is AppointmentRecord =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.referenceCode === 'string' &&
        typeof item.patientName === 'string' &&
        typeof item.dateIso === 'string' &&
        typeof item.timeSlot === 'string'
    );
  } catch {
    return [];
  }
}
