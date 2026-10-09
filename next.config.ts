import type {NextConfig} from 'next';
import path from 'node:path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: 'standalone',
  // A stray package-lock.json in the home folder made Next.js trace the whole home directory.
  outputFileTracingRoot: path.join(__dirname),
  async redirects() {
    return [
      { source: '/es-sv/google-meta-ads', destination: '/es-sv/publicidad', permanent: true },
      // Parts of the local SEO service that used to have their own pages.
      ...['perfil-de-google', 'google-maps', 'resenas'].map((slug) => ({
        source: `/es-sv/seo-local/${slug}`,
        destination: '/es-sv/seo-local',
        permanent: true,
      })),
    ];
  },
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
