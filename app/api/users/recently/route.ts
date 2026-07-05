import { NextResponse } from "next/server";
import { RecentlyRepository } from "@/repositories/RecentlyRepository"

const repository = new RecentlyRepository();

export async function GET(request: Request) {
    const userId = request.headers.get("x-user-id");

    if (!userId) {
        return NextResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }

    const result = await repository.findAll(Number(userId));

    if (!result)
        return NextResponse.json(
            { message: "Something went wrong" }
        )

    const response = result.map((recently) => recently.toJSON())
    return NextResponse.json(response)
}

export async function POST(request: Request) {
    const userId = request.headers.get("x-user-id");

    if (!userId)
        return NextResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
        )
    try {
        const { title, type, release, rating, backdrop, id } = await request.json();

        const result = await repository.create(
            Number(userId),
            title,
            type,
            release,
            rating,
            backdrop,
            id
        );

        return NextResponse.json(
            { message: "Added successfully", result },
            { status: 201 }
        )
    } catch (error) {
        return NextResponse.json(
            { message: "Error adding to Favorites" },
            { status: 500 }
        )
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

    // body json muss id haben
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
            { status: 200 }
        )

    return NextResponse.json(
        { message: "Delete failed" },
        { status: 500 }
    )
}