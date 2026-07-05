import { NextResponse } from "next/server";
import { FavoritesRepository } from "@/repositories/FavoritesRepository";


const repository = new FavoritesRepository();

export async function GET(request: Request) {
  const userId = request.headers.get("x-user-id");
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") ?? "all";

  if (!userId) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  let favorites;

  if (type === "all") {
    favorites = await repository.findAll(Number(userId));
  } else if (type === "movie" || type === "tv") {
    favorites = await repository.findByType(Number(userId), type);
  } else {
    return NextResponse.json(
      { message: "Invalid type parameter" },
      { status: 400 }
    );
  }

  const response = favorites.map((e) => e.toJSON());
  return NextResponse.json(response);
}


export async function POST(request: Request) {
  try {
    const userId = request.headers.get("x-user-id");

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    //body json keys müssen gleiche name haben
    const { title, type, release, rating, backdrop, id } = await request.json(); // Destructuring

    const favorite = await repository.create(
      Number(userId),
      title,
      type,
      release,
      rating,
      backdrop,
      id
    );

    return NextResponse.json(
      { message: "Added successfully", favorite },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Error adding to Favorites" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const userId = request.headers.get("x-user-id");

  if (!userId) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } = await request.json();

  if (!id) {
    return NextResponse.json(
      { message: "Missing id" },
      { status: 400 }
    );
  }

  const favorites = await repository.delete(Number(userId), id);

  if (favorites)
    return NextResponse.json(
      { message: "Deleted successfully" },
      { status: 200  }
    )

  return NextResponse.json(
    { message: "Delete failed" },
    { status: 500 }
  )
}