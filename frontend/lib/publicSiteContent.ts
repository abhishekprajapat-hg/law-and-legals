import type { Route } from "next";

export interface PublicNavLink {
  label: string;
  href: Route;
}

export const FIRM_NAME = "J and A Associates";

export const CONTACT_INFO = {
  phone: "+91-7489992968",
  email: "info@jandaassociates.in",
  alternateEmail: "jandaassociates2023@gmail.com",
  address:
    "401, 4th floor, Mangal City Mall, Scheme no 54, PU 4, Vijay Nagar, Indore, Madhya Pradesh 452010",
  serviceHours: "24/7 Service"
};

export const PUBLIC_NAV_LINKS: PublicNavLink[] = [
  { label: "Home", href: "/" },
  { label: "Our Expertise", href: "/our-expertise" },
  { label: "Litigation", href: "/litigation" },
  { label: "Non-Litigation", href: "/non-litigation" },
  { label: "Internships", href: "/internships" },
  { label: "Our Clients", href: "/our-clients" },
  { label: "About Us", href: "/about-us" },
  { label: "FAQ", href: "/faq" },
  { label: "Gallery", href: "/gallery1" },
  { label: "Contact", href: "/contact" }
];

export const LEGAL_LINKS: PublicNavLink[] = [
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" }
];

export const ATTORNEY_LINKS: PublicNavLink[] = [
  { label: "JAYESH DOHRIYA", href: "/attorney/jayesh" },
  { label: "AKHIL SINGH THAKUR", href: "/attorney/istiac-hasan" },
  { label: "ABHISHEK PARASHAR", href: "/attorney/riaz-hasan" }
];

export const HOME_HERO = {
  eyebrow: "Expertise You Trust",
  title: "Your Legal Service Partner Is Here",
  description:
    "At J and A associates, we provide legal solutions that matter. Your peace of mind is our priority."
};

export const HOME_SERVICE_PILLS = [
  "Contract and Agreement",
  "Legal Notice",
  "E stamp & Registry"
];

export const ABOUT_SUMMARY = [
  "Welcome to J and A associates, your trusted legal partner committed to providing comprehensive and client-focused legal solutions in Indore.",
  "Established with a vision to deliver excellence in legal services, we are a dynamic law firm built on integrity, professionalism, and a strong commitment to justice.",
  "Our team of seasoned legal professionals offers personalized and strategic advice across civil, criminal, property, and corporate matters for individuals and businesses."
];

export const PRACTICE_AREAS = [
  "Criminal Law",
  "Civil Law",
  "Bankruptcy Law",
  "Legal Advisory",
  "Family Law",
  "Commercial Law",
  "Real Estate Law",
  "Arbitration"
];

export const EXPERTISE_OVERVIEW = [
  {
    title: "Litigation",
    description: "Dispute resolution through legal processes and strategies."
  },
  {
    title: "Non-Litigation",
    description: "Alternative legal dispute resolution methods and advisory support outside court."
  }
];

export const CLIENT_TESTIMONIALS = [
  {
    client: "Virtual Coworks",
    category: "Coworking Space",
    review:
      "For my legal needs, I had the pleasure of working with J&A Associates and they went above and beyond my expectations."
  },
  {
    client: "Multrix",
    category: "BPO Services",
    review:
      "Excellent communication kept me informed at every stage while the team delivered knowledgeable legal guidance."
  },
  {
    client: "Brainly",
    category: "Business Consultancy Services",
    review:
      "Their legal expertise was clear throughout, and the team understood the intricacies of my matter very well."
  },
  {
    client: "Native Technology",
    category: "Software Development Company",
    review:
      "Their legal knowledge is impressive, communication was responsive, and my concerns were handled professionally."
  }
];

export const FIRM_STATS = [
  { label: "Case Closed", value: "50+" },
  { label: "Expert Attorneys", value: "15+" },
  { label: "Trusted Clients", value: "110+" },
  { label: "Successful Case", value: "30+" }
];

