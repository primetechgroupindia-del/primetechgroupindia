import { JournalPaper, EditorialBoardMember, JournalTrack } from "../types";

export const JOURNAL_METADATA = {
  name: "Prime Journal of Science, Engineering & Innovation",
  shortName: "PJSEI",
  tagline: "An International Double-Blind Peer-Reviewed Multidisciplinary Research Journal",
  publisher: "Prime Tech Group",
  establishedYear: 2026,
  status: "Inaugural Issue in Progress",
  issnStatus: "ISSN Application & Registration in Process for Inaugural Issue",
  doiStatus: "Crossref DOI Assignment on Final Acceptance",
  frequency: "Bi-Monthly (6 Issues per Year)",
  reviewProcess: "Double-Blind Peer Review (14–21 Days Turnaround)",
  accessType: "Gold Open Access (CC BY 4.0 Creative Commons)",
  currentIssue: {
    volume: "Volume 1",
    issue: "Issue 1 (Inaugural Issue)",
    period: "May – June 2026",
    status: "Call for Papers Active / Submissions Open",
    totalArticles: 0,
    publishedDate: "In Progress",
  },
  callForPapers: {
    targetIssue: "Volume 1, Issue 1 (Inaugural Founding Issue)",
    theme: "Frontiers of Science, Engineering, Artificial Intelligence & Industrial Innovation",
    manuscriptDeadline: "Submissions Open for Issue 1",
    firstDecision: "Within 14–21 Days",
    expectedPublication: "Upon Peer Review & Acceptance",
    fastTrackAvailable: true,
  },
  metrics: [
    { label: "Current Issue", value: "Vol. 1, Iss. 1", sub: "Inaugural Founding Issue" },
    { label: "Review Policy", value: "Double-Blind", sub: "2-3 Independent Peer Reviewers" },
    { label: "Average Review Period", value: "14–21 Days", sub: "Rapid Academic Decision" },
    { label: "Plagiarism Tolerance", value: "<10%", sub: "Turnitin / iThenticate Strict" },
    { label: "Open Access", value: "Gold Open Access", sub: "CC BY 4.0 Attribution License" },
    { label: "Technical Tracks", value: "6 Disciplines", sub: "Multidisciplinary Science & Tech" },
  ],
  indexingPartners: [
    { name: "Gold Open Access", type: "Creative Commons CC BY 4.0 License", verified: true },
    { name: "Crossref DOI Integration", type: "Digital Object Identifier for Published Papers", verified: true },
    { name: "Google Scholar Roadmap", type: "Immediate Metadata Indexing on Issue Launch", verified: true },
    { name: "PKP Open Archives", type: "OAI-PMH Compliant Metadata Harvesting", verified: true },
    { name: "Strict Plagiarism Screening", type: "Turnitin / iThenticate Screening Protocol", verified: true },
    { name: "UGC-CARE Standards Aligned", type: "Rigorous Peer Review Benchmarks", verified: true },
  ],
  apcInfo: {
    inauguralOffer: "Inaugural Issue Waiver: Highly subsidized / fee waivers available for early scholars and student researchers submitting for Volume 1, Issue 1.",
    standardInfo: "Transparent nominal Article Processing Charge (APC) applies only upon final editorial acceptance to cover typesetting, DOI registration, and lifetime open-access hosting.",
    waivers: "Full & partial waivers available for deserving students, research scholars, and independent innovators upon request.",
  },
  editorialSecretariat: {
    office: "Editorial & Academic Cell, Prime Tech Group",
    address: "Kalyan (West), Thane District, Maharashtra - 421301, India",
    email: "pjsei.editor@primetechgroup.in",
    contactPhone: "+91 88888 88888",
    invitation: "Applications are actively invited from Professors, Associate Professors, Ph.D. Supervisors, and Senior Industrial Researchers to join the Inaugural Editorial Board and Reviewer Panel."
  }
};

