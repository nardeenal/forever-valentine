import type { VercelRequest, VercelResponse } from "@vercel/node";
import { desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { loveLetters, insertLoveLetterSchema } from "../shared/schema.js";

let pool: pg.Pool | undefined;
function getDb() {
  if (!pool) {
    pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  }
  return drizzle(pool, { schema: { loveLetters } });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const db = getDb();

  if (req.method === "GET") {
    const letters = await db
      .select()
      .from(loveLetters)
      .orderBy(desc(loveLetters.createdAt));
    return res.status(200).json(letters);
  }

  if (req.method === "POST") {
    const parsed = insertLoveLetterSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ message: "Invalid letter data", errors: parsed.error.flatten() });
    }
    const [created] = await db
      .insert(loveLetters)
      .values(parsed.data)
      .returning();
    return res.status(201).json(created);
  }

  res.setHeader("Allow", "GET, POST");
  return res.status(405).json({ message: "Method not allowed" });
}
