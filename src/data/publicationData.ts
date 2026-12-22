export type PublicationAuthor = {
  id: string;
  name: string;
  qualifications: string;
  affiliation: string;
  role?: string;
  subject?: "Physics" | "Chemistry" | "General Science" | "Engineering Chemistry" | "Economics" | "Agricultural Economics" | string;
  bio?: string;
};

export type PublishedBook = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  targetAudience: string;
  universityOrBoard: string;
  scheme: string;
  edition: string;
  editionDate: string;
  isbn: string;
  pages: string;
  price?: string;
  language: string;
  publisher: string;
  authors: PublicationAuthor[];
  themeColor: "emerald" | "blue" | "indigo" | "amber" | "green";
  description: string;
  keyHighlights: string[];
  pillars: { title: string; subtitle: string }[];
  syllabus: {
    section: string;
    chapters: { unit: string; title: string; desc: string; topics?: string[] }[];
  }[];
  sampleQuestions: {
    question: string;
    marks: string;
    year: string;
    solutionSnippet: string;
  }[];
};

export const PUBLISHED_BOOKS: PublishedBook[] = [
  {
    id: "book-mumbai-agriculture-economics",
    title: "Indian Agriculture Economics TY BA",
    subtitle: "भारतीय कृषी अर्थशास्त्र • T.Y.B.A. Economics Semester-V",
    badge: "University of Mumbai (NEP 2020)",
    targetAudience: "T.Y.B.A. Economics Semester-V Students, Researchers & Academicians",
    universityOrBoard: "University of Mumbai",
    scheme: "AS PER SYLLABUS UNIVERSITY OF MUMBAI (NEP 2020)",
    edition: "First Edition • Academic Standard",
    editionDate: "2026 Academic Edition",
    isbn: "978-93-94812-45-2",
    pages: "280+",
    price: "₹250",
    language: "English & Marathi (द्विभाषिक संकल्पना)",
    publisher: "Prime Tech Publication (Inform • Innovate • Inspire)",
    authors: [
      {
        id: "dipika-mayur-kabadi",
        name: "Asst. Prof. Dipika Mayur Kabadi",
        qualifications: "M.A (Economics), B.Ed, DSM",
        affiliation: "Department of Economics, Utkarsh College of Arts, Commerce and Science (IT) Vasind, Tal- Shahapur, Dist- Thane",
        role: "Author & Agricultural Economics Specialist",
        subject: "Agricultural Economics",
        bio: "Prof. Dipika Mayur Kabadi is a dedicated academician with a strong interest in economic development, rural economy and agricultural policy. She has been actively involved in teaching and research, and is committed to promoting knowledge and practical solutions for a sustainable agricultural future.",
      },
    ],
    themeColor: "emerald",
    description:
      "Indian Agriculture Economics provides a comprehensive overview of the structure, function and contemporary issues of the agricultural sector in India. The book aims to equip students with a clear understanding of economic principles as applied to agriculture, covering topics such as production, demand, price, markets, farm management, policy, and rural development. It serves as a valuable resource for undergraduate students of agricultural and related disciplines, as well as for researchers and practitioners working in the field of agricultural economics.",
    keyHighlights: [
      "Strictly compliant with University of Mumbai T.Y.B.A. Economics Semester-V NEP 2020 syllabus",
      "Covers fundamental and advanced concepts of agricultural economics",
      "Includes real-life examples and case studies from Indian rural economy & policy",
      "Useful for undergraduate students, teachers, researchers and policy makers",
      "Simple language with clear explanation, charts and well-organized content",
      "Comprehensive coverage: Farm Management, APMC & e-NAM, MSP Policy, NABARD, Microfinance & Sustainable Agriculture",
    ],
    pillars: [
      { title: "NEP 2020 Aligned", subtitle: "University of Mumbai T.Y.B.A. Sem-V" },
      { title: "Better Agriculture", subtitle: "For a Brighter, Sustainable Future" },
      { title: "Real-Life Case Studies", subtitle: "Rural Policy, Credit & Market Reforms" },
    ],
    syllabus: [
      {
        section: "Module I & II: Agricultural Structure & Production Economics",
        chapters: [
          {
            unit: "Unit 01",
            title: "Structure & Role of Agriculture in Indian Economy",
            desc: "Role of agriculture in economic development, trends in agricultural GDP share, agricultural productivity, determinants of growth, changing cropping patterns across Indian states.",
            topics: ["Agriculture & Economic Development", "Trends in Agricultural Output & Yield", "Cropping Pattern & Diversification", "Food Security & PDS System"],
          },
          {
            unit: "Unit 02",
            title: "Agricultural Production Economics & Farm Management",
            desc: "Principles of farm management, production functions in agriculture, law of diminishing returns, resource use efficiency, farm size and productivity debate in India, risk and uncertainty.",
            topics: ["Cobb-Douglas Production Function", "Farm Size vs Productivity Debate", "Risk Management & Crop Insurance (PMFBY)", "Sustainable Farming Practices"],
          },
        ],
      },
      {
        section: "Module III & IV: Agricultural Marketing, Finance & Policies",
        chapters: [
          {
            unit: "Unit 03",
            title: "Agricultural Marketing, Pricing & Infrastructure",
            desc: "Structure of agricultural markets in India, defects of traditional agricultural marketing, APMC regulations, e-NAM digital market integration, Minimum Support Price (MSP) mechanism and CACP recommendations.",
            topics: ["APMC Acts & Market Reforms", "National Agriculture Market (e-NAM)", "MSP Determination & Procurement Issues", "Cold Storage & Rural Supply Chain"],
          },
          {
            unit: "Unit 04",
            title: "Agricultural Credit, Rural Institutions & Policy Reforms",
            desc: "Institutional vs Non-institutional credit in rural India, role of NABARD, Regional Rural Banks (RRBs), Kisan Credit Card (KCC), Self Help Groups (SHGs) microfinance, PM-KISAN direct benefit transfer.",
            topics: ["NABARD Priority Sector Lending", "Co-operative Credit Societies", "Microfinance & SHG Bank Linkage", "PM-KISAN & Farmer Income Support"],
          },
        ],
      },
    ],
    sampleQuestions: [
      {
        question: "Q. Explain the role of agriculture in India's economic development and discuss the factors responsible for low agricultural productivity in India. (Mumbai University Sem-V)",
        marks: "15 Marks",
        year: "T.Y.B.A. Economics Exam",
        solutionSnippet: "Key points include: contribution to national income, employment generation (45%+ workforce), raw material supply to agro-industries, market for industrial goods, export earnings. Causes of low productivity: institutional (land tenure, small fragmented holdings), technological (obsolete methods, monsoon dependence), and socio-economic factors.",
      },
      {
        question: "Q. Critically examine the Minimum Support Price (MSP) policy in India. How does it protect farmers from price fluctuations? (Mumbai University Sem-V)",
        marks: "15 Marks",
        year: "T.Y.B.A. Economics Exam",
        solutionSnippet: "MSP announced by GoI on recommendations of CACP for 22 mandated crops. Protects against distress sales, ensures minimum return (A2+FL cost formula). Critical issues: procurement skewed toward wheat/rice in select states, market distortions, storage waste.",
      },
      {
        question: "Q. Discuss the role of NABARD and Self Help Groups (SHGs) in promoting institutional credit in rural India. (Mumbai University Sem-V)",
        marks: "10 Marks",
        year: "T.Y.B.A. Economics Exam",
        solutionSnippet: "NABARD as apex refinancing agency for rural credit (agriculture, cottage industries). SHG-Bank Linkage Programme facilitates collateral-free microcredit, women empowerment, reducing dependence on moneylenders.",
      },
    ],
  },
  {
    id: "book-rgpv-chemistry",
    title: "Engineering Chemistry",
    subtitle: "Previous Years Solved Questions Book • B.Tech 1st Year",
    badge: "RGPV University Examinations",
    targetAudience: "B.Tech / B.E. First Year Engineering Students",
    universityOrBoard: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)",
    scheme: "Strictly as per Latest RGPV Syllabus & Scheme",
    edition: "First Edition • Solved Series",
    editionDate: "2026 Examination Edition",
    isbn: "978-93-94812-42-1",
    pages: "340+",
    language: "English",
    publisher: "Prime Tech Publication (Inform • Innovate • Inspire)",
    authors: [
      {
        id: "ns-patidar",
        name: "Prof. N. S. Patidar",
        qualifications: "M.Sc. (Chemistry)",
        affiliation: "RGPV University Engineering Chemistry Expert & Academician",
        role: "Primary Author & Solved Papers Specialist",
        subject: "Engineering Chemistry",
        bio: "Senior chemistry professor and university examination analyst with deep expertise in RGPV curriculum, reaction thermodynamics, water technology, and exam-oriented pedagogical techniques.",
      },
    ],
    themeColor: "indigo",
    description:
      "A comprehensive, exam-oriented solved questions textbook designed specifically for RGPV University B.Tech 1st Year students. Includes unitwise solved university papers, detailed step-by-step mechanisms, numericals, model papers, and high-scoring exam strategy tips.",
    keyHighlights: [
      "Chapterwise Solved Questions from Previous RGPV University Exams",
      "Detailed Solutions & Step-by-Step Mechanisms for all units",
      "All Latest RGPV Scheme Syllabus Covered thoroughly",
      "Model Question Papers with Complete Model Answers",
      "Unitwise & Topicwise Arrangement with Marked Weightage",
      "Exam-Oriented Approach: Learn Smart, Score High, Build Bright Future",
    ],
    pillars: [
      { title: "Exam Oriented", subtitle: "Solved University Papers & Marking Rubrics" },
      { title: "Detailed Solutions", subtitle: "Chemical Equations, Structures & Numericals" },
      { title: "Curriculum Aligned", subtitle: "100% RGPV B.Tech 1st Year Scheme" },
    ],
    syllabus: [
      {
        section: "Unit I & II: Water Technology & Boiler Chemistry",
        chapters: [
          {
            unit: "Unit 01",
            title: "Water Analysis, Hardness & Estimation",
            desc: "Types of hardness, units (ppm, mg/L, degree Clark), EDTA titration method with numerical calculations, alkalinity determinations.",
            topics: ["Temporary vs Permanent Hardness", "EDTA Complexometric Titration", "Alkalinity Calculations", "Numerical Practice Problems"],
          },
          {
            unit: "Unit 02",
            title: "Boiler Troubles & Water Softening Methods",
            desc: "Sludge & scale formation, priming & foaming, caustic embrittlement, boiler corrosion, internal & external softening (Zeolite & Ion Exchange).",
            topics: ["Scale vs Sludge Mechanism", "Zeolite (Permutit) Process", "Demineralization Ion-Exchange", "Desalination by Reverse Osmosis (RO)"],
          },
        ],
      },
      {
        section: "Unit III & IV: Polymers, Lubricants & Corrosion Science",
        chapters: [
          {
            unit: "Unit 03",
            title: "Engineering Polymers & Elastomers",
            desc: "Classification, addition & condensation polymerization, Bakelite, Nylon-6:6, Teflon, conducting polymers, and biodegradable plastics.",
            topics: ["Thermosetting vs Thermoplastics", "Synthesis of Industrial Resins", "Vulcanization of Rubber", "Conducting Polymer Applications"],
          },
          {
            unit: "Unit 04",
            title: "Lubricants, Phase Rule & Corrosion Engineering",
            desc: "Mechanism of lubrication, viscosity index, flash & fire point, galvanic corrosion, differential aeration corrosion, cathodic protection.",
            topics: ["Fluid Film & Boundary Lubrication", "One-Component Water System", "Galvanic & Pitting Corrosion", "Sacrificial Anode & Impressed Current"],
          },
        ],
      },
      {
        section: "Unit V: Modern Spectroscopic Methods & Green Chemistry",
        chapters: [
          {
            unit: "Unit 05",
            title: "Spectroscopy, Periodic Trends & Green Chemistry",
            desc: "UV-Visible spectroscopy (Beer-Lambert Law), IR spectroscopy fundamentals, 12 principles of green chemistry, atom economy.",
            topics: ["Beer-Lambert Law & Numericals", "IR Absorption Frequencies", "Twelve Principles of Green Chemistry", "Atom Economy Calculations"],
          },
        ],
      },
    ],
    sampleQuestions: [
      {
        question: "Q. Explain the principle and estimation of hardness of water by EDTA method with chemical equations and numerical formula. (RGPV Dec 2024 / June 2023)",
        marks: "7 Marks",
        year: "RGPV B.Tech Exam",
        solutionSnippet: "EDTA (Ethylene Diamine Tetra Acetic Acid) forms stable 1:1 wine-red to steel-blue chelate complexes with Ca²⁺ and Mg²⁺ ions at pH 10 using EBT indicator. Step-by-step buffer mechanism and total hardness ppm formula provided.",
      },
      {
        question: "Q. Compare the Zeolite process and Ion-Exchange process for water softening with neat schematics and regeneration reactions. (RGPV June 2024)",
        marks: "7 Marks",
        year: "RGPV B.Tech Exam",
        solutionSnippet: "Zeolite exchange: Na₂Ze + Ca(HCO₃)₂ → CaZe + 2NaHCO₃; Regeneration with 10% NaCl. Ion-Exchange demineralization yields zero-hardness water (< 2 ppm) utilizing cation and anion resins.",
      },
      {
        question: "Q. State and explain the 12 Principles of Green Chemistry with suitable engineering examples and calculate Atom Economy for Ibuprofen synthesis. (RGPV Dec 2023)",
        marks: "7 Marks",
        year: "RGPV B.Tech Exam",
        solutionSnippet: "Waste prevention, atom economy, safer chemical design, renewable feedstocks, and energy efficiency. Formula: % Atom Economy = (MW of desired product / Total MW of all reactants) × 100.",
      },
    ],
  },
  {
    id: "book-msbte-basic-science",
    title: "Basic Science",
    subtitle: "Physics & Chemistry • First Year Diploma Engineering & Technology",
    badge: "MSBTE 'K' Scheme Syllabus",
    targetAudience: "Diploma / Polytechnic Engineering Students (Semester I)",
    universityOrBoard: "MSBTE (Maharashtra State Board of Technical Education)",
    scheme: "AS PER MSBTE K SCHEME SYLLABUS (SEM-I)",
    edition: "First Edition • Curriculum Standard",
    editionDate: "2026 Academic Edition",
    isbn: "978-93-94812-38-4",
    pages: "380+",
    language: "English",
    publisher: "Prime Tech Publication (Inform • Innovate • Inspire)",
    authors: [
      {
        id: "roshan-arun-raut",
        name: "Mr. Roshan Arun Raut",
        qualifications: "M. Sc (Physics), B.Ed.",
        affiliation: "Asst. Professor, Atma Malik Institute of Technology and Research",
        role: "Lead Author - Applied Physics Section",
        subject: "Physics",
        bio: "Senior educator and physics specialist with extensive experience in experimental physics, measurement errors, applied acoustics, optics, and technical pedagogical frameworks.",
      },
      {
        id: "prashant-arun-raut",
        name: "Mr. Prashant Arun Raut",
        qualifications: "M. Sc (Organic Chemistry)",
        affiliation: "Asst. Professor, Atma Malik Institute of Technology and Research",
        role: "Lead Author - Applied Chemistry Section",
        subject: "Chemistry",
        bio: "Academician and chemical researcher specializing in reaction mechanisms, applied engineering materials, electrochemistry, and practical laboratory pedagogy.",
      },
      {
        id: "neha-prakash-sase",
        name: "Ms. Neha Prakash Sase",
        qualifications: "M.Sc. (Physics), B. Ed",
        affiliation: "Asst. Professor, Atma Malik Institute of Technology and Research",
        role: "Co-Author - Applied Physics Section",
        subject: "Physics",
        bio: "Distinguished faculty and pedagogical consultant focusing on wave mechanics, fiber optics, laser physics, and modern nanotechnology concepts.",
      },
      {
        id: "sima-kamalakar-tiware",
        name: "Ms. Sima Kamalakar Tiware",
        qualifications: "M. Sc (Organic Chemistry), B. Ed",
        affiliation: "Asst. Professor, Atma Malik Institute of Technology and Research",
        role: "Co-Author - Applied Chemistry Section",
        subject: "Chemistry",
        bio: "Experienced science educator and chemistry lecturer dedicated to atomic structures, corrosion control, engineering polymers, and laboratory experiment manuals.",
      },
    ],
    themeColor: "emerald",
    description:
      "A meticulously crafted comprehensive textbook covering core fundamental principles of Applied Physics and Applied Chemistry for first-year diploma engineering students. Features conceptual clarity, practical engineering applications, numerical problems, MSBTE model questions, and laboratory experiment correlations.",
    keyHighlights: [
      "Strictly compliant with MSBTE 'K' Scheme Curriculum for Semester I Diploma",
      "Balanced 50:50 distribution across Applied Physics and Applied Chemistry",
      "Over 250+ solved numericals, step-by-step derivations, and conceptual diagrams",
      "End-of-unit review questions, MSBTE examination question banks & MCQs",
      "Special section on practical laboratory experiments and viva-voce preparation",
      "Pillars: Conceptual Clarity • Practical Applications • Career Focused",
    ],
    pillars: [
      { title: "Conceptual Clarity", subtitle: "Clear Derivations & Diagrams" },
      { title: "Practical Applications", subtitle: "Industrial & Lab Integration" },
      { title: "Career Focused", subtitle: "MSBTE Scoring & Foundation" },
    ],
    syllabus: [
      {
        section: "Section I: Applied Physics (MSBTE K-Scheme)",
        chapters: [
          {
            unit: "Unit 01",
            title: "Units, Dimensions & Errors in Measurement",
            desc: "SI system, fundamental & derived units, dimensional formulae, vernier calliper, micrometer screw gauge, error propagation.",
            topics: ["Dimensional Homogeneity", "Absolute & Relative Errors", "Instrument Least Count", "Significant Figures"],
          },
          {
            unit: "Unit 02",
            title: "Electricity, Magnetism & Semiconductors",
            desc: "Ohm's law, heating effect, magnetic field intensity, Biot-Savart law, P-N junction diode, forward/reverse bias, LEDs, rectifiers.",
            topics: ["Resistance & Resistivity", "Electromagnetism Fundamentals", "P-N Diode Characteristics", "Half-Wave & Full-Wave Rectifier"],
          },
          {
            unit: "Unit 03",
            title: "Wave Motion, Optics & Fiber Optics",
            desc: "Simple harmonic motion, resonance, acoustics of buildings, Sabine's formula, total internal reflection, optical fiber communication.",
            topics: ["Transverse vs Longitudinal Waves", "Reverberation & Acoustic Treatment", "Snell's Law & Numerical Aperture", "Optical Fiber Structure"],
          },
          {
            unit: "Unit 04",
            title: "Modern Physics, Lasers & Nanotechnology",
            desc: "Photoelectric effect, Einstein's equation, X-rays, He-Ne laser, carbon nanotubes, properties and applications of nanomaterials.",
            topics: ["Photoelectric Threshold & Work Function", "Stimulated Emission of Radiation", "He-Ne Laser Construction", "Nanotechnology in Engineering"],
          },
        ],
      },
      {
        section: "Section II: Applied Chemistry (MSBTE K-Scheme)",
        chapters: [
          {
            unit: "Unit 05",
            title: "Atomic Structure & Chemical Bonding",
            desc: "Bohr's atomic theory, quantum numbers, electronic configuration, Aufbau principle, electrovalent, covalent, and coordinate bonding.",
            topics: ["Rutherford vs Bohr Model", "Pauli Exclusion & Hund's Rule", "Ionic & Covalent Crystal Lattice", "Hybridization in Molecules"],
          },
          {
            unit: "Unit 06",
            title: "Electrochemistry & Corrosion Science",
            desc: "Electrolytic dissociation, Faraday's laws of electrolysis, galvanic cell, EMF series, mechanism of dry & wet corrosion, protective coatings.",
            topics: ["Faraday's Laws with Numericals", "Daniel Cell & Electrode Potentials", "Atmospheric & Electrochemical Corrosion", "Galvanizing & Tinning"],
          },
          {
            unit: "Unit 07",
            title: "Engineering Materials: Metals, Alloys & Polymers",
            desc: "Physical and chemical properties of engineering metals, composition of brass & bronze, heat treatment of steel, plastics & polymers.",
            topics: ["Ferrous & Non-Ferrous Alloys", "Hardening & Tempering of Steels", "Thermoplastics vs Thermosetting", "Elastomers & Natural Rubber"],
          },
          {
            unit: "Unit 08",
            title: "Water Treatment, Fuels & Environmental Chemistry",
            desc: "Hardness of water, EDTA method, softening by ion-exchange, calorific value of fuels, green chemistry, and pollution mitigation.",
            topics: ["Temporary vs Permanent Hardness", "Ion Exchange Demineralizer", "Solid, Liquid & Gaseous Fuels", "Green Chemistry in Industry"],
          },
        ],
      },
    ],
    sampleQuestions: [
      {
        question: "Q. Define dimensional formula. Derive the dimensional formula for Work, Power, and Surface Tension. (MSBTE K-Scheme)",
        marks: "4 Marks",
        year: "MSBTE Sem-I Exam",
        solutionSnippet: "Work = Force × Displacement = [M¹ L² T⁻²]; Power = Work/Time = [M¹ L² T⁻³]; Surface Tension = Force/Length = [M¹ L⁰ T⁻²].",
      },
      {
        question: "Q. Explain the working of P-N junction diode in forward and reverse bias mode with V-I characteristic curve. (MSBTE K-Scheme)",
        marks: "4 Marks",
        year: "MSBTE Sem-I Exam",
        solutionSnippet: "Forward bias: Positive to P and negative to N reduces depletion layer width, barrier voltage crossed (0.7V for Si). Reverse bias: Widens depletion layer, only microampere leakage current flows.",
      },
      {
        question: "Q. Describe the mechanism of wet electrochemical corrosion by oxygen absorption and hydrogen evolution with neat reactions. (MSBTE K-Scheme)",
        marks: "6 Marks",
        year: "MSBTE Sem-I Exam",
        solutionSnippet: "Anodic reaction: Fe → Fe²⁺ + 2e⁻; Cathodic reaction in neutral/aerated medium: O₂ + 2H₂O + 4e⁻ → 4OH⁻. Net rust formation: Fe²⁺ + 2OH⁻ → Fe(OH)₂ → Fe₂O₃·xH₂O.",
      },
    ],
  },
];

