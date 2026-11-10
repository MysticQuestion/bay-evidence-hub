import type { ResourceDownloadManifest } from "./types";
import manifestJson from "../../../data/resource-downloads/download-manifest.json";

export const RESOURCE_DOWNLOAD_MANIFEST = manifestJson as ResourceDownloadManifest;
export const RESOURCE_DOWNLOADS_READY = true;

export function getResourceDownloadManifest(): ResourceDownloadManifest {
  return RESOURCE_DOWNLOAD_MANIFEST;
}

/** Core printable / data files shown first. */
export function primaryDownloadAssets(manifest: ResourceDownloadManifest = RESOURCE_DOWNLOAD_MANIFEST) {
  const order = ["full-guide", "one-pager", "directory-csv", "recovery-guide"] as const;
  return order
    .map((kind) => manifest.assets.find((a) => a.kind === kind))
    .filter(Boolean) as typeof manifest.assets;
}

/** Read-online HTML + editable markdown companions. */
export function companionDownloadAssets(manifest: ResourceDownloadManifest = RESOURCE_DOWNLOAD_MANIFEST) {
  return manifest.assets.filter((a) => a.kind === "html-read" || a.kind === "editable-text");
}
