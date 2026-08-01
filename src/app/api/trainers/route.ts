import { NextResponse } from "next/server";
import { trainerService } from "@/services/trainerService";

export async function GET() {
  const trainers = await trainerService.getAll();
  return NextResponse.json(trainers);
}
