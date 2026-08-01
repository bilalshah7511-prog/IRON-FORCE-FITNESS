import { NextResponse } from "next/server";
import { paymentService } from "@/services/paymentService";

export async function GET() {
  const [payments, stats] = await Promise.all([
    paymentService.getAll(),
    paymentService.getAdminStats(),
  ]);
  return NextResponse.json({ payments, stats });
}
