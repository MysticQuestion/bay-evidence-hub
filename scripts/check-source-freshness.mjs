import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { classifyCheck, isAccessInterstitial } from "./source-freshness-lib.mjs";

const registryPath = "data/source-registry.json";
const fingerprintPath = "data/source-fingerprints.json";
const reportPath = "reports/source-freshness.json";

const registry = JSON.parse(await readFile(registryPath, "utf8"));
let previous = { schemaVersion: "1.0.0", sources: {} };

try {
  previous = JSON.parse(await readFile(fingerprintPath, "utf8"));
} catch {
  // First run establishes a baseline.
}

const checkedAt = new Date().toISOString();
const next = { schemaVersion: "1.0.0", checkedAt, sources: {} };
const results = [];

for (const source of registry.sources) {
  const started = Date.now();
  let response;
  let body = "";
  let error = null;

  try {
    response = await fetch(source.canonicalUrl, {
      method: "GET",
      redirect: "follow",
      headers: {
        "user-agent": "BayEvidenceFreshnessMonitor/1.0 (+public-interest research source monitoring)",
        accept: "text/html,application/json,text/plain,application/pdf,*/*",
      },
      signal: AbortSignal.timeout(30000),
    });

    body = await response.text();
  } catch (cause) {
    error = cause instanceof Error ? cause.message : String(cause);
  }

  const prior = previous.sources?.[source.id];
  const liveStatus = response ? response.status : null;
  const interstitial = Boolean(response) && isAccessInterstitial(liveStatus, body);
  const judgment = classifyCheck({ prior, status: liveStatus, body: response ? body : "" });
  const contentFingerprint = response && !interstitial
    ? {
        status: response.status,
        finalUrl: response.url,
        etag: response.headers.get("etag"),
        lastModified: response.headers.get("last-modified"),
        contentLength: body.length,
        sha256: createHash("sha256").update(body).digest("hex"),
        checkedAt,
        blockedReason: null,
      }
    : null;

  const fingerprint = judgment.keepPriorFingerprint
    ? prior
    : contentFingerprint ?? {
        status: liveStatus,
        finalUrl: response?.url ?? source.canonicalUrl,
        etag: null,
        lastModified: null,
        contentLength: interstitial ? null : body ? body.length : null,
        sha256: null,
        checkedAt,
        blockedReason: interstitial ? "access-interstitial" : null,
      };

  const changed = Boolean(
    judgment.compareHash && prior?.sha256 && fingerprint.sha256 && prior.sha256 !== fingerprint.sha256,
  );
  const recovered = judgment.recovered;
  const newlyBroken = judgment.newlyBroken;
  const blocked = judgment.blocked;
  const newlyBlocked = judgment.newlyBlocked;
  const newBaseline = Boolean(judgment.newBaseline && fingerprint.sha256);

  next.sources[source.id] = fingerprint;
  results.push({
    sourceId: source.id,
    name: source.name,
    publisher: source.publisher,
    url: source.canonicalUrl,
    checkedAt,
    durationMs: Date.now() - started,
    status: liveStatus,
    finalUrl: response?.url ?? fingerprint.finalUrl,
    changed,
    recovered,
    newlyBroken,
    blocked,
    newlyBlocked,
    newBaseline,
    error,
  });
}

await mkdir("data", { recursive: true });
await mkdir("reports", { recursive: true });
await writeFile(fingerprintPath, `${JSON.stringify(next, null, 2)}\n`);
await writeFile(
  reportPath,
  `${JSON.stringify(
    {
      schemaVersion: "1.0.0",
      checkedAt,
      summary: {
        checked: results.length,
        changed: results.filter((item) => item.changed).length,
        broken: results.filter((item) => !item.blocked && (item.status === null || item.status >= 400)).length,
        newlyBroken: results.filter((item) => item.newlyBroken).length,
        blocked: results.filter((item) => item.blocked).length,
        newlyBlocked: results.filter((item) => item.newlyBlocked).length,
        newBaseline: results.filter((item) => item.newBaseline).length,
      },
      results,
    },
    null,
    2,
  )}\n`,
);

const changedSources = results.filter((item) => item.changed).map((item) => item.sourceId);
const brokenSources = results
  .filter((item) => !item.blocked && (item.status === null || item.status >= 400))
  .map((item) => item.sourceId);
const newlyBrokenSources = results
  .filter((item) => item.newlyBroken)
  .map((item) => item.sourceId);
const blockedSources = results.filter((item) => item.blocked).map((item) => item.sourceId);
const newlyBlockedSources = results.filter((item) => item.newlyBlocked).map((item) => item.sourceId);
const newBaselineSources = results.filter((item) => item.newBaseline).map((item) => item.sourceId);

if (process.env.GITHUB_OUTPUT) {
  await writeFile(
    process.env.GITHUB_OUTPUT,
    `changed_count=${changedSources.length}\nbroken_count=${brokenSources.length}\nnewly_broken_count=${newlyBrokenSources.length}\nblocked_count=${blockedSources.length}\nnewly_blocked_count=${newlyBlockedSources.length}\nnew_baseline_count=${newBaselineSources.length}\nchanged_sources=${changedSources.join(",")}\nbroken_sources=${brokenSources.join(",")}\nnewly_broken_sources=${newlyBrokenSources.join(",")}\nblocked_sources=${blockedSources.join(",")}\nnewly_blocked_sources=${newlyBlockedSources.join(",")}\nnew_baseline_sources=${newBaselineSources.join(",")}\n`,
    { flag: "a" },
  );
}

console.log(`Checked ${results.length} authoritative sources.`);
console.log(
  `Changed: ${changedSources.length}; broken: ${brokenSources.length}; newly broken: ${newlyBrokenSources.length}; blocked: ${blockedSources.length}; new baseline: ${newBaselineSources.length}.`,
);
