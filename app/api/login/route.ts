import { NextResponse } from "next/server";
import { UserRepository } from "@/repositories/UserRepository";
import { createToken } from "@/lib/auth";

const repository = new UserRepository();

export async function POST(request: Request) {

  const body = await request.json();

  const name = body.name?.toLowerCase();
  const password = body.password;

  if (!name || !password) {
    return NextResponse.json(
      { error: "Username and password required" },
      { status: 400 }
    );
  }

  const user = await repository.findByName(name);

  if (!user) {
    return NextResponse.json(
      { error: "User not found" },
      { status: 404 }
    );
  }

  if (user.getPassword() !== password) {
    return NextResponse.json(
      { error: "Incorrect password" },
      { status: 401 }
    );
  }

  const token = createToken({
    userId: user.getUserId(),
    name: user.getName(),
  });

  const response = NextResponse.json({
    message: "Login successful",
  });

  // Optional besser als localStorage:
  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365, 
  });

  return response;

}