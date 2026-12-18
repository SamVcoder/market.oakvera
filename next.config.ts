import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;

// Local `next dev` gets Cloudflare bindings (none yet) through OpenNext.
import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
