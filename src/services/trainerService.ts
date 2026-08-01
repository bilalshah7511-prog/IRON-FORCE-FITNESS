import trainers from "@/data/trainers.json";
import type { Trainer } from "@/types";
import { delay } from "@/lib/utils";

const db = trainers as Trainer[];

export const trainerService = {
  async getAll(): Promise<Trainer[]> {
    await delay(200);
    return db;
  },

  async getById(id: string): Promise<Trainer | null> {
    await delay(150);
    return db.find((t) => t.id === id) || null;
  },
};
