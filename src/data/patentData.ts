import { PatentServiceItem } from "../types";

export const PATENT_SERVICES: PatentServiceItem[] = [
  {
    id: "pat-1",
    title: "Patent Prior Art Search & Novelty Assessment",
    iconName: "Search",
    category: "Patent",
    description: "In-depth search across IPO, USPTO, EPO, WIPO, and Google Patents databases to verify patentability, novelty, and non-obviousness before drafting.",
    timeline: "3 to 5 Business Days",
    deliverables: [
      "Comprehensive Patent Search Report",
      "Prior Art Similarity Analysis",
      "Claims Strategy Recommendations",
      "Patentability Scorecard"
    ]
  },
  {
    id: "pat-2",
    title: "Patent Specification Drafting (Provisional & Complete)",
    iconName: "FileText",
    category: "Patent",
    description: "Legal and technical drafting of provisional and complete specifications with detailed descriptions, engineering drawings, and precise independent/dependent claims.",
    timeline: "7 to 10 Business Days",
    deliverables: [
      "Provisional & Complete Specification Document",
      "Engineering Drawings in IPO Format",
      "Claims & Abstract Drafting",
      "Form 1, Form 2, Form 3, Form 5 Filings"
    ]
  },
  {
    id: "pat-3",
    title: "Patent Filing & Examination Assistance (Form 18/18A)",
    iconName: "Send",
    category: "Patent",
    description: "Electronic filing at the Indian Patent Office (E-Filing Portal) with expedited examination requests (Form 18A) for startups, female applicants, and educational institutions.",
    timeline: "Instant E-Filing",
    deliverables: [
      "Official IPO Application Number & CBR Receipt",
      "FER (First Examination Report) Response Drafting",
      "Hearing Representation Support",
      "Grant Certificate Tracking"
    ]
  },
  {
    id: "pat-4",
    title: "Trademark Registration & Brand Identity Protection",
    iconName: "BookmarkCheck",
    category: "Trademark",
    description: "Trademark search, class selection (NICE classification 1-45), filing wordmarks, logos, and taglines, and response to trademark examination objections.",
    timeline: "1 to 2 Days Filing",
    deliverables: [
      "Official ™ Tag Usage Permission",
      "Trademark Filing Receipt",
      "Objection / Hearing Response",
      "Registration Certificate (® Tag)"
    ]
  },
  {
    id: "pat-5",
    title: "Copyright & Industrial Design Registration",
    iconName: "Shield",
    category: "Copyright",
    description: "Securing copyrights for software source code, AI algorithms, books, literary works, and registering 3D aesthetic product shapes under the Industrial Designs Act.",
    timeline: "10 to 14 Business Days",
    deliverables: [
      "Copyright Registration Certificate",
      "Design Registration Number",
      "Source Code Ownership Deed",
      "Plagiarism & Duplication Safeguard"
    ]
  },
  {
    id: "pat-6",
    title: "Startup & MSME Government Registration Consultancy",
    iconName: "Building2",
    category: "Consultancy",
    description: "Assistance with Startup India DPIIT recognition, Udyam MSME registration, 80% rebate on Patent statutory fees, and government incubation grant applications.",
    timeline: "2 to 4 Days",
    deliverables: [
      "DPIIT Certificate for 80% Patent Fee Waiver",
      "Udyam MSME Certificate",
      "Startup Portal Profile Setup",
      "Incubation Support Guidance"
    ]
  },
  {
    id: "pat-7",
    title: "Technology Transfer & IP Licensing Agreement Drafting",
    iconName: "Share2",
    category: "Consultancy",
    description: "Structuring licensing contracts, technology transfer agreements, non-disclosure agreements (NDAs), and royalty sharing deeds between academia and industry.",
    timeline: "5 to 7 Days",
    deliverables: [
      "Legally Binding NDA & Licensing Deed",
      "Royalty Structure Matrix",
      "Technology Valuation Report",
      "IP Commercialization Strategy"
    ]
  }
];

export const PATENT_WORKFLOW_STEPS = [
  { step: "01", title: "Invention Disclosure", desc: "Submit your technical idea or circuit design under strict NDA protection." },
  { step: "02", title: "Prior Art Search", desc: "Global patent database search to confirm novelty and patentability." },
  { step: "03", title: "Drafting Claims & Drawings", desc: "Technical & legal specification drafting with line-diagram illustrations." },
  { step: "04", title: "E-Filing at Patent Office", desc: "Filing Forms 1, 2, 3, 5, 9, and 18 with government fee receipts." },
  { step: "05", title: "FER & Hearing Support", desc: "Expert response to First Examination Reports and technical hearing defense." },
  { step: "06", title: "Patent Grant & Commercialization", desc: "Issuance of Patent Grant Certificate and assistance in tech transfer/licensing." },
];
