import { SITE_CONFIG, siteName } from "@/lib/site-config";
import type { CSSProperties } from "react";
import type { WaqfCopy } from "@/lib/certificates/copy-defaults";
import { giftFromLabel } from "@/lib/certificates/gift-label";
import { DOC_ARABIC_FONT, DOC_COLORS as C, HAS_DISTINCT_SEAL, brandCurves, docDisplayFont, docTextFont } from "./sheet-style";
import { CertificateFrame, CertificateLogos } from "./CertificateFrame";

/**
 * The waqf certificate. One A4 landscape sheet, two portrait panels side by
 * side: the certificate itself, and the foundation's presentation on the
 * other. The design repo has no waqf certificate, so both panels are drawn in
 * the family of its donation certificate (`components/pages/documents.tsx`,
 * `Certificate`): soft gold rounded frame, cream glow, the logo mark beside
 * the partner logo, the two brand curves. The pair stays `ltr` so the panels
 * keep their printed order; each panel reads in the edition's direction.
 *
 * Arabic editions set the full Arabic title ("شهادة سهم وقفي"); every other
 * language sets the "Certificate" eyebrow, then the unit.
 *
 * Like the thank-you sheet this takes no hooks: strings come from the caller
 * so the same markup serves the site, the print page and the PDF.
 */

export interface WaqfCertificateSheetProps {
  unit: "share" | "meter";
  count: number;
  /** Formatted total, e.g. "$1,500". */
  total: string;
  donorName: string;
  onBehalf: string;
  /** A gifted waqf: the donor, credited on a small "Gifted by" line. */
  giftFrom?: string;
  /** A gift whose donor asked not to show the value: the count stays, the amount goes. */
  hideTotal?: boolean;
  /** The issued number  or a marked preview value before payment. */
  certNo: string;
  certDate: string;
  details?: string;
  copy: WaqfCopy;
  /** `ar` sets the full Arabic title. */
  locale: string;
  dir: "rtl" | "ltr";
  /** Hide the presentation panel (the success-page preview shows the face only). */
  faceOnly?: boolean;
  assetBase?: string;
}

const RULE = C.accentLine;

const label: CSSProperties = { fontSize: "clamp(8px,1.8cqw,13px)", color: C.muted, whiteSpace: "nowrap" };
const box = (size: string, font: string): CSSProperties => ({
  minWidth: "15cqw",
  minHeight: "5cqw",
  padding: "0 8px",
  border: `1px solid ${C.accentLine}`,
  borderRadius: "1.6cqw",
  background: "#fff",
  display: "grid",
  placeItems: "center",
  fontFamily: font,
  fontWeight: 700,
  fontSize: size,
  color: C.ink,
});
const line: CSSProperties = { fontSize: "clamp(8px,1.9cqw,14px)", color: C.ink };
const foot: CSSProperties = { fontSize: "clamp(8px,1.7cqw,13px)", color: C.muted };

/* Small pair of brand curves used as a divider on the presentation panel. */
const DIVIDER: CSSProperties = {
  ...brandCurves(400, 40, ["M0 28 C 100 4, 230 40, 400 10", "M0 36 C 120 12, 270 44, 400 20"]),
  position: "relative",
  width: "64cqw",
  maxWidth: 420,
  height: "6cqw",
};

