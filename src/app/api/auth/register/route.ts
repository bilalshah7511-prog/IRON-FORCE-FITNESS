import { NextRequest, NextResponse } from "next/server";
import { userService } from "@/services/userService";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await userService.register(body);
  if ("error" in result) {
    return NextResponse.json(result, { status: 400 });
  }
  return NextResponse.json({ user: result }, { status: 201 });
}
