/**
 * Single source of truth for every page of the site.
 * `id` matches the ids already used by Navbar / Footer / Search / Hero
 * (so onNavigate("about") now opens the /about page).
 */
export interface SiteRoute {
  id: string;
  path: string;
  label: string;
  title: string;
}

export const SITE_ROUTES: SiteRoute[] = [
  { id: "home", path: "/", label: "Home", title: "Prime Tech Group India" },
  { id: "about", path: "/about", label: "About Us", title: "About Us" },
  { id: "publication", path: "/publication", label: "PrimeTech Publication", title: "PrimeTech Publication" },
  { id: "pjsei-journal", path: "/journal", label: "PJSEI Journal", title: "PJSEI Journal" },
  { id: "iot", path: "/iot", label: "Prime IoT", title: "Prime IoT" },
  { id: "projects", path: "/projects", label: "Engineering Projects", title: "Engineering Projects" },
  { id: "patents", path: "/patents", label: "Patent & IP", title: "Patent & IP Services" },
  { id: "online-services", path: "/online-services", label: "Online Services", title: "Online Services" },
  { id: "contact", path: "/contact", label: "Contact Us", title: "Contact Us" },
];

export const routeById = (id: string) => SITE_ROUTES.find((r) => r.id === id);
export const routeByPath = (path: string) => SITE_ROUTES.find((r) => r.path === path);
