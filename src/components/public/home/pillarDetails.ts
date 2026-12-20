// Long-form detail revealed by each pillar's "See more" control on the homepage.
// Wording is the association's own, kept exactly as supplied; only the leading
// number/letter of each heading is lifted into its own layout column so it can
// never collide with the heading text.

export type DetailBlock =
  | { kind: 'title'; text: string }
  | { kind: 'org'; text: string }
  | { kind: 'text'; text: string }
  | { kind: 'section'; label: string; title: string }
  | { kind: 'subsection'; label: string; title: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'vision'; title: string; text: string }
  | { kind: 'tagline'; text: string }

export const NETWORK_DETAILS: DetailBlock[] = [
  {"kind": "title", "text": "NETWORK & MENTORSHIP"},
  {"kind": "org", "text": "Maharashtra Medical Students Association (MMSA)"},
  {"kind": "text", "text": "Objective: To build a strong statewide, nationwide and international network connecting medical students with experienced professionals, mentors, institutions, healthcare organisations and career opportunities."},
  {"kind": "section", "label": "1.", "title": "PROFESSIONAL NETWORKING"},
  {"kind": "list", "items": ["Statewide & Nationwide Medical Student Networking", "Inter-College & Inter-State Collaborations", "National Medical Students' Associations Network", "Senior-Junior & Alumni Networking", "Doctors, Specialists, Professors & Researchers Network", "Medical Administrators & Healthcare Professionals Network", "National & International Professional Connections"]},
  {"kind": "section", "label": "2.", "title": "MENTORSHIP PROGRAMMES"},
  {"kind": "list", "items": ["Senior-Junior Mentorship", "Doctor-to-Student Mentorship", "Academic & Clinical Mentorship", "Research & Publication Guidance", "NEET-PG & INI-CET Guidance", "Speciality Selection & Career Planning", "Leadership & Personality Development", "Professional Skills & Career Mentorship"]},
  {"kind": "section", "label": "3.", "title": "CAREER & PROFESSIONAL GROWTH"},
  {"kind": "list", "items": ["Government & Private Healthcare Career Guidance", "Hospital Administration & Management Exposure", "Healthcare Corporate Sector Networking", "Medical Entrepreneurship & Startup Mentorship", "Medical Technology & Health-Tech Opportunities", "Fellowships, Internships & Observership Guidance", "National & International Career Opportunities", "Financial Literacy & Professional Development"]},
  {"kind": "section", "label": "4.", "title": "LEADERSHIP & PERSONALITY DEVELOPMENT"},
  {"kind": "list", "items": ["Student Leadership Development", "Communication & Public Speaking", "Personality Development", "Team Management & Organisational Skills", "Public Relations & Professional Etiquette", "Negotiation & Administrative Skills", "Event & Institutional Leadership", "Financial Literacy & Professional Planning"]},
  {"kind": "section", "label": "5.", "title": "INSTITUTIONAL & INDUSTRY COLLABORATIONS"},
  {"kind": "list", "items": ["Medical Colleges & Universities", "Hospitals & Healthcare Institutions", "Research Organisations & Academic Institutions", "Healthcare Companies & Corporate Organisations", "Industry-Academia Collaborations", "National & International Medical Organisations", "Professional Conferences, Summits & Exchange Programmes"]},
  {"kind": "section", "label": "6.", "title": "MMSA NETWORKING INITIATIVES"},
  {"kind": "list", "items": ["MMSA Student Connect", "MMSA Senior-Junior Connect", "MMSA Doctors & Experts Network", "MMSA Alumni Network", "MMSA Career & Mentor Directory", "MMSA Leadership Development Programme", "MMSA National Networking Summit", "College-Level Networking Representatives", "Divisional Networking Meets", "Professional Networking Directory"]},
  {"kind": "section", "label": "7.", "title": "NATIONAL & INTERNATIONAL NETWORKING"},
  {"kind": "list", "items": ["Nationwide Medical Student Networking", "Connections with Medical Students' Associations Across India", "State-to-State Medical Student Collaborations", "National Doctors & Healthcare Professionals Network", "Inter-State Senior-Junior Mentorship", "National Academic & Research Collaborations", "Networking with National Medical Institutions and Organisations", "National-Level Conferences, Summits & Exchange Programmes", "Cross-State Internship, Observership & Career Opportunities", "National Healthcare Industry & Corporate Networking", "International Medical Student & Professional Networking", "Building a Unified National Medical Student Community"]},
  {"kind": "vision", "title": "OUR VISION", "text": "To connect every medical student with the right mentors, professionals, institutions and opportunities across Maharashtra, India and beyond — building a powerful network for academic growth, career advancement, leadership and professional success."},
  {"kind": "tagline", "text": "MMSA – Connect. Learn. Grow. Lead."},
]

