import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var mnzPool: Pool | undefined;
}

function createPool() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }

  return new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });
}

export function getDbPool() {
  if (!globalThis.mnzPool) {
    globalThis.mnzPool = createPool();
  }

  return globalThis.mnzPool;
}