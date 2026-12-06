import { Pool, type QueryResultRow } from "pg";

declare global {
  var eporikkPool: Pool | undefined;
  var eporikkSchemaReady: Promise<void> | undefined;
}

function getPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const useSsl =
    process.env.DB_SSL === "true" ||
    connectionString.includes(".render.com") ||
    connectionString.includes("sslmode=require");

  globalThis.eporikkPool ??= new Pool({
    connectionString,
    ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {}),
  });
  return globalThis.eporikkPool;
}

async function ensureSchema() {
  if (!globalThis.eporikkSchemaReady) {
    const schemaReady = Promise.resolve()
      .then(() => getPool().query(`
      CREATE TABLE IF NOT EXISTS site_publications (
        id uuid PRIMARY KEY,
        section text NOT NULL CHECK (section IN ('board', 'projects', 'goodies', 'achievements')),
        title varchar(140) NOT NULL,
        summary varchar(320) NOT NULL,
        body text NOT NULL DEFAULT '',
        image_url text,
        role varchar(100),
        tags text[] NOT NULL DEFAULT '{}',
        price numeric(12, 2) CHECK (price IS NULL OR price >= 0),
        event_date date,
        status text NOT NULL CHECK (status IN ('draft', 'published')),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        published_at timestamptz
      )
    `))
      .then(() => getPool().query("ALTER TABLE site_publications ADD COLUMN IF NOT EXISTS event_date date"))
      .then(() => getPool().query("ALTER TABLE site_publications DROP CONSTRAINT IF EXISTS site_publications_section_check"))
      .then(() =>
        getPool().query(
          "ALTER TABLE site_publications ADD CONSTRAINT site_publications_section_check CHECK (section IN ('board', 'projects', 'goodies', 'achievements'))",
        ),
      )
      .then(() =>
        getPool().query(
          "CREATE INDEX IF NOT EXISTS site_publications_section_status_date_idx ON site_publications (section, status, event_date DESC, published_at DESC)",
        ),
      )
      .then(() => undefined);

    globalThis.eporikkSchemaReady = schemaReady.catch((error: unknown) => {
      globalThis.eporikkSchemaReady = undefined;
      throw error;
    });
  }

  await globalThis.eporikkSchemaReady;
}

export async function queryDatabase<Row extends QueryResultRow>(text: string, values: unknown[] = []) {
  await ensureSchema();
  return getPool().query<Row>(text, values);
}