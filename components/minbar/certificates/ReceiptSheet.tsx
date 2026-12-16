import { SITE_CONFIG } from "@/lib/site-config";
import type { CSSProperties } from "react";
import type { ReceiptCopy, ReceiptOrgData } from "@/lib/certificates/copy-defaults";
import { DOC_COLORS as C, brandCurves, docDisplayFont, docTextFont } from "./sheet-style";

/**
 * The donation receipt, in the foundation's A4 receipt design (design repo
 * `components/pages/documents.tsx`, `Receipt`).
 *
 * An accounting document: the letterhead with both logos and the registered
 * details, the title with the receipt number and date, the donor and payment
 * cards, the line table, the total, the legal note, the signature strip and
 * the verification foot. No slogans  the thank-you certificate is the place
 * for those.
 *
 * Responsive to its own width (container query `rcp`), so it also works as
 * the scaled preview inside the success page.
 */

export interface ReceiptLine {
  title: string;
  /** Donation kind: project / zakat / waqf / recurring  each is accounted differently. */
  kind: string;
  /** Formatted amount in the receipt's one currency. */
  amount: string;
}

export interface ReceiptSheetProps {
  copy: ReceiptCopy;
  org: ReceiptOrgData;
  receiptNo: string;
  issueDate: string;
  payMethod: string;
  payStatus: string;
  donorName: string;
  donorContact: string;
  lines: ReceiptLine[];
  totalAmount: string;
  amountInWords?: string;
  verifyCode: string;
  /** "1 / 2" on the donor-language copy, "2 / 2" on the Turkish, "1 / 1" alone. */
  copyOf: string;
  /** Shown only on the donor-language copy of a bilingual receipt. */
  pairNote: string;
  dir: "rtl" | "ltr";
  assetBase?: string;
}

const card: CSSProperties = { display: "grid", alignContent: "start", gap: 3, minWidth: 0, padding: 14, borderRadius: 14, background: C.surface, fontSize: 13 };
const cardLabel: CSSProperties = { color: C.muted };
const cardValue: CSSProperties = { fontSize: 17, fontWeight: 700, overflowWrap: "anywhere" };
const cell: CSSProperties = { padding: "14px 8px" };
const headCell: CSSProperties = { padding: "0 8px 10px", fontSize: 13, fontWeight: 700, color: C.muted };

