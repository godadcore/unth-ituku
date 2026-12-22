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
  { href: "/administration", label: "Administration" },
  { href: "/services", label: "Services" },
  { href: "/training", label: "Training" },
  { href: "/news", label: "News" },
  { href: "/foundation", label: "Foundation" },
  { href: "/contact", label: "Contact" },
];

export const navMenus: Record<string, { href: string; label: string }[]> = {
  "/about": [
    { href: "/about", label: "About UNTH" },
    { href: "/about#history", label: "History" },
    { href: "/about#milestones", label: "Milestones" },
    { href: "/about#mission", label: "Mission and values" },
    { href: "/administration", label: "Leadership" },
    { href: "/about#gallery", label: "Photo gallery" },
  ],
  "/administration": [
    { href: "/administration", label: "Administration" },
    { href: "/administration#leadership", label: "Leadership team" },
    { href: "/administration#heads", label: "Heads of department" },
    { href: "/administration#units", label: "Hospital units" },
  ],
  "/services": [
    { href: "/services", label: "All services" },
    { href: "/services/emergency", label: "Emergency" },
    { href: "/services/cardiothoracic", label: "Cardiothoracic centre" },
    { href: "/services/ophthalmology", label: "Ophthalmology" },
    { href: "/services/paediatrics", label: "Paediatrics" },
    { href: "/patients", label: "Patients" },
  ],
  "/training": [
    { href: "/training", label: "All programmes" },
    { href: "/training#nursing", label: "School of Nursing" },
    { href: "/training#midwifery", label: "Midwifery" },
    { href: "/training#cardiothoracic", label: "Cardiothoracic Nursing" },
    { href: "/training#community", label: "Community Health" },
  ],
};

export const departmentHeads = [
  { role: "Emergency Medicine", name: "Prof. Tagbo Oguonu" },
  { role: "Anaesthesia", name: "Dr. Onyekulu" },
  { role: "CSSD", name: "Apiakason J. I." },
  { role: "Chemical Pathology", name: "Dr. Nnakeyi I." },
  { role: "Community Medicine", name: "Prof. Nwobi Emmanuel" },
  { role: "Preventive Dentistry", name: "Prof. Abigail Ezi Akaji" },
  { role: "Haematology and Immunology", name: "Dr. Oge Ugwu" },
  { role: "Medical Records", name: "Mr. Aliche Michael" },
  { role: "Medical Social Works", name: "Nnagbo Joy N." },
  { role: "Medicine", name: "Prof. Chinwe Chukwuka" },
  { role: "Microbiology", name: "Dr. S. O. Ebede" },
  { role: "Morbid Anatomy", name: "Dr. F. I Ukekwe" },
  { role: "Surgery", name: "Prof. N. Ezemba" },
  { role: "Ophthalmology", name: "Prof. A. E. Aghaji" },
  { role: "Otolaryngology", name: "Dr. Akpe James" },
  { role: "Physiotherapy", name: "Mrs. Chinwe Obiekwe" },
  { role: "Post Graduate Studies", name: "Prof. Cyril Dim" },
  { role: "Dermatology", name: "Dr. Uche R. Ojinmah" },
  { role: "Family Medicine", name: "Dr. Mrs. Chioma Ume" },
  { role: "Health Visiting Unit", name: "Dr. (Mrs) Ezeala Adikaibe" },
  { role: "Institute of Child Health", name: "Prof. Okafor Henrietta" },
  { role: "Paediatrics", name: "Rev. Prof. Samuel Uwaezuoke" },
  { role: "Pharmacy", name: "Pharm. Mrs. Chinelo Ozumba" },
  { role: "ICT Unit", name: "Mr. Ifechukwu Ezeani" },
];

export const adminUnits = [
  {
    title: "Tenders Unit",
    copy: "An arm of the Director of Administration’s office. It runs competitive tendering under the Public Procurement Act 2007. Needs come from user departments, are reviewed by the Procurement Planning Committee, and go to the Tenders Board before an award.",
  },
  {
    title: "Works Unit",
    copy: "Maintains hospital infrastructure and utilities, including power, water, transport, roads, buildings, sewage, and communication. Its work also covers the old site, the outposts at Obukpa, Abagana, and Isuochi, and the clinic at the Federal Secretariat in Enugu.",
  },
  {
    title: "Health Visiting Unit",
    copy: "Sits in Community Medicine. The hospital describes its work as health education, counselling, community outreach, immunization, school health, and home visits for continuity of care.",
  },
  {
    title: "Projects and Partnerships Management Office",
    copy: "Created under the Chief Medical Director to review project ideas, manage approved projects, check need requests, and support planning and partnerships across the hospital.",
  },
  {
    title: "Legal Unit",
    copy: "The hospital lists civil litigation, criminal litigation, medico-legal work, drafting and conveyancing, staff matters, industrial relations, security, and administration.",
  },
];

