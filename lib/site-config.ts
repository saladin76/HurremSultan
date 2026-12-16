/**
 * THE site configuration: the one place that says whose site this is.
 *
 * Name, logo, colours, contact details, social accounts and SEO copy all live
 * here. Pages, emails, certificates, structured data, Tailwind and the public
 * CSS tokens read from this file; nothing else may hardcode the organisation's
 * identity. To rebrand the base for another foundation, edit this file and the
 * images under `public/brand/`.
 *
 * Keep this module dependency-free (no `@/` imports): `tailwind.config.ts`
 * imports it directly at build time.
 *
 * Current values: Hürrem Sultan Foundation (وقف حُرّم سلطان), taken from the
 * approved design repo (HurremSultan-design: lib/data/site.ts, i18n/messages,
 * tailwind.config.ts).
 */

/** Locales the copy below is written for. Any other locale falls back to `en`. */
export type SiteCopyLocale = "ar" | "en" | "fr" | "tr" | "id" | "pt" | "es" | "de" | "ur";
type LocalizedText = Record<SiteCopyLocale, string>;

export interface SiteSeoCopy {
  title: string;
  description: string;
  keywords: string[];
  /** Page labels used to build the per-section titles. */
  pages: { campaigns: string; about: string; contact: string; blog: string };
}

