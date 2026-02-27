import type { NextConfig } from "next";
import path from "path";

const loaderPath = path.resolve(__dirname, "./inject-console-loader.js");
//const loaderPath = path.resolve(__dirname, "./inject-console-loader-ast.cjs");

const nextConfig: NextConfig = {
  typescript: {
    tsconfigPath: "./tsconfig.json",
  },
  /*
  webpack(config) {
    config.module.rules.push({
      test: /\.(js|jsx|ts|tsx)$/,
      exclude: /node_modules/,
      use: [
        {
          loader: loaderPath,
        },
      ],
    });

    return config;
  },
  */
  turbopack: {
    rules: {
      "*.{js,jsx,ts,tsx}": {
        loaders: [loaderPath],
        as: "*.js", // Important: tell turbopack output is JS
      },
    },
  },
};

export default nextConfig;