/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // ← Changez à false
  turbopack: {},
  webpack: (config) => {
    config.externals = [...(config.externals || []), { canvas: "canvas" }];
    return config;
  },
};

export default nextConfig;