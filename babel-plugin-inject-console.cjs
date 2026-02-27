/* eslint-disable @typescript-eslint/no-require-imports */
const { types: t } = require("@babel/core");

module.exports = function injectConsolePlugin() {
  console.log("injectConsolePlugin initialized");
  return {
    visitor: {
      ExpressionStatement(path) {
        const node = path.node;
        console.log("Visiting ExpressionStatement:", node);

        if (
          t.isStringLiteral(node.expression) &&
          node.expression.value === "@inject-console"
        ) {
          const consoleLog = t.expressionStatement(
            t.callExpression(
              t.memberExpression(
                t.identifier("console"),
                t.identifier("log")
              ),
              [t.stringLiteral("Hacker hello swc plugin architecture")]
            )
          );

          path.replaceWith(consoleLog);
        }
      },
    },
  };
};