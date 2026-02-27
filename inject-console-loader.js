module.exports = function injectConsoleLoader(source) {
  const filePath = this.resourcePath;

  if (filePath.includes("node_modules") || filePath.includes(".next")) {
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
