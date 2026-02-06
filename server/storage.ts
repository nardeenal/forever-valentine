import { type User, type InsertUser, type LoveLetter, type InsertLoveLetter, loveLetters } from "@shared/schema";
import { db } from "./db";
import { desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getLetters(): Promise<LoveLetter[]>;
  createLetter(letter: InsertLoveLetter): Promise<LoveLetter>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    return undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    throw new Error("Not implemented");
  }

  async getLetters(): Promise<LoveLetter[]> {
    return db.select().from(loveLetters).orderBy(desc(loveLetters.createdAt));
  }

  async createLetter(letter: InsertLoveLetter): Promise<LoveLetter> {
    const [created] = await db.insert(loveLetters).values(letter).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
