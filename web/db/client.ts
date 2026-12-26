import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "./schema";

// Build ke waqt empty in-memory database use hoga
const building = process.env.NEXT_PHASE === "phase-production-build";

// Database ki single connection maintain karna
const store = globalThis as unknown as { pglite?: PGlite };

export const client =
  store.pglite ?? new PGlite(building ? undefined : "./data/pgdata");

store.pglite = client;

export const db = drizzle(client, { schema });
