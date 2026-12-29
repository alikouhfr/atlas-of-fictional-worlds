import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";
import { loadRootEnv } from "./env";

loadRootEnv();

const createPrismaClient = (): PrismaClient => {
  const connectionString = process.env["DATABASE_URL"];
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
};

const globalForPrisma = globalThis as unknown as { atlasPrisma?: PrismaClient };

export const prisma: PrismaClient = globalForPrisma.atlasPrisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.atlasPrisma = prisma;
}
