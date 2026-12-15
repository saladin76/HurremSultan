import { SITE_CONFIG } from "@/lib/site-config";
import { DOC_ARABIC_FONT, DOC_COLORS as C, HAS_DISTINCT_SEAL, brandCurves, docDisplayFont, docTextFont } from "./sheet-style";
import { CertificateFrame, CertificateLogos } from "./CertificateFrame";
import type { ThanksCopy } from "@/lib/certificates/copy-defaults";

/**
 * The thank-you certificate sheet, in the foundation's donation-certificate
 * design (design repo `components/pages/documents.tsx`, `Certificate`): the
 * plaque alone, no buttons, nothing that touches the host page.
 *
 * The same component is the live preview on the success page, the standalone
 * print page, and the sheet the server turns into the PDF, so it takes no
 * hooks: every string arrives as a prop, resolved by the caller from the i18n
 * bundle and the dashboard's overrides (`lib/certificates/copy.ts`). It scales
 * from its own width via container query units, so one set of sizes serves
 * the 1060px sheet, a scaled preview and the A4 print.
 *
 * The two verses are always the Arabic text (`quran` namespace,
 * RELIGIOUS_LOCKED). Outside an Arabic edition the meaning follows beneath in
 * the reader's language.
 */

export interface CertificateVerse {
  arabic: string;
  /** Translation of the meaning; null in an Arabic edition. */
  translation: string | null;
}

export interface ThanksCertificateProps {
  /** The name engraved on the plaque. Empty renders a blank line to write on. */
  donorName: string;
  copy: ThanksCopy;
  /** Al-Baqarah 261, at the head of the plaque. */
  verse: CertificateVerse;
  /** Al-Baqarah 110, the closing supplication. */
  duaVerse: CertificateVerse;
  /** `rtl` for Arabic and Urdu editions, `ltr` otherwise. */
  dir: "rtl" | "ltr";
  /** Origin to prefix asset paths with when the sheet renders outside the site. */
  assetBase?: string;
  issuedDate?: string;
  serial?: string;
}

