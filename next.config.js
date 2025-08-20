/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cvjob.online",
        port: "8081",
        pathname: "/mediafiles/**",
      },
    ],
    domains: ["cvjob.online"],
    // Add your production domain pattern here as well, for example:
    // {
    //   protocol: 'https',
    //   hostname: 'example.com',
    //   port: '',
    //   pathname: '/**',
    // },
    //],
  },
};

module.exports = nextConfig;
