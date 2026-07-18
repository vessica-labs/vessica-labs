/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import {
  hasValidVisitorMarker,
  homepageVisitorCount,
  newVisitorMarker,
  VISITOR_MARKER_COOKIE,
  visitorCounterConfig,
} from "../lib/visitor-counter";

interface Env {
  ASSETS: Fetcher;
  DB?: D1Database;
  VISITOR_COUNTER_INITIAL_SEED?: string;
  VISITOR_COUNTER_MIN_VISIBLE_COUNT?: string;
  VISITOR_COUNTER_MARKER_MAX_AGE_SECONDS?: string;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

function isEligibleHomepageRequest(request: Request, url: URL) {
  return request.method === "GET" && url.pathname === "/" && request.headers.get("accept")?.includes("text/html");
}

async function withHomepageVisitorCount(request: Request, env: Env, url: URL) {
  const headers = new Headers(request.headers);

  if (!isEligibleHomepageRequest(request, url) || !env.DB) {
    return { request: new Request(request, { headers }), marker: null, visibleCount: null };
  }

  const hasMarker = hasValidVisitorMarker(request.headers.get("cookie"));
  try {
    const config = visitorCounterConfig(env);
    const count = await homepageVisitorCount(env.DB, config, hasMarker);
    return {
      request: new Request(request, { headers }),
      // Do not mint a marker when storage did not return a usable counter value.
      marker: !hasMarker && count !== null ? newVisitorMarker() : null,
      visibleCount: count !== null && count >= config.minimumVisibleCount ? count : null,
    };
  } catch {
    // Counter availability must never affect the homepage response.
    return { request: new Request(request, { headers }), marker: null, visibleCount: null };
  }
}

async function renderHomepageVisitorCount(response: Response, count: number) {
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  const label = `${count.toLocaleString("en-US")} ${count === 1 ? "visitor" : "visitors"}`;
  const html = (await response.text()).replace(
    '<div data-visitor-count-slot=""></div>',
    `<p class="visitor-count" aria-live="polite">${label}</p>`,
  );
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    const visitor = await withHomepageVisitorCount(request, env, url);
    let response = await handler.fetch(visitor.request, env, ctx);
    if (visitor.visibleCount !== null) {
      response = await renderHomepageVisitorCount(response, visitor.visibleCount);
    }
    if (visitor.marker) {
      response.headers.append(
        "Set-Cookie",
        `${VISITOR_MARKER_COOKIE}=${visitor.marker}; Max-Age=${visitorCounterConfig(env).markerMaxAgeSeconds}; Path=/; HttpOnly; Secure; SameSite=Lax`,
      );
    }
    return response;
  },
};

export default worker;
