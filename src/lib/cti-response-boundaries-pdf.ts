// Reconstructs the CTI "AI Response Boundaries: A Practical Map" PDF from
// base64 text chunks bundled with the app. The asset is intentionally not
// published under public/ so there is no naked static URL for the guide.

import chunk00 from "@/assets/cti-response-boundaries/chunk-00.b64?raw";
import chunk01 from "@/assets/cti-response-boundaries/chunk-01.b64?raw";
import chunk02 from "@/assets/cti-response-boundaries/chunk-02.b64?raw";
import chunk03 from "@/assets/cti-response-boundaries/chunk-03.b64?raw";
import chunk04 from "@/assets/cti-response-boundaries/chunk-04.b64?raw";
import chunk05a from "@/assets/cti-response-boundaries/chunk-05a.b64?raw";
import chunk05b1 from "@/assets/cti-response-boundaries/chunk-05b1.b64?raw";
import chunk05b2 from "@/assets/cti-response-boundaries/chunk-05b2.b64?raw";
import chunk05b3 from "@/assets/cti-response-boundaries/chunk-05b3.b64?raw";
import chunk05b4a from "@/assets/cti-response-boundaries/chunk-05b4a.b64?raw";
import chunk05b4b from "@/assets/cti-response-boundaries/chunk-05b4b.b64?raw";
import chunk05b4c from "@/assets/cti-response-boundaries/chunk-05b4c.b64?raw";
import chunk05b4d from "@/assets/cti-response-boundaries/chunk-05b4d.b64?raw";

export const CTI_GUIDE_FILENAME = "CTI_Response_Boundaries_Practical_Map.pdf";

const EXPECTED_BASE64_LENGTH = 77384;

function buildBase64(): string {
  return [
    // chunk-00 carries an 18-character overrun past the intended first segment.
    chunk00.slice(0, 8000),
    chunk01,
    chunk02,
    chunk03,
    chunk04,
    chunk05a,
    chunk05b1,
    chunk05b2,
    chunk05b3,
    chunk05b4a,
    chunk05b4b,
    chunk05b4c,
    chunk05b4d,
  ].join("");
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function buildGuideBlob(): Blob {
  const base64 = buildBase64();
  if (base64.length !== EXPECTED_BASE64_LENGTH) {
    throw new Error("Guide asset is incomplete.");
  }
  return new Blob([base64ToBytes(base64) as unknown as BlobPart], { type: "application/pdf" });
}

export function downloadGuide(): void {
  if (typeof window === "undefined") return;
  const url = URL.createObjectURL(buildGuideBlob());
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = CTI_GUIDE_FILENAME;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}
