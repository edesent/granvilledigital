import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "o3hectmev11nr3rl.public.blob.vercel-storage.com", pathname: "/church-uploads/**" }],
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
