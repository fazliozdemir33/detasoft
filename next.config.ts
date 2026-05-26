import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.detasoft.com.tr',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.hizliresim.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'bilgeai.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.mzstatic.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  serverExternalPackages: ["@prisma/client"],
  async redirects() {
    return [
      {
        source: '/hizmet-bolgelerimiz/:path*',
        destination: '/:path*',
        permanent: true,
      },
      {
        source: '/referanslar',
        destination: '/projects',
        permanent: true,
      },
      {
        source: '/hakkimizda',
        destination: '/',
        permanent: true,
      },
      {
        source: '/gizlilik-politikasi',
        destination: '/',
        permanent: true,
      },
      {
        source: '/kvkk',
        destination: '/',
        permanent: true,
      },
      {
        source: '/cerez-politikasi',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/detay.php',
        destination: '/blog',
        permanent: true,
      },
    ];
  },
};

// Force restart v2
export default nextConfig;
