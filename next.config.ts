import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the build is plain files that any host can serve
  output: "export",
  images: { unoptimized: true },
  reactCompiler: true,
};

export default nextConfig;
