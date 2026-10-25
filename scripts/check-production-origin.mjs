#!/usr/bin/env node

import { readFile } from "node:fs/promises";

const sourcePath = new URL("../src/lib/news-archive.ts", import.meta.url);
const productionUrl = new URL(
  process.env.BAY_EVIDENCE_PRODUCTION_URL ?? "https://bayevidence.com",
);
const attempts = Number(process.env.PRODUCTION_CHECK_ATTEMPTS ?? 12);
const delayMs = Number(process.env.PRODUCTION_CHECK_DELAY_MS ?? 15_000);
const timeoutMs = Number(process.env.PRODUCTION_CHECK_TIMEOUT_MS ?? 10_000);
const expectedReleaseSha = process.env.GITHUB_SHA?.trim().toLowerCase();

if (expectedReleaseSha && !/^[a-f0-9]{40}$/.test(expectedReleaseSha)) {
  throw new Error("GITHUB_SHA must be a 40-character hexadecimal commit SHA");
}

if (!Number.isSafeInteger(attempts) || attempts < 1 || attempts > 40) {
  throw new Error("PRODUCTION_CHECK_ATTEMPTS must be an integer between 1 and 40");
}

const source = await readFile(sourcePath, "utf8");
const newestPublicRecord = source.match(/\bid:\s*["'](NA-[^"']+)["']/)?.[1];

if (!newestPublicRecord) {
  throw new Error("Could not derive the newest public News Archive stable ID");
}

const sleep = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

const checkOnce = async () => {
  const url = new URL("/news", productionUrl);
  url.searchParams.set("release_check", `${Date.now()}`);

  const response = await fetch(url, {
    headers: {
      accept: "text/html",
      "cache-control": "no-cache",
      pragma: "no-cache",
      "user-agent": "Bay-Evidence-release-verifier/1.0",
    },
    redirect: "follow",
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    throw new Error(`custom domain returned HTTP ${response.status}`);
  }

  const deployedReleaseSha = response.headers.get("x-bay-evidence-release")?.toLowerCase();

  if (expectedReleaseSha && deployedReleaseSha !== expectedReleaseSha) {
    throw new Error(
      `custom domain release is ${deployedReleaseSha ?? "missing"}; expected ${expectedReleaseSha}`,
    );
  }

  const html = await response.text();

  if (!html.includes(newestPublicRecord)) {
    throw new Error(`custom domain is missing content sentinel ${newestPublicRecord}`);
  }

  return {
    finalUrl: response.url,
    newestPublicRecord,
    deployedReleaseSha,
  };
};

let lastError;

for (let attempt = 1; attempt <= attempts; attempt += 1) {
  try {
    const result = await checkOnce();
    console.log(
      `Production origin verified at ${result.finalUrl}: release ${result.deployedReleaseSha ?? "unavailable"}; content ${result.newestPublicRecord}`,
    );
    process.exit(0);
  } catch (error) {
    lastError = error;
    console.warn(
      `Production origin check ${attempt}/${attempts} failed: ${error.message}`,
    );
    if (attempt < attempts) await sleep(delayMs);
  }
}

console.error(`Production origin verification failed: ${lastError?.message}`);
process.exit(1);
