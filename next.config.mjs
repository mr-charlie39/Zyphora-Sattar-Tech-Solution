/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.hashnode.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'www.zyphorasattar.com',
      }
    ],
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // Disable Webpack pack file cache on Windows to prevent ENOENT PackFileCacheStrategy collisions
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
