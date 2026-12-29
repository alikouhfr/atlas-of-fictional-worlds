import { Pool } from "pg";
import { loadRootEnv } from "./env";

loadRootEnv();

const pool = new Pool({ connectionString: process.env["DATABASE_URL"] });

const result = await pool.query<{ version: string; database: string; tables: string }>(
  "select version() as version, current_database() as database, (select count(*) from pg_tables where schemaname = 'public') as tables"
);
const row = result.rows[0];
if (!row) throw new Error("ping returned no rows");
console.log(`connected: ${row.database} · ${row.version.split(" on ")[0]} · public tables: ${row.tables}`);
await pool.end();
