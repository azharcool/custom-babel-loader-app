/* eslint-disable @typescript-eslint/no-require-imports */
const { transformSync } = require("@babel/core");
const injectPlugin = require("./babel-plugin-inject-console.cjs");

module.exports = function injectConsoleLoader(source) {
  if (!source.includes("@inject-console")) {
    return source;
  }

  console.log("injectConsoleLoader called for:", this.resourcePath);
  const result = transformSync(source, {
    presets: [
      ["@babel/preset-typescript", { allowDeclareFields: true }],
      ["@babel/preset-react", { runtime: "automatic" }],
    ],
    plugins: [injectPlugin],
    filename: this.resourcePath,
    configFile: false,
    babelrc: false,
    compact: true,
  });

  console.log("Transformed code for:", result.code);
  return result ? result.code : source;
};