export const films = {
  welcome: { id: "ziBZ1awUcZg", title: "CMD's Welcome address - UNTH" },
  story: { id: "0rGH3NjcwjY", title: "Service to Humanity - The UNTH Story" },
  foundation: {
    src: "https://unth.edu.ng/wp-content/uploads/2026/03/PITCH-DECK-UNTH-FOUNDATION-MAIN-REC-1080-Canva.mp4",
    title: "UNTH Foundation Impact",
  },
};

export const gallery = [
  { src: "/photos/gate.jpg", alt: "Entrance gates of UNTH Ituku-Ozalla", label: "Entrance" },
  { src: "/photos/campus.jpg", alt: "Aerial view of the UNTH entrance", label: "Campus" },
  { src: "/photos/wards.jpg", alt: "Aerial view of UNTH ward blocks", label: "Wards" },
  { src: "/photos/clinicians.jpg", alt: "UNTH clinicians in a hospital corridor", label: "Clinic floor" },
  { src: "/photos/staff.jpg", alt: "UNTH staff reviewing a patient folder", label: "Ward staff" },
  { src: "/photos/theatre.jpg", alt: "Cardiothoracic procedure room at UNTH", label: "Procedure room" },
  { src: "/photos/cardio-team.jpg", alt: "Staff of the UNTH cardiothoracic centre", label: "Heart centre" },
  { src: "/photos/ambulance.jpg", alt: "UNTH staff standing with a hospital ambulance", label: "Emergency" },
  { src: "/photos/training.jpg", alt: "A trainee during UNTH internship preparation", label: "Training" },
];

export const leaders = [
  { role: "Chief Medical Director", name: "Prof. Obinna Onodugo" },
  { role: "Acting Chairman, Medical Advisory Committee", name: "Dr. Charles Emeka Nonyelu" },
  { role: "Director of Administration", name: "Mrs Uchenna Obi" },
  { role: "Head, Accounts and Finance", name: "Mr. Emmanuel Ugochukwu Okoro" },
  { role: "Deputy CMAC, Radiology and Laboratory", name: "Associate Prof. Ifeyinwa Nwafia Nkeiruka" },
  { role: "DCMAC, Theatre and Inpatient Services", name: "Dr. Augustine Duke Onyeabochukwu" },
  { role: "Deputy CMAC, Outpatients and Emergency", name: "Rtn Dr J.O.T. Onyia" },
  { role: "DCMAC, Hospital Operations and Outpost", name: "Dr. Kingsley Ekwuazi" },
  { role: "Director, Nursing Services Division", name: "" },
  { role: "Head of Department, Works", name: "" },
  { role: "Head, Legal Unit", name: "Barr Johnson Ozulu" },
  { role: "Senior Special Adviser to the CMD, and Head, Project and Partnership Management Office", name: "Dr Obinna Remigius Okwesili" },
  { role: "Head, Human Resources", name: "Mr. Justin Onyia" },
  { role: "Head, Public Relations", name: "Mr. Boniface Uchelue" },
];