export const PUBLISHING_SERVICES_LIST = [
  {
    id: "srv-textbook",
    title: "Academic & Science Textbook Publishing",
    desc: "Complete publishing pathway for university and diploma textbooks in Basic Sciences, Engineering branches, Computer Science, and Polytechnic subjects.",
    iconName: "BookOpen",
    deliverables: ["Curriculum mapping", "Typesetting & LaTeX formatting", "High-res diagrams", "Editorial proofreading"],
  },
  {
    id: "srv-isbn",
    title: "ISBN Allotment & Legal Deposit Assistance",
    desc: "Assistance with official ISBN registration, national library copyright deposits, barcode generation, and intellectual property compliance.",
    iconName: "Barcode",
    deliverables: ["Official 13-digit ISBN", "EAN Barcode graphics", "Copyright deposit documentation", "Legal metadata filing"],
  },
  {
    id: "srv-design",
    title: "Technical Book Design & Layout Typesetting",
    desc: "Specialized typesetting for complex mathematical equations, chemical molecular structures, circuit schematics, and elegant cover designs.",
    iconName: "Palette",
    deliverables: ["MathType & LaTeX equation rendering", "Custom 2D/3D cover artwork", "Print-ready CMYK PDF", "EPUB & Kindle format"],
  },
  {
    id: "srv-print",
    title: "Print-on-Demand (POD) & High-Run Offset Printing",
    desc: "Flexible print solutions from small test batches (50 copies) for colleges up to large industrial print runs with premium matte/gloss binding.",
    iconName: "Printer",
    deliverables: ["Hardcover & Paperback options", "High-GSM interior paper", "Durable thermal binding", "Direct campus dispatch"],
  },
  {
    id: "srv-digital",
    title: "Global eBook Listing & Online Distribution",
    desc: "Wide distribution across Amazon KDP, Google Books, Flipkart, Apple Books, and institutional digital library repositories.",
    iconName: "Globe",
    deliverables: ["Worldwide marketplace listings", "Kindle & PDF formats", "Author royalty setup", "Sales tracking dashboard"],
  },
  {
    id: "srv-monograph",
    title: "Research Monographs & Conference Proceedings",
    desc: "Publication of specialized PhD dissertations, national/international conference proceedings, edited volumes, and technical whitepapers.",
    iconName: "FileText",
    deliverables: ["Peer-review editorial board", "DOI allocation guidance", "Indexed volume archiving", "Author certificate kits"],
  },
  {
    id: "srv-manuals",
    title: "Laboratory Manuals & Practical Workbooks",
    desc: "Custom lab experiment workbooks with circuit schematics, observation tables, calculation guides, and viva-voce question banks.",
    iconName: "FlaskConical",
    deliverables: ["Step-by-step experiment procedures", "Standardized observation tables", "Viva questions with answers", "College custom branding"],
  },
];

export const PUBLISHING_STEPS = [
  {
    step: "01",
    title: "Manuscript Submission & Assessment",
    desc: "Authors submit draft manuscript or chapter outlines in Word / LaTeX for preliminary scope evaluation and syllabus alignment.",
  },
  {
    step: "02",
    title: "Peer & Editorial Technical Review",
    desc: "Subject matter experts review the content for factual accuracy, pedagogical clarity, mathematical rigor, and originality.",
  },
  {
    step: "03",
    title: "Typesetting, Equations & Artwork",
    desc: "Professional layout designers render all equations, chemical reactions, diagrams, and design high-impact cover graphics.",
  },
  {
    step: "04",
    title: "ISBN Allocation & Proof Approval",
    desc: "We secure the official ISBN, generate barcodes, and provide authors with digital proofs for final sign-off.",
  },
  {
    step: "05",
    title: "Printing & Global Distribution",
    desc: "Physical print runs are executed via precision offset/digital presses, while digital editions launch on Amazon & Google Books.",
  },
  {
    step: "06",
    title: "Author Royalties & Promotional Support",
    desc: "Authors receive sample copies, author kits, automated royalty reporting, and campus distribution outreach.",
  },
];
