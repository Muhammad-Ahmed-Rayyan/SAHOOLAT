const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Web only: expo-secure-store has no browser implementation, so login would fail.
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === "web" && moduleName === "expo-secure-store") {
    return {
      type: "sourceFile",
      filePath: path.resolve(__dirname, "web-shims/expo-secure-store.js"),
    };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
