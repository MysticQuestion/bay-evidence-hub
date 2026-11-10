export type ResourceCounty = "Alameda" | "San Francisco" | "Contra Costa";

export type ResourceAssetKind =
  | "full-guide"
  | "one-pager"
  | "directory-csv"
  | "editable-text"
  | "recovery-guide"
  | "html-read";

export type ResourceAssetFormat = "pdf" | "csv" | "md" | "html" | "txt";

export interface ResourceDownloadAsset {
  id: string;
  slug: string;
  label: string;
  description?: string;
  format: ResourceAssetFormat;
  path: string;
  filename?: string;
  bytes: number;
  sha256: string;
  mime: string;
  pages?: number;
  rows?: number;
  sourceIds?: string[];
  kind: ResourceAssetKind;
}

export interface ResourceDownloadManifest {
  version: string;
  edition?: string;
  publishedAt: string;
  packageSlug: string;
  title: string;
  summary: string;
  verificationNote?: string;
  scope: {
    counties: ResourceCounty[];
    notCovered: string;
  };
  disclaimer: string;
  assets: ResourceDownloadAsset[];
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(bytes < 10 * 1024 ? 1 : 0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
