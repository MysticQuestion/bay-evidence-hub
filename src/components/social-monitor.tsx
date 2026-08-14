import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

const CACHE_KEY = "bay-evidence-social-monitor-v1";
const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_VISIBLE_SIGNALS = 4;

const SEARCH_QUERIES = [
  "homelessness Oakland",
  "homelessness San Francisco",
  "encampment Bay Area",
  "supportive housing Bay Area",
] as const;

const BAY_AREA_TERMS = [
  "oakland",
  "alameda",
  "berkeley",
  "emeryville",
  "san francisco",
  "contra costa",
  "antioch",
  "concord",
  "richmond",
  "marin",
  "napa",
  "san mateo",
  "santa clara",
  "san jose",
  "solano",
  "vallejo",
  "sonoma",
  "bay area",
];

const SUBJECT_TERMS = [
  "homeless",
  "unhoused",
  "encampment",
  "shelter",
  "supportive housing",
  "housing crisis",
  "street camping",
  "housing displacement",
];

type SocialSignal = {
  id: string;
  platform: "Bluesky" | "X" | "Threads" | "Other";
  author: string;
  handle: string;
  text: string;
  url: string;
  publishedAt: string;
};

type CachedSignals = {
  cachedAt: number;
  signals: SocialSignal[];
};

type BlueskyPost = {
  uri: string;
  author: {
    displayName?: string;
    handle: string;
  };
  record?: {
    text?: string;
    createdAt?: string;
  };
  indexedAt?: string;
};

type BlueskyResponse = {
  posts?: BlueskyPost[];
};

