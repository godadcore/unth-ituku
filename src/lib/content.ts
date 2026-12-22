export const hospital = {
  name: "University of Nigeria Teaching Hospital",
  shortName: "UNTH",
  place: "Ituku-Ozalla, Enugu",
  motto: "Service to Humanity",
  phoneDisplay: "0703 132 2008",
  phoneHref: "tel:+2347031322008",
  email: "info@unth.edu.ng",
  altEmail: "info@unthenugu.com.ng",
  address: "University of Nigeria Teaching Hospital, Ituku-Ozalla, Enugu",
  road: "Enugu-Port Harcourt Expressway, 21 kilometres from Enugu",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/patients", label: "Patients" },
  { href: "/training", label: "Training" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

export const publishedFacts = [
  { value: "500+", label: "Beds" },
  { value: "41", label: "Departments" },
  { value: "24 hrs", label: "Emergency" },
  { value: "1974", label: "Open heart surgery" },
];

export const careSteps = [
  {
    step: "01",
    title: "Arrive at Ituku-Ozalla",
    copy: "The permanent site sits on the Enugu-Port Harcourt Expressway. Emergency care is open 24 hours, Monday to Sunday.",
  },
  {
    step: "02",
    title: "Emergency or outpatient",
    copy: "Come through emergency medicine or the general outpatient department. The hospital asks patients to bring their records and to be punctual for clinic.",
  },
  {
    step: "03",
    title: "Specialist care",
    copy: "UNTH is a teaching hospital. Care runs through specialist departments, including cardiothoracic services, ophthalmology, paediatrics, dentistry, physiotherapy, and pharmacy.",
  },
  {
    step: "04",
    title: "Training around the patient",
    copy: "Doctors, nurses, and other health workers train here. Patients may be seen with supervised trainees, and a refusal of trainee care is respected.",
  },
];

export type Service = {
  slug: string;
  name: string;
  kicker: string;
  summary: string;
  detail: string[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "emergency",
    name: "Emergency medicine",
    kicker: "Open 24 hours",
    summary: "Emergency care for patients who need to be seen at once.",
    detail: [
      "The hospital publishes emergency service as open 24 hours, Monday to Sunday.",
      "The emergency line on the hospital site is 0703 132 2008.",
      "The hospital states that emergency treatment is not free.",
    ],
    image: "/photos/ambulance.jpg",
    imageAlt: "UNTH staff standing with a hospital ambulance",
  },
  {
    slug: "cardiothoracic",
    name: "Cardiothoracic centre",
    kicker: "Centre of excellence",
    summary: "Heart and chest care, including surgery that began here in 1974.",
    detail: [
      "The cardiothoracic unit of the Department of Surgery has functioned since the sixties.",
      "In 1974, the first open heart surgery in Nigeria was performed at UNTH.",
      "In 1984, UNTH was named a National Cardiothoracic Centre of Excellence.",
      "Published service areas include cardiothoracic and vascular surgery, cardiology, cardiac anaesthesia, intensive care, theatre, pharmacy, laboratory medicine, and physiotherapy.",
    ],
    image: "/photos/theatre.jpg",
    imageAlt: "Cardiothoracic procedure room at UNTH",
  },
  {
    slug: "ophthalmology",
    name: "Ophthalmology",
    kicker: "Eye care",
    summary: "Eye care for patients, with continuing education for doctors.",
    detail: [
      "The hospital describes ophthalmology as quality eye care through clinical services.",
      "The department also provides ophthalmic continuing medical education to doctors.",
      "UNTH runs a Post Basic Ophthalmic Nursing School with a 12-month programme.",
      "The department page says ophthalmology at UNTH came into being in 1977, first as a sub-department of Surgery.",
      "Published sub-specialty units include paediatric ophthalmology and strabismus, glaucoma, public eye health, anterior segment and cornea, vitreo-retina, neuro-ophthalmology, oculoplasty, and low vision rehabilitation.",
    ],
    image: "/photos/clinicians.jpg",
    imageAlt: "UNTH clinicians in a hospital corridor at Ituku-Ozalla",
  },
  {
    slug: "paediatrics",
    name: "Paediatrics",
    kicker: "Child health",
    summary: "Specialist care and training in paediatrics and child health.",
    detail: [
      "The hospital trains specialists in paediatrics and child health and provides clinical service for children.",
      "The Institute of Child Health was established in 1987.",
      "Published institute services include a child health clinic, growth monitoring, school health, nutrition rehabilitation, counselling, and community outreach.",
      "Institute of Child Health services run Mondays to Fridays.",
    ],
    image: "/photos/wards.jpg",
    imageAlt: "Aerial view of UNTH ward blocks at Ituku-Ozalla",
  },
  {
    slug: "dentistry",
    name: "Restorative dentistry",
    kicker: "Dental care",
    summary: "Restorative dental care, supported by preventive dentistry.",
    detail: [
      "The hospital describes dentistry as restorative dental care using high quality dental materials.",
      "Preventive dentistry is listed among the hospital departments.",
    ],
    image: "/photos/wards.jpg",
    imageAlt: "Aerial view of UNTH ward blocks at Ituku-Ozalla",
  },
  {
    slug: "physiotherapy",
    name: "Physiotherapy",
    kicker: "Movement and function",
    summary: "Treatment to maintain and restore movement and function.",
    detail: [
      "The hospital describes physiotherapy as treatment to maintain and restore maximum movement and function.",
      "Physiotherapy is also listed among the service areas of the cardiothoracic centre.",
    ],
    image: "/photos/staff.jpg",
    imageAlt: "UNTH staff in clinical uniform reviewing notes",
  },
  {
    slug: "pharmacy",
    name: "Pharmacy",
    kicker: "Medicines",
    summary: "Pharmaceutical services, prescription assessment, and counselling.",
    detail: [
      "Pharmacy covers pharmaceutical services for patient care.",
      "Published work includes assessment of prescriptions, costing, and counselling patients on medicine.",
    ],
    image: "/photos/campus.jpg",
    imageAlt: "Aerial view of the UNTH entrance at Ituku-Ozalla",
  },
  {
    slug: "outpatient",
    name: "General outpatient",
    kicker: "First clinic visit",
    summary: "Outpatient services for clients of the teaching hospital.",
    detail: [
      "UNTH provides in-patient and out-patient services through its clinical staff.",
      "The general outpatient department is one of the published hospital departments.",
      "Patients are asked to be punctual for clinics at the agreed time.",
    ],
    image: "/photos/clinicians.jpg",
    imageAlt: "UNTH clinical team in a bright hospital corridor",
  },
];

export const schools = [
  {
    name: "School of Nursing",
    copy: "General Nursing runs for three years. The hospital says applications start in December and end in January, with about sixty students admitted yearly and training starting in October.",
  },
  {
    name: "School of Midwifery",
    copy: "A post-basic school for registered nurses. The programme runs for 18 months.",
  },
  {
    name: "School of Biomedical Technology",
    copy: "Supports hospital departments on medical instrumentation, and trains biomedical equipment technicians.",
  },
  {
    name: "Health Information Management",
    copy: "Trains health records staff. The published programme leads to National Diploma and Higher National Diploma awards.",
  },
  {
    name: "Cardiothoracic Nursing",
    copy: "A 12-month programme in cardiothoracic intensive care nursing.",
  },
  {
    name: "Post Basic Ophthalmic Nursing",
    copy: "A 12-month programme focused on preventing and treating eye disease.",
  },
  {
    name: "Peri-operative Nursing",
    copy: "Training for care before, during, and after an operation.",
  },
  {
    name: "Nurse Anaesthetist Programme",
    copy: "An 18-month post-basic programme. The hospital says fresh students are admitted in April.",
  },
  {
    name: "Community Health Officers",
    copy: "A two-year programme leading to a Higher Diploma in Community Health.",
  },
];

export const news = [
  {
    date: "15 December 2026",
    title: "NPMCN visits for re-accreditation of Community Medicine",
    copy: "The National Postgraduate Medical College of Nigeria visited UNTH for re-accreditation of the Department of Community Medicine, and paid a courtesy visit to the Chief Medical Director.",
    href: "https://unth.edu.ng/the-national-postgraduate-medical-college-of-nigeria-npmcn-visits-unth-for-the-re-accreditation-of-the-department-of-community-medicine/",
  },
  {
    date: "December 2026",
    title: "Internship CBT invitation for shortlisted candidates",
    copy: "UNTH invited shortlisted candidates for the 2026 internship computer-based test, published for Monday, 14 December 2026.",
    href: "https://unth.edu.ng/news-events/",
  },
  {
    date: "24 November 2026",
    title: "Second town hall meeting of 2026",
    copy: "Management and staff met on staff welfare, service delivery, and institutional development.",
    href: "https://unth.edu.ng/news-events/",
  },
  {
    date: "2026",
    title: "Call for applications into vacant positions",
    copy: "The hospital invited applications for vacant clinical, allied health, technical, and administrative positions.",
    href: "https://unth.edu.ng/news-events/",
  },
];

export const values = [
  "Dedication",
  "Commitment",
  "Diligence",
  "Empathy",
  "Discipline",
  "Confidentiality",
  "Honesty",
  "Accountability",
  "Zero tolerance for corruption",
];

export const patientRights = [
  "Access to preventive, curative, reproductive, and rehabilitative care.",
  "Relevant information in a language and manner the patient understands.",
  "Respect and dignity, whatever the patient's age, gender, religion, or circumstances.",
  "Privacy and confidentiality, except where the law allows disclosure.",
  "The right to refuse treatment and to be told the medical consequences.",
  "Urgent care in an emergency, within the hospital's capacity.",
  "Transparent billing and full disclosure of cost.",
  "A way to complain about the service received.",
];

export const departments = [
  "Emergency Medicine",
  "Anaesthesia",
  "Medicine",
  "Surgery",
  "Cardiothoracic Centre",
  "Ophthalmology",
  "Paediatrics",
  "Institute of Child Health",
  "Family Medicine",
  "General Outpatient",
  "Physiotherapy",
  "Pharmacy",
  "Restorative Dentistry",
  "Preventive Dentistry",
  "Otolaryngology",
  "Dermatology",
  "Community Medicine",
  "Haematology",
  "Chemical Pathology",
  "Microbiology",
  "Morbid Anatomy",
  "Nursing Services",
  "Medical Records",
  "Nutrition and Dietetics",
  "Medical Social Works",
];
