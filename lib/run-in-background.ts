import "server-only";

/**
 * Run a promise in the background without blocking the main thread.
 * Works in both Next.js dev server and production environments.
 */
export function runInBackground(promise: Promise<unknown>) {
  // In development, just run the promise without special handling
  // In production, this could be enhanced with waitUntil for Vercel/Cloudflare
  void promise.catch((err) => console.error("[bg task failed]", err));
}
