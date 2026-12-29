import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  async redirects() {
    // the address the footer has always linked to
    return [
      { source: "/confidentialite", destination: "/privacy", permanent: true },
      { source: "/en/confidentialite", destination: "/en/privacy", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