export const SITE_CONFIG = {
  /** Stable machine id (analytics prefixes, storage keys, user agents). */
  id: "hurrem-sultan",

  /**
   * Short code (no spaces): prefix of the Google Ads campaigns the dashboard
   * creates and owns (`<shortCode> <planId> | …`) and of human-facing references.
   */
  shortCode: "HSV",

  /** Canonical production origin, no trailing slash. `NEXT_PUBLIC_SITE_URL` overrides it at runtime. */
  url: "https://hurremsultanvakfi.org",

  /** Official name, per locale. */
  name: {
    ar: "وقف حُرّم سلطان",
    en: "Hürrem Sultan Foundation",
    tr: "Hürrem Sultan Vakfı",
    fr: "Fondation Hürrem Sultan",
    id: "Yayasan Hürrem Sultan",
    pt: "Fundação Hürrem Sultan",
    es: "Fundación Hürrem Sultan",
    de: "Hürrem-Sultan-Stiftung",
    ur: "حُرّم سلطان وقف",
  } satisfies LocalizedText,

  /** Name of the partner initiative whose logo is `logo.partner` (alt text in emails). */
  partnerName: {
    ar: "نساء الإحسان",
    en: "Nisa al-Ihsan",
    tr: "Nisa el-İhsan",
    fr: "Nisa al-Ihsan",
    id: "Nisa al-Ihsan",
    pt: "Nisa al-Ihsan",
    es: "Nisa al-Ihsan",
    de: "Nisa al-Ihsan",
    ur: "نساء الاحسان",
  } satisfies LocalizedText,

  tagline: {
    ar: "رحمة للإنسانية",
    en: "Mercy for Humanity",
    tr: "İnsanlığa Rahmet",
    fr: "Miséricorde pour l’humanité",
    id: "Rahmat bagi Kemanusiaan",
    pt: "Misericórdia para a humanidade",
    es: "Misericordia para la humanidad",
    de: "Barmherzigkeit für die Menschheit",
    ur: "انسانیت کے لیے رحمت",
  } satisfies LocalizedText,

  /** Registered legal details (receipts, certificates, footer legal line). */
  /**
   * Prefix of every document number: receipts (`HSV-RCP-2026-000001`), thank-you and waqf
   * certificates, manual certificates. The design numbers documents `HSV-…`.
   */
  documentPrefix: "HSV",

  legal: {
    legalName: "Hürrem Sultan Vakfı",
    /** Name on the bank accounts and on donation receipts. */
    accountHolder: "Hürrem Sultan Yardımlaşma Ve Dayanışma Vakfı",
    /** Central registry number (Vakıflar Genel Müdürlüğü). */
    registryNumber: "7071",
    gazette: "16.10.2022 · 31985",
    /** Tax number printed on receipts. Not in the design repo yet: fill in before going live. */
    taxNumber: "",
    country: "TR",
  },

  /** Images under `public/`. Dimensions are the files' intrinsic size. */
  logo: {
    /** Full logo for light backgrounds. */
    full: { src: "/brand/logo.png", width: 444, height: 684 },
    /** Square-ish mark: favicon-sized and compact headers. */
    mark: { src: "/brand/mark.png", width: 268, height: 388 },
    /** Partner initiative logo (نساء الإحسان / Nisa al-Ihsan), shown next to the main logo. */
    partner: { src: "/brand/logo-nisa.png", width: 1136, height: 2344 },
    /**
     * Logo used inside emails (absolute URL is built from `url`). The design's
     * email header (emails/render.ts) shows the mark, 46px high, next to `partner`.
     */
    email: "/brand/mark.png",
    /** Default social-share image. */
    ogImage: "/brand/logo.png",
    /** Round seal printed on certificates and gift cards. */
    seal: "/brand/mark.png",
    /**
     * Official stamp + signature printed on waqf certificates. Must be the
     * organisation's real, authorised stamp; empty = nothing is printed.
     */
    stamp: "",
    /** Decorative white line pattern laid over dark/brand surfaces (CSS `--brand-pattern`). */
    pattern: "/brand/pattern.svg",
  },

  /**
   * Brand palette (Visual Identity Board V01, #هي_السند).
   * Roles, not hues: components ask for `primary`, never for "green".
   */
  colors: {
    /** Donate CTA and primary actions. */
    primary: "#00745A",
    primaryDark: "#005A46",
    primaryMid: "#009879",
    primarySoft: "#E3F2EF",
    /** Campaign accent (#هي_السند). */
    secondary: "#C764A6",
    secondaryDark: "#9B3F7D",
    secondarySoft: "#F6E6F0",
    /** Text on `secondarySoft` notes (design `pink-ink`; receipts). */
    secondaryInk: "#5A3550",
    /** Hairlines, figures, waqf. */
    accent: "#C9A227",
    accentDark: "#8A6D12",
    accentSoft: "#FBF7EA",
    /** Soft gold frame/hairline of certificates (design `gold-soft`). */
    accentLine: "#E3D3A0",
    /** Headings, body text and dark surfaces. */
    ink: "#173E48",
    inkBody: "#46606A",
    muted: "#5D7378",
    navy: "#173E48",
    navyLine: "#2C5560",
    /** Text and links on navy surfaces (design `navy-soft`; email footer). */
    navySoft: "#C9DCD8",
    /** Outline of secondary buttons and form fields (design `field`; emails). */
    field: "#D9E3E0",
    info: "#215292",
    teal: "#18787F",
    /** Errors and urgent states. Not a brand colour; kept neutral. */
    danger: "#B42318",
    /** Page background and quiet section separation. */
    surface: "#F7F5F0",
    sand: "#EEE9DF",
    line: "#E6E1D6",
  },

  contact: {
    email: "info@hurremsultanvakfi.org",
    /** Phone for calls, human-readable. */
    phone: "+90 212 525 19 53",
    /** WhatsApp, human-readable. */
    whatsappDisplay: "+90 501 031 37 93",
    /** WhatsApp, digits only (wa.me). */
    whatsapp: "905010313793",
    address: "Topkapı Mah. Pazar Tekkesi Sk. No:17, 34093 Fatih / İstanbul",
  },

  /** Official accounts. Empty string = the foundation has no account there; it is not rendered. */
  social: {
    youtube: "https://www.youtube.com/@hurremsultanvakfi",
    instagram: "https://www.instagram.com/hurremsultanvakfiar/",
    facebook: "https://www.facebook.com/hurremsultanvakfiar/",
    x: "https://x.com/hurremsultanvar",
    telegram: "",
  },

  /** Brand media linked from the pages. Empty string = not rendered. */
  media: {
    /** "Who was Hürrem Sultan?" video, linked from the about page hero. */
    aboutVideo: "https://youtu.be/6S6Yjo4rDTs",
  },

  /** Email sender display name, per locale. */
  emailSenderName: {
    ar: "وقف حُرّم سلطان",
    en: "Hürrem Sultan Foundation",
    tr: "Hürrem Sultan Vakfı",
    fr: "Fondation Hürrem Sultan",
    id: "Yayasan Hürrem Sultan",
    pt: "Fundação Hürrem Sultan",
    es: "Fundación Hürrem Sultan",
    de: "Hürrem-Sultan-Stiftung",
    ur: "حُرّم سلطان وقف",
  } satisfies LocalizedText,

  /** Institutional SEO, per locale. Page titles are `<page> | <name>`. */
  seo: {
    ar: {
      title: "وقف حُرّم سلطان — رحمة للإنسانية",
      description: "وقف حُرّم سلطان ومبادرة نساء الإحسان: زكاة، صدقة، أوقاف، كفالة ومشاريع إنسانية في فلسطين واليمن والسودان وأفريقيا.",
      keywords: ["وقف حرم سلطان", "نساء الإحسان", "الزكاة", "الصدقة", "الأوقاف", "تبرّع الآن", "مشاريع إنسانية", "كفالة"],
      pages: { campaigns: "المشاريع", about: "من نحن", contact: "تواصل معنا", blog: "المدونة" },
    },
    en: {
      title: "Hürrem Sultan Foundation — Mercy for Humanity",
      description: "Hürrem Sultan Foundation and the Nisa al-Ihsan initiative: zakat, sadaqah, waqf and humanitarian projects in Palestine, Yemen, Sudan and Africa.",
      keywords: ["Hürrem Sultan Foundation", "Nisa al-Ihsan", "zakat", "sadaqah", "waqf", "donate", "humanitarian projects"],
      pages: { campaigns: "Projects", about: "About us", contact: "Contact us", blog: "Blog" },
    },
    tr: {
      title: "Hürrem Sultan Vakfı — İnsanlığa Rahmet",
      description: "Hürrem Sultan Vakfı ve Nisa el-İhsan girişimi: zekât, sadaka, vakıf ve Filistin, Yemen, Sudan ve Afrika’da insani projeler.",
      keywords: ["Hürrem Sultan Vakfı", "Nisa el-İhsan", "zekât", "sadaka", "vakıf", "bağış yap", "insani yardım"],
      pages: { campaigns: "Projeler", about: "Hakkımızda", contact: "Bize ulaşın", blog: "Blog" },
    },
    fr: {
      title: "Fondation Hürrem Sultan — Miséricorde pour l’humanité",
      description: "La Fondation Hürrem Sultan et l’initiative Nisa al-Ihsan : zakat, sadaqa, waqf et projets humanitaires en Palestine, au Yémen, au Soudan et en Afrique.",
      keywords: ["Fondation Hürrem Sultan", "Nisa al-Ihsan", "zakat", "sadaqa", "waqf", "faire un don", "projets humanitaires"],
      pages: { campaigns: "Projets", about: "Qui sommes-nous", contact: "Contact", blog: "Blog" },
    },
    id: {
      title: "Yayasan Hürrem Sultan — Rahmat bagi Kemanusiaan",
      description: "Yayasan Hürrem Sultan dan inisiatif Nisa al-Ihsan: zakat, sedekah, wakaf, dan proyek kemanusiaan di Palestina, Yaman, Sudan, dan Afrika.",
      keywords: ["Yayasan Hürrem Sultan", "Nisa al-Ihsan", "zakat", "sedekah", "wakaf", "donasi", "proyek kemanusiaan"],
      pages: { campaigns: "Proyek", about: "Tentang kami", contact: "Hubungi kami", blog: "Blog" },
    },
    pt: {
      title: "Fundação Hürrem Sultan — Misericórdia para a humanidade",
      description: "A Fundação Hürrem Sultan e a iniciativa Nisa al-Ihsan: zakat, sadaqa, waqf e projetos humanitários na Palestina, no Iêmen, no Sudão e na África.",
      keywords: ["Fundação Hürrem Sultan", "Nisa al-Ihsan", "zakat", "sadaqa", "waqf", "doar", "projetos humanitários"],
      pages: { campaigns: "Projetos", about: "Quem somos", contact: "Contato", blog: "Blog" },
    },
    es: {
      title: "Fundación Hürrem Sultan — Misericordia para la humanidad",
      description: "La Fundación Hürrem Sultan y la iniciativa Nisa al-Ihsan: zakat, sadaqa, waqf y proyectos humanitarios en Palestina, Yemen, Sudán y África.",
      keywords: ["Fundación Hürrem Sultan", "Nisa al-Ihsan", "zakat", "sadaqa", "waqf", "donar", "proyectos humanitarios"],
      pages: { campaigns: "Proyectos", about: "Quiénes somos", contact: "Contacto", blog: "Blog" },
    },
    de: {
      title: "Hürrem-Sultan-Stiftung — Barmherzigkeit für die Menschheit",
      description: "Die Hürrem-Sultan-Stiftung und die Initiative Nisa al-Ihsan: Zakat, Sadaqa, Waqf und humanitäre Projekte in Palästina, im Jemen, im Sudan und in Afrika.",
      keywords: ["Hürrem-Sultan-Stiftung", "Nisa al-Ihsan", "Zakat", "Sadaqa", "Waqf", "spenden", "humanitäre Projekte"],
      pages: { campaigns: "Projekte", about: "Über uns", contact: "Kontakt", blog: "Blog" },
    },
    ur: {
      title: "حُرّم سلطان وقف — انسانیت کے لیے رحمت",
      description: "حُرّم سلطان وقف اور نساء الاحسان: زکوٰۃ، صدقہ، وقف، کفالت اور فلسطین، یمن، سوڈان اور افریقہ میں انسانی خدمت کے منصوبے۔",
      keywords: ["حرم سلطان وقف", "نساء الاحسان", "زکوٰۃ", "صدقہ", "وقف", "عطیہ کریں", "انسانی خدمت", "کفالت"],
      pages: { campaigns: "منصوبے", about: "ہمارے بارے میں", contact: "ہم سے رابطہ کریں", blog: "بلاگ" },
    },
  } satisfies Record<SiteCopyLocale, SiteSeoCopy>,
} as const;

