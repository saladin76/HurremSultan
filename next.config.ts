import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // next-intl 3.26 writes its alias to `experimental.turbo`, which Next 16 no longer reads.
  turbopack: { resolveAlias: { "next-intl/config": "./i18n/request.ts" } },
};

const configured = withNextIntl(nextConfig) as NextConfig & { experimental?: NextConfig["experimental"] & { turbo?: unknown } };
if (configured.experimental && "turbo" in configured.experimental) delete configured.experimental.turbo;

export default configured;
