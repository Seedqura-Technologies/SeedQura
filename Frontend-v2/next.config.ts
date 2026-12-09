import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [{ source: "/team", destination: "/about", permanent: true }];
  },
};

export default nextConfig;
