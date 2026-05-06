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
 * Chemistry subjects for QRC board exam review.
 */
export const SUBJECTS = [
  { id: "general", name: "General Chemistry", slug: "general-chemistry", iconName: "BeakerIcon", color: "#4f46e5" },
  { id: "organic", name: "Organic Chemistry", slug: "organic-chemistry", iconName: "SparklesIcon", color: "#059669" },
  { id: "inorganic", name: "Inorganic Chemistry", slug: "inorganic-chemistry", iconName: "CubeIcon", color: "#d97706" },
  { id: "analytical", name: "Analytical Chemistry", slug: "analytical-chemistry", iconName: "ChartBarIcon", color: "#7c3aed" },
  { id: "physical", name: "Physical Chemistry", slug: "physical-chemistry", iconName: "BoltIcon", color: "#0891b2" },
  { id: "biochem", name: "Biochemistry", slug: "biochemistry", iconName: "HeartIcon", color: "#e11d48" },
] as const;

/**
 * Quiz item count options.
 */
export const QUIZ_ITEM_COUNTS = [10, 20, 30, 50, 100] as const;

/**
 * PWA install prompt localStorage key.
 */
export const INSTALL_DISMISSED_KEY = "qrc-install-dismissed";

/**
 * Schedule entry type colors for calendar dots.
 */
export const SCHEDULE_COLORS = {
  quiz: "#FD4834",    // brand
  learning: "#00041f", // navy
  login: "#059669",    // emerald
} as const;
