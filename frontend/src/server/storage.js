import "server-only";
import { DatabaseSync } from "node:sqlite";
import { createClient } from "@libsql/client";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const tables = [
  `CREATE TABLE IF NOT EXISTS documentation(id INTEGER PRIMARY KEY, projectName TEXT, sourceCode TEXT, language TEXT, purpose TEXT, audience TEXT, format TEXT, output TEXT, model TEXT, status TEXT, createdAt TEXT DEFAULT CURRENT_TIMESTAMP, updatedAt TEXT DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS comparisons(id INTEGER PRIMARY KEY, sampleId TEXT, results TEXT, createdAt TEXT DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS test_results(id INTEGER PRIMARY KEY, sampleId TEXT, testInput TEXT, expected TEXT, actual TEXT, executionStatus TEXT, verificationStatus TEXT, notes TEXT, duration INTEGER, createdAt TEXT DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS settings(id INTEGER PRIMARY KEY CHECK(id=1), value TEXT)`,
  `CREATE TABLE IF NOT EXISTS document_reviews(documentationId INTEGER PRIMARY KEY, status TEXT NOT NULL, notes TEXT NOT NULL DEFAULT '', updatedAt TEXT DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS usage_daily(day TEXT PRIMARY KEY, requests INTEGER NOT NULL DEFAULT 0)`,
];

export function createStorage(root) {
  let initialization;
  async function connect() {
    if (!initialization) {
      initialization = (async () => {
        const url = process.env.TURSO_DATABASE_URL;
        if (url) {
          if (!url.startsWith("file:") && !process.env.TURSO_AUTH_TOKEN) {
            throw Object.assign(
              new Error(
                "Turso authentication token is not configured. Add TURSO_AUTH_TOKEN in Vercel.",
              ),
              { status: 503 },
            );
          }
          const client = createClient({
            url,
            authToken: process.env.TURSO_AUTH_TOKEN || undefined,
          });
          await client.batch(tables, "write");
          return { remote: true, client };
        }
        if (process.env.VERCEL) {
          throw Object.assign(
            new Error(
              "Turso database is not configured. Add TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in Vercel.",
            ),
            { status: 503 },
          );
        }
        const directory = join(root, "backend", "database");
        mkdirSync(directory, { recursive: true });
        const client = new DatabaseSync(join(directory, "docucode.sqlite"));
        client.exec(`PRAGMA journal_mode=WAL; ${tables.join(";")};`);
        return { remote: false, client };
      })().catch((error) => {
        initialization = undefined;
        throw error;
      });
    }
    return initialization;
  }
  async function query(sql, args, mode) {
    const { remote, client } = await connect();
    if (!remote) {
      const statement = client.prepare(sql);
      return statement[mode](...args);
    }
    const result = await client.execute({ sql, args });
    if (mode === "get") return result.rows[0];
    if (mode === "all") return result.rows;
    return {
      changes: result.rowsAffected,
      lastInsertRowid: result.lastInsertRowid,
    };
  }
  return {
    prepare(sql) {
      return {
        get: (...args) => query(sql, args, "get"),
        all: (...args) => query(sql, args, "all"),
        run: (...args) => query(sql, args, "run"),
      };
    },
    async health() {
      await connect();
      return true;
    },
  };
}
