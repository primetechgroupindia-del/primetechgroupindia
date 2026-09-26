import { OnlineServiceItem } from "../types";

export const ONLINE_SERVICES: OnlineServiceItem[] = [
  {
    id: "serv-01",
    title: "Engineering Assignment & Project Report Drafting",
    category: "Academic & Research",
    description: "Custom, plagiarism-free engineering assignments, MATLAB scripts, project synopsis documents, and literature review reports tailored to university rubrics.",
    iconName: "FileSpreadsheet",
    deliverables: ["Complete DOCX & PDF Report", "Source Code & Circuit Diagrams", "Plagiarism Report (<5%)", "Presentation Slides (PPT)"],
    popularTag: "Most Requested"
  },
  {
    id: "serv-02",
    title: "IEEE / Scopus Paper Formatting & Journal Assistance",
    category: "Academic & Research",
    description: "End-to-end assistance in transforming raw project findings into double-column IEEE, Elsevier, Springer, or Wiley conference and journal paper formats.",
    iconName: "BookMarked",
    deliverables: ["LaTeX & Word Camera-Ready Paper", "High-Resolution Circuit Vector Graphics", "Journal Selection Guidance", "Reviewer Response Drafting"]
  },
  {
    id: "serv-03",
    title: "Turnitin / iThenticate Plagiarism Checking & Reduction",
    category: "Academic & Research",
    description: "Official Turnitin plagiarism scan with line-by-line AI detection analysis and expert rephrasing to bring similarity below 10%.",
    iconName: "CheckCircle",
    deliverables: ["Official Turnitin Digital Receipt", "AI-Generated Content Percentage", "Rephrased Final Document"],
    popularTag: "Express 24h"
  },
  {
    id: "serv-04",
    title: "PhD Dissertation & MTech Thesis Technical Guidance",
    category: "Academic & Research",
    description: "Methodology formulation, simulation script verification (MATLAB, ANSYS, COMSOL, Python), chapter writing, and viva voce defense presentation preparation.",
    iconName: "GraduationCap",
    deliverables: ["Chapter-wise Thesis Drafts", "Simulation Source Files & Datasets", "Viva Defense Slide Deck", "Publication Chapter Extracts"]
  },
  {
    id: "serv-05",
    title: "Custom PCB Layout, Schematic & Gerber Generation",
    category: "Technical & CAD",
    description: "Professional KiCad / Altium 2-layer to 8-layer PCB design with impedance matching, BOM generation, and SMT assembly file export.",
    iconName: "Cpu",
    deliverables: ["Schematic PDF & KiCad Source", "Gerber Files & NC Drill Files", "BOM with Digikey/Mouser Part Numbers", "3D STEP Model"]
  },
  {
    id: "serv-06",
    title: "3D CAD Modeling, Finite Element & CFD Simulation",
    category: "Technical & CAD",
    description: "SolidWorks/Fusion 360 parametric 3D CAD modeling, ANSYS structural stress analysis, thermal distribution, and fluid flow CFD simulations.",
    iconName: "Box",
    deliverables: ["Parametric 3D STEP / IGES Files", "ANSYS Stress Heatmaps & FEA Reports", "High-Resolution Renderings"]
  },
  {
    id: "serv-07",
    title: "Custom Software, Web App & Android Solutions",
    category: "Software & AI",
    description: "Modern web portals (React/Tailwind/Node.js), Android apps (Flutter/React Native), Python automation scripts, and custom AI model fine-tuning.",
    iconName: "Code",
    deliverables: ["Full Source Code on GitHub", "Deployment on Vercel/Cloud Run", "REST API Documentation", "Admin Control Panel"]
  },
  {
    id: "serv-08",
    title: "Certificate Internships & Hands-On Skill Training",
    category: "Training & Internships",
    description: "1-Month to 6-Month hands-on internship programs in IoT, Embedded Systems, AI/ML, PCB Design, Robotics, and Patent Law with government-recognized certification.",
    iconName: "Award",
    deliverables: ["Verified Industry Internship Certificate", "Live Project Portfolio", "Letter of Recommendation (LOR)", "Placement Portal Access"],
    popularTag: "Govt. & MSME Aligned"
  }
];

export const CONSULTANCY_SERVICES = [
  {
    title: "PhD & MTech Research Project Consultancy",
    desc: "Complete guidance for novel research problem formulation, simulation setup, experimental validation, and high-impact Q1/Q2 journal submissions.",
    icon: "Compass"
  },
  {
    title: "Government & DST Grant Proposal Writing",
    desc: "Assistance in preparing R&D grant applications for DST, SERB, AICTE, ISRO, BIRAC, and BIRAC-BIG innovation funding.",
    icon: "Coins"
  },
  {
    title: "University Laboratory Setup & Modernization",
    desc: "Turnkey establishment of IoT Labs, Robotics Workstations, PCB Fabrication Benches, and AI Compute Workstations in engineering colleges.",
    icon: "Wrench"
  },
  {
    title: "Faculty Development Programs (FDP) & Workshops",
    desc: "Custom hands-on FDPs and student bootcamps on IoT, Embedded Systems, Edge AI, Patenting, and LaTeX paper writing.",
    icon: "Users"
  }
];
