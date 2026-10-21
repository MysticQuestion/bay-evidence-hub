import assert from "node:assert/strict";
import test from "node:test";
import { classifyCheck, isAccessInterstitial } from "./source-freshness-lib.mjs";

const WAF = `<html><script>window.gokuProps = { "key": "rotates-daily" };
AwsWafIntegration.checkForceRefresh();</script><div id="challenge-container"></div></html>`;

test("AWS WAF challenge is an interstitial even when the status is 202", () => {
  assert.equal(isAccessInterstitial(202, WAF), true);
  assert.equal(isAccessInterstitial(200, "<html><title>AHAR</title><script src='/app.js'></script></html>"), false);
});

test("a rotating challenge does not count as a content change", () => {
  const prior = { status: 202, sha256: "yesterday", blockedReason: null };
  const judgment = classifyCheck({ prior, status: 202, body: WAF });
  assert.equal(judgment.blocked, true);
  assert.equal(judgment.compareHash, undefined);
  assert.equal(judgment.newlyBroken, false);
  assert.equal(judgment.newlyBlocked, false);
  assert.equal(judgment.keepPriorFingerprint, true);
});

test("a challenge after a real page keeps the real fingerprint and flags one new block", () => {
  const prior = { status: 200, sha256: "real-page" };
  const judgment = classifyCheck({ prior, status: 202, body: WAF });
  assert.equal(judgment.blocked, true);
  assert.equal(judgment.newlyBlocked, true);
  assert.equal(judgment.newlyBroken, false);
  assert.equal(judgment.keepPriorFingerprint, true);
});

test("the first real document is a baseline, and a later edit is comparable", () => {
  const first = classifyCheck({ prior: undefined, status: 200, body: "<html><h1>HDIS</h1></html>" });
  assert.equal(first.newBaseline, true);
  assert.equal(first.compareHash, false);

  const prior = { status: 200, sha256: "abc" };
  const next = classifyCheck({ prior, status: 200, body: "<html><h1>HDIS updated</h1></html>" });
  assert.equal(next.compareHash, true);
  assert.equal(next.newBaseline, false);
  assert.equal(next.blocked, false);
});

test("a dead link after a real page is newly broken", () => {
  const prior = { status: 200, sha256: "abc" };
  const judgment = classifyCheck({ prior, status: 404, body: "not found" });
  assert.equal(judgment.newlyBroken, true);
  assert.equal(judgment.blocked, false);
});
