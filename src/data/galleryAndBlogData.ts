import { GalleryItem, BlogPost, Testimonial } from "../types";

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "AI-IoT Smart Water Grid Infrastructure Project",
    category: "IoT",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    description: "Deployed ESP32 telemetry nodes across 12 municipal water distribution tanks with cloud leakage detection.",
    clientLocation: "Gujarat Smart City Board",
    year: "2025"
  },
  {
    id: "gal-2",
    title: "Autonomous Bipedal Humanoid Research Rig",
    category: "Robotics",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    description: "Custom 18-servo biped robot with ROS 2 navigation stack and LiDAR obstacle mapping.",
    clientLocation: "IIT R&D Lab Collaboration",
    year: "2026"
  },
  {
    id: "gal-3",
    title: "Vibrational Stress & Strain Sensor Node Installation",
    category: "Civil",
    imageUrl: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=800&q=80",
    description: "Piezoelectric strain gauge sensors attached on cable-stayed bridge pillars for long-term health telemetry.",
    clientLocation: "National Highways Project",
    year: "2025"
  },
  {
    id: "gal-4",
    title: "High-Voltage Solar Inverter & Grid Tie Testing Bench",
    category: "Electrical",
    imageUrl: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    description: "10kW solar microgrid simulator equipped with MPPT algorithm analysis and IGBT protection circuitry.",
    clientLocation: "Engineering College Center of Excellence",
    year: "2026"
  },
  {
    id: "gal-5",
    title: "Edge Vision Defect Detection System for Automotive Gearboxes",
    category: "AI",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    description: "YOLOv9 vision system performing sub-millimeter gear tooth flaw detection at 60 FPS.",
    clientLocation: "Automotive Component Manufacturer",
    year: "2025"
  },
  {
    id: "gal-6",
    title: "IEEE Conference Paper Presentation & Research Award",
    category: "AI",
    imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    description: "Presentation of novel deep-learning edge telemetry architecture at International IEEE Conference.",
    clientLocation: "National Convention Hall, New Delhi",
    year: "2026"
  },
  {
    id: "gal-7",
    title: "Patent Grant Ceremony for Medical Telemetry Device",
    category: "Patent",
    imageUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
    description: "Secured granted patent status (Patent No. 412890) for non-invasive blood glucose optical sensor.",
    clientLocation: "Indian Patent Office, Mumbai",
    year: "2025"
  },
  {
    id: "gal-8",
    title: "Industrial 3D Printing & Custom PCB Prototype Line",
    category: "Mechanical",
    imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    description: "Multi-head SLA resin and FDM 3D printing setup crafting waterproof drone frame components.",
    clientLocation: "Prime Tech Prototyping Workshop",
    year: "2026"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Building Low-Power IoT Nodes with ESP32-S3 and FreeRTOS Sleep Modes",
    category: "IoT Guides",
    author: "Er. Vikram Nair (Senior Embedded Architect)",
    date: "August 2, 2026",
    readTime: "6 min read",
    summary: "Learn how to optimize ESP32-S3 power consumption down to 10µA during deep sleep while maintaining RTC memory states and ULP co-processor sensor polling.",
    content: `When building battery-operated IoT sensors, power management is the single most critical factor determining device longevity. The ESP32-S3 microcontroller features advanced Ultra-Low Power (ULP) co-processors (both RISC-V and FSM) capable of reading sensors while the dual main LX7 cores remain in deep sleep.

Key Steps for ESP32-S3 Deep Sleep:
1. Isolate GPIO power rails to eliminate parasitic current draw through pull-up resistors.
2. Program the ULP co-processor to periodically trigger ADC sampling for soil moisture or temperature.
3. Wake up the main processor only when sensor values cross predefined emergency thresholds.
4. Use RTC fast memory to store MQTT connection tokens, reducing boot and handshake time to under 1.2 seconds.

With these optimizations, a standard 2500mAh LiPo battery can power a weather telemetry node for over 2.5 years without solar replenishment!`,
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    tags: ["ESP32", "FreeRTOS", "Low Power", "IoT", "Embedded C++"]
  },
  {
    id: "blog-2",
    title: "Navigating Patent Law in India: From Provisional Filing to Final Grant",
    category: "Patent Awareness",
    author: "Adv. Rajesh V. Patil (Lead Patent Attorney)",
    date: "July 28, 2026",
    readTime: "8 min read",
    summary: "A step-by-step roadmap for student innovators, faculty, and tech startups on securing patent rights, availing 80% DPIIT fee waivers, and drafting unassailable claims.",
    content: `Filing a patent in India has been significantly streamlined thanks to modern IPO e-filing portals and government incentives for startups and educational institutions.

Crucial Checklist Before Filing:
- Maintain Strict Confidentiality: Do not publish research papers or demonstrate the prototype publicly prior to filing a Provisional Specification (Form 2).
- Establish Novelty & Inventive Step: Conduct prior-art searches on IPO, USPTO, and Google Patents to ensure your claim is not obvious to a person skilled in the art.
- Leverage Form 18A: Expedited examination allows startups and female applicants to receive First Examination Reports (FER) within 3-6 months instead of 36 months.
- Complete Specification Timeline: After provisional filing, you have exactly 12 months to file the complete specification along with detailed working claims and drawings.`,
    imageUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
    tags: ["Patent Filing", "DPIIT", "Intellectual Property", "Startup India", "Legal Tech"]
  },
  {
    id: "blog-3",
    title: "How to Format and Publish an IEEE Double-Column Conference Paper",
    category: "Engineering Tutorials",
    author: "Dr. Ananya Roy (Research Director)",
    date: "July 20, 2026",
    readTime: "5 min read",
    summary: "Avoid instant desk rejections by adhering to LaTeX template formatting, vector schematic standards, clear methodology diagrams, and proper citation management.",
    content: `Submitting a paper to top-tier IEEE conferences or Scopus-indexed journals requires meticulous attention to structural details.

Common Formatting Mistakes to Avoid:
1. Low Resolution Figures: Always export block diagrams and circuit schematics as PDF or EPS vector graphics rather than low-dpi raster PNGs.
2. Unclear Mathematical Equations: Use LaTeX Math Environment ($...$) for inline variables and equation environments for numbered formulas.
3. Improper References: Use BibTeX or IEEE reference managers to maintain uniform citation formats (e.g., [1] J. Doe et al., "Smart Grids," IEEE Trans., 2025).
4. Unsubstantiated Claims: Ensure all proposed algorithm improvements are benchmarked against existing state-of-the-art baselines using quantified metrics (Accuracy, F1-score, Latency).`,
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    tags: ["IEEE Paper", "LaTeX", "Research", "Scopus", "Academic Writing"]
  },
  {
    id: "blog-4",
    title: "Overcoming Scopus & SCI Journal Rejections: A Practical Guide for Researchers",
    category: "Research Updates",
    author: "Prime Tech Research Cell",
    date: "July 12, 2026",
    readTime: "7 min read",
    summary: "Discover how academic authors and researchers can address reviewer comments, structure mathematical proofs, and pass stringent peer review.",
    content: `Peer-reviewed scientific journals index strictly based on originality, mathematical rigor, and clarity of presentation. Prime Tech Research Cell provides end-to-end guidance from preliminary literature mapping to final manuscript proofing.

Key Pillars for Successful Research Acceptance:
- Thorough literature survey covering the latest 3-5 years of high-impact publications.
- Quantified simulation results using MATLAB, ANSYS, or Python data visualizers.
- Zero-tolerance plagiarism screening and reference cross-validation.
- Methodical rebuttal responses to reviewer critique during revision cycles.`,
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    tags: ["Scopus", "Research Paper", "Peer Review", "IEEE", "Academic Publication"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Siddharth Mehta",
    role: "BTech Electronics Graduate",
    organization: "COEP Technological University",
    type: "Student",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
    quote: "Prime Tech Group helped us build our final year AI-IoT drone project from scratch. Their PCB design support, custom ESP32 firmware, and report documentation were flawless. We secured 1st prize in the national project competition!",
    rating: 5
  },
  {
    id: "test-2",
    name: "Dr. Meenakshi Sundaram",
    role: "Associate Professor & Researcher",
    organization: "Anna University, Chennai",
    type: "Researcher",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    quote: "Prime Tech Group guided our research team through IEEE double-column formatting and MATLAB simulation validation. Our paper was accepted in an IEEE Q1 Journal with excellent reviewer feedback.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Rajeshwar Rao",
    role: "Director of R&D",
    organization: "AeroSense Automation Pvt Ltd",
    type: "Industry",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    quote: "We partnered with Prime Tech Group for custom industrial IoT gateway development and patent filing. Their technical team drafted our complete patent specification in record time and successfully secured our grant certificate.",
    rating: 5
  },
  {
    id: "test-4",
    name: "Pooja Deshmukh",
    role: "PhD Research Scholar",
    organization: "Pune University",
    type: "Researcher",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    quote: "Working with Prime Tech Group for my PhD dissertation simulation and patent prior-art search was effortless. Their domain experts provided clear, rigorous technical insights and speedy delivery.",
    rating: 5
  },
  {
    id: "test-5",
    name: "Aman Preet Singh",
    role: "Co-Founder & CTO",
    organization: "AgriSmart Innovations",
    type: "Startup",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    quote: "As an AgriTech startup, Prime Tech Group guided us through DPIIT recognition, 80% patent fee waivers, and hardware prototype iteration. They are a true end-to-end innovation partner for innovators in India.",
    rating: 5
  }
];
