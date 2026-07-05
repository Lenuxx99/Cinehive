import { NextResponse } from "next/server";
import { User } from "@/models/User";
import { UserRepository } from "@/repositories/UserRepository";

const repository = new UserRepository();


export async function GET(request: Request) {
  const userId = request.headers.get("x-user-id");

  if (!userId) {
    return NextResponse.json(
      { message: "Nicht autorisiert" },
      { status: 401 }
    );
  }

  const user = await repository.findById(Number(userId));

  if (!user) {
    return NextResponse.json(
      { message: "Benutzer nicht gefunden" },
      { status: 404 }
    );
  }

  return NextResponse.json(user.toJSON());
}

export async function POST(request: Request) {

  const body = await request.json();

  const user = new User(
    null,
    body.name,
    body.avatar ?? null,
    body.email,
    body.password,
    0
  );

  const createdUser = await repository.create(user);

  return NextResponse.json(
    createdUser.toJSON(),
    { status: 201 }
  );

}

export async function PUT(request: Request) {

  const body = await request.json();

  if (!body.user_id) {
    return NextResponse.json(
      { error: "user_id fehlt" },
      { status: 400 }
    );
  }

  const user = new User(
    body.user_id,
    body.name,
    body.avatar ?? null,
    body.email,
    body.password,
    body.comments_number ?? 0
  );

  const updatedUser = await repository.update(user);

  if (!updatedUser) {
    return NextResponse.json(
      { error: "User nicht gefunden" },
      { status: 404 }
    );
  }

  return NextResponse.json(
    updatedUser.toJSON()
  );

}