export const JOURNAL_TRACKS: { id: JournalTrack; label: string; icon: string; description: string }[] = [
  {
    id: "Artificial Intelligence & Data Science",
    label: "AI, Machine Learning & Data Science",
    icon: "Brain",
    description: "Deep learning models, computer vision, NLP transformers, explainable AI, neural architectures and predictive big-data analytics."
  },
  {
    id: "Electronics, Embedded Systems & IoT",
    label: "Electronics, VLSI & IoT Systems",
    icon: "Cpu",
    description: "ESP32/ARM SoC design, RTOS firmware, low-power LoRaWAN sensor nodes, FPGA synthesis, and hardware security."
  },
  {
    id: "Mechanical, Robotics & Automation",
    label: "Mechanical, Mechatronics & Robotics",
    icon: "Cog",
    description: "Autonomous rovers, ROS2 kinematics, finite element analysis (FEA), computational fluid dynamics (CFD), and additive manufacturing."
  },
  {
    id: "Civil, Structural & Environmental Engineering",
    label: "Civil, Green Tech & Environmental",
    icon: "Building",
    description: "Smart geopolymer concrete, GIS hydrological modeling, seismic isolation, wastewater purification, and sustainable urban infrastructure."
  },
  {
    id: "Applied Physics, Chemistry & Materials Science",
    label: "Applied Physics, Chemistry & Materials",
    icon: "Microscope",
    description: "Photovoltaic perovskite nanostructures, polymer nanocomposites, catalytic reaction kinetics, and quantum simulation."
  },
  {
    id: "Energy Systems & Electrical Engineering",
    label: "Renewable Energy & Power Engineering",
    icon: "Zap",
    description: "Smart microgrid optimization, MPPT solar inverters, BMS thermal runaways in EV batteries, and high-voltage substation telemetry."
  }
];

// No fake members - authentic invitation and forming board for Volume 1, Issue 1
export const EDITORIAL_BOARD_MEMBERS: EditorialBoardMember[] = [];

// No fake papers - 1st issue is in progress and actively inviting submissions!
export const PUBLISHED_JOURNAL_PAPERS: JournalPaper[] = [];

export const PEER_REVIEW_STAGES = [
  {
    step: "01",
    title: "Manuscript Submission & Initial Desk Screening",
    duration: "1–3 Days",
    desc: "Manuscript receives an official tracking ID. The Editorial Secretariat conducts Turnitin plagiarism check (<10% similarity required), scope verification, and author guideline checks."
  },
  {
    step: "02",
    title: "Double-Blind Peer Review Assignment",
    duration: "7–14 Days",
    desc: "Anonymized manuscript is assigned to two independent domain experts for thorough technical validation, methodology review, and original contribution assessment."
  },
  {
    step: "03",
    title: "Review Decision & Author Revision",
    duration: "3–7 Days",
    desc: "Authors receive consolidated feedback: Accept as is, Minor Revision, Major Revision, or Reject. Revised draft with point-by-point rebuttal is submitted."
  },
  {
    step: "04",
    title: "Final Acceptance & Typesetting Proof",
    duration: "2–4 Days",
    desc: "Upon editorial acceptance, the paper is typeset in official PJSEI layout. Corresponding author verifies proofs, equations, citations, and author affiliations."
  },
  {
    step: "05",
    title: "Publication in Volume 1, Issue 1 & Open Access Release",
    duration: "Immediate",
    desc: "Article is published online under Gold Open Access (CC BY 4.0), assigned DOI, and the authors receive the official Certificate of Publication."
  }
];

export const AUTHOR_GUIDELINES_CHECKLIST = [
  {
    heading: "Originality & Plagiarism Policy",
    rule: "Manuscripts must present 100% original, unpublished work not under concurrent review elsewhere. Plagiarism similarity must be under 10% on Turnitin / iThenticate (excluding references)."
  },
  {
    heading: "Manuscript Structure",
    rule: "Title (concise and specific), Abstract (150–250 words, self-contained), 4–6 Keywords, Introduction, Materials & Methodology, Experimental / Analytical Results, Discussion, Conclusion, and References."
  },
  {
    heading: "Standard Paper Formatting",
    rule: "Double-column standard IEEE / PJSEI conference & journal format, 10pt Times New Roman, single-spaced, minimum 5 pages and maximum 16 pages. High-resolution figures (300 DPI minimum)."
  },
  {
    heading: "Reference & Citation Style",
    rule: "IEEE numeric citation format [1], [2] in sequence. Include active Crossref DOIs or URLs for references wherever available."
  },
  {
    heading: "Gold Open Access Licensing",
    rule: "All accepted papers in Volume 1, Issue 1 will be published under the Creative Commons Attribution 4.0 International License (CC BY 4.0), allowing global download, reading, and citation."
  },
  {
    heading: "Publication Ethics & COPE Compliance",
    rule: "PJSEI strictly adheres to the ethical standards established by the Committee on Publication Ethics (COPE) regarding authorship integrity, conflict of interest disclosure, and data authenticity."
  }
];
