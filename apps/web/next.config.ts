import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import type { NextConfig } from "next";

config({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

const nextConfig: NextConfig = {
  poweredByHeader: false,
  transpilePackages: ["@atlas/auth", "@atlas/database", "@atlas/domain", "@atlas/themes", "@atlas/ui"],
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-pg", "pg", "bcryptjs"]
};

export default nextConfig;