export default function ThanksCertificate({ donorName, copy, verse, duaVerse, dir, assetBase = "", issuedDate, serial }: ThanksCertificateProps) {
  /** A `public/` path from lib/site-config.ts, absolute when rendering the PDF. */
  const brand = (path: string) => `${assetBase}${path}`;
  const display = docDisplayFont(dir);

  return (
    <div
      className="cert-sheet"
      dir={dir}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 1060,
        margin: "0 auto",
        aspectRatio: "1.414/1",
        containerType: "inline-size",
        background: "#fff",
        boxShadow: "0 12px 40px rgba(23,62,72,.10)",
        overflow: "hidden",
        fontFamily: docTextFont(dir), lineHeight: 1.5, colorScheme: "light",
        color: C.ink,
      }}
    >
      <CertificateFrame inset="2.5%" radius="2cqw" curves={brandCurves(1060, 740, ["M0 640 C 260 540, 620 740, 1060 590", "M0 680 C 320 590, 700 760, 1060 630"])} />

      <div className="cert-body" style={{ position: "relative", height: "100%", padding: "4.4% 8.5% 4.2%", display: "grid", gridTemplateRows: "auto auto minmax(0,1fr) auto", textAlign: "center", boxSizing: "border-box" }}>
        <div style={{ display: "grid", justifyItems: "center", gap: "0.5cqw" }}>
          <CertificateLogos brand={brand} height="clamp(34px,5.8cqw,70px)" />
          <span dir="rtl" style={{ marginTop: "0.4cqw", fontFamily: DOC_ARABIC_FONT, fontSize: "clamp(10px,1.3cqw,17px)", color: C.muted }}>
            بسم الله الرحمن الرحيم
          </span>
          <p dir="rtl" style={{ margin: 0, width: "100%", fontFamily: DOC_ARABIC_FONT, fontSize: "clamp(11px,1.55cqw,21px)", fontWeight: 500, lineHeight: 1.8, color: C.accentDark, whiteSpace: "nowrap" }}>
            {verse.arabic}
          </p>
          {verse.translation ? (
            <p style={{ margin: 0, width: "94%", fontSize: "clamp(9px,1cqw,13px)", lineHeight: 1.6, color: C.accentDark }}>{verse.translation}</p>
          ) : null}
        </div>

        <div style={{ display: "grid", justifyItems: "center", gap: "0.4cqw", padding: "1.2% 0 0.4%" }}>
          <span style={{ fontFamily: display, fontSize: "clamp(12px,1.9cqw,22px)", color: C.secondary, whiteSpace: "nowrap" }}>{copy.motto}</span>
          <h1 style={{ margin: 0, fontFamily: display, fontSize: "clamp(30px,5.4cqw,64px)", fontWeight: 700, color: C.ink, lineHeight: 1.05, whiteSpace: "nowrap" }}>
            {copy.title}
          </h1>
        </div>

        <div className="cert-main" style={{ display: "grid", alignContent: "center", justifyItems: "center", gap: "0.7cqw" }}>
          <div style={{ display: "grid", justifyItems: "center", gap: "0.2cqw", width: "100%" }}>
            <span style={{ fontSize: "clamp(11px,1.6cqw,18px)", color: C.muted, whiteSpace: "nowrap" }}>{copy.nameLabel}</span>
            {/* The name line keeps its height when empty, so a certificate
                printed before the donor typed a name has a rule to write on. */}
            <span style={{ display: "grid", placeItems: "center", width: "100%", minHeight: 44, padding: "2px 6px", fontFamily: display, fontSize: donorName.length > 45 ? "clamp(16px,2.4cqw,30px)" : "clamp(22px,4.4cqw,52px)", fontWeight: 700, lineHeight: 1.15, color: C.primary, overflowWrap: "anywhere" }}>
              {donorName}
            </span>
          </div>

          <p style={{ margin: 0, maxWidth: "76cqw", fontSize: copy.body.length > 700 ? "clamp(10px,1.05cqw,14px)" : "clamp(11px,1.45cqw,18px)", lineHeight: copy.body.length > 700 ? 1.6 : 1.8, color: C.ink, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{copy.body}</p>

          <p dir="rtl" style={{ margin: "0.3cqw 0 0", width: "100%", fontFamily: DOC_ARABIC_FONT, fontSize: "clamp(12px,1.75cqw,24px)", fontWeight: 500, lineHeight: 1.8, color: C.accentDark, whiteSpace: "nowrap" }}>
            {duaVerse.arabic}
          </p>
          {duaVerse.translation ? (
            <p style={{ margin: 0, width: "94%", fontSize: "clamp(9px,1cqw,13px)", lineHeight: 1.6, color: C.accentDark }}>{duaVerse.translation}</p>
          ) : null}
          <p style={{ margin: 0, maxWidth: "76cqw", fontSize: "clamp(11px,1.4cqw,18px)", lineHeight: 1.7, color: C.inkBody }}>{copy.duaText}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "end", gap: "3cqw", paddingTop: "1.2%" }}>
          <div style={{ justifySelf: "start", textAlign: "start", fontSize: "clamp(9px,1.2cqw,13px)", lineHeight: 1.8, color: C.muted }}>
            {serial || issuedDate ? <span>{serial ? <bdi dir="ltr">{serial}</bdi> : null}{serial && issuedDate ? <br /> : null}{issuedDate}</span> : null}
          </div>
          <div style={{ display: "grid", justifyItems: "center", gap: "0.4cqw" }}>
            <span style={{ fontFamily: display, fontSize: "clamp(14px,2.4cqw,26px)", fontWeight: 700, whiteSpace: "nowrap" }}>{copy.orgName}</span>
            <span style={{ width: "17cqw", maxWidth: 180, height: 1, background: C.navy }} />
          </div>
          <div style={{ justifySelf: "end" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- the foundation's seal, when one is configured */}
            {HAS_DISTINCT_SEAL ? <img src={brand(SITE_CONFIG.logo.seal)} alt="" aria-hidden="true" style={{ display: "block", width: "clamp(56px,7.4cqw,96px)", height: "auto" }} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
