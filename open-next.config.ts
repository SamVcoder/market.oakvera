import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered at build time. Serve those pages straight from the Worker's
// static assets instead of re-rendering them on each visit: rendering per request used
// 200-400 ms CPU and hit the Workers CPU limit (error 1102). The API routes still run.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
