// Prisma ORM 7 client, generated into src/generated/prisma by `prisma generate`.
// Its runtime = "cloudflare" build (see prisma/schema.prisma) imports the query
// compiler as a WebAssembly module, which Turbopack bundles for the Worker.
import { PrismaClient } from "@/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

function createPrismaClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }

  const adapter = new PrismaNeon({ connectionString });
  return new PrismaClient({ adapter });
}

// Cloudflare isolates are reused, but I/O state may not cross request boundaries.
// Resolve each Prisma delegate from a client created in the active request.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, property) {
    const client = createPrismaClient();
    const value = client[property as keyof PrismaClient];
    return typeof value === "function" ? value.bind(client) : value;
  },
});
