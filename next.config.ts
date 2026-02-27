import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    swcPlugins: [
      //["./swc_plugin.wasm", {}]
      ["inject-theme", {}]
    ]
  }
};

export default nextConfig;