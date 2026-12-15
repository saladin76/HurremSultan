import { SITE_CONFIG } from "@/lib/site-config";
import { DOC_ARABIC_FONT, DOC_COLORS as C, HAS_DISTINCT_SEAL, brandCurves, docDisplayFont, docTextFont } from "./sheet-style";
import { CertificateFrame, CertificateLogos } from "./CertificateFrame";
import type { ThanksCertificateProps } from "./ThanksCertificate";

/**
 * The thank-you certificate, portrait.
 *
 * The alternate layout: the landscape sheet is the one issued to donors and
 * emailed; this one is offered inside the dashboard only, for an admin who
 * wants a tall frame. Same props, same wording, same look (the design's
 * donation certificate), laid out for A4 portrait.
 */

export default function ThanksCertificatePortrait({ donorName, copy, verse, duaVerse, dir, assetBase = "", issuedDate, serial }: ThanksCertificateProps) {
  /** A `public/` path from lib/site-config.ts, absolute when rendering the PDF. */
  const brand = (path: string) => `${assetBase}${path}`;
  const display = docDisplayFont(dir);

  return (
    <div
      className="cert-sheet cert-sheet-portrait"
      dir={dir}
      style={{ position: "relative", width: "100%", maxWidth: 760, margin: "0 auto", aspectRatio: "1/1.414", containerType: "inline-size", background: "#fff", boxShadow: "0 12px 40px rgba(23,62,72,.10)", overflow: "hidden", fontFamily: docTextFont(dir), lineHeight: 1.5, colorScheme: "light", color: C.ink }}
    >
      <CertificateFrame inset="3.4%" radius="2.9cqw" curves={brandCurves(740, 1060, ["M0 900 C 200 820, 460 1010, 740 880", "M0 950 C 240 880, 500 1060, 740 930"])} />

      <div style={{ position: "relative", height: "100%", padding: "9% 10% 8%", display: "grid", gridTemplateRows: "auto auto 1fr auto", textAlign: "center", boxSizing: "border-box" }}>
        <div style={{ display: "grid", justifyItems: "center", gap: "1.2cqw" }}>
          <CertificateLogos brand={brand} height="clamp(40px,10cqw,84px)" />
          <span dir="rtl" style={{ marginTop: "1cqw", fontFamily: DOC_ARABIC_FONT, fontSize: "clamp(10px,2cqw,15px)", color: C.muted }}>بسم الله الرحمن الرحيم</span>
          <p dir="rtl" style={{ margin: 0, width: "100%", fontFamily: DOC_ARABIC_FONT, fontSize: "clamp(10px,2cqw,16px)", fontWeight: 500, lineHeight: 1.9, color: C.accentDark, whiteSpace: "nowrap" }}>{verse.arabic}</p>
          {verse.translation ? <p style={{ margin: 0, width: "94%", fontSize: "clamp(9px,1.4cqw,12px)", lineHeight: 1.7, color: C.accentDark }}>{verse.translation}</p> : null}
        </div>

        <div style={{ display: "grid", justifyItems: "center", gap: "1cqw", paddingTop: "4%" }}>
          <span style={{ fontFamily: display, fontSize: "clamp(13px,3cqw,24px)", color: C.secondary, whiteSpace: "nowrap" }}>{copy.motto}</span>
          <h1 style={{ margin: 0, fontFamily: display, fontSize: "clamp(36px,9cqw,72px)", fontWeight: 700, lineHeight: 1.1, color: C.ink, whiteSpace: "nowrap" }}>{copy.title}</h1>
        </div>

        <div style={{ display: "grid", alignContent: "center", justifyItems: "center", gap: "3.4%" }}>
          <div style={{ display: "grid", justifyItems: "center", gap: "1cqw", width: "84%" }}>
            <span style={{ fontSize: "clamp(10px,2.4cqw,18px)", color: C.muted, whiteSpace: "nowrap" }}>{copy.nameLabel}</span>
            <span style={{ display: "grid", placeItems: "center", width: "100%", minHeight: 46, padding: "2px 6px", fontFamily: display, fontSize: "clamp(18px,6cqw,46px)", fontWeight: 700, lineHeight: 1.15, color: C.primary, overflowWrap: "anywhere" }}>{donorName}</span>
          </div>

          <p style={{ margin: 0, width: "94%", fontSize: "clamp(10px,2.2cqw,16px)", lineHeight: 2, color: C.ink }}>{copy.body}</p>

          <p dir="rtl" style={{ margin: "1.8% 0 0", width: "100%", fontFamily: DOC_ARABIC_FONT, fontSize: "clamp(11px,2.4cqw,20px)", fontWeight: 500, lineHeight: 1.9, color: C.accentDark, whiteSpace: "nowrap" }}>{duaVerse.arabic}</p>
          {duaVerse.translation ? <p style={{ margin: 0, width: "92%", fontSize: "clamp(9px,1.4cqw,12px)", lineHeight: 1.7, color: C.accentDark }}>{duaVerse.translation}</p> : null}
          <p style={{ margin: 0, width: "92%", fontSize: "clamp(10px,2.2cqw,17px)", lineHeight: 1.9, color: C.inkBody }}>{copy.duaText}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "end", gap: "3cqw", paddingTop: "3%" }}>
          <div style={{ justifySelf: "start", textAlign: "start", fontSize: "clamp(9px,1.6cqw,12px)", lineHeight: 1.8, color: C.muted }}>
            {serial || issuedDate ? <span>{serial ? <bdi dir="ltr">{serial}</bdi> : null}{serial && issuedDate ? <br /> : null}{issuedDate}</span> : null}
          </div>
          <div style={{ display: "grid", justifyItems: "center", gap: "0.8cqw" }}>
            <span style={{ fontFamily: display, fontSize: "clamp(13px,3.2cqw,24px)", fontWeight: 700, whiteSpace: "nowrap" }}>{copy.orgName}</span>
            <span style={{ width: "24cqw", maxWidth: 180, height: 1, background: C.navy }} />
          </div>
          <div style={{ justifySelf: "end" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- the foundation's seal, when one is configured */}
            {HAS_DISTINCT_SEAL ? <img src={brand(SITE_CONFIG.logo.seal)} alt="" aria-hidden="true" style={{ display: "block", width: "clamp(56px,12cqw,100px)", height: "auto" }} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
