import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

declare const __BAY_EVIDENCE_RELEASE_SHA__: string;

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function getReleaseSha(env: unknown): string | undefined {
  const runtimeEnv = env && typeof env === "object" ? (env as Record<string, unknown>) : undefined;
  const processEnv = typeof process !== "undefined" ? process.env : undefined;
  const candidate = [
    __BAY_EVIDENCE_RELEASE_SHA__,
    processEnv?.CF_PAGES_COMMIT_SHA,
    processEnv?.VERCEL_GIT_COMMIT_SHA,
    processEnv?.GITHUB_SHA,
    runtimeEnv?.CF_PAGES_COMMIT_SHA,
    runtimeEnv?.VERCEL_GIT_COMMIT_SHA,
    runtimeEnv?.GITHUB_SHA,
  ].find((value): value is string => typeof value === "string" && /^[a-f0-9]{40}$/i.test(value));

  return candidate?.toLowerCase();
}

function withPublicationCache(response: Response, request: Request, env: unknown): Response {
  if (request.method !== "GET" || response.status !== 200) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) return response;

  const headers = new Headers(response.headers);
  headers.set("cache-control", "public, max-age=60, s-maxage=120, stale-while-revalidate=300");
  headers.set("vary", "Accept-Encoding");
  const releaseSha = getReleaseSha(env);
  if (releaseSha) headers.set("x-bay-evidence-release", releaseSha);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as {
      unhandled?: unknown;
      message?: unknown;
    };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      return withPublicationCache(normalized, request, env);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
        },
      });
    }
  },
};