/* ── Helpers ─────────────────────────────────────────────────────────────── */

function copyLocale(locale: string | null | undefined): SiteCopyLocale {
  return locale && locale in SITE_CONFIG.name ? (locale as SiteCopyLocale) : "en";
}

/** Official organisation name in `locale` (falls back to English). */
export function siteName(locale?: string | null): string {
  return SITE_CONFIG.name[copyLocale(locale)];
}

/** Partner initiative name in `locale` (falls back to English). */
export function sitePartnerName(locale?: string | null): string {
  return SITE_CONFIG.partnerName[copyLocale(locale)];
}

export function siteTagline(locale?: string | null): string {
  return SITE_CONFIG.tagline[copyLocale(locale)];
}

export function siteSeoCopy(locale?: string | null): SiteSeoCopy {
  return SITE_CONFIG.seo[copyLocale(locale)];
}

export function siteEmailSenderName(locale?: string | null): string {
  return SITE_CONFIG.emailSenderName[copyLocale(locale)];
}

/** Canonical origin: `NEXT_PUBLIC_SITE_URL` when set, else the configured URL. */
export function siteOrigin(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.url).replace(/\/$/, "");
}

/** Hostname of the configured production URL (no `www.`). */
export const SITE_HOSTNAME = new URL(SITE_CONFIG.url).hostname.replace(/^www\./, "");

