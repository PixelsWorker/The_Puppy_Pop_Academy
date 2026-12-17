import type { NextConfig } from "next";

const configuredDevOrigins = process.env.TPPA_ALLOWED_DEV_ORIGINS
  ?.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedDevOrigins = [
  ...new Set([
    "localhost",
    "127.0.0.1",
    "**.run.app",
    "*.run.app",
    "**.aistudio.google.com",
    "aistudio.google.com",
    ...(configuredDevOrigins ?? []),
  ]),
];

const nextConfig: NextConfig = {
  output: "standalone",
  trailingSlash: true,
  images: { unoptimized: true },
  allowedDevOrigins,
};

export default nextConfig;
