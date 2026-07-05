import { NextResponse } from "next/server";
import { User } from "@/models/User";
import { UserRepository } from "@/repositories/UserRepository";

const repository = new UserRepository();

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, password, avatar } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email and password are required" },
        { status: 400 }
      );
    }

    const existingUser = await repository.findByName(name);
    if (existingUser) {
      return NextResponse.json(
        { error: "Username already exists" },
        { status: 400 }
      );
    }

    const user = new User(
      null,
      name,
      avatar ?? null,
      email,
      password, // später: hashedPassword
      0, // commentsNumber
    );

    const createdUser = await repository.create(user);

    return NextResponse.json(createdUser.toJSON(), {
      status: 201,
    });

  } catch (error) {
    console.error("Register error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}