export default function ReceiptSheet(props: ReceiptSheetProps) {
  const { copy, org, lines, dir, assetBase = "" } = props;
  /** A `public/` path from lib/site-config.ts, absolute when rendering the PDF. */
  const brand = (path: string) => `${assetBase}${path}`;
  const display = docDisplayFont(dir);

  return (
    <div
      className="rcp-sheet"
      dir={dir}
      style={{ position: "relative", display: "flex", flexDirection: "column", gap: 26, width: "100%", maxWidth: 810, margin: "0 auto", padding: "clamp(26px,6%,48px) clamp(22px,6.4%,52px) clamp(24px,5%,40px)", background: "#fff", boxShadow: "0 12px 40px rgba(23,62,72,.10)", containerType: "inline-size", containerName: "rcp", overflow: "hidden", fontFamily: docTextFont(dir), lineHeight: 1.5, color: C.ink, boxSizing: "border-box" }}
    >
      <div aria-hidden="true" style={{ ...brandCurves(794, 200, ["M0 150 C 200 60, 420 200, 794 90", "M0 180 C 260 100, 520 210, 794 120"]), insetInline: 0, bottom: 0, height: 160 }} />

      <div className="rcp-head" style={{ position: "relative", display: "grid", gridTemplateColumns: "auto minmax(0,1fr)", alignItems: "center", gap: 20, paddingBottom: 22, borderBottom: `2px solid ${C.primary}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- letterhead */}
          <img src={brand(SITE_CONFIG.logo.full.src)} alt={copy.orgName} style={{ height: 74, width: "auto" }} />
          {/* eslint-disable-next-line @next/next/no-img-element -- partner initiative logo */}
          {SITE_CONFIG.logo.partner.src ? <img src={brand(SITE_CONFIG.logo.partner.src)} alt="" style={{ height: 74, width: "auto" }} /> : null}
        </div>
        <div className="rcp-idbox" dir="ltr" style={{ display: "grid", justifyItems: "end", gap: 2, minWidth: 0, textAlign: "right", fontSize: 12, lineHeight: 1.7, color: C.muted }}>
          <b style={{ fontWeight: 700, color: C.ink }}>{org.orgLegalName}</b>
          <span dir={dir} style={{ unicodeBidi: "isolate" }}>
            {copy.taxLabel}: <b dir="ltr" style={{ unicodeBidi: "isolate", fontWeight: 700, color: C.ink }}>{org.taxNo}</b>
          </span>
        </div>
      </div>

      <div className="rcp-band" style={{ position: "relative", display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", alignItems: "end", gap: 20 }}>
        <div style={{ display: "grid", gap: 6, minWidth: 0 }}>
          <h1 style={{ margin: 0, fontFamily: display, fontSize: "clamp(30px,5.7cqw,46px)", fontWeight: 700, lineHeight: 1.05, color: C.ink }}>{copy.docTitle}</h1>
          <span dir="ltr" style={{ unicodeBidi: "isolate", justifySelf: "start", fontFamily: docDisplayFont("ltr"), fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: C.muted }}>{copy.docTitleLatin}</span>
        </div>
        <div style={{ display: "grid", gap: 2, fontSize: 13, lineHeight: 1.8 }}>
          <span><b>{copy.receiptNoLabel}:</b> <b dir="ltr" style={{ unicodeBidi: "isolate", fontFamily: display, fontSize: 16, color: C.primary }}>{props.receiptNo}</b></span>
          <span><b>{copy.dateLabel}:</b> <span dir="ltr" style={{ unicodeBidi: "isolate" }}>{props.issueDate}</span></span>
        </div>
      </div>

      <div className="rcp-band" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: 14 }}>
        <div style={card}>
          <span style={cardLabel}>{copy.donorLabel}</span>
          <b style={cardValue}>{props.donorName}</b>
          <span style={{ color: C.muted, overflowWrap: "anywhere" }}>
            {copy.donorRefLabel}: <bdi dir="ltr">{props.donorContact}</bdi>
          </span>
        </div>
        <div style={card}>
          <span style={cardLabel}>{copy.methodLabel}</span>
          <b style={cardValue}>{props.payMethod}</b>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: C.muted }}>
            {copy.statusLabel}:
            <b style={{ display: "inline-flex", alignItems: "center", gap: 5, fontWeight: 700, color: C.primary }}>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 7" /></svg>
              {props.payStatus}
            </b>
          </span>
        </div>
      </div>

      <div style={{ position: "relative" }}>
        {lines.length ? (
          <>
            <div className="rcp-thead" style={{ display: "grid", gridTemplateColumns: "30px minmax(0,1fr) 110px 120px", borderBottom: `2px solid ${C.navy}` }}>
              <span style={{ ...headCell, paddingInline: 0, textAlign: "center" }}>#</span>
              <span style={headCell}>{copy.colItem}</span>
              <span className="rcp-kind" style={headCell}>{copy.colType}</span>
              <span style={{ ...headCell, textAlign: "end" }}>{copy.colAmount}</span>
            </div>
            {lines.map((ln, i) => (
              <div key={i} className="rcp-trow" style={{ display: "grid", gridTemplateColumns: "30px minmax(0,1fr) 110px 120px", alignItems: "baseline", borderBottom: `1px solid ${C.sand}`, fontSize: 14 }}>
                <span style={{ ...cell, paddingInline: 0, textAlign: "center", fontSize: 12, color: C.muted }}>{i + 1}</span>
                <span style={{ ...cell, overflowWrap: "anywhere" }}>{ln.title}</span>
                <span className="rcp-kind" style={{ ...cell, fontWeight: 700, color: C.primary }}>{ln.kind}</span>
                <b dir="ltr" style={{ ...cell, unicodeBidi: "isolate", textAlign: dir === "rtl" ? "left" : "right", fontWeight: 700, whiteSpace: "nowrap" }}>{ln.amount}</b>
              </div>
            ))}
          </>
        ) : (
          <div style={{ display: "grid", justifyItems: "center", gap: 6, padding: "28px 22px", borderRadius: 14, background: C.surface, textAlign: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.muted }}>{copy.emptyTitle}</span>
            <span style={{ maxWidth: "100%", fontSize: 11.5, color: C.muted, textWrap: "pretty" }}>{copy.emptyHint}</span>
          </div>
        )}

        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 14, paddingTop: 16 }}>
          <span style={{ display: "grid", gap: 2 }}>
            <span style={{ fontSize: 15 }}>{copy.totalLabel}</span>
            {props.amountInWords ? (
              <span style={{ fontSize: 11.5, color: C.muted }}>
                {copy.wordsLabel} {props.amountInWords}
              </span>
            ) : null}
          </span>
          <b dir="ltr" style={{ unicodeBidi: "isolate", fontFamily: display, fontSize: "clamp(26px,4.9cqw,40px)", fontWeight: 700, lineHeight: 1.1, color: C.primary, whiteSpace: "nowrap" }}>{props.totalAmount}</b>
        </div>
      </div>

      <p style={{ position: "relative", margin: 0, padding: 16, borderRadius: 16, background: C.secondarySoft, fontSize: 13, lineHeight: 1.8, color: C.secondaryInk }}>{copy.legalNote}</p>

      <div className="rcp-sign" style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "end", gap: 28, paddingTop: 6 }}>
        <div style={{ display: "grid", gap: 5, justifyItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the official stamp and signature */}
          {SITE_CONFIG.logo.stamp ? <img src={brand(SITE_CONFIG.logo.stamp)} alt="" aria-hidden="true" style={{ display: "block", width: 160, maxWidth: "66%", height: "auto", marginBottom: -12, pointerEvents: "none" }} /> : null}
          <span style={{ width: 180, maxWidth: "86%", height: 1, background: C.navy }} />
          <span style={{ fontSize: 13, color: C.muted }}>{copy.signatureLabel}</span>
        </div>
        <div style={{ display: "grid", gap: 5, justifyItems: "center" }}>
          <span style={{ fontFamily: display, fontSize: 18, fontWeight: 700 }}>{copy.orgName}</span>
          <span style={{ width: 180, maxWidth: "86%", height: 1, background: C.navy }} />
          <span style={{ fontSize: 13, color: C.muted }}>{copy.accountantLabel}</span>
        </div>
      </div>

      <div className="rcp-foot" style={{ position: "relative", display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", alignItems: "end", gap: 20, marginTop: "auto", paddingTop: 14 }}>
        <div style={{ display: "grid", gap: 2, minWidth: 0, fontSize: 12, lineHeight: 1.8, color: C.muted }}>
          {props.pairNote ? <span dir="auto" style={{ unicodeBidi: "isolate", justifySelf: "start" }}>{props.pairNote}</span> : null}
          <span dir="ltr" style={{ unicodeBidi: "isolate", justifySelf: "start" }}>{org.orgAddress} · {org.orgContact}</span>
        </div>
        <span style={{ display: "grid", justifyItems: "center", gap: 4, padding: "10px 14px", border: `1px solid ${C.line}`, borderRadius: 12, background: "#fff", whiteSpace: "nowrap" }}>
          <span style={{ fontSize: 10.5, color: C.muted }}>{copy.verifyLabel}</span>
          <b dir="ltr" style={{ unicodeBidi: "isolate", fontFamily: docDisplayFont("ltr"), fontSize: 15, fontWeight: 700, letterSpacing: ".06em", color: C.ink }}>{props.verifyCode}</b>
          <span dir="ltr" style={{ unicodeBidi: "isolate", fontSize: 10, color: C.muted }}>{props.copyOf}</span>
        </span>
      </div>
    </div>
  );
}

/** The template's container-query rules, shared by the print page and the PDF. */
export const RECEIPT_RESPONSIVE_CSS = `
@container rcp (max-width: 640px) {
  .rcp-head { grid-template-columns: minmax(0,1fr) !important; }
  .rcp-head > .rcp-idbox { justify-items: start !important; text-align: left !important; }
  .rcp-band { grid-template-columns: minmax(0,1fr) !important; }
  .rcp-sign { grid-template-columns: minmax(0,1fr) !important; gap: 34px !important; }
  .rcp-foot { grid-template-columns: minmax(0,1fr) !important; }
  .rcp-thead, .rcp-trow { grid-template-columns: 26px minmax(0,1fr) 96px !important; }
  .rcp-kind { display: none !important; }
}`;
