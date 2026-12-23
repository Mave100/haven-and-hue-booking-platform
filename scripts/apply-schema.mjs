// Run once after DATABASE_URL is set:  node scripts/apply-schema.mjs
import { neon } from "@neondatabase/serverless";
import { readFileSync } from "fs";
if (!process.env.DATABASE_URL) { console.error("Set DATABASE_URL first (never paste it in chat)."); process.exit(1); }
const sql = neon(process.env.DATABASE_URL);
await sql.query(readFileSync(new URL("../database/schema.sql", import.meta.url), "utf8"));
console.log("Schema applied.");
