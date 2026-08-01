import users from "@/data/users.json";
import type { User } from "@/types";
import { delay } from "@/lib/utils";

const db = users as User[];

export const userService = {
  async getAll(): Promise<User[]> {
    await delay(200);
    return db.map(({ password: _, ...safe }) => ({ ...safe, password: "" }) as User);
  },

  async getById(id: string): Promise<User | null> {
    await delay(150);
    const user = db.find((u) => u.id === id);
    if (!user) return null;
    return { ...user, password: "" };
  },

  async getMembers(): Promise<User[]> {
    await delay(200);
    return db
      .filter((u) => u.role === "member")
      .map((u) => ({ ...u, password: "" }));
  },

  async login(email: string, password: string): Promise<User | null> {
    await delay(400);
    const user = db.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return null;
    return { ...user, password: "" };
  },

  async register(data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }): Promise<User | { error: string }> {
    await delay(500);
    if (db.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { error: "Email already registered" };
    }
    const newUser: User = {
      id: `u${Date.now()}`,
      name: data.name,
      email: data.email,
      password: data.password,
      role: "member",
      membershipId: null,
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
      joinDate: new Date().toISOString().slice(0, 10),
      phone: data.phone || "",
      status: "pending",
      attendance: 0,
      caloriesBurned: 0,
      workoutsCompleted: 0,
    };
    db.push(newUser);
    return { ...newUser, password: "" };
  },
};
