/**
 * Pure checks for the source-freshness monitor.
 * A bot wall or challenge page is not a new edition of the source.
 */

export function isAccessInterstitial(status, body) {
  const sample = String(body ?? "").slice(0, 16000).toLowerCase();
  const challengeMarkup =
    sample.includes("awswafintegration") ||
    sample.includes("gokuprops") ||
    sample.includes("challenge-container") ||
    sample.includes("/challenge.js") ||
    sample.includes("cf-browser-verification") ||
    sample.includes("just a moment...") ||
    (sample.includes("attention required") && sample.includes("cloudflare")) ||
    sample.includes("enable javascript and cookies to continue");

  if (challengeMarkup) return true;
  // HTTP 202 on these agency pages has been an AWS WAF challenge, not a document.
  return status === 202 && sample.includes("<script");
}

export function priorWasContent(prior) {
  return Boolean(prior?.sha256 && prior.status === 200 && !prior.blockedReason);
}

/**
 * Decide whether this fetch is a content change, a new baseline, a block, or an outage.
 * When the response is an interstitial, keep the last real fingerprint so a rotating
 * challenge token cannot open a review issue every day.
 */
export function classifyCheck({ prior, status, body }) {
  const interstitial = status !== null && status !== undefined && isAccessInterstitial(status, body);
  const reachable = status === 200 && !interstitial;
  const priorContent = priorWasContent(prior);

  if (interstitial) {
    return {
      changed: false,
      blocked: true,
      newlyBlocked: priorContent,
      newlyBroken: false,
      recovered: false,
      newBaseline: false,
      keepPriorFingerprint: Boolean(prior),
    };
  }

  const newlyBroken = Boolean(priorContent && (status === null || status === undefined || status >= 400));
  const recovered = Boolean(prior?.status && prior.status >= 400 && reachable);
  const changed = Boolean(reachable && priorContent && prior.sha256);
  // The caller compares hashes. This flag only says a comparison is allowed.
  return {
    compareHash: changed,
    blocked: false,
    newlyBlocked: false,
    newlyBroken,
    recovered,
    newBaseline: Boolean(reachable && !priorContent),
    keepPriorFingerprint: false,
  };
}