export default function WaqfCertificateSheet({
  unit,
  count,
  total,
  donorName,
  onBehalf,
  giftFrom,
  hideTotal = false,
  certNo,
  certDate,
  details,
  copy,
  locale,
  dir,
  faceOnly = false,
  assetBase = "",
}: WaqfCertificateSheetProps) {
  /** A `public/` path from lib/site-config.ts, absolute when rendering the PDF. */
  const brand = (path: string) => `${assetBase}${path}`;
  const isShare = unit === "share";
  const showArabicTitle = locale === "ar";
  const endowedLine = isShare ? copy.endowedShares : copy.endowedMeters;
  const countLabel = isShare ? copy.countShares : copy.countMeters;
  /* Shares and meters keep distinct title colours so the two certificates
     are told apart at a glance: primary for shares, deep secondary for meters. */
  const titleColor = isShare ? C.primary : C.secondaryDark;
  const display = docDisplayFont(dir);
  const text = docTextFont(dir);
  const frameCurves = brandCurves(845, 1178, ["M0 1080 C 210 1010, 520 1190, 845 1060", "M0 1120 C 260 1060, 560 1200, 845 1100"]);

  return (
    <div
      className="waqf-pair"
      style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: faceOnly ? "minmax(0,1fr)" : "1fr 1fr",
        alignItems: "center",
        gap: "3%",
        width: "100%",
        maxWidth: 1200,
        margin: "0 auto",
        padding: "1.6%",
        boxSizing: "border-box",
        background: "#fff",
        direction: "ltr",
        fontFamily: text,
        lineHeight: 1.5,
        color: C.ink,
      }}
    >
      <div
        className="waqf-sheet"
        dir={dir}
        style={{
          position: "relative",
          width: "100%",
          gridColumn: 1,
          aspectRatio: "845/1178",
          height: "auto",
          containerType: "inline-size",
          boxSizing: "border-box",
          background: "#fff",
        }}
      >
        <CertificateFrame inset="1.5%" radius="3.4cqw" curves={frameCurves} />

        <div style={{ position: "absolute", inset: "1.5%", display: "grid", gridTemplateRows: "auto auto auto 1fr auto", padding: "7% 8% 6%", boxSizing: "border-box", textAlign: "center" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "start", gap: 8 }}>
            <span style={{ display: "grid", gap: 4, justifyItems: "center", justifySelf: "start" }}>
              <span style={label}>{copy.certNoLabel}</span>
              <span dir="ltr" style={box("clamp(9px,1.9cqw,14px)", docDisplayFont("ltr"))}>{certNo}</span>
            </span>
            <CertificateLogos brand={brand} height="clamp(30px,10cqw,64px)" />
            <span style={{ display: "grid", gap: 4, justifyItems: "center", justifySelf: "end" }}>
              <span style={label}>{countLabel}</span>
              <span style={box("clamp(10px,2.4cqw,18px)", display)}>{count}</span>
            </span>
          </div>

          <span dir="rtl" style={{ marginTop: "3.4cqw", fontFamily: DOC_ARABIC_FONT, fontSize: "clamp(9px,2.3cqw,17px)", color: C.muted }}>
            بسم الله الرحمن الرحيم
          </span>

          <div style={{ display: "grid", justifyItems: "center", gap: "1cqw", paddingTop: "2cqw" }}>
            {showArabicTitle ? (
              <span style={{ fontFamily: display, fontWeight: 700, fontSize: "clamp(18px,7.4cqw,54px)", lineHeight: 1.1, color: titleColor }}>
                {isShare ? copy.certTitleShare : copy.certTitleMeter}
              </span>
            ) : (
              <span style={{ display: "grid", justifyItems: "center", gap: ".3cqw" }}>
                <span style={{ fontFamily: display, fontSize: "clamp(10px,2.8cqw,20px)", color: C.secondary }}>{copy.certWord}</span>
                <span style={{ fontFamily: display, fontWeight: 700, fontSize: "clamp(16px,6.2cqw,46px)", lineHeight: 1.1, color: titleColor }}>
                  {isShare ? copy.shareUnitTitle : copy.meterUnitTitle}
                </span>
              </span>
            )}
            <p style={{ margin: "1.6cqw 0 0", fontSize: "clamp(10px,2.5cqw,18px)", color: C.muted, whiteSpace: "nowrap" }}>{copy.certifiesThat}</p>
          </div>

          <div style={{ display: "grid", alignContent: "center", gap: "3.6cqw", paddingBlock: "2.4cqw", textAlign: "start" }}>
            <span style={{ display: "block", width: "100%", borderBottom: `1px solid ${RULE}`, minHeight: "5cqw", fontFamily: display, fontSize: "clamp(14px,4.6cqw,34px)", fontWeight: 700, lineHeight: 1.2, color: C.primary, textAlign: "center", overflowWrap: "anywhere" }}>
              {donorName}
            </span>

            <div style={{ ...line, display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "2cqw" }}>
              <span style={{ whiteSpace: "nowrap" }}>
                {endowedLine} (<b>{count}</b>)
              </span>
              {hideTotal ? null : <span style={{ display: "flex", alignItems: "baseline", gap: 4, flex: 1 }}>
                <span style={{ whiteSpace: "nowrap" }}>{copy.valueLabel}</span>
                <b dir="ltr" style={{ unicodeBidi: "isolate", flex: 1, borderBottom: `1px solid ${RULE}`, textAlign: "center", color: C.primary }}>{total}</b>
              </span>}
            </div>

            {onBehalf.trim() ? <div style={{ ...line, display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ whiteSpace: "nowrap" }}>{copy.onBehalfLabel}</span>
              <span style={{ flex: 1, borderBottom: `1px solid ${RULE}`, textAlign: "center", fontWeight: 700 }}>{onBehalf}</span>
            </div> : null}

            {giftFrom?.trim() ? <div style={{ ...line, display: "flex", alignItems: "baseline", gap: 6, fontSize: "clamp(8px,1.7cqw,13px)", color: C.muted }}>
              <span style={{ whiteSpace: "nowrap" }}>{giftFromLabel(locale)}:</span>
              <span style={{ flex: 1, textAlign: "center", fontWeight: 700 }}>{giftFrom}</span>
            </div> : null}

            {/* The waqf's legal wording  reviewed content, never paraphrased. */}
            <p style={{ margin: "1.4cqw 0 0", fontSize: "clamp(8px,2.1cqw,15px)", lineHeight: 2.1, color: C.inkBody, textAlign: "center" }}>{copy.legalText}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "end", gap: "2cqw" }}>
            <div style={{ display: "grid", gap: "1cqw", justifyItems: "center" }}>
              <span style={{ ...foot, color: C.ink }}>{certDate}</span>
              <span style={{ width: "80%", height: 1, background: C.navy }} />
              <span style={foot}>{copy.dateLabel}</span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- the foundation's seal, when one is configured */}
            {HAS_DISTINCT_SEAL ? <img src={brand(SITE_CONFIG.logo.seal)} alt="" aria-hidden="true" style={{ width: "17cqw", maxWidth: 150, height: "auto", justifySelf: "center" }} /> : <span />}
            <div style={{ position: "relative", display: "grid", gap: "1cqw", justifyItems: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- director's stamp and signature */}
              {SITE_CONFIG.logo.stamp ? <img src={brand(SITE_CONFIG.logo.stamp)} alt="" aria-hidden="true" style={{ position: "absolute", bottom: "100%", left: "50%", transform: "translateX(-50%)", width: "30cqw", maxWidth: 210, height: "auto", marginBottom: "-1.6cqw", pointerEvents: "none" }} /> : null}
              <span style={{ fontFamily: display, fontSize: "clamp(9px,2.2cqw,16px)", fontWeight: 700, color: C.ink }}>{copy.directorLabel}</span>
              <span style={{ width: "80%", height: 1, background: C.navy }} />
            </div>
          </div>
        </div>
      </div>

      {faceOnly ? null : (
        <div
          className="waqf-back"
          dir={dir}
          style={{ position: "relative", width: "100%", gridColumn: 2, aspectRatio: "845/1178", containerType: "inline-size", boxSizing: "border-box", background: "#fff" }}
        >
          <CertificateFrame inset="1.5%" radius="3.4cqw" curves={frameCurves} />
          <div style={{ position: "absolute", inset: "1.5%", display: "grid", alignContent: "center", justifyItems: "center", gap: details ? "2cqw" : "4.6cqw", padding: "6% 9%", boxSizing: "border-box", textAlign: "center" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "2.4cqw", marginBottom: "1cqw" }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- the foundation's full logotype */}
              <img src={brand(SITE_CONFIG.logo.full.src)} alt={`${siteName("ar")} · ${SITE_CONFIG.legal.legalName}`} style={{ display: "block", height: "22cqw", maxHeight: 150, width: "auto" }} />
              {/* eslint-disable-next-line @next/next/no-img-element -- partner initiative logo */}
              {SITE_CONFIG.logo.partner.src ? <img src={brand(SITE_CONFIG.logo.partner.src)} alt="" style={{ display: "block", height: "22cqw", maxHeight: 150, width: "auto" }} /> : null}
            </div>
            <div aria-hidden="true" style={DIVIDER} />
            <p style={{ margin: 0, width: "92%", fontSize: "clamp(10px,3.2cqw,22px)", fontWeight: 500, lineHeight: 1.9, color: C.ink }}>{copy.aboutText}</p>
            {details && <p style={{ margin: 0, width: "92%", fontSize: "clamp(10px,2.3cqw,14px)", lineHeight: 1.7, color: C.inkBody, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{details}</p>}
            <div aria-hidden="true" style={{ ...DIVIDER, transform: "scaleY(-1)" }} />
          </div>
        </div>
      )}
    </div>
  );
}
