
/**
 * ============================================================================
 * CLINIC WEBSITE TEMPLATE — CENTRALIZED CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to customize the entire website for a new clinic client.
 *
 * Instructions for customization:
 * 1. Update `clinic` branding, contact numbers, WhatsApp number, and address.
 * 2. Update `googleMaps` embed URL and directions link for the clinic location.
 * 3. Update `doctors` with real doctor profiles, timings, and registration IDs.
 * 4. Update `services` to match the clinic's departments and offerings.
 * 5. Replace `registration` details and `certificates/sample-certificate.pdf`
 *    with the clinic's verified, authentic registration documents.
 * ============================================================================
 */

window.CLINIC_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. BRANDING & IDENTITY
  // --------------------------------------------------------------------------
  clinic: {
    name: "Sunrise Care Clinic",
    shortName: "Sunrise Care",
    tagline: "Your Health, Our Priority.",
    subTagline: "Multi-Speciality Outpatient Clinic & Diagnostic Centre",
    city: "Bhubaneswar",
    state: "Odisha",
    country: "India",
    logo: "images/logo.png",
    logoAlt: "Sunrise Care Clinic Logo",
    establishedYear: "2019",
    demoBannerText:
      "Template Demo Preview: Fictional clinic data shown for demonstration. Replace details in js/config.js before going live."
  },

  // --------------------------------------------------------------------------
  // 2. HERO & HOMEPAGE COPY
  // --------------------------------------------------------------------------
  hero: {
    badge: "Trusted Outpatient Care in Bhubaneswar, Odisha",
    headline: "Your Health Deserves the Best Care.",
    intro:
      "Sunrise Care Clinic brings experienced specialists, evidence-based medical consultation, and in-house diagnostics together under one calm, patient-first roof in Bhubaneswar.",
    image: "images/hero-doctor.jpg",
    imageAlt: "Senior physician consulting with a patient at Sunrise Care Clinic",
    primaryCtaText: "Book Appointment",
    whatsappCtaText: "Book via WhatsApp",
    highlights: [
      { value: "8+", label: "Medical Specialities" },
      { value: "15+ Yrs", label: "Average Specialist Experience" },
      { value: "Same-Day", label: "Diagnostic Reports" }
    ]
  },

  // --------------------------------------------------------------------------
  // 3. CONTACT & WHATSAPP SETTINGS
  // --------------------------------------------------------------------------
  contact: {
    // Include country code without '+' or spaces for WhatsApp API (e.g., 919437000123)
    whatsappNumber: "919437000123",
    whatsappDefaultGreeting:
      "Hello Sunrise Care Clinic, I would like to book an appointment.",
    phonePrimary: "+91 674 254 0192",
    phoneSecondary: "+91 94370 00123",
    email: "appointments@sunrisecareclinic.example",
    addressLine1: "Plot No. 42, Janpath Road, Saheed Nagar",
    addressLine2: "Bhubaneswar, Khordha, Odisha – 751007, India",
    landmark: "Near Saheed Nagar Main Market & Bus Stop",
    timings: [
      { days: "Monday – Saturday", hours: "8:30 AM – 2:00 PM & 5:00 PM – 9:00 PM" },
      { days: "Sunday", hours: "9:30 AM – 1:30 PM (Morning OPD Only)" },
      { days: "Diagnostic Sample Collection", hours: "7:00 AM – 12:30 PM (Daily)" }
    ],
    emergencyNote:
      "Outpatient & scheduled consultations only. For life-threatening emergencies, please visit the nearest 24x7 emergency hospital immediately."
  },

  // --------------------------------------------------------------------------
  // 4. GOOGLE MAPS CONFIGURATION
  // --------------------------------------------------------------------------
  googleMaps: {
    placeLabel: "Sunrise Care Clinic, Saheed Nagar, Bhubaneswar",
    // Replace `embedUrl` with the exact Google Maps Share -> Embed iframe src for your clinic
    embedUrl:
      "https://www.google.com/maps?q=Saheed+Nagar,+Bhubaneswar,+Odisha+751007&output=embed",
    // Replace `directionsUrl` with the direct Google Maps URL for Get Directions
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Saheed+Nagar+Bhubaneswar+Odisha+751007"
  },

  // --------------------------------------------------------------------------
  // 5. MEDICAL SERVICES (Editable Array)
  // --------------------------------------------------------------------------
  services: [
    {
      id: "general-medicine",
      name: "General Medicine",
      icon: "stethoscope",
      featured: true,
      shortDesc:
        "Comprehensive evaluation and management of acute fevers, infections, respiratory illnesses, hypertension, and chronic adult conditions.",
      highlights: [
        "Fever, viral & infection workup",
        "Blood pressure & lifestyle care",
        "Chronic illness follow-ups"
      ]
    },
    {
      id: "cardiology",
      name: "Cardiology",
      icon: "heart",
      featured: true,
      shortDesc:
        "Non-invasive cardiac evaluation, ECG assessment, blood pressure optimization, cholesterol control, and preventive heart health care.",
      highlights: [
        "12-lead ECG & cardiac screening",
        "Hypertension & lipid management",
        "Post-discharge cardiac follow-up"
      ]
    },
    {
      id: "diabetes-care",
      name: "Diabetes Care",
      icon: "droplet",
      featured: true,
      shortDesc:
        "Structured glycaemic management, HbA1c monitoring, thyroid and metabolic care, diet counselling, and complication screening.",
      highlights: [
        "HbA1c & fasting glucose review",
        "Personalized diet & medication plans",
        "Foot & neuropathy screening"
      ]
    },
    {
      id: "paediatrics",
      name: "Paediatrics",
      icon: "baby",
      featured: true,
      shortDesc:
        "Gentle, family-centred care for infants, children, and adolescents including growth tracking, nutrition guidance, and immunizations.",
      highlights: [
        "Childhood vaccination schedule",
        "Growth & milestone monitoring",
        "Paediatric respiratory & fever care"
      ]
    },
    {
      id: "gynaecology",
      name: "Gynaecology",
      icon: "shield",
      featured: true,
      shortDesc:
        "Confidential women's health consultations covering menstrual disorders, PCOS, antenatal checkups, and preventive screenings.",
      highlights: [
        "Antenatal & postnatal guidance",
        "PCOS & hormonal evaluation",
        "Preventive cervical & wellness care"
      ]
    },
    {
      id: "dermatology",
      name: "Dermatology",
      icon: "sparkles",
      featured: true,
      shortDesc:
        "Evidence-based skin, hair, and nail care for acne, eczema, allergies, fungal infections, pigmentation, and hair loss.",
      highlights: [
        "Acne & pigmentation management",
        "Skin allergy & eczema care",
        "Scalp & hair fall evaluation"
      ]
    },
    {
      id: "diagnostic-services",
      name: "Diagnostic Services",
      icon: "microscope",
      featured: true,
      shortDesc:
        "Convenient in-house pathology sample collection, blood panels, urine testing, and digital ECG with timely report delivery.",
      highlights: [
        "Morning fasting blood collection",
        "CBC, lipid, liver & kidney panels",
        "Digital ECG & vitals check"
      ]
    },
    {
      id: "preventive-health-checkups",
      name: "Preventive Health Checkups",
      icon: "clipboard",
      featured: true,
      shortDesc:
        "Curated annual wellness packages for working professionals, women, and senior citizens to detect health risks early.",
      highlights: [
        "Full-body annual screening",
        "Senior citizen cardiac & bone check",
        "Doctor review of all lab reports"
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 6. DOCTORS DIRECTORY (Fictional Demo Profiles)
  // --------------------------------------------------------------------------
  doctors: [
    {
      id: "dr-subhashis-mohanty",
      name: "Dr. Subhashis Mohanty",
      photo: "images/doctor-1.jpg",
      qualification: "MBBS, MD (General Medicine)",
      speciality: "General Medicine & Diabetes Care",
      department: "General Medicine",
      experience: "16 Years Experience",
      registrationNumber: "DEMO-OCMC-14820 (Demo Sample)",
      timings: "Mon – Sat: 9:00 AM – 1:30 PM & 5:30 PM – 8:30 PM",
      languages: "Odia, English, Hindi",
      featured: true,
      bio: "Focuses on internal medicine, complex fevers, hypertension, and long-term diabetes management with clear, unhurried patient education."
    },
    {
      id: "dr-ananya-patnaik",
      name: "Dr. Ananya Patnaik",
      photo: "images/doctor-2.jpg",
      qualification: "MBBS, MS (Obstetrics & Gynaecology)",
      speciality: "Gynaecology & Women's Wellness",
      department: "Gynaecology",
      experience: "12 Years Experience",
      registrationNumber: "DEMO-OCMC-19345 (Demo Sample)",
      timings: "Mon – Sat: 10:00 AM – 2:00 PM | Tue & Fri: 5:30 PM – 8:00 PM",
      languages: "Odia, English, Hindi",
      featured: true,
      bio: "Provides compassionate antenatal care, adolescent gynaecology, PCOS management, and preventive women's health counselling."
    },
    {
      id: "dr-priyadarshini-das",
      name: "Dr. Priyadarshini Das",
      photo: "images/doctor-3.jpg",
      qualification: "MBBS, MD (Paediatrics)",
      speciality: "Paediatrics & Child Nutrition",
      department: "Paediatrics",
      experience: "10 Years Experience",
      registrationNumber: "DEMO-OCMC-22108 (Demo Sample)",
      timings: "Mon – Sat: 9:30 AM – 1:00 PM & 5:00 PM – 7:30 PM",
      languages: "Odia, English, Hindi",
      featured: true,
      bio: "Dedicated to newborn care, routine immunizations, childhood allergies, and developmental guidance for parents."
    },
    {
      id: "dr-biswajit-satpathy",
      name: "Dr. Biswajit Satpathy",
      photo: "images/doctor-4.jpg",
      qualification: "MBBS, MD, DM (Cardiology)",
      speciality: "Non-Invasive Cardiology",
      department: "Cardiology",
      experience: "18 Years Experience",
      registrationNumber: "DEMO-OCMC-11042 (Demo Sample)",
      timings: "Mon, Wed, Fri & Sat: 5:30 PM – 8:30 PM | Sun: 10:00 AM – 1:00 PM",
      languages: "Odia, English, Hindi",
      featured: true,
      bio: "Specializes in preventive cardiology, ECG evaluation, resistant hypertension, and heart failure outpatient follow-up."
    }
  ],

  // --------------------------------------------------------------------------
  // 7. CLINIC FACILITIES & ABOUT US CONTENT
  // --------------------------------------------------------------------------
  about: {
    interiorImage: "images/clinic-interior.jpg",
    interiorImageAlt: "Clean modern reception and waiting area at Sunrise Care Clinic",
    intro:
      "Sunrise Care Clinic was conceptualized to bridge the gap between crowded hospital outpatient queues and fragmented standalone chambers in Bhubaneswar. Our goal is to provide timely, respectful, and evidence-based outpatient care in a hygienic, calming environment.",
    vision:
      "To be Bhubaneswar's most trusted neighbourhood outpatient clinic, known for ethical medical practice, transparent communication, and coordinated specialist care.",
    mission:
      "To deliver accurate clinical consultations, accessible preventive health screenings, and compassionate patient guidance with minimal wait times and clear digital convenience.",
    patientCareApproach: [
      {
        title: "Unhurried Consultations",
        description:
          "Scheduled time slots allow our doctors to listen carefully to your symptoms, review prior reports, and explain treatment plans in plain language."
      },
      {
        title: "Ethical, Evidence-Based Advice",
        description:
          "We recommend only clinically necessary tests and prescriptions, avoiding unnecessary investigations or complex jargon."
      },
      {
        title: "Coordinated Diagnostics",
        description:
          "In-house sample collection and ECG mean senior citizens and families can complete consultations and basic tests in a single visit."
      },
      {
        title: "Hygiene & Accessibility",
        description:
          "Wheelchair-friendly ground-floor entry, sanitized consultation rooms, and separate seating comfort for children and elderly patients."
      }
    ],
    facilities: [
      {
        title: "4 Dedicated Consultation Suites",
        description: "Sound-insulated, air-conditioned rooms equipped for private specialist examinations."
      },
      {
        title: "In-House Sample Collection & ECG",
        description: "Morning phlebotomy desk, digital 12-lead ECG, glucometry, and pulse oximetry."
      },
      {
        title: "Immunization & Minor Procedure Bay",
        description: "Temperature-monitored vaccine storage and sterile dressing/nebulization facility."
      },
      {
        title: "Digital Queue & WhatsApp Updates",
        description: "Streamlined appointment check-in and timely report notifications for patients."
      }
    ],
    infrastructure: [
      "Digital 12-Lead Electrocardiograph (ECG) unit",
      "Calibrated blood pressure monitors & multipara vitals station",
      "Cold-chain monitored paediatric vaccine refrigerator",
      "Point-of-care blood glucose & HbA1c screening desk",
      "Nebulization & oxygen support bay for acute respiratory relief",
      "Wheelchair ramp, wide corridors, and clean patient washrooms"
    ]
  },

  // --------------------------------------------------------------------------
  // 8. LICENCE & REGISTRATION (FICTIONAL DEMO DATA ONLY)
  // --------------------------------------------------------------------------
  registration: {
    disclaimer:
      "IMPORTANT DEMO NOTICE: All registration numbers, authority labels, dates, and the sample PDF certificate displayed on this template are strictly fictional placeholders created for demonstration purposes only. They do NOT represent an active or government-approved clinical establishment. Before publishing for a real clinic, the clinic owner must supply authentic registration records verified with the relevant state/district authority.",
    clinicRegNumber: "DEMO-CEA-OD-2026-0419 (Sample Only)",
    authority:
      "District Registering Authority — Clinical Establishments (Demo Placeholder, Khordha, Odisha)",
    establishmentCategory: "Outpatient Clinic & Diagnostic Collection Centre (Demo)",
    issueDate: "15 January 2025 (Demo)",
    validityDate: "14 January 2028 (Demo)",
    medicalDirector: "Dr. Subhashis Mohanty, MD (Demo Profile)",
    certificatePdfPath: "certificates/sample-certificate.pdf",
    certificateFileName: "Sunrise-Care-Clinic-Sample-Demo-Certificate.pdf",
    verificationNotes: [
      "Clinic owners should upload a clear scan or PDF of their valid Clinical Establishment Registration Certificate issued under the Odisha Clinical Establishments (Control & Regulation) Act or applicable statutory body.",
      "Each practicing doctor's State Medical Council / NMC registration number should match their official registration certificate.",
      "Patients seeking official verification of a real clinic in Odisha can verify practitioner credentials via the National Medical Commission (NMC) Indian Medical Register or the Odisha Council of Medical Registration (OCMR), and confirm clinical establishment registration with the respective District Health / CDMO office."
    ]
  },

  // --------------------------------------------------------------------------
  // 9. FIRST-VISIT / FIRST-LOGIN CONSULTATION POPUP
  // --------------------------------------------------------------------------
  popup: {
    enabled: true,
    // "first_visit" (shows once via localStorage) | "per_session" (sessionStorage) | "disabled"
    triggerMode: "first_visit",
    storageKey: "sunrise_clinic_welcome_popup_seen",
    delayMs: 600,
    headerPrefix: "Book Your",
    headerHighlight: "QUICK",
    headerSuffix: "Doctor Consultation",
    title: "Simplifying Your Clinic Experience",
    subtitle: "Consult with our experienced specialists across 8+ medical departments",
    stepsHeading: "Next Steps",
    steps: [
      "Once you share your details, our care coordinator will get in touch with you.",
      "The coordinator will understand your symptoms and preferred doctor or timing.",
      "Your consultation slot will be scheduled at your earliest convenience."
    ],
    stats: [
      { value: "8+", label: "Specialities" },
      { value: "15+ Yrs", label: "Specialist Exp." },
      { value: "Same-Day", label: "Lab Reports" }
    ],
    cities: ["Bhubaneswar", "Cuttack", "Puri", "Rourkela"],
    ctaRibbon: "Quick Callback",
    ctaText: "Request Appointment Callback",
    demoNotice:
      "Demo mode: Form validates locally. Server alerts require backend integration; click WhatsApp after submitting to message the clinic directly."
  },

  // --------------------------------------------------------------------------
  // 10. SOCIAL LINKS & FOOTER
  // --------------------------------------------------------------------------
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/"
  }
};
