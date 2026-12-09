/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    '@sofiaflores/ui',
    '@sofiaflores/better-auth',
    '@sofiaflores/tsconfig',
    '@sofiaflores/db',
  ],
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
}

export default nextConfig
