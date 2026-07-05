// get user mit id
// wie bei users route

import { NextResponse } from "next/server";
import { UserRepository } from "@/repositories/UserRepository";

const repository = new UserRepository();

export async function GET(request: Request) {
  const userId = request.headers.get("x-user-id");

  if (!userId) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const user = await repository.findById(Number(userId));

  return NextResponse.json({
    user: user?.toJSON(),
  });
}