/** {@link SITE_HOSTNAME} escaped for use inside a RegExp source. */
export const SITE_HOSTNAME_PATTERN = SITE_HOSTNAME.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** True for the site's own host, with or without `www.` or a subdomain. */
export function isSiteHost(host: string): boolean {
  const h = host.toLowerCase().replace(/^www\./, "");
  return h === SITE_HOSTNAME || h.endsWith(`.${SITE_HOSTNAME}`);
}

/** `tel:` href for the phone line. */
export const SITE_TEL = `tel:${SITE_CONFIG.contact.phone.replace(/\s/g, "")}`;

/** WhatsApp deep link. */
export const SITE_WHATSAPP_URL = `https://wa.me/${SITE_CONFIG.contact.whatsapp}`;

export type SocialNetwork = keyof typeof SITE_CONFIG.social;

/** Configured social accounts only (empty entries are dropped). */
export function siteSocialLinks(): Array<{ network: SocialNetwork; href: string }> {
  return (Object.entries(SITE_CONFIG.social) as Array<[SocialNetwork, string]>)
    .filter(([, href]) => Boolean(href))
    .map(([network, href]) => ({ network, href }));
}

/* ── Colour tokens ───────────────────────────────────────────────────────── */

function hexToRgb(hex: string): [number, number, number] {
  const v = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)) as [number, number, number];
}

