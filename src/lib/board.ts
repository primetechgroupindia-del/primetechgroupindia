export const ROLES = ["Editor-in-Chief", "Managing Editor", "Editor", "Associate Editor", "Section Editor", "Reviewer", "Advisory Board"];
export type Area = "journal" | "books" | "both";
export const AREAS: Record<Area, string> = { journal: "Journal", books: "Books", both: "Journal and books" };

export interface BoardMember {
  id: number;
  name: string;
  role: string;
  area: Area;
  designation: string;
  institution: string;
  country: string;
  expertise: string;
  bio: string;
  orcid: string;
  profile_url: string;
  photo: string | null;
}

export const initials = (name: string) => {
  const w = name.replace(/\b(dr|prof|mr|mrs|ms|er|asst|assoc|shri|smt)\b\.?/gi, " ").split(/[\s.]+/).filter(Boolean);
  return ((w[0]?.[0] || "?") + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
};

/** "Dr. A. J. Gite" and "dr a j gite" are the same person. */
export const nameKey = (name: string) => name.toLowerCase().replace(/\b(dr|prof|mr|mrs|ms|er|asst|assoc|shri|smt)\b\.?/g, "").replace(/[^\p{L}\p{M}]/gu, "");
