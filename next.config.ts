import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true, poweredByHeader: false,
  images: { domains: ["res.cloudinary.com", "picsum.photos"] },
};
export default nextConfig;
