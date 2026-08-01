import { NextResponse } from "next/server";
import { membershipService } from "@/services/membershipService";

export async function GET() {
  const plans = await membershipService.getAll();
  return NextResponse.json(plans);
}
