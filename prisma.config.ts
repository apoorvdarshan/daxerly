// Prisma CLI configuration (Prisma ORM 7). The CLI no longer reads .env files on its
// own, so load .env explicitly here.
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // process.env rather than prisma/config's env() helper: env() throws when the
    // variable is unset, and `prisma generate` (which doesn't need a database URL)
    // runs in Cloudflare Workers Builds, where DATABASE_URL may be absent.
    url: process.env.DATABASE_URL,
  },
});
