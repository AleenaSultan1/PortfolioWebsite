/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      { source: "/digital-himmat", destination: "/digital-himmat/index.html" },
    ];
  },
};

export default nextConfig;
