// Typed loader that joins the JSON source registry (data/source-registry.json)
// to typed Source records in src/lib/sources.ts by sourceId. Registry entries
// are the authoritative surface for freshness / quality metadata when a
// Source record hasn't yet been backfilled.

import registryJson from "../../../data/source-registry.json";
import type { Source } from "@/lib/sources";
import type {
  ExpectedCadence,
  FreshnessState,
  QualityState,
} from "./freshness";

export interface RegistryEntry {
  id: string;
  name: string;
  publisher: string;
  canonicalUrl: string;
  sourceTier: "A" | "B" | "C" | "D" | "E";
  scope: string[];
  recordClasses: string[];
  expectedCadence: string;
  checkCadence?: string;
  freshnessState: FreshnessState;
  evidenceQualityState: QualityState;
  notes?: string;
}

interface RegistryFile {
  schemaVersion: string;
  lastReviewed: string;
  sources: RegistryEntry[];
}

const REGISTRY = registryJson as RegistryFile;

const BY_ID = new Map<string, RegistryEntry>(
  REGISTRY.sources.map((entry) => [entry.id, entry]),
);

export function registryEntry(id: string): RegistryEntry | undefined {
  return BY_ID.get(id);
}

/** Resolve governance metadata for a Source. Registry entry (if linked via
 * `source.registryId`) fills in gaps the record itself doesn't override. */
export function resolveGovernance(source: Source): {
  publishedAt?: string;
  expectedCadence?: ExpectedCadence;
  freshnessOverride?: FreshnessState;
  quality?: QualityState;
  supersededBy?: string;
  isHistorical?: boolean;
} {
  const registry = source.registryId ? BY_ID.get(source.registryId) : undefined;

  return {
    publishedAt: source.publishedAt ?? (source.date ? source.date : undefined),
    expectedCadence:
      source.expectedCadence ??
      (registry ? normalizeCadence(registry.expectedCadence) : undefined),
    freshnessOverride: source.freshness ?? registry?.freshnessState,
    quality: source.quality ?? registry?.evidenceQualityState,
    supersededBy: source.supersededBy,
    isHistorical: source.isHistorical,
  };
}

function normalizeCadence(raw: string): ExpectedCadence | undefined {
  const s = raw.toLowerCase();
  if (s.startsWith("daily")) return "daily";
  if (s.startsWith("weekly")) return "weekly";
  if (s.startsWith("monthly")) return "monthly";
  if (s.startsWith("quarterly")) return "quarterly";
  if (s.startsWith("annual")) return "annual";
  if (s.startsWith("biennial")) return "biennial";
  if (s.includes("event")) return "event-driven";
  if (s.includes("irregular")) return "irregular";
  return undefined;
}

export const REGISTRY_LAST_REVIEWED = REGISTRY.lastReviewed;
export const REGISTRY_ENTRIES = REGISTRY.sources;
