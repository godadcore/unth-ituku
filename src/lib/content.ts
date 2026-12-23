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
  "/services": [
    { href: "/services/emergency", label: "Emergency medicine" },
    { href: "/services/cardiothoracic", label: "Cardiothoracic centre" },
    { href: "/services/ophthalmology", label: "Ophthalmology" },
    { href: "/services/paediatrics", label: "Paediatrics" },
    { href: "/services/dentistry", label: "Restorative dentistry" },
    { href: "/services/physiotherapy", label: "Physiotherapy" },
    { href: "/services/pharmacy", label: "Pharmacy" },
    { href: "/services/outpatient", label: "General outpatient" },
    { href: "/patients", label: "Patients" },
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
  facts: { label: string; value: string }[];
  sections: { title: string; copy?: string; items?: string[] }[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "emergency",
    name: "Emergency medicine",
    kicker: "Open 24 hours",
    summary: "A Class I accident and emergency department, with doctors on seat through the day and night.",
    facts: [
      { label: "Hours", value: "24 hours, every day" },
      { label: "Department", value: "Class I Accident and Emergency" },
      { label: "Theatres", value: "Two casualty theatres" },
      { label: "Phone", value: "0703 132 2008" },
    ],
    sections: [
      {
        title: "How the department works",
        copy: "The hospital describes UNTH as operating a comprehensive Class I Accident and Emergency Department. Doctors are on seat for 24 hours, on a shift basis, and a list of specialists on duty must respond to emergency calls without delay.",
        items: [
          "Daily supervision by a full-time hospital consultant, a Chief Medical Officer, and a Chief Nursing Officer.",
          "Three mobile phone lines for communication and for calling in the staff an emergency needs.",
          "Doctors and nurses in the department are trained in trauma care and emergency care.",
          "Medical and non-medical staff are expected to know basic life support.",
        ],
      },
      {
        title: "What happens on arrival",
        copy: "The department page says every patient brought to Accident and Emergency is given prompt attention within 5 minutes of arrival. Patients who need emergency treatment are admitted and managed there.",
        items: [
          "Two casualty theatres, one for septic cases and one for clean cases.",
          "A critical care unit inside the department for the first resuscitation of severely injured and critically ill patients.",
          "A disaster plan that can be expanded in a mass casualty situation, with periodic drills.",
          "The hospital states that emergency treatment is not free.",
        ],
      },
    ],
    image: "/photos/ambulance.jpg",
    imageAlt: "UNTH staff standing with a hospital ambulance",
  },
  {
    slug: "cardiothoracic",
    name: "Cardiothoracic centre",
    kicker: "Centre of excellence",
    summary: "Heart and chest care, including the open heart surgery that began here in 1974.",
    facts: [
      { label: "Open heart surgery", value: "1974" },
      { label: "National centre", value: "1984" },
      { label: "Building commissioned", value: "2000" },
      { label: "Open heart cases, 1974 to 2000", value: "102" },
    ],
    sections: [
      {
        title: "The centre",
        copy: "The cardiothoracic unit of the Department of Surgery has functioned since the sixties. In 1974 the first open heart surgery in Nigeria was performed there. The centre page says thoracic cases, open heart surgery, pacemaker insertion, and cardiac catheterization have since been handled as routine.",
        items: [
          "In 1984 UNTH was named a National Cardiothoracic Centre of Excellence.",
          "In 2000 the building housing the centre in Enugu was commissioned.",
          "The Kanu Heart Foundation visit to Nigeria was hosted by the centre in June 2003.",
          "The published vision is to equip the centre with a Cath Lab and other equipment for cardiovascular evaluation and intervention.",
        ],
      },
      {
        title: "Service areas",
        items: [
          "Cardiothoracic and vascular surgery",
          "Cardiology",
          "Cardiac anaesthesia",
          "Intensive care",
          "Biomedical engineering",
          "Theatre",
          "Pharmacy",
          "Laboratory medicine",
          "Physiotherapy",
          "Administration and support units",
        ],
      },
      {
        title: "Training published by the centre",
        items: [
          "From 1985 to 2009, thirteen cardiothoracic surgeons and about the same number of cardiologists were trained and certified as consultants.",
          "From 2002 to 2008, ninety-one cardiothoracic and intensive care nurses were trained at the Cardiothoracic School of Nursing.",
          "A 2005 partnership with Innova Children’s Heart Hospital in India led to training for more than ten UNTH staff.",
        ],
      },
    ],
    image: "/photos/theatre.jpg",
    imageAlt: "Cardiothoracic procedure room at UNTH",
  },
  {
    slug: "ophthalmology",
    name: "Ophthalmology",
    kicker: "Eye care",
    summary: "Eye care, training, research, and community outreach, with subspecialty units.",
    facts: [
      { label: "Department began", value: "1977" },
      { label: "Started as", value: "A sub-department of Surgery" },
      { label: "Head of department", value: "Prof. Ifeoma Ezegwui" },
      { label: "Nursing school", value: "12-month ophthalmic nursing" },
    ],
    sections: [
      {
        title: "History and aim",
        copy: "The department page says ophthalmology at UNTH came into being in 1977, first as a sub-department of Surgery. The published goal is to grow into a full Institute of Ophthalmology. The mission is to make the department a hub of ophthalmic research, training, and clinical service in Nigeria and the West African sub-region.",
      },
      {
        title: "Subspecialty units",
        items: [
          "Paediatric ophthalmology and strabismus",
          "Glaucoma",
          "Public eye health",
          "Anterior segment and cornea",
          "Vitreo-retina",
          "Neuro-ophthalmology",
          "Oculoplasty",
          "Low vision rehabilitation",
        ],
      },
      {
        title: "Training, research, and outreach",
        items: [
          "Undergraduate teaching so medical graduates can work in primary eye care.",
          "Residency training for doctors becoming ophthalmologists.",
          "Continuing medical education for doctors and allied professionals.",
          "Community eye outreaches and public enlightenment on eye care.",
          "Research includes a refractive error study in children in the South East, supported by TETFund, and the H3 Africa glaucoma genetics study.",
          "Published collaborations include the Commonwealth Eye Health Consortium, Aravind Eye Hospital, and LV Prasad Eye Institute.",
        ],
      },
    ],
    image: "/photos/clinicians.jpg",
    imageAlt: "UNTH clinicians in a hospital corridor at Ituku-Ozalla",
  },
  {
    slug: "paediatrics",
    name: "Paediatrics",
    kicker: "Child health",
    summary: "Child health clinics, wards, emergency care, and residency training.",
    facts: [
      { label: "Full department", value: "1973" },
      { label: "Residency training", value: "From 1977" },
      { label: "Head of department", value: "Prof. Anthony N. Ikefuna" },
      { label: "Institute of Child Health", value: "1987" },
    ],
    sections: [
      {
        title: "The department",
        copy: "The department page says paediatrics began as a sub-department of Medicine in 1967 and became a full department in 1973. Residency training started in 1977. The page says the department currently has honorary consultants, a hospital consultant, lecturers, resident doctors, and house officers.",
        items: [
          "Vision: to be one of the best centres for postgraduate training in paediatrics in Nigeria and beyond.",
          "Mission includes training specialists, rendering clinical service, and supporting teaching.",
          "The residency programme runs for six years, in junior and senior stages.",
        ],
      },
      {
        title: "Firms and clinics",
        items: [
          "Neonatal medicine, emergency paediatrics, endocrine and metabolic disorders, cardiology, and adolescent health.",
          "Nephrology, neurology, haematology and oncology, infectious diseases, gastroenterology, respirology, general paediatrics, and community paediatrics.",
          "Specialty clinics include cardiac, haematology and oncology, adolescent, neurology, nephrology, HIV and infectious disease, neonatology, pulmonology, endocrinology, gastroenterology, and community paediatrics.",
          "Published clinic days run from Monday to Friday across those specialty clinics.",
        ],
      },
      {
        title: "Facilities and the Institute of Child Health",
        items: [
          "Children Emergency Room beside the main casualty.",
          "Children’s outpatient clinic, neonatal clinic, newborn special care unit, and wards 6A and 6B.",
          "The Institute of Child Health was established in 1987. Its services run Monday to Friday.",
          "Institute services include a child health clinic, growth monitoring, school health, nutrition rehabilitation, counselling, health education, and community outreach.",
        ],
      },
    ],
    image: "/photos/wards.jpg",
    imageAlt: "Aerial view of UNTH ward blocks at Ituku-Ozalla",
  },
  {
    slug: "dentistry",
    name: "Restorative dentistry",
    kicker: "Dental care",
    summary: "Restorative dental care, one of the clinical dental services at UNTH.",
    facts: [
      { label: "Head of department", value: "Prof. Christopher I. Udoye" },
      { label: "Service arm", value: "One of five clinical dental services" },
      { label: "Related department", value: "Preventive dentistry" },
      { label: "Phone", value: "0703 132 2008" },
    ],
    sections: [
      {
        title: "What the department publishes",
        copy: "The restorative dentistry page says the department renders restorative dental care as part of a person’s wider health care. It shares the vision and mission of UNTH. The department mission is prompt restorative care using proven treatments and high quality dental materials.",
      },
      {
        title: "Services named by the department",
        items: [
          "Conservation",
          "Endodontics",
          "Removable partial and full denture prostheses",
          "Fixed partial denture prosthodontics",
        ],
      },
      {
        title: "Who the page names",
        copy: "The department page names Prof. Christopher I. Udoye as head, with consultant, resident, dental surgery, and administrative staff. Preventive dentistry is listed separately among the hospital departments. The heads of department page names Prof. Abigail Ezi Akaji for preventive dentistry.",
      },
    ],
    image: "/photos/wards.jpg",
    imageAlt: "Aerial view of UNTH ward blocks at Ituku-Ozalla",
  },
  {
    slug: "physiotherapy",
    name: "Physiotherapy",
    kicker: "Movement and function",
    summary: "Assessment and treatment to restore movement and function.",
    facts: [
      { label: "Head of department", value: "Dr. Nwigwe E.C." },
      { label: "Seminar", value: "Every Tuesday" },
      { label: "Department meeting", value: "Second Tuesday of the month" },
      { label: "Referral", value: "GOPD, clinics, wards, and other hospitals" },
    ],
    sections: [
      {
        title: "What the department does",
        copy: "The physiotherapy page describes the work as treatment of disease, physical dysfunction, or injury, using physical and chemical methods and therapeutic exercise, to restore movement and function. The published goal is holistic, evidence-based rehabilitation.",
        items: [
          "Peripheral nerve injuries",
          "Stroke",
          "Orthopaedic conditions and sports injuries",
          "Cardiorespiratory conditions, including asthma and pulmonary tuberculosis",
        ],
      },
      {
        title: "Units",
        items: [
          "Adult neurology and medicine, including stroke care.",
          "Orthopaedics, with pre-operative and post-operative care.",
          "Paediatrics and obstetrics and gynaecology.",
          "Cardiopulmonary and intensive care, including care before and after major surgery.",
          "NHIS patients need a referral from the NHIS office in the hospital.",
        ],
      },
      {
        title: "Clinic pattern and training",
        copy: "The department publishes a weekday pattern of clinics, outpatient care, inpatient care, and ward rounds across those units. Intensive care cover is listed as inpatient through the week.",
        items: [
          "A departmental seminar is held every Tuesday.",
          "The department trains physiotherapy interns and takes clinical postings from medical rehabilitation students, nurses, and dietitians.",
          "Physiotherapy is also listed among the service areas of the cardiothoracic centre.",
        ],
      },
    ],
    image: "/photos/staff.jpg",
    imageAlt: "UNTH staff in clinical uniform reviewing notes",
  },
  {
    slug: "pharmacy",
    name: "Pharmacy",
    kicker: "Medicines",
    summary: "Prescription assessment, dispensing, counselling, and pharmacy outlets across the hospital.",
    facts: [
      { label: "Council rating", value: "Among the best in June 2010" },
      { label: "Outlets", value: "Thirteen near clinics and wards" },
      { label: "Outposts", value: "Abagana, Obukpa, and Isuochi" },
      { label: "Head, from the heads page", value: "Pharm. Mrs. Chinelo Ozumba" },
    ],
    sections: [
      {
        title: "Pharmaceutical services",
        copy: "The pharmacy page says the Pharmacists Council of Nigeria rated the department as one of the best in the federation in June 2010. All pharmacies and stores are described as manned by qualified pharmacists.",
        items: [
          "Clinical assessment of a prescription and costing",
          "Dispensing of medicine and sundries",
          "Counselling on medicine use",
          "A drug information service for the hospital and the public",
        ],
      },
      {
        title: "Units named by the department",
        items: [
          "Administrative pharmacy block, casualty pharmacy, and children and outpatient pharmacy",
          "Compounding, medical outpatient pharmacy, and skin and ENT pharmacy",
          "Drug information centre, GOPD pharmacy, and HIV clinic pharmacy",
          "Inpatient medical and surgical pharmacies, and ICU cardiothoracic pharmacy",
          "NHIS pharmacy, oncology pharmacy, main stores, and quality control",
          "Theatre pharmacy and a unit dose dispensing pilot",
        ],
      },
      {
        title: "Oncology pharmacy",
        copy: "The oncology pharmacy page says this arm holds cytotoxic drugs and serves hospitals, clinics, and health centres in the South East. It says oral morphine for palliative care is available in immediate-release liquid and tablet form, and in a controlled-release tablet.",
      },
    ],
    image: "/photos/campus.jpg",
    imageAlt: "Aerial view of the UNTH entrance at Ituku-Ozalla",
  },
  {
    slug: "outpatient",
    name: "General outpatient",
    kicker: "First clinic visit",
    summary: "The first clinic for patients who are not in an emergency and do not have a referral.",
    facts: [
      { label: "Clinic hours", value: "Monday to Friday, 8am to 3.30pm" },
      { label: "Main site", value: "Ituku-Ozalla" },
      { label: "Other locations", value: "Federal Secretariat and old-site sick bay" },
      { label: "Department since", value: "Family Medicine, 27 May 2015" },
    ],
    sections: [
      {
        title: "Who starts here",
        copy: "The GOPD page says the department gives primary care to outpatient adults from 18 years and above. It also says clients below 18 start at the children’s outpatient clinics, and emergencies start at Accident and Emergency. Patients who need a specialist and do not have a current referral start here and are then referred.",
        items: [
          "Main clinic at Ituku-Ozalla.",
          "Federal Secretariat complex, Independence Layout, Enugu, for UNTH NHIS enrollees only.",
          "Old-site sick bay for staff and students of the UNTH schools.",
          "Clinics open Monday to Friday, 8am to 3.30pm, except public holidays.",
        ],
      },
      {
        title: "Services and the visit",
        items: [
          "Weekday adult outpatient consultation and treatment.",
          "Primary care for NHIS enrollees.",
          "Medical examination and fitness certification, including pre-employment checks.",
          "Health education from the hospital health education unit.",
          "New patients obtain a card at medical records, pay at the revenue point, and are scheduled by nurses.",
          "After consultation, patients may be sent to pharmacy, laboratory, a specialist clinic, physiotherapy, or the dietitian.",
        ],
      },
      {
        title: "Family Medicine",
        copy: "The hospital created the Department of Family Medicine on 27 May 2015 to take on the former general outpatient department. That department runs the general outpatient clinic, the NHIS clinic, the clinic at the Federal Secretariat, the mini clinic at the old site, and the rural health unit at Obukpa. The family medicine page names Dr. John Nnaemeka Ofoedu as head of department.",
      },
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

export type Hospital = typeof hospital;
export type NewsItem = (typeof news)[number];
export type School = (typeof schools)[number];
export type Person = { role: string; name: string };
export type AdminUnit = { title: string; copy: string };
export type GalleryShot = (typeof gallery)[number];
export type CareStep = (typeof careSteps)[number];
export type Fact = (typeof publishedFacts)[number];

export type SiteContent = {
  hospital: Hospital;
  films: typeof films;
  gallery: GalleryShot[];
  leaders: Person[];
  expandedManagement: Person[];
  departmentHeads: Person[];
  adminUnits: AdminUnit[];
  publishedFacts: Fact[];
  careSteps: CareStep[];
  services: Service[];
  schools: School[];
  news: NewsItem[];
  values: string[];
  patientRights: string[];
  departments: string[];
};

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

export const fallbackContent: SiteContent = {
  hospital,
  films,
  gallery,
  leaders,
  expandedManagement,
  departmentHeads,
  adminUnits,
  publishedFacts,
  careSteps,
  services,
  schools,
  news,
  values,
  patientRights,
  departments,
};

