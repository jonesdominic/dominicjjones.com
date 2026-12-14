import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Org logos include trusted local SVG wordmarks under /org-logos.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      { source: "/blog", destination: "/resources", permanent: true },
      { source: "/blog/:slug*", destination: "/resources", permanent: true },
      { source: "/author", destination: "/book", permanent: true },
      { source: "/author/:path*", destination: "/book", permanent: true },
      { source: "/speaker", destination: "/speaking", permanent: true },
      { source: "/speaker/:path*", destination: "/speaking", permanent: true },
      { source: "/coach", destination: "/coaching", permanent: true },
      { source: "/coach/:path*", destination: "/coaching", permanent: true },
      { source: "/speak", destination: "/speaking", permanent: true },
      { source: "/speak/:path*", destination: "/speaking", permanent: true },
      { source: "/portfolio", destination: "/speaking", permanent: true },
      { source: "/subscription", destination: "/coaching", permanent: true },
      { source: "/projects", destination: "/", permanent: true },
      { source: "/projects/:path*", destination: "/", permanent: true },
      { source: "/works", destination: "/book", permanent: true },
      { source: "/works/:path*", destination: "/book", permanent: true },
      { source: "/case-studies", destination: "/", permanent: true },
      { source: "/case-studies/:path*", destination: "/", permanent: true },
      { source: "/how-it-works", destination: "/coaching", permanent: true },
      { source: "/resources/:slug*", destination: "/resources", permanent: true },
    ];
  },
};

export default nextConfig;
