// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Enable package exports support and add resolver configuration for @vercel/analytics
config.resolver = {
  ...config.resolver,
  unstable_enablePackageExports: true,
  extraNodeModules: {
    '@vercel/analytics/react': path.resolve(__dirname, 'node_modules/@vercel/analytics/dist/react'),
  },
};

module.exports = config;
