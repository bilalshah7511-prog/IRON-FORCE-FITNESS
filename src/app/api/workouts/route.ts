import { NextRequest, NextResponse } from "next/server";
import { workoutService } from "@/services/workoutService";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") || undefined;
  const level = searchParams.get("level") || undefined;
  const search = searchParams.get("search") || undefined;
  const workouts = await workoutService.getAll({ category, level, search });
  return NextResponse.json(workouts);
}
