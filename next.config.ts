import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**'
      }
    ]
  },
  // Vestiaire 3D : site statique compilé dans public/vestiaire (voir scripts/build-vestiaire.sh).
  // Les fichiers existants (JS, modèles, images) sont servis tels quels ; les adresses de pages
  // (/vestiaire, /vestiaire/dorsal/7, /vestiaire/personaliza…) renvoient vers leur index.html.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: '/vestiaire', destination: '/vestiaire/index.html' },
        { source: '/vestiaire/:path+', destination: '/vestiaire/:path+/index.html' }
      ],
      fallback: []
    };
  }
};

export default nextConfig;
