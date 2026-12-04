import { SITE_CONFIG } from "@/lib/site-config";
import type { CSSProperties } from "react";
import { CERTIFICATE_GROUND, DOC_COLORS as C } from "./sheet-style";

/**
 * Pieces shared by the thank-you and waqf certificates (design repo
 * `components/pages/documents.tsx`, `Certificate`). No hooks, so they render
 * to static markup for the PDF.
 */

/** The soft gold frame: rounded panel, cream glow, inner hairline, brand curves. Sized in its sheet's container units. */
export function CertificateFrame({ inset, radius, curves }: { inset: string; radius: string; curves: CSSProperties }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset, borderRadius: radius, border: `2px solid ${C.accentLine}`, overflow: "hidden" }}>
      <div style={CERTIFICATE_GROUND} />
      <div style={{ ...curves, inset: 0 }} />
      <div style={{ position: "absolute", inset: "1.3cqw", borderRadius: `calc(${radius} - 0.6cqw)`, border: `1px solid ${C.accentLine}` }} />
    </div>
  );
}

/** Logo mark and partner logo, divided by a hairline. */
export function CertificateLogos({ brand, height }: { brand: (path: string) => string; height: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1.3cqw" }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- sized in container units */}
      <img src={brand(SITE_CONFIG.logo.mark.src)} alt="" style={{ height, width: "auto" }} />
      {SITE_CONFIG.logo.partner.src ? (
        <>
          <span style={{ width: 1, height: `calc(${height} * .8)`, background: C.line }} />
          {/* eslint-disable-next-line @next/next/no-img-element -- partner initiative logo */}
          <img src={brand(SITE_CONFIG.logo.partner.src)} alt="" style={{ height, width: "auto" }} />
        </>
      ) : null}
    </div>
  );
}
