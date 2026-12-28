/** One entry per upload section. Edit the types or fields here. */
export const SECTIONS = {
  books: {
    label: "Book Publication",
    types: ["Academic Books", "Engineering Books", "Research Books", "Technical Books", "Competitive Exam Books", "Question Banks", "Lab Manuals", "Handbooks", "Reference Books", "Novels & Non-Technical", "Educational Content"],
    fields: ["Author", "Editor", "Reviewer", "ISBN", "Edition", "Year", "Pages", "Language", "Price"],
  },
  journals: {
    label: "Journal Publication",
    types: ["Full Issue", "Research Article", "Review Article", "Case Study", "Short Communication"],
    fields: ["Authors", "Editor", "Reviewer", "Volume", "Issue", "Year", "Pages", "DOI"],
  },
  "research-papers": {
    label: "Research Papers",
    types: ["Research Paper", "Conference Paper", "Thesis", "Project Report", "Patent Document"],
    fields: ["Authors", "Institution", "Year", "Keywords"],
  },
  other: { label: "Other Documents", types: ["Brochure", "Guideline", "Form", "Notice"], fields: ["Year"] },
};
export type SectionKey = keyof typeof SECTIONS;
