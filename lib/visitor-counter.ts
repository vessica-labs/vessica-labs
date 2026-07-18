/**
 * Server-side homepage visitor counter helpers.
 *
 * The visitor marker is deliberately never written to the datastore: it is a
 * random, HttpOnly first-party cookie used only to decide whether this browser
 * should cause an increment.
 */
export const VISITOR_MARKER_COOKIE = "vessica_homepage_visitor";

export type VisitorCounterConfig = {
  initialSeed: number;
  minimumVisibleCount: number;
  markerMaxAgeSeconds: number;
};

type PreparedStatement = {
  bind(...values: unknown[]): { first<T>(): Promise<T | null> };
};

export type VisitorCounterStore = {
  prepare(query: string): PreparedStatement;
};

const DEFAULT_CONFIG: VisitorCounterConfig = {
  initialSeed: 0,
  minimumVisibleCount: 1,
  markerMaxAgeSeconds: 60 * 60 * 24 * 365,
};

function configuredInteger(value: unknown, fallback: number, minimum: number) {
  if (typeof value !== "string" || !/^\d+$/.test(value)) return fallback;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= minimum ? parsed : fallback;
}

/** Reads optional Cloudflare Worker runtime variables without exposing them to clients. */
export function visitorCounterConfig(env: Record<string, unknown>): VisitorCounterConfig {
  return {
    initialSeed: configuredInteger(env.VISITOR_COUNTER_INITIAL_SEED, DEFAULT_CONFIG.initialSeed, 0),
    minimumVisibleCount: configuredInteger(
      env.VISITOR_COUNTER_MIN_VISIBLE_COUNT,
      DEFAULT_CONFIG.minimumVisibleCount,
      0,
    ),
    markerMaxAgeSeconds: configuredInteger(
      env.VISITOR_COUNTER_MARKER_MAX_AGE_SECONDS,
      DEFAULT_CONFIG.markerMaxAgeSeconds,
      1,
    ),
  };
}

export function hasValidVisitorMarker(cookieHeader: string | null) {
  const marker = cookieHeader
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${VISITOR_MARKER_COOKIE}=`))
    ?.slice(VISITOR_MARKER_COOKIE.length + 1);

  // 32 random bytes encoded as unpadded base64url. Its value is not retained.
  return marker !== undefined && /^[A-Za-z0-9_-]{43}$/.test(marker);
}

export function newVisitorMarker() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * Reads the counter for a marked browser, or uses one SQLite upsert statement
 * for an unmarked browser. The latter is atomic even when requests overlap.
 */
export async function homepageVisitorCount(
  store: VisitorCounterStore,
  config: VisitorCounterConfig,
  hasMarker: boolean,
) {
  const row = hasMarker
    ? await store
        .prepare("SELECT count FROM homepage_visitor_counter WHERE id = 'homepage'")
        .bind()
        .first<{ count: number }>()
    : await store
        .prepare(
          "INSERT INTO homepage_visitor_counter (id, count) VALUES ('homepage', ? + 1) " +
            "ON CONFLICT(id) DO UPDATE SET count = count + 1 RETURNING count",
        )
        .bind(config.initialSeed)
        .first<{ count: number }>();

  return typeof row?.count === "number" && Number.isSafeInteger(row.count) && row.count >= 0
    ? row.count
    : null;
}