function mix(hex: string, target: string, amount: number): string {
  const a = hexToRgb(hex);
  const b = hexToRgb(target);
  return `#${a.map((c, i) => Math.round(c + (b[i] - c) * amount).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

export type ColorRamp = Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, string>;

/** An 11-step Tailwind-style ramp with `base` at 600. */
export function colorRamp(base: string): ColorRamp {
  return {
    50: mix(base, "#FFFFFF", 0.93), 100: mix(base, "#FFFFFF", 0.85), 200: mix(base, "#FFFFFF", 0.7),
    300: mix(base, "#FFFFFF", 0.5), 400: mix(base, "#FFFFFF", 0.3), 500: mix(base, "#FFFFFF", 0.12),
    600: base.toUpperCase(), 700: mix(base, "#000000", 0.18), 800: mix(base, "#000000", 0.33),
    900: mix(base, "#000000", 0.45), 950: mix(base, "#000000", 0.65),
  };
}

/** `r g b` triplet, for `rgb(var(--x) / <alpha-value>)`. */
export function rgbChannels(hex: string): string {
  return hexToRgb(hex).join(" ");
}

/** `h s% l%` triplet, the format shadcn composes as `hsl(var(--token))`. */
export function hslChannels(hex: string): string {
  const [r, g, b] = hexToRgb(hex).map((c) => c / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

/**
 * The shadcn/ui theme tokens (light mode `:root`) that carry the brand, derived
 * from the palette. Injected by `app/layout.tsx`; `app/[locale]/globals.css`
 * keeps only the neutral/structural tokens.
 */
export function themeCssVariables(): string {
  const c = SITE_CONFIG.colors;
  const vars: Record<string, string> = {
    "--background": hslChannels(c.surface),
    "--foreground": hslChannels(c.ink),
    "--card-foreground": hslChannels(c.ink),
    "--popover-foreground": hslChannels(c.ink),
    "--primary": hslChannels(c.ink),
    "--primary-light": hslChannels(c.navyLine),
    "--secondary": hslChannels(c.accent),
    "--secondary-light": hslChannels(colorRamp(c.accent)[400]),
    "--secondary-foreground": hslChannels(c.ink),
    "--muted": hslChannels(c.sand),
    "--muted-foreground": hslChannels(c.muted),
    "--accent": hslChannels(c.sand),
    "--accent-foreground": hslChannels(c.ink),
    "--destructive": hslChannels(c.danger),
    "--destructive-foreground": hslChannels(c.surface),
    "--ring": hslChannels(c.ink),
    "--chart-1": hslChannels(c.navyLine),
    "--chart-2": hslChannels(c.accent),
    "--chart-3": hslChannels(c.primary),
    "--chart-4": hslChannels(c.danger),
    "--chart-5": hslChannels(c.secondary),
  };
  return Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(";");
}

/**
 * The public-site CSS custom properties (`.mia-scope`), derived from the palette.
 * Injected by `app/[locale]/layout.tsx`; `styles/minbar/minbar.css` no longer
 * defines brand colours itself.
 */
export function brandCssVariables(): string {
  const c = SITE_CONFIG.colors;
  const vars: Record<string, string> = {
    "--deep": c.ink,
    "--navy": c.navy,
    "--gold": c.accent,
    "--gold-2": c.accentDark,
    "--red": c.primary,
    "--red-2": c.primaryDark,
    "--green": c.primary,
    "--ivory": c.surface,
    "--sand": c.sand,
    "--ink": c.ink,
    "--muted": c.muted,
    "--brand-primary": c.primary,
    "--brand-secondary": c.secondary,
    "--brand-accent": c.accent,
    "--brand-danger": c.danger,
    /* The rest of the identity board, for components ported from the design. */
    "--brand-primary-dark": c.primaryDark,
    "--brand-primary-soft": c.primarySoft,
    "--brand-secondary-dark": c.secondaryDark,
    "--brand-secondary-soft": c.secondarySoft,
    "--brand-accent-soft": c.accentSoft,
    "--brand-info": c.info,
    "--ink-body": c.inkBody,
    "--navy-line": c.navyLine,
    "--line": c.line,
    "--brand-pattern": `url("${SITE_CONFIG.logo.pattern}")`,
  };
  return Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(";");
}
