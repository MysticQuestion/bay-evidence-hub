import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";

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
        "user-agent":
          "BayEvidenceFreshnessMonitor/1.0 (+public-interest research source monitoring)",
        accept: "text/html,application/json,text/plain,application/pdf,*/*",
      },
      signal: AbortSignal.timeout(30000),
    });

    body = await response.text();
  } catch (cause) {
    error = cause instanceof Error ? cause.message : String(cause);
  }

  const fingerprint = response
    ? {
        status: response.status,
        finalUrl: response.url,
        etag: response.headers.get("etag"),
        lastModified: response.headers.get("last-modified"),
        contentLength: body.length,
        sha256: createHash("sha256").update(body).digest("hex"),
        checkedAt,
      }
    : {
        status: null,
        finalUrl: source.canonicalUrl,
        etag: null,
        lastModified: null,
        contentLength: null,
        sha256: null,
        checkedAt,
      };

  const prior = previous.sources?.[source.id];
  const changed = Boolean(
    prior?.sha256 && fingerprint.sha256 && prior.sha256 !== fingerprint.sha256,
  );

  const recovered = Boolean(prior?.status && prior.status >= 400 && response?.ok);
  const newlyBroken = Boolean(prior?.status && prior.status < 400 && (!response || !response.ok));

  next.sources[source.id] = fingerprint;
  results.push({
    sourceId: source.id,
    name: source.name,
    publisher: source.publisher,
    url: source.canonicalUrl,
    checkedAt,
    durationMs: Date.now() - started,
    status: fingerprint.status,
    finalUrl: fingerprint.finalUrl,
    changed,
    recovered,
    newlyBroken,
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
        broken: results.filter((item) => item.status === null || item.status >= 400).length,
        newlyBroken: results.filter((item) => item.newlyBroken).length,
      },
      results,
    },
    null,
    2,
  )}\n`,
);

const changedSources = results.filter((item) => item.changed).map((item) => item.sourceId);
const brokenSources = results
  .filter((item) => item.status === null || item.status >= 400)
  .map((item) => item.sourceId);
const newlyBrokenSources = results.filter((item) => item.newlyBroken).map((item) => item.sourceId);

if (process.env.GITHUB_OUTPUT) {
  await writeFile(
    process.env.GITHUB_OUTPUT,
    `changed_count=${changedSources.length}\nbroken_count=${brokenSources.length}\nnewly_broken_count=${newlyBrokenSources.length}\nchanged_sources=${changedSources.join(",")}\nbroken_sources=${brokenSources.join(",")}\nnewly_broken_sources=${newlyBrokenSources.join(",")}\n`,
    { flag: "a" },
  );
}

console.log(`Checked ${results.length} authoritative sources.`);
console.log(
  `Changed: ${changedSources.length}; broken: ${brokenSources.length}; newly broken: ${newlyBrokenSources.length}.`,
);
