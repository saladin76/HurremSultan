import type { Config } from "tailwindcss";
import stockColors from "tailwindcss/colors";
import plugin from "tailwindcss/plugin";
import { SITE_CONFIG, colorRamp } from "./lib/site-config";

/* ── Accent ramps: brand on the public site, vivid in the dashboard ─────────────────
 *
 * Every brand colour comes from `lib/site-config.ts` (`SITE_CONFIG.colors`); this file
 * only maps roles onto Tailwind names. To rebrand, change the config, not this file.
 *
 * The chromatic ramps are remapped onto the brand palette so that Tailwind utilities
 * cannot drift off-palette. Inside the dashboard that would collapse distinct hues into
 * one another, so each accent class resolves through a CSS variable: `:root` carries the
 * brand ramps, and `.dash-vivid` (set by the dashboard shell only) swaps in Tailwind's
 * stock ramps. Opacity modifiers (`bg-blue-500/40`) keep working through `<alpha-value>`.
 */
const SHADES = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"] as const;
type Ramp = Record<(typeof SHADES)[number], string>;

const C = SITE_CONFIG.colors;
const BRAND_ACCENT: Ramp = colorRamp(C.accent);      // warning / highlight
const BRAND_SUCCESS: Ramp = colorRamp(C.primary);    // success, confirmed
const BRAND_DANGER: Ramp = colorRamp(C.danger);      // destructive / urgent
const BRAND_INFO: Ramp = colorRamp(C.info);          // informational
const BRAND_SECONDARY: Ramp = colorRamp(C.secondary); // hues the identity has no counterpart for
const BRAND_TEAL: Ramp = colorRamp(C.teal);
const BRAND_ORANGE: Ramp = colorRamp("#B04A2C");      // neutral terracotta; not a brand colour

const BRAND_ACCENTS: Record<string, Ramp> = {
	amber: BRAND_ACCENT, yellow: BRAND_ACCENT,
	emerald: BRAND_SUCCESS, green: BRAND_SUCCESS, lime: BRAND_SUCCESS,
	teal: BRAND_TEAL, cyan: BRAND_TEAL,
	red: BRAND_DANGER, rose: BRAND_DANGER,
	pink: BRAND_SECONDARY, violet: BRAND_SECONDARY, purple: BRAND_SECONDARY, fuchsia: BRAND_SECONDARY,
	blue: BRAND_INFO, sky: BRAND_INFO, indigo: BRAND_INFO,
	orange: BRAND_ORANGE,
};
const ACCENT_HUES = Object.keys(BRAND_ACCENTS);

const VIVID_ACCENTS: Record<string, Ramp> = Object.fromEntries(
	ACCENT_HUES.map((hue) => [hue, (stockColors as unknown as Record<string, Ramp>)[hue]]),
);

