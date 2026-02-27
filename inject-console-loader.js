/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-unused-vars */
const swc  = require("@swc/core");
/*
module.exports = function injectConsoleLoader(source) {
 // Skip node_modules and Next.js internals
  if (this.resourcePath.includes("node_modules") || this.resourcePath.includes(".next")) {
    return source;
  }

  if (
    source.includes('"@inject-console"') ||
    source.includes("'@inject-console'")
  ) {
    return source.replace(
      /["']@inject-console["'];?/g,
      'console.log("Hacker hello swccc plugin architecture");',
    );
  }

  return source;
};
*/

 module.exports = async function injectConsoleLoader(source) {
  const filePath = this.resourcePath || "";

  if (filePath.includes("node_modules") || filePath.includes(".next")) {
    return source;
  }

  const output = await swc.transform(source, {
    filename: filePath,
    jsc: {
      parser: {
        syntax: "typescript",
        tsx: filePath.endsWith(".tsx"),
      },
      transform: {},
    },
    plugin: (m) => {
      m.body.unshift({
        type: "ExpressionStatement",
        expression: {
          type: "CallExpression",
          callee: {
            type: "MemberExpression",
            object: { type: "Identifier", value: "console" },
            property: { type: "Identifier", value: "log" },
          },
          arguments: [
            { type: "StringLiteral", value: "Hello from SWC plugin" },
          ],
        },
      });
      return m;
    },
  });

  return output.code;
};