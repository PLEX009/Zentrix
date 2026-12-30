import { NextResponse } from "next/server";
import { getCurrentAdminSession } from "@/src/lib/adminAuth";

export async function GET() {
  const user = await getCurrentAdminSession();
  return NextResponse.json({
    authenticated: Boolean(user),
    user,
  });
}
