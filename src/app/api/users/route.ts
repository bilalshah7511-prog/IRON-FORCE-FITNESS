import { NextRequest, NextResponse } from "next/server";
import { userService } from "@/services/userService";

export async function GET() {
  const users = await userService.getMembers();
  return NextResponse.json(users);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await userService.register(body);
  if ("error" in result) {
    return NextResponse.json(result, { status: 400 });
  }
  return NextResponse.json(result, { status: 201 });
}