function rgbTriplet(hex: string): string {
	const n = parseInt(hex.replace('#', ''), 16);
	return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

function accentVars(ramps: Record<string, Ramp>): Record<string, string> {
	const vars: Record<string, string> = {};
	for (const hue of ACCENT_HUES) {
		for (const shade of SHADES) vars[`--c-${hue}-${shade}`] = rgbTriplet(ramps[hue][shade]);
	}
	return vars;
}

const accentColors = Object.fromEntries(
	ACCENT_HUES.map((hue) => [
		hue,
		Object.fromEntries(SHADES.map((shade) => [shade, `rgb(var(--c-${hue}-${shade}) / <alpha-value>)`])),
	]),
);

const accentVarsPlugin = plugin(({ addBase }) => {
	addBase({
		':root': accentVars(BRAND_ACCENTS),
		'.dash-vivid': accentVars(VIVID_ACCENTS),
	});
});

const BRAND_INK: Ramp = colorRamp(C.ink);

export default {
    darkMode: ["class"],
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		/**
  		 * The platform's faces: Cairo for Arabic, Montserrat for Latin.
  		 *
  		 * `font-arabic` sits on `<body>` in `app/layout.tsx`, so it is the default
  		 * for the dashboard and the auth pages. The public site is unaffected:
  		 * `.mia-scope` sets `font-family` on itself.
  		 */
  		fontFamily: {
  			sans: ["var(--font-montserrat)", "Montserrat", "system-ui", "sans-serif"],
  			arabic: ["var(--font-cairo)", "Cairo", "Almarai", "var(--font-arabic)", "system-ui", "sans-serif"],
  			latin: ["var(--font-montserrat)", "Montserrat", "system-ui", "sans-serif"],
  			poppins: ["var(--font-poppins)"],
  		},
  		colors: {
  			/* ── Brand identity (lib/site-config.ts) ──────────────────────────────
			 * Named tokens kept for the existing class names:
			 *   deep / ink → colors.ink        navy / soft → colors.navy / navyLine
			 *   burgundy   → colors.primary    (donate CTA; the class name is legacy)
			 *   gold       → colors.accent     offwhite / sand → colors.surface / sand
			 */
			deep: C.ink,
			navy: C.navy,
			soft: C.navyLine,
			burgundy: C.primary,
			burgundyDark: C.primaryDark,
			gold: C.accent,
			goldDark: C.accentDark,
			offwhite: C.surface,
			sand: C.sand,
			ink: C.ink,
			ice: '#DDE4E8',
			// Dashboard chrome scale. Existing `bg-brand-600` etc. follow the brand ink.
			brand: {
				DEFAULT: BRAND_INK[600],
				dark: BRAND_INK[700],
				...BRAND_INK,
			},
			// Deliberately NOT named `accent`  that key is already the shadcn neutral-gray
			// token used by every `hover:bg-accent` ghost button.
			'brand-orange': {
				DEFAULT: C.accent,
				...BRAND_ACCENT,
			},

			/* ── Stock ramps, retuned ───────────────────────────────────────────────
			 * Each is replaced whole: `extend` merges one level deep, so a partial
			 * object would delete the shades it omits and break every class using one.
			 */

			// Neutrals carry a navy tint so greys sit under the brand rather than
			// beside it. Generic navy-tinted greys.
			...(() => {
				const neutral = {
					50:  '#F7F9FA', 100: '#EEF2F4', 200: '#DDE4E8', 300: '#C3CED4',
					400: '#96A6AF', 500: '#6E818B', 600: '#52616B', 700: '#3E4C55',
					800: '#2B3941', 900: '#1A2831', 950: '#10212B',
				};
				return { slate: neutral, gray: neutral, zinc: neutral, neutral, stone: neutral };
			})(),

			// Chromatic ramps resolve through CSS variables  the brand by default, Tailwind's
			// stock ramps under `.dash-vivid`. See the note above `accentColors`.
			...accentColors,

			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				light: 'hsl(var(--primary-light))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				light: 'hsl(var(--secondary-light))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)',
  			/* Minbar's --r-md, for the larger cards. */
  			xl: 'calc(var(--radius) + 6px)',
  			pill: '999px'
  		},
  		/* Minbar's elevation, from `styles/minbar/minbar.css`: shadows are tinted
  		   with the navy rather than neutral black, which is what stops a card
  		   reading as grey against the ivory ground. */
  		boxShadow: {
  			soft: '0 2px 8px rgba(16, 33, 43, .06)',
  			card: '0 18px 50px rgba(16, 33, 43, .12)',
  			lift: '0 18px 50px rgba(16, 33, 43, .12)',
  			pop: '0 22px 48px rgba(0, 0, 0, .28)',
  			cta: '0 12px 26px rgba(169, 52, 40, .32)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		},
  		backgroundImage: {
			'logo': "url('logo.png')",
			'logo_white': "url('logo.png')",
  			'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
  			'gradient-conic':
  				'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
  		},
  	}
  },
  plugins: [
    require("tailwindcss-animate"),
    accentVarsPlugin,
  ],
} satisfies Config;