export const CME_DETAILS: DetailBlock[] = [
  {"kind": "title", "text": "CME & RESEARCH DEPARTMENT"},
  {"kind": "org", "text": "Maharashtra Medical Students Association (MMSA)"},
  {"kind": "section", "label": "1.", "title": "RESEARCH – Complete Student Research Support"},
  {"kind": "text", "text": "Objective: To make research guidance, mentorship and opportunities accessible to every medical student across Maharashtra, irrespective of their college, location or available resources."},
  {"kind": "subsection", "label": "A.", "title": "Research Guidance & Training"},
  {"kind": "list", "items": ["Research Topic Selection", "Research Question Formulation", "Research Design & Methodology", "Literature Search & Review", "PubMed, Google Scholar & Research Database Training", "Basic Biostatistics & Data Analysis", "Sample Size Calculation", "Data Collection & Interpretation", "Research Ethics & IEC Approval Guidance", "Informed Consent & Patient Confidentiality", "Scientific Writing & Manuscript Preparation"]},
  {"kind": "subsection", "label": "B.", "title": "Research Projects & Publications"},
  {"kind": "list", "items": ["ICMR-STS Project Guidance", "Undergraduate Research Project Assistance", "Case Report & Case Series Writing", "Review Article & Original Research Guidance", "Dissertation & Thesis Mentorship", "Journal Selection & Publication Guidance", "Abstract Writing", "Poster & Paper Presentation Preparation", "Conference & Research Competition Applications", "Predatory Journal Awareness"]},
  {"kind": "subsection", "label": "C.", "title": "Research Mentorship & Collaboration"},
  {"kind": "list", "items": ["Connect Students with Experienced Doctors and Researchers", "College-Wise Research Mentorship", "Inter-College Research Collaborations", "Research Partnerships Across Medical Institutions", "Senior-Junior Research Mentorship", "Research Co-Author Networking", "Collaboration with Universities and Research Organisations"]},
  {"kind": "subsection", "label": "D.", "title": "Research Opportunities"},
  {"kind": "list", "items": ["Research Internship & Observership Information", "ICMR and Other Research Fellowship Awareness", "National & International Research Programmes", "Research Grants & Funding Opportunities", "Student Research Symposiums", "Research Competitions and Conferences", "Medical Innovation & Healthcare Research Initiatives"]},
  {"kind": "subsection", "label": "E.", "title": "Research Accessibility for Every College"},
  {"kind": "list", "items": ["Research Awareness Programmes in Small and Remote Colleges", "Online Research Mentorship", "Free Introductory Research Workshops", "Common Research Resource Library", "College-Level Research Coordinators", "Statewide Student Research Network", "Equal Access to Research Opportunities"]},
  {"kind": "section", "label": "2.", "title": "CME – CONTINUING MEDICAL EDUCATION"},
  {"kind": "text", "text": "Objective: To provide quality medical education, clinical exposure, practical learning and expert knowledge to medical students across Maharashtra."},
  {"kind": "subsection", "label": "A.", "title": "Expert Academic Lectures"},
  {"kind": "list", "items": ["Lectures by Renowned Doctors and Specialists", "Subject-Wise Clinical Updates", "Recent Advances in Medicine", "Evidence-Based Medicine", "National Treatment Guidelines", "Emerging Diseases & Public Health Updates"]},
  {"kind": "subsection", "label": "B.", "title": "Clinical & Practical Workshops"},
  {"kind": "list", "items": ["Basic & Advanced Life Support Training", "ECG Interpretation", "X-Ray & Radiology Interpretation", "Suturing & Basic Surgical Skills", "Clinical Examination Skills", "Emergency Medicine Workshops", "Point-of-Care Ultrasound Exposure", "Simulation-Based Learning", "Hands-On Clinical Workshops"]},
  {"kind": "subsection", "label": "C.", "title": "Speciality-Based CME Programmes"},
  {"kind": "list", "items": ["General Medicine & Allied Specialities", "General Surgery & Allied Specialities", "Obstetrics & Gynaecology", "Paediatrics", "Orthopaedics", "Psychiatry", "Dermatology", "Radiology", "Anaesthesia & Emergency Medicine", "Community Medicine"]},
  {"kind": "subsection", "label": "D.", "title": "Academic Competitions & Events"},
  {"kind": "list", "items": ["State-Level Medical Quiz Competitions", "Clinical Case Presentation", "Poster Presentation Competitions", "Research Paper Presentation", "Journal Club Activities", "Inter-College Academic Competitions", "Medical Conferences & Seminars", "Annual Maharashtra Medical Students Academic Summit"]},
  {"kind": "subsection", "label": "E.", "title": "Career & Future Medical Education"},
  {"kind": "list", "items": ["NEET-PG & INI-CET Orientation", "Speciality Selection Guidance", "Medical Residency & Career Planning", "Fellowship & Higher Education Awareness", "National & International Medical Education Opportunities", "Medical Technology & Artificial Intelligence in Healthcare", "Medical Entrepreneurship & Healthcare Innovation", "Future Corporate Healthcare Opportunities"]},
  {"kind": "subsection", "label": "F.", "title": "CME Accessibility & Outreach"},
  {"kind": "list", "items": ["Online Webinars Accessible to Every College", "Offline CME Programmes Across All 8 Divisions", "District-Level Academic Activities", "Collaboration with Medical Colleges & Hospitals", "Expert Lecture Recordings & Learning Resources", "Certificates for Eligible Participants"]},
  {"kind": "section", "label": "3.", "title": "MMSA IMPLEMENTATION MODEL"},
  {"kind": "list", "items": ["State-Level CME & Research Department", "Divisional Academic & Research Teams", "District-Level Academic Coordinators", "College-Level Research & CME Representatives", "Statewide Research Mentorship Network", "Regular Online and Offline Academic Activities", "Centralised Research Helpdesk", "Common Academic Resource Library"]},
  {"kind": "section", "label": "4.", "title": "MMSA RESEARCH HELPDESK"},
  {"kind": "text", "text": "A dedicated support system where every medical student can seek assistance regarding:"},
  {"kind": "list", "items": ["Research Topic Selection", "Project Development", "ICMR-STS Guidance", "Research Methodology", "Statistical Support", "Publication & Manuscript Guidance", "Research Mentorship", "Research Collaborations", "Internship & Fellowship Opportunities"]},
  {"kind": "vision", "title": "OUR VISION", "text": "To bring research, knowledge, innovation and quality medical education to every medical college across Maharashtra — from metropolitan institutions to the smallest colleges in remote districts."},
  {"kind": "tagline", "text": "MMSA – Equal Opportunities. Academic Excellence. Research for the Future."},
]
