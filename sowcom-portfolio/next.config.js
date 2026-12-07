/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheValidationSeconds: 60,
  },
};

module.exports = nextConfig;
