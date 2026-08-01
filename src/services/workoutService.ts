import workouts from "@/data/workouts.json";
import records from "@/data/workout-records.json";
import type { WorkoutProgram, WorkoutRecord } from "@/types";
import { delay } from "@/lib/utils";

const db = workouts as WorkoutProgram[];
const recordDb = records as WorkoutRecord[];

export const workoutService = {
  async getAll(filters?: {
    category?: string;
    level?: string;
    search?: string;
  }): Promise<WorkoutProgram[]> {
    await delay(250);
    let result = [...db];
    if (filters?.category && filters.category !== "all") {
      result = result.filter((w) => w.category === filters.category);
    }
    if (filters?.level && filters.level !== "all") {
      result = result.filter((w) => w.level === filters.level);
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (w) =>
          w.title.toLowerCase().includes(q) ||
          w.description.toLowerCase().includes(q) ||
          w.trainer.toLowerCase().includes(q)
      );
    }
    return result;
  },

  async getById(id: string): Promise<WorkoutProgram | null> {
    await delay(150);
    return db.find((w) => w.id === id) || null;
  },

  async getRecords(userId?: string): Promise<WorkoutRecord[]> {
    await delay(200);
    if (userId) return recordDb.filter((r) => r.userId === userId);
    return recordDb;
  },

  async getCategories(): Promise<string[]> {
    return [
      "Weight Training",
      "Cardio",
      "CrossFit",
      "Yoga",
      "Personal Training",
    ];
  },
};