export const FAQ_ITEMS = [
  {
    question: "What types of legal services does your law firm offer?",
    answer:
      "Our law firm offers a comprehensive range of legal services including civil litigation, criminal defense, family law, corporate law, intellectual property, and related advisory support."
  },
  {
    question: "How do I schedule a consultation with your lawyers?",
    answer:
      "You can call our office or submit a request through our website. Our team will quickly coordinate a suitable consultation slot."
  },
  {
    question: "What should I bring to an initial consultation?",
    answer:
      "Bring any relevant documents such as contracts, correspondence, or legal notices. If documents are unavailable, our team will guide you on required information."
  },
  {
    question: "How are legal fees structured, and are payment plans available?",
    answer:
      "Fee structures vary by matter type and complexity. We keep pricing transparent and can discuss flexible payment arrangements where possible."
  },
  {
    question: "Can disputes be resolved without court proceedings?",
    answer:
      "Yes. We support negotiation, mediation, and arbitration where appropriate, which can often be faster and more cost-effective than trial."
  },
  {
    question: "How can I check the status of my case?",
    answer:
      "You can contact our office directly for status updates. We ensure clients stay informed throughout the legal process."
  },
  {
    question: "What preventive legal steps can businesses take?",
    answer:
      "We recommend proactive compliance checks, periodic contract reviews, policy drafting, and legal risk assessment for ongoing operations."
  },
  {
    question: "Do I need a lawyer for a small legal matter?",
    answer:
      "Some matters can be self-managed, but legal consultation helps avoid costly mistakes. We offer consultations to evaluate your specific situation."
  }
];

export const LITIGATION_OVERVIEW =
  "Litigation is the legal process used to resolve disputes within the institutional court system. It covers criminal, civil, family, property, and business disputes through pleadings, evidence, hearings, and judgments.";

export const LITIGATION_SECTIONS = [
  {
    title: "Criminal Cases",
    summary:
      "Criminal litigation involves proceedings initiated by the government for alleged offences and may result in penalties such as fines, probation, or imprisonment.",
    points: [
      "Anticipatory Bail Matters",
      "Bail Matters",
      "Quashment Matters",
      "Defense Trial for Accused",
      "Appeal against Conviction"
    ]
  },
  {
    title: "Matrimonial Disputes",
    summary:
      "Matrimonial litigation handles legal issues arising from marriage and family relationships.",
    points: [
      "Divorce Cases",
      "Mutual Divorce Cases",
      "Maintenance and Alimony",
      "Restitution of Conjugal Rights",
      "Judicial Separation",
      "Child Custody"
    ]
  },
  {
    title: "Corporate and Commercial Disputes",
    summary:
      "Corporate litigation includes conflicts related to contracts, shareholders, operations, and business obligations.",
    points: [
      "Contract Breach Disputes",
      "Shareholder and Partnership Conflicts",
      "Arbitration and Negotiated Settlements",
      "Business Recovery and Enforcement"
    ]
  },
  {
    title: "Civil and Property Disputes",
    summary:
      "Property and civil litigation addresses land, title, possession, succession, and injunction matters.",
    points: [
      "Civil Suit for Partition",
      "Civil Suit for Possession",
      "Civil Suit for Injunction",
      "Succession Applications",
      "Probate and Will Execution"
    ]
  }
];

export const NON_LITIGATION_OVERVIEW =
  "Non-litigation (ADR and transactional practice) focuses on dispute prevention and resolution outside courtroom trial. It includes drafting, compliance, legal notices, registrations, and advisory support.";

export const NON_LITIGATION_GROUPS = [
  {
    title: "Drafting, Agreements, and Compliance",
    points: [
      "Business Contracts and Joint Ventures",
      "Conveyance Deeds and Property Documentation",
      "Code of Conduct and Company By-Laws",
      "Privacy Policies and Employee Agreements",
      "Factory License and Shops & Establishment Compliance",
      "Trademark, IPR, and RERA Registrations"
    ]
  },
  {
    title: "Legal Notices and Registry",
    points: [
      "Cease and Desist Notices",
      "Notice of Default and Eviction Notices",
      "Breach of Contract Notices",
      "Demand Letters",
      "Digital Stamp Duty Processes",
      "Secure Registry and Documentation Workflows"
    ]
  },
  {
    title: "Business and Regulatory Services",
    points: [
      "Society and Company Registration",
      "MSME/Udyam and Trade License",
      "GST Registration and Corporate Compliance",
      "MOU and RFP Drafting",
      "Startup and M&A Advisory",
      "Pre-Mediation and Negotiation Support"
    ]
  }
];

export const INTERN_FORM_FIELDS = [
  "Your Name",
  "Gender",
  "Your Email",
  "Phone Number",
  "Parents Phone Number",
  "Address",
  "Name of College and Place",
  "Current Year of Study",
  "Field of Internship (Litigation / Non-Litigation / Financial Services)",
  "Your Message",
  "Upload Resume"
];

