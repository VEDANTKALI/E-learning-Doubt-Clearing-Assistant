import { db } from "./db";
import { doubts, type InsertDoubt, type Doubt } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getDoubts(): Promise<Doubt[]>;
  getDoubt(id: number): Promise<Doubt | undefined>;
  createDoubt(doubt: InsertDoubt): Promise<Doubt>;
  updateDoubtAnswer(id: number, answer: string): Promise<Doubt>;
}

export class DatabaseStorage implements IStorage {
  async getDoubts(): Promise<Doubt[]> {
    return await db.select().from(doubts).orderBy(desc(doubts.createdAt));
  }

  async getDoubt(id: number): Promise<Doubt | undefined> {
    const [doubt] = await db.select().from(doubts).where(eq(doubts.id, id));
    return doubt;
  }

  async createDoubt(insertDoubt: InsertDoubt): Promise<Doubt> {
    const [doubt] = await db.insert(doubts).values(insertDoubt).returning();
    return doubt;
  }

  async updateDoubtAnswer(id: number, answer: string): Promise<Doubt> {
    const [updated] = await db
      .update(doubts)
      .set({ answer, isResolved: true })
      .where(eq(doubts.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
