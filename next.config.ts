import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "clubgi-enspy.com",
        pathname: "/_next/static/media/**",
      },
      {
        protocol: "https",
        hostname: "media.helloworld.clubgi-enspy.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/login",
        destination: "/connexion",
        permanent: true,
      },
      {
        source: "/dashboard",
        destination: "/espace-membre",
        permanent: false,
      },
      {
        source: "/cotisation",
        destination: "/espace-membre",
        permanent: false,
      },
      {
        source: "/cotisations",
        destination: "/espace-membre",
        permanent: false,
      },
      {
        source: "/adhesion",
        destination: "/rejoindre",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