export function SocialMonitor() {
  const [signals, setSignals] = useState<SocialSignal[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);

  const loadSignals = useCallback(async (force = false) => {
    setStatus("loading");

    if (!force) {
      const cached = readCache();
      if (cached && Date.now() - cached.cachedAt < CACHE_TTL_MS) {
        setSignals(cached.signals);
        setUpdatedAt(new Date(cached.cachedAt));
        setStatus("ready");
        return;
      }
    }

    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 9000);
      const configuredFeed = import.meta.env.VITE_SOCIAL_SIGNALS_URL as
        | string
        | undefined;

      const nextSignals = configuredFeed
        ? await fetchConfiguredFeed(configuredFeed, controller.signal)
        : await fetchBlueskySignals(controller.signal);

      window.clearTimeout(timeout);

      const fetchedAt = Date.now();
      setSignals(nextSignals);
      setUpdatedAt(new Date(fetchedAt));
      setStatus("ready");
      writeCache({ cachedAt: fetchedAt, signals: nextSignals });
    } catch {
      const cached = readCache();
      if (cached) {
        setSignals(cached.signals);
        setUpdatedAt(new Date(cached.cachedAt));
        setStatus("ready");
        return;
      }
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void loadSignals();
  }, [loadSignals]);

  const visibleSignals = useMemo(
    () => signals.slice(0, MAX_VISIBLE_SIGNALS),
    [signals],
  );

  return (
    <section
      aria-labelledby="social-monitor-title"
      className="border border-[rgb(250_247_239_/_0.28)] bg-[rgb(0_0_0_/_0.12)] p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${status === "error" ? "bg-[var(--stone-olive-soft)]" : "bg-[#e96b59]"}`}
            />
            <h2
              id="social-monitor-title"
              className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]"
            >
              Bay Area Social Monitor
            </h2>
          </div>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[rgb(250_247_239_/_0.48)]">
            Public posts · not independently verified
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadSignals(true)}
          disabled={status === "loading"}
          className={`shrink-0 border border-[rgb(250_247_239_/_0.3)] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--stone-paper-light)] hover:bg-[rgb(250_247_239_/_0.1)] disabled:cursor-wait disabled:opacity-50 ${FOCUS_RING}`}
        >
          {status === "loading" ? "Checking…" : "Refresh"}
        </button>
      </div>

      <div className="mt-4" aria-live="polite">
        {status === "loading" && visibleSignals.length === 0 ? (
          <MonitorMessage>Scanning recent public posts…</MonitorMessage>
        ) : null}

        {status === "error" ? (
          <MonitorMessage>
            The live social source is temporarily unavailable. The reporting
            archive remains available above.
          </MonitorMessage>
        ) : null}

        {status === "ready" && visibleSignals.length === 0 ? (
          <MonitorMessage>
            No recent Bay Area posts matched the current evidence filters.
          </MonitorMessage>
        ) : null}

        {visibleSignals.length > 0 ? (
          <ol className="max-h-72 divide-y divide-[rgb(250_247_239_/_0.18)] overflow-y-auto overscroll-contain border-y border-[rgb(250_247_239_/_0.18)] pr-1 [scrollbar-gutter:stable]">
            {visibleSignals.map((signal) => (
              <li key={signal.id} className="py-3 first:pt-2 last:pb-2">
                <a
                  href={signal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group block ${FOCUS_RING}`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.09em]">
                    <span className="text-[var(--stone-olive-soft)]">
                      {signal.platform} · @{signal.handle}
                    </span>
                    <time
                      dateTime={signal.publishedAt}
                      className="shrink-0 text-[rgb(250_247_239_/_0.42)]"
                    >
                      {formatRelativeTime(signal.publishedAt)}
                    </time>
                  </div>
                  <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[rgb(250_247_239_/_0.78)] group-hover:text-[var(--stone-paper-light)] group-hover:underline">
                    {signal.text}
                  </p>
                </a>
              </li>
            ))}
          </ol>
        ) : null}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.09em] text-[rgb(250_247_239_/_0.42)]">
        <span>
          {updatedAt ? `Updated ${formatClockTime(updatedAt)}` : "Live source"}
        </span>
        <span>Editorial review required</span>
      </div>
    </section>
  );
}

function MonitorMessage({ children }: { children: ReactNode }) {
  return (
    <p className="border-y border-[rgb(250_247_239_/_0.18)] py-5 text-xs leading-relaxed text-[rgb(250_247_239_/_0.62)]">
      {children}
    </p>
  );
}

async function fetchBlueskySignals(signal: AbortSignal) {
  const responses = await Promise.all(
    SEARCH_QUERIES.map(async (query) => {
      const url = new URL(
        "https://public.api.bsky.app/xrpc/app.bsky.feed.searchPosts",
      );
      url.searchParams.set("q", query);
      url.searchParams.set("limit", "15");
      url.searchParams.set("sort", "latest");

      const response = await fetch(url, {
        headers: { Accept: "application/json" },
        signal,
      });

      if (!response.ok) {
        throw new Error(`Bluesky search failed with ${response.status}`);
      }

      return (await response.json()) as BlueskyResponse;
    }),
  );

  const seen = new Set<string>();
  const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;

  return responses
    .flatMap((response) => response.posts ?? [])
    .map(normalizeBlueskyPost)
    .filter((post): post is SocialSignal => Boolean(post))
    .filter((post) => {
      if (seen.has(post.id)) return false;
      seen.add(post.id);
      const timestamp = new Date(post.publishedAt).getTime();
      return Number.isFinite(timestamp) && timestamp >= cutoff;
    })
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime(),
    )
    .slice(0, 12);
}

async function fetchConfiguredFeed(url: string, signal: AbortSignal) {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Configured social feed failed with ${response.status}`);
  }

  const payload = (await response.json()) as { signals?: SocialSignal[] };
  return (payload.signals ?? [])
    .filter(isValidSignal)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime(),
    )
    .slice(0, 12);
}

function normalizeBlueskyPost(post: BlueskyPost): SocialSignal | null {
  const text = cleanText(post.record?.text ?? "");
  const searchable = `${text} ${post.author.displayName ?? ""} ${post.author.handle}`.toLowerCase();

  if (!text || !containsAny(searchable, SUBJECT_TERMS)) return null;
  if (!containsAny(searchable, BAY_AREA_TERMS)) return null;

  const rkey = post.uri.split("/").at(-1);
  if (!rkey) return null;

  return {
    id: post.uri,
    platform: "Bluesky",
    author: post.author.displayName?.trim() || post.author.handle,
    handle: post.author.handle,
    text,
    url: `https://bsky.app/profile/${post.author.handle}/post/${rkey}`,
    publishedAt:
      post.record?.createdAt ?? post.indexedAt ?? new Date().toISOString(),
  };
}

function containsAny(value: string, terms: readonly string[]) {
  return terms.some((term) => value.includes(term));
}

function cleanText(value: string) {
  return value.replace(/\s+/g, " ").trim().slice(0, 420);
}

function isValidSignal(value: SocialSignal) {
  return Boolean(
    value &&
      value.id &&
      value.platform &&
      value.handle &&
      value.text &&
      value.url &&
      value.publishedAt,
  );
}

function readCache(): CachedSignals | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedSignals;
    return Array.isArray(parsed.signals) && typeof parsed.cachedAt === "number"
      ? parsed
      : null;
  } catch {
    return null;
  }
}

function writeCache(value: CachedSignals) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(value));
  } catch {
    // The live monitor still works when storage is unavailable.
  }
}

function formatRelativeTime(value: string) {
  const timestamp = new Date(value).getTime();
  if (!Number.isFinite(timestamp)) return "Recent";

  const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
  if (minutes < 1) return "Now";
  if (minutes < 60) return `${minutes}m`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;

  return `${Math.floor(hours / 24)}d`;
}

function formatClockTime(value: Date) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Los_Angeles",
    timeZoneName: "short",
  }).format(value);
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-paper-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--stone-olive-dark)]";
