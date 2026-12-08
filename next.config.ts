import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Rejim (Uşaq/Valideyn) və dil cookie-dən oxunur, səhifələr serverdə hər dəfə qurulur
  images: {
    // admin paneldən yüklənən mütəxəssis fotoları
    remotePatterns: [{ protocol: "https", hostname: "vzihqqrtxladbhwczfon.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
