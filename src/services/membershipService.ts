import memberships from "@/data/memberships.json";
import type { MembershipPlan } from "@/types";
import { delay } from "@/lib/utils";

const db = memberships as MembershipPlan[];

export const membershipService = {
  async getAll(): Promise<MembershipPlan[]> {
    await delay(200);
    return db;
  },

  async getById(id: string): Promise<MembershipPlan | null> {
    await delay(150);
    return db.find((m) => m.id === id) || null;
  },
};