export const ABOUT_PAGE_POINTS = [
  "Expertise Across Diverse Legal Areas",
  "Client-Centric Approach",
  "Commitment to Excellence",
  "Transparent and Open Communication",
  "Tailored Legal Solutions",
  "Timely and Cost-Effective Services"
];

export const DISCLAIMER_PARAGRAPHS = [
  "By accessing this website, you acknowledge that we and our members have not solicited or advertised to you. Your use of information is at your discretion and does not create a lawyer-client relationship.",
  "The material provided is for general informational purposes and should not be treated as solicitation or legal advice. Independent verification and legal consultation are recommended before acting.",
  "In compliance with Bar Council regulations, solicitation and advertising are prohibited. Website content is limited to publicly available information about J and A associates.",
  "Users are advised not to share confidential information through open website communication channels. Exchange of information through such channels is at the user's risk.",
  "Cookies may be used to improve browsing experience. Continued use of the website implies consent for cookie usage."
];

export const TERMS_PARAGRAPHS = [
  "By accessing this website, you confirm that you have read and agreed to these Terms of Use. If you do not agree, please discontinue use of the website.",
  "Before use, users are encouraged to review the privacy policy to understand data collection and handling practices.",
  "Use of this website is intended for users 18 years and above. J&A Associates is not responsible for liabilities arising from age misrepresentation.",
  "All materials, trademarks, and intellectual property on this website belong to J&A Associates or authorized entities. Unauthorized reproduction is prohibited.",
  "Users may be required to provide account information and are responsible for maintaining account security and activity under their credentials.",
  "These terms are governed by the laws of India. Disputes shall be subject to courts and arbitration forums having jurisdiction in India.",
  "Users agree to indemnify J&A Associates from claims arising from misuse of website services. J&A Associates may update these terms at any time."
];

export const PRIVACY_PARAGRAPHS = [
  "Our website address is https://jandaassociates.in/. We may collect data shared in comment forms, including IP address and browser user-agent information for spam protection.",
  "Users should avoid uploading media containing embedded location metadata (EXIF GPS), as visitors may extract that information.",
  "Cookies may be used for convenience, login sessions, and preference storage. Cookie duration depends on activity context.",
  "Embedded content from third-party platforms may collect data, use cookies, and monitor interactions according to those platforms' policies.",
  "If you request password reset, your IP address may be included in the reset email for security.",
  "Comments and metadata may be retained to enable moderation workflows. Registered users may view or update profile data, subject to platform permissions.",
  "Users may request export or deletion of personal data where legally applicable, excluding records required for legal, administrative, or security obligations.",
  "Visitor comments may be processed through automated spam detection services."
];

export interface AttorneyProfile {
  slug: "jayesh" | "istiac-hasan" | "riaz-hasan";
  name: string;
  designation: string;
  email: string;
  phone?: string;
  specialization?: string;
  education?: string;
  practiceAreas: string[];
  metrics?: Array<{ label: string; value: string }>;
}

export const ATTORNEY_PROFILES: AttorneyProfile[] = [
  {
    slug: "jayesh",
    name: "JAYESH DOHRIYA",
    designation: "CEO & Founder",
    email: "info@jandaassociates.in",
    phone: "07489992968",
    education: "BALLB",
    practiceAreas: ["Business Law", "Family Law", "Traffic Law", "Property Law"],
    metrics: [
      { label: "Business Law", value: "95%" },
      { label: "Family Law", value: "80%" },
      { label: "Traffic Law", value: "88%" },
      { label: "Property Law", value: "75%" }
    ]
  },
  {
    slug: "istiac-hasan",
    name: "AKHIL SINGH THAKUR",
    designation: "Coo & Co-founder",
    email: "info@jandaassociates.in",
    practiceAreas: [
      "Criminal Law",
      "Bankruptcy Law",
      "International Law",
      "Property Law",
      "Family Law",
      "Business Law"
    ]
  },
  {
    slug: "riaz-hasan",
    name: "ABHISHEK PARASHAR",
    designation: "ADVOCATE (M.P HIGH COURT)",
    email: "info@jandaassociates.in",
    specialization: "Corporate Law",
    practiceAreas: [
      "Criminal Law",
      "Bankruptcy Law",
      "International Law",
      "Property Law",
      "Family Law",
      "Business Law"
    ]
  }
];
