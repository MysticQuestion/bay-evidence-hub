import { appendFile, readFile } from "node:fs/promises";

const eventPath = process.env.GITHUB_EVENT_PATH;
const outputPath = process.env.GITHUB_OUTPUT;
const repository = process.env.GITHUB_REPOSITORY;
const token = process.env.GITHUB_TOKEN;

if (!eventPath || !outputPath || !repository) {
  console.error("GITHUB_EVENT_PATH, GITHUB_OUTPUT, and GITHUB_REPOSITORY are required.");
  process.exit(1);
}

const event = JSON.parse(await readFile(eventPath, "utf8"));
const deployment = event.deployment ?? {};
const deploymentStatus = event.deployment_status ?? {};
const environmentName = String(
  deploymentStatus.environment ?? deployment.environment ?? deployment.original_environment ?? "",
);
const ref = String(deployment.ref ?? "");
const isPreview = determinePreviewStatus({ deployment, deploymentStatus, environmentName, ref });
const deploymentUrl = pickDeploymentUrl({ deployment, deploymentStatus });
const trust = await determineTrust({ ref, repository, token });

await writeOutput("should_run", String(isPreview));
await writeOutput("deployment_url_available", String(Boolean(deploymentUrl)));
await writeOutput("deployment_url", deploymentUrl ?? "");
await writeOutput("trusted", String(trust.trusted));
await writeOutput("reason", sanitizeOutput(trust.reason));
await writeOutput("environment_name", sanitizeOutput(environmentName || "unknown"));
await writeOutput("ref_name", sanitizeOutput(ref || "unknown"));

if (!isPreview) {
  console.log(
    `Skipping deployment verification for non-preview environment: ${environmentName || "unknown"}.`,
  );
} else if (!deploymentUrl) {
  console.log("Preview deployment is missing an environment URL in the deployment_status payload.");
} else if (!trust.trusted) {
  console.log(trust.reason);
} else {
  console.log(
    `Resolved preview deployment URL for ${environmentName || ref || "preview deployment"}.`,
  );
}

function determinePreviewStatus({ deployment, deploymentStatus, environmentName, ref }) {
  if (deployment.transient_environment === true) return true;
  if (deployment.production_environment === true) return false;
  if (typeof environmentName === "string" && environmentName.toLowerCase().includes("preview"))
    return true;
  if (typeof ref === "string" && ref.startsWith("refs/pull/")) return true;
  if (deploymentStatus.target_url) {
    try {
      const url = new URL(deploymentStatus.target_url);
      if (url.hostname.endsWith(".vercel.app")) return true;
    } catch {
      // Ignore malformed URLs.
    }
  }
  return false;
}

function pickDeploymentUrl({ deployment, deploymentStatus }) {
  const candidates = [
    deploymentStatus.environment_url,
    deployment?.payload?.web_url,
    deployment?.payload?.deployment_url,
    deployment?.payload?.deploymentUrl,
    deployment?.payload?.url,
    safeTargetUrl(deploymentStatus.target_url),
  ];

  for (const candidate of candidates) {
    if (!candidate || typeof candidate !== "string") continue;
    try {
      const url = new URL(candidate);
      if (url.protocol === "https:" || url.protocol === "http:") {
        return url.toString();
      }
    } catch {
      // Ignore malformed URLs.
    }
  }

  return null;
}

function safeTargetUrl(candidate) {
  if (!candidate || typeof candidate !== "string") {
    return null;
  }

  try {
    const url = new URL(candidate);
    if (url.hostname === "vercel.com" || url.hostname.endsWith(".vercel.com")) {
      return null;
    }
    return candidate;
  } catch {
    return null;
  }
}

async function determineTrust({ ref, repository, token }) {
  if (!ref.startsWith("refs/pull/")) {
    return { trusted: true, reason: "Deployment did not originate from a pull request ref." };
  }

  const match = ref.match(/^refs\/pull\/(\d+)\/(head|merge)$/u);
  if (!match) {
    return { trusted: false, reason: `Unable to verify trust for pull request ref: ${ref}.` };
  }

  if (!token) {
    return {
      trusted: false,
      reason: "GITHUB_TOKEN is required to verify whether the pull request comes from a fork.",
    };
  }

  const [, pullNumber] = match;
  const response = await fetch(`https://api.github.com/repos/${repository}/pulls/${pullNumber}`, {
    headers: {
      accept: "application/vnd.github+json",
      authorization: ["Bearer", token].join(" "),
      "user-agent": "BayEvidencePreviewContext/1.0",
      "x-github-api-version": "2022-11-28",
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    return {
      trusted: false,
      reason: `Unable to verify whether pull request #${pullNumber} comes from a fork (GitHub API ${response.status}).`,
    };
  }

  const pullRequest = await response.json();
  const headRepo = pullRequest?.head?.repo?.full_name;
  if (typeof headRepo !== "string") {
    return {
      trusted: false,
      reason: `Pull request #${pullNumber} is missing head repository metadata.`,
    };
  }

  if (headRepo !== repository) {
    return {
      trusted: false,
      reason: `Preview verification is blocked for fork-based pull request #${pullNumber}; repository bypass secrets are not exposed to untrusted forks.`,
    };
  }

  return {
    trusted: true,
    reason: `Pull request #${pullNumber} originates from the base repository.`,
  };
}

async function writeOutput(name, value) {
  await appendFile(outputPath, `${name}=${escapeOutput(value)}\n`);
}

function escapeOutput(value) {
  return String(value).replace(/%/gu, "%25").replace(/\r/gu, "%0D").replace(/\n/gu, "%0A");
}

function sanitizeOutput(value) {
  return String(value)
    .replace(/[\r\n]+/gu, " ")
    .trim();
}
