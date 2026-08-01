import payments from "@/data/payments.json";
import type { Payment, AdminStats } from "@/types";
import { delay } from "@/lib/utils";
import users from "@/data/users.json";

const db = payments as Payment[];

export const paymentService = {
  async getAll(): Promise<Payment[]> {
    await delay(200);
    return db;
  },

  async getAdminStats(): Promise<AdminStats> {
    await delay(250);
    const members = users.filter((u) => u.role === "member");
    const revenue = db
      .filter((p) => p.status === "paid")
      .reduce((sum, p) => sum + p.amount, 0);
    const activePlans = members.filter(
      (u) => u.membershipId && u.status === "active"
    ).length;
    const attendance = Math.round(
      members.reduce((s, u) => s + u.attendance, 0) / (members.length || 1)
    );
    return {
      totalMembers: members.length,
      revenue,
      activePlans,
      attendance,
    };
  },
};
