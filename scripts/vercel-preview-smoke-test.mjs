const DEFAULT_ROUTE_CHECKS = [
  { path: "/", label: "homepage", expectText: "Bay Evidence" },
  {
    path: "/data",
    label: "data hub",
    expectText: "Counts, indicators, comparisons, and change over time",
  },
  { path: "/library", label: "evidence library", expectText: "Evidence Library" },
  { path: "/counties", label: "county index", expectText: "The nine-county Bay Area" },
  { path: "/documents", label: "documents", expectText: "Primary Documents" },
  { path: "/contribute", label: "community input", expectText: "Help improve Bay Evidence" },
  {
    path: "/sources",
    label: "legacy sources redirect",
    expectText: "Evidence Library",
    expectRedirectTo: "/library",
  },
];

const REQUIRED_ENV_VARS = ["VERCEL_PREVIEW_URL", "VERCEL_AUTOMATION_BYPASS_SECRET"];
const MAX_ATTEMPTS = Number(process.env.VERCEL_SMOKE_MAX_ATTEMPTS ?? 4);
const RETRY_DELAY_MS = Number(process.env.VERCEL_SMOKE_RETRY_DELAY_MS ?? 5000);
const REQUEST_TIMEOUT_MS = Number(process.env.VERCEL_SMOKE_REQUEST_TIMEOUT_MS ?? 15000);
const MAX_REDIRECTS = Number(process.env.VERCEL_SMOKE_MAX_REDIRECTS ?? 5);

for (const key of REQUIRED_ENV_VARS) {
  if (!process.env[key]) {
    console.error(`${key} is required.`);
    process.exit(1);
  }
}

const baseUrl = parsePreviewUrl(process.env.VERCEL_PREVIEW_URL);
const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
const routeChecks = parseRouteChecks(process.env.VERCEL_PREVIEW_ROUTES);
const cookieJar = new Map();

console.log(`Running Vercel preview smoke test against ${baseUrl.origin}.`);

for (const routeCheck of routeChecks) {
  const outcome = await verifyRoute(routeCheck);
  const redirectSummary = outcome.redirected ? ` via ${outcome.redirects.join(" -> ")}` : "";
  console.log(
    `✓ ${routeCheck.label}: ${routeCheck.path} -> ${outcome.finalPath} (${outcome.status})${redirectSummary}`,
  );
}

console.log(`Verified ${routeChecks.length} public route(s).`);

async function verifyRoute(routeCheck) {
  let lastFailure = null;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      return await requestRoute(routeCheck);
    } catch (error) {
      lastFailure = error;
      const isRetryable = error instanceof RetryableRouteError || isRetryableNetworkError(error);
      if (!isRetryable || attempt === MAX_ATTEMPTS) {
        break;
      }
      console.warn(
        `Retrying ${routeCheck.path} after attempt ${attempt}/${MAX_ATTEMPTS}: ${error.message}`,
      );
      await delay(RETRY_DELAY_MS);
    }
  }

  console.error(
    `Smoke test failed for ${routeCheck.path}: ${lastFailure instanceof Error ? lastFailure.message : String(lastFailure)}`,
  );
  process.exit(1);
}

