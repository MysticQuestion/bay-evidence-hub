const TRACKING_PARAM_PREFIXES = ["utm_", "mc_", "_hs"] as const;
const TRACKING_PARAMS = new Set([
  "fbclid",
  "gclid",
  "dclid",
  "msclkid",
  "igshid",
  "mkt_tok",
  "vero_conv",
  "vero_id",
]);

export interface ApexIntakeFingerprintInput {
  sourceOrganization: string;
  canonicalUrl?: string;
  title?: string;
  publishedAt?: string;
  content: string;
}

export interface ApexIntakeFingerprint {
  normalizedUrl?: string;
  contentChecksum: string;
  recordFingerprint: string;
}

function shouldDropQueryParam(name: string): boolean {
  const normalized = name.toLowerCase();
  return (
    TRACKING_PARAMS.has(normalized) ||
    TRACKING_PARAM_PREFIXES.some((prefix) => normalized.startsWith(prefix))
  );
}

/**
 * Normalizes a source URL for duplicate detection without pretending that
 * two pages are equivalent when their meaningful query parameters differ.
 * Generic parameters such as `ref` and `source` are deliberately preserved
 * because some public systems use them as record selectors rather than ads.
 */
export function normalizeApexUrl(input: string): string {
  const url = new URL(input.trim());
  url.hash = "";
  url.hostname = url.hostname.toLowerCase();

  const retained = Array.from(url.searchParams.entries())
    .filter(([name]) => !shouldDropQueryParam(name))
    .sort(([aName, aValue], [bName, bValue]) => {
      const byName = aName.localeCompare(bName);
      return byName === 0 ? aValue.localeCompare(bValue) : byName;
    });

  url.search = "";
  for (const [name, value] of retained) url.searchParams.append(name, value);

  if (url.pathname !== "/") {
    url.pathname = url.pathname.replace(/\/+$/, "");
  }

  return url.toString();
}

export function normalizeApexText(input: string): string {
  return input
    .replace(/\r\n?/g, "\n")
    .replace(/[\t\f\v ]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/**
 * Creates two different hashes:
 * - contentChecksum detects source-content changes.
 * - recordFingerprint helps identify duplicate intake records while retaining
 *   source organization, URL, title, and publication date as identity signals.
 */
export async function createApexIntakeFingerprint(
  input: ApexIntakeFingerprintInput,
): Promise<ApexIntakeFingerprint> {
  const normalizedContent = normalizeApexText(input.content);
  const normalizedUrl = input.canonicalUrl
    ? normalizeApexUrl(input.canonicalUrl)
    : undefined;

  const contentChecksum = await sha256Hex(normalizedContent);
  const recordIdentity = JSON.stringify({
    sourceOrganization: input.sourceOrganization.trim().toLowerCase(),
    canonicalUrl: normalizedUrl ?? null,
    title: input.title?.trim() ?? null,
    publishedAt: input.publishedAt ?? null,
    contentChecksum,
  });

  return {
    normalizedUrl,
    contentChecksum,
    recordFingerprint: await sha256Hex(recordIdentity),
  };
}

/**
 * Deterministic duplicate detection should run before any model call. This
 * saves model cost and prevents duplicate evidence from appearing to be
 * independent corroboration.
 */
export function isExactApexDuplicate(
  existing: Pick<ApexIntakeFingerprint, "recordFingerprint">,
  incoming: Pick<ApexIntakeFingerprint, "recordFingerprint">,
): boolean {
  return existing.recordFingerprint === incoming.recordFingerprint;
}
