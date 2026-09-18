const path = require('path');

const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: { enabled: true },
  },
  images: {
    domains: [],
  },
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(process.cwd());
    return config;
  },
};

module.exports = nextConfig;
