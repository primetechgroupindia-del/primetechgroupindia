export type DomainCategory =
  | "Electronics Engineering"
  | "Electrical Engineering"
  | "Mechanical Engineering"
  | "Civil Engineering"
  | "Computer Engineering"
  | "Artificial Intelligence"
  | "Data Science"
  | "Agriculture Engineering"
  | "Biomedical Engineering"
  | "Mechatronics & Robotics "
  | "Environmental Engineering"
  | "Renewable Energy";

export type LevelCategory = "Diploma" | "BE/BTech" | "MTech" | "MSc" | "Final Year Projects" | "Mini Projects";

export interface EngineeringProject {
  id: string;
  title: string;
  domain: DomainCategory;
  level: LevelCategory;
  description: string;
  technologies: string[];
  features: string[];
  image: string;
  popular?: boolean;
}

export type BookCategory =
  | "Academic Books"
  | "Engineering Books"
  | "Research Books"
  | "Technical Books"
  | "Competitive Exam Books"
  | "Question Banks"
  | "Lab Manuals"
  | "Handbooks"
  | "Reference Books"
  | "Novels & Non-Technical"
  | "Educational Content";

export interface BookItem {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  isbn?: string;
  coverImage: string;
  description: string;
  rating: number;
  reviewsCount: number;
  format: "eBook" | "Print" | "Both";
  publishedYear: string;
  price?: string;
  featured?: boolean;
  bestseller?: boolean;
}

export interface PatentServiceItem {
  id: string;
  title: string;
  iconName: string;
  description: string;
  timeline: string;
  deliverables: string[];
  category: "Patent" | "Trademark" | "Copyright" | "Design" | "Consultancy";
}

export interface OnlineServiceItem {
  id: string;
  title: string;
  category: "Academic & Research" | "Technical & CAD" | "Software & AI" | "Training & Internships";
  description: string;
  iconName: string;
  deliverables: string[];
  popularTag?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "IoT" | "Robotics" | "Civil" | "Mechanical" | "Electrical" | "AI" | "Publication" | "Patent" | "Research";
  imageUrl: string;
  description: string;
  clientLocation?: string;
  year: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: "Technology News" | "Engineering Tutorials" | "IoT Guides" | "Research Updates" | "Patent Awareness" | "Publishing Tips";
  author: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
  imageUrl: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  type: "Student" | "Researcher" | "Industry" | "Author" | "Startup";
  avatarUrl: string;
  quote: string;
  rating: number;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export interface CostEstimateInput {
  serviceType: "IoT Prototype" | "Patent Filing" | "Book Publication" | "IEEE Paper / Thesis";
  complexity: "Basic" | "Intermediate" | "Advanced / Industrial";
  turnaroundTime: "Standard" | "Express" | "Urgent";
  additions: string[];
}

export type JournalTrack =
  | "Artificial Intelligence & Data Science"
  | "Electronics, Embedded Systems & IoT"
  | "Mechanical, Robotics & Automation"
  | "Civil, Structural & Environmental Engineering"
  | "Applied Physics, Chemistry & Materials Science"
  | "Energy Systems & Electrical Engineering";

export interface JournalPaper {
  id: string;
  title: string;
  authors: string[];
  affiliations: string[];
  abstract: string;
  keywords: string[];
  track: JournalTrack;
  volume: string;
  issue: string;
  year: number;
  pages: string;
  doi: string;
  pdfUrl?: string;
  citationsCount: number;
  viewsCount: number;
  downloadsCount: number;
  receivedDate: string;
  acceptedDate: string;
  publishedDate: string;
  openAccess: boolean;
  correspondingAuthorEmail?: string;
}

export interface EditorialBoardMember {
  id: string;
  name: string;
  role: "Editor-in-Chief" | "Associate Editor" | "Section Editor" | "Advisory Board" | "Reviewer Board";
  designation: string;
  institution: string;
  department: string;
  country: string;
  specialization: string[];
  avatarUrl?: string;
  orcid?: string;
  email?: string;
}

export interface ManuscriptSubmission {
  manuscriptId: string;
  title: string;
  authorName: string;
  email: string;
  phone: string;
  institution: string;
  country: string;
  track: JournalTrack;
  abstract: string;
  keywords: string;
  submissionDate: string;
  status: "Submitted" | "Initial Screening" | "Under Double-Blind Review" | "Revisions Required" | "Accepted & In Proofing" | "Published";
  turnitinScore?: string;
}