async function requestRoute(routeCheck) {
  let currentUrl = new URL(routeCheck.path, baseUrl);
  const redirects = [];

  for (let redirectCount = 0; redirectCount <= MAX_REDIRECTS; redirectCount += 1) {
    let response;
    try {
      response = await fetch(currentUrl, {
        method: "GET",
        redirect: "manual",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        headers: buildHeaders(currentUrl),
      });
    } catch (error) {
      throw new RetryableRouteError(
        `request failed for ${currentUrl.pathname}: ${error instanceof Error ? error.message : String(error)}`,
      );
    }

    persistCookies(response.headers);

    if (isRedirect(response.status)) {
      const location = response.headers.get("location");
      if (!location) {
        throw new RetryableRouteError(
          `received redirect ${response.status} without a Location header`,
        );
      }

      const nextUrl = new URL(location, currentUrl);
      redirects.push(normalizePathname(nextUrl.pathname));
      currentUrl = nextUrl;
      continue;
    }

    if (!response.ok) {
      const errorMessage = `received HTTP ${response.status} at ${currentUrl.pathname}`;
      if (shouldRetry(response.status)) {
        throw new RetryableRouteError(errorMessage);
      }
      throw new Error(errorMessage);
    }

    const body = await response.text();
    if (routeCheck.expectText && !body.includes(routeCheck.expectText)) {
      throw new Error(
        `response for ${currentUrl.pathname} did not include expected content for ${routeCheck.label}`,
      );
    }

    if (
      routeCheck.expectRedirectTo &&
      !redirects.includes(normalizePathname(routeCheck.expectRedirectTo))
    ) {
      throw new Error(`expected ${routeCheck.path} to redirect to ${routeCheck.expectRedirectTo}`);
    }

    return {
      status: response.status,
      finalPath: normalizePathname(currentUrl.pathname),
      redirects,
      redirected: redirects.length > 0,
    };
  }

  throw new Error(`exceeded ${MAX_REDIRECTS} redirect(s) while checking ${routeCheck.path}`);
}

function buildHeaders(targetUrl) {
  const headers = new Headers({
    accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
    "user-agent": "BayEvidencePreviewSmokeTest/1.0",
  });

  if (targetUrl.origin === baseUrl.origin) {
    headers.set("x-vercel-protection-bypass", bypassSecret);
  }

  const cookieHeader = buildCookieHeader(targetUrl);
  if (cookieHeader) {
    headers.set("cookie", cookieHeader);
  }

  return headers;
}

function buildCookieHeader(targetUrl) {
  if (targetUrl.origin !== baseUrl.origin) {
    return "";
  }

  if (cookieJar.size === 0) {
    return "";
  }

  return [...cookieJar.entries()].map(([name, value]) => `${name}=${value}`).join("; ");
}

function persistCookies(headers) {
  const setCookies =
    typeof headers.getSetCookie === "function"
      ? headers.getSetCookie()
      : splitSetCookieHeader(headers.get("set-cookie"));

  for (const cookie of setCookies) {
    const [pair] = cookie.split(";", 1);
    const separatorIndex = pair.indexOf("=");
    if (separatorIndex <= 0) {
      continue;
    }
    const name = pair.slice(0, separatorIndex).trim();
    const value = pair.slice(separatorIndex + 1).trim();
    if (name && value) {
      cookieJar.set(name, value);
    }
  }
}

function splitSetCookieHeader(headerValue) {
  if (!headerValue) {
    return [];
  }

  return headerValue
    .split(/,(?=\s*[^;,\s]+=)/u)
    .map((value) => value.trim())
    .filter(Boolean);
}

function parseRouteChecks(rawValue) {
  if (!rawValue) {
    return DEFAULT_ROUTE_CHECKS;
  }

  function parsePreviewUrl(value) {
    try {
      return new URL(value);
    } catch {
      console.error("VERCEL_PREVIEW_URL must be a valid absolute URL.");
      process.exit(1);
    }
  }

  function normalizePathname(pathname) {
    return pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  }

  const parsed = JSON.parse(rawValue);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("VERCEL_PREVIEW_ROUTES must be a non-empty JSON array when provided.");
  }

  return parsed.map((item) => {
    if (
      !item ||
      typeof item !== "object" ||
      typeof item.path !== "string" ||
      typeof item.label !== "string"
    ) {
      throw new Error("Each VERCEL_PREVIEW_ROUTES item must include string path and label fields.");
    }
    return item;
  });
}

function isRedirect(status) {
  return status >= 300 && status < 400;
}

function shouldRetry(status) {
  return [401, 403, 404, 408, 425, 429, 500, 502, 503, 504].includes(status);
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableNetworkError(error) {
  if (!(error instanceof Error)) {
    return false;
  }

  return error.name === "AbortError" || error.name === "TimeoutError" || error.name === "TypeError";
}

class RetryableRouteError extends Error {}