export const expandedManagement = [
  { role: "Head, Audit Department", name: "Mrs Oraguzie Charity Oluchi" },
  { role: "Head, Procurement Department", name: "Mr. Okonkwo C.C" },
  { role: "Director, Security Services", name: "Mr. Barnabas Osuagwu" },
  { role: "Head, Board Secretariat", name: "" },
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
      "The pharmacy page says the Pharmacists Council of Nigeria rated the department among the best in the federation in June 2010.",
      "Published work includes clinical assessment of a prescription, costing, dispensing, and counselling on medicine use.",
      "The hospital lists thirteen pharmacy outlets near clinics and wards, and pharmacies at the outposts in Abagana, Obukpa, and Isuochi.",
      "A drug information service is published for the institution and the general public.",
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
      "The general outpatient page says the department gives primary medical care to outpatient adults from 18 years and above.",
      "Clinics open Monday to Friday, from 8am to 3.30pm, except public holidays.",
      "The page names three locations: Ituku-Ozalla, the Federal Secretariat complex in Enugu for UNTH NHIS enrollees, and the old-site sick bay for staff and students of the UNTH schools.",
      "Patients without a referral who are not in an emergency start here, and the department then refers specialist care.",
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
    name: "Medical Records",
    copy: "The hospital history lists Medical Records among the nine training programmes. The published school page is Health Information Management, leading to National Diploma and Higher National Diploma awards.",
  },
  {
    name: "Medical Laboratory Science",
    copy: "The hospital history lists Medical Laboratory Science among the nine training schools and programmes.",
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
    date: "14 December 2026",
    title: "Internship CBT invitation for shortlisted candidates",
    copy: "UNTH invited shortlisted candidates for the 2026 internship computer-based test, published for Monday, 14 December 2026.",
    href: "https://unth.edu.ng/unth-ituku-ozalla-invites-shortlisted-candidates-for-2026-internship-cbt/",
  },
  {
    date: "24 November 2026",
    title: "Second town hall meeting of 2026",
    copy: "Management and staff met on staff welfare, service delivery, and institutional development.",
    href: "https://unth.edu.ng/unth-holds-second-town-hall-meeting-of-2026-discusses-staff-welfare-and-institutional-development/",
  },
  {
    date: "2026",
    title: "Call for applications into vacant positions",
    copy: "The hospital invited applications for vacant clinical, allied health, technical, and administrative positions.",
    href: "https://unth.edu.ng/call-for-applications-into-vacant-positions-at-unth-ituku-ozalla-enugu/",
  },
  {
    date: "2026",
    title: "CMD delivers the 256th UNN inaugural lecture",
    copy: "The hospital published a note on the Chief Medical Director delivering the 256th inaugural lecture of the University of Nigeria.",
    href: "https://unth.edu.ng/unth-celebrates-as-ozo-prof-obinna-onodugo-delivers-the-256th-unn-inaugural-lecture-a-triumph-of-academic-excellence-leadership-and-tradition/",
  },
  {
    date: "28 October 2026",
    title: "Applications for the one-year internship programme",
    copy: "UNTH invited applications for one-year internship posts at Ituku-Ozalla.",
    href: "https://unth.edu.ng/unth-enugu-invites-applications-for-one-year-internship-programme/",
  },
  {
    date: "20 October 2026",
    title: "Permanent cancer screening centre commissioned",
    copy: "The Chief Medical Director commissioned a permanent cancer screening centre at the hospital.",
    href: "https://unth.edu.ng/cmd-commissions-permanent-cancer-screening-centre-at-unth/",
  },
  {
    date: "14 October 2026",
    title: "Female oncology ward commissioned",
    copy: "The upgraded and renovated female oncology ward was commissioned and handed over to hospital management.",
    href: "https://unth.edu.ng/upgraded-and-renovated-female-oncology-ward-commissioned-and-handed-over-to-management/",
  },
  {
    date: "2026",
    title: "Emergency service and a new ambulance",
    copy: "The hospital published the delivery of a donated ambulance for emergency response and referral.",
    href: "https://unth.edu.ng/unth-steps-up-emergency-services-with-ultramodern-ambulance/",
  },
  {
    date: "2026",
    title: "Partnership with Police Medical Services",
    copy: "UNTH and the Nigeria Police Force Medical Services published a partnership on healthcare delivery, specialist referral, and security in Enugu State.",
    href: "https://unth.edu.ng/unth-and-police-medical-services-partner-to-advance-healthcare-delivery-and-security-in-enugu-state/",
  },
  {
    date: "8 August 2024",
    title: "College of Community Health marks 45 years",
    copy: "The College of Community Health held its 45th anniversary and alumni homecoming at Imoke Hall, Old UNTH.",
    href: "https://unth.edu.ng/college-of-community-health-unth-enugu-celebrates-her-45th-anniversary-alumni-home-coming/",
  },
  {
    date: "10 March 2026",
    title: "Inside the UNTH Foundation",
    copy: "The hospital published a note on the foundation's work in patient support, sanitation, and an endowment fund.",
    href: "https://unth.edu.ng/inside-unth-foundations-mission-to-improve-care-infrastructure-and-patient-support/",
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
