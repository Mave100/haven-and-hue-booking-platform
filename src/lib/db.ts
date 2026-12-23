import { neon } from "@neondatabase/serverless";
export function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}
export const dbConfigured = () => Boolean(process.env.DATABASE_URL);
