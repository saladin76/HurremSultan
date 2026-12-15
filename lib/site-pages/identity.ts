import { z } from "zod";
import { SITE_CONFIG } from "@/lib/site-config";

/**
 * The foundation's contact, social, legal and media details as admins edit them at
 * `/dashboard/site-pages/identity`. `lib/site-config.ts` holds the defaults; the
 * `SitePageContent` row `identity` stores only what an admin changed.
 * No server-only imports: the dashboard form uses the same shape and schema.
 */
export type SiteIdentity = {
  contact: { email: string; phone: string; whatsappDisplay: string; whatsapp: string; address: string };
  social: { youtube: string; instagram: string; facebook: string; x: string; telegram: string };
  legal: { registryNumber: string; gazette: string; taxNumber: string; foundedYear: string };
  media: { aboutVideo: string };
  /** Home "impact in numbers": whole numbers as typed, "" hides the counter. Real figures only (checklist 59). */
  impact: { beneficiaries: string; wells: string; mosques: string; countries: string };
  /** Zakat nisab prices (checklist 103): USD per gram of 24k gold and of silver, and the day they were set. "" = not set. */
  zakat: { goldUsd: string; silverUsd: string; pricedOn: string };
};

export const DEFAULT_SITE_IDENTITY: SiteIdentity = {
  contact: { ...SITE_CONFIG.contact },
  social: { ...SITE_CONFIG.social },
  legal: {
    registryNumber: SITE_CONFIG.legal.registryNumber,
    gazette: SITE_CONFIG.legal.gazette,
    taxNumber: SITE_CONFIG.legal.taxNumber,
    foundedYear: "",
  },
  media: { ...SITE_CONFIG.media },
  impact: { beneficiaries: "", wells: "", mosques: "", countries: "" },
  zakat: { goldUsd: "", silverUsd: "", pricedOn: "" },
};

const text = (max: number) => z.string().trim().max(max);
const count = z.string().trim().max(12).refine((v) => v === "" || /^\d{1,12}$/.test(v), "invalid-number");
const price = z.string().trim().max(12).refine((v) => v === "" || (/^\d{1,6}(\.\d{1,4})?$/.test(v) && Number(v) > 0), "invalid-price");
const day = z.string().trim().refine((v) => v === "" || (/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v + "T00:00:00Z"))), "invalid-date");
const url = z.string().trim().max(500).refine((v) => v === "" || /^https:\/\/[^\s]+$/.test(v), "invalid-url");

export const siteIdentitySchema = z.object({
  contact: z.object({
    email: z.string().trim().max(200).refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "invalid-email"),
    phone: text(40),
    whatsappDisplay: text(40),
    whatsapp: z.string().trim().max(20).refine((v) => v === "" || /^\d{6,20}$/.test(v), "invalid-whatsapp"),
    address: text(300),
  }).strict(),
  social: z.object({ youtube: url, instagram: url, facebook: url, x: url, telegram: url }).strict(),
  legal: z.object({
    registryNumber: text(40),
    gazette: text(80),
    taxNumber: text(40),
    foundedYear: z.string().trim().refine((v) => v === "" || /^\d{4}$/.test(v), "invalid-year"),
  }).strict(),
  media: z.object({ aboutVideo: url }).strict(),
  impact: z.object({ beneficiaries: count, wells: count, mosques: count, countries: count }).strict(),
  zakat: z.object({ goldUsd: price, silverUsd: price, pricedOn: day }).strict(),
}).strict();

/** Stored row → identity, every field falling back to the default when absent or invalid. */
export function parseSiteIdentity(stored: unknown): SiteIdentity {
  const out = structuredClone(DEFAULT_SITE_IDENTITY);
  if (!stored || typeof stored !== "object") return out;
  for (const group of Object.keys(out) as (keyof SiteIdentity)[]) {
    const source = (stored as Record<string, unknown>)[group];
    if (!source || typeof source !== "object") continue;
    const target = out[group] as Record<string, string>;
    for (const field of Object.keys(target)) {
      const value = (source as Record<string, unknown>)[field];
      if (typeof value === "string") target[field] = value;
    }
  }
  return siteIdentitySchema.safeParse(out).success ? out : structuredClone(DEFAULT_SITE_IDENTITY);
}

/** `tel:` link for the phone number. */
export function identityTelHref(identity: SiteIdentity): string {
  return `tel:${identity.contact.phone.replace(/\s/g, "")}`;
}

/** `wa.me` link for the WhatsApp number. */
export function identityWhatsappUrl(identity: SiteIdentity): string {
  return `https://wa.me/${identity.contact.whatsapp}`;
}

export type IdentitySocialNetwork = keyof SiteIdentity["social"];

/** Configured social accounts only (empty entries are dropped). */
export function identitySocialLinks(identity: SiteIdentity): Array<{ network: IdentitySocialNetwork; href: string }> {
  return (Object.entries(identity.social) as Array<[IdentitySocialNetwork, string]>)
    .filter(([, href]) => Boolean(href))
    .map(([network, href]) => ({ network, href }));
}
