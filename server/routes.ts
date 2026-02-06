import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLoveLetterSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/letters", async (_req, res) => {
    const letters = await storage.getLetters();
    res.json(letters);
  });

  app.post("/api/letters", async (req, res) => {
    const parsed = insertLoveLetterSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid letter data", errors: parsed.error.flatten() });
    }
    const letter = await storage.createLetter(parsed.data);
    res.status(201).json(letter);
  });

  return httpServer;
}
