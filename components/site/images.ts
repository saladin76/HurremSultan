import { SITE_CONFIG } from "@/lib/site-config";

/**
 * Photographs of the approved design (`../HurremSultan-design/public/images`), copied to
 * `public/site/`. Used where the design places a fixed brand photo (hero circles, portraits);
 * content photos come from the campaigns and categories the dashboard manages.
 */
export const SITE_IMG = {
  sudan: "/site/ph-sudan.jpg",
  yemen: "/site/ph-yemen.jpg",
  zakat: "/site/ph-zakat.jpg",
  food: "/site/ph-food.jpg",
  tents: "/site/ph-tents.jpg",
  family: "/site/ph-family.jpg",
  water: "/site/ph-water.jpg",
  women: "/site/ph-women.jpg",
  mosque: "/site/ph-mosque.jpg",
  wells: "/site/ph-wells.jpg",
} as const;

/** The partner initiative's logo (Nisa al-Ihsan). */
export const PARTNER_LOGO = SITE_CONFIG.logo.partner;
