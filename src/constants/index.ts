/**
 * Route constants — single source of truth for all app routes.
 */
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  LEARN: "/learn",
  QUIZ: "/quiz",
  SCHEDULE: "/schedule",
  MENU: "/menu",
} as const;

/**
 * Chemical Technician subjects for ChemWise review.
 */
export const SUBJECTS = [
  { id: "general", name: "General Chemistry", slug: "general-chemistry", iconName: "BeakerIcon", color: "#0D9488" },
  { id: "analytical", name: "Analytical Chemistry", slug: "analytical-chemistry", iconName: "ChartBarIcon", color: "#059669" },
  { id: "organic", name: "Organic Chemistry", slug: "organic-chemistry", iconName: "SparklesIcon", color: "#10B981" },
  { id: "inorganic", name: "Inorganic Chemistry", slug: "inorganic-chemistry", iconName: "CubeIcon", color: "#14B8A6" },
] as const;

/**
 * Quiz item count options.
 */
export const QUIZ_ITEM_COUNTS = [10, 20, 30, 50, 100] as const;

/**
 * PWA install prompt localStorage key.
 */
export const INSTALL_DISMISSED_KEY = "chemwise-install-dismissed";

/**
 * Schedule entry type colors for calendar dots.
 */
export const SCHEDULE_COLORS = {
  quiz: "#059669",    // brand
  learning: "#000000", // black
  login: "#14B8A6",    // teal
} as const;
