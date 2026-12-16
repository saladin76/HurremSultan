import QRCode from "qrcode";

/**
 * A QR code as one SVG path, drawn in a `size × size` viewBox (one unit per module, no quiet zone).
 * Synchronous and dependency-light, so the same code draws it in the browser (live gift preview)
 * and on the server (printed card, documents).
 */
export function qrSvgPath(text: string): { size: number; d: string } {
  const { size, data } = QRCode.create(text, { errorCorrectionLevel: "M" }).modules;
  let d = "";
  for (let y = 0; y < size; y++) {
    let x = 0;
    while (x < size) {
      if (!data[y * size + x]) { x++; continue; }
      const start = x;
      while (x < size && data[y * size + x]) x++;
      d += `M${start} ${y}h${x - start}v1h${start - x}z`;
    }
  }
  return { size, d };
}
