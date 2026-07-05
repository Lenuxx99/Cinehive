import { NextResponse } from "next/server";
import { CommentsRepository } from "@/repositories/CommentsRepository";
import { Comments } from "@/models/Comments";
import { CommentsLikesRepository } from "@/repositories/CommentsLikesRepository";

const repository = new CommentsRepository();
const repository1 = new CommentsLikesRepository();

export async function PUT(request: Request) {
    const userId = request.headers.get("x-user-id");

    if (!userId)
        return NextResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
        )
    const { commentId } = await request.json();

    if (!commentId)
        return NextResponse.json(
            { message: "commentId required." },
            { status: 401 }
        )

    const result = await repository1.toggleLike(userId, commentId);
    return NextResponse.json(
        { liked: result.liked },
        { status: 201 }
    )
}
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const tmdbId = searchParams.get("id");
  const mediaType = searchParams.get("mediaType");
  const season = searchParams.get("season");
  const episode = searchParams.get("episode");

  if (!tmdbId || !mediaType) {
    return Response.json(
      { error: "tmdbId and mediaType are required." },
      { status: 400 }
    );
  }

  const seasonNumber = season ? Number(season) : null;
  const episodeNumber = episode ? Number(episode) : null;

  const comments = await repository.findByTmdbId(
    Number(tmdbId),
    mediaType as "movie" | "tv",
    seasonNumber,
    episodeNumber
  );

  const result = comments.map((e) => ({
    comment: e.comment.toJSON(),
    userdata: e.user,
  }));

  return Response.json(result);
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

    const { comment, season, episode, tmdbId, type } = await request.json();

    if (!comment || !tmdbId || !type) {
      return NextResponse.json(
        { message: "comment, tmdbId and type are required." },
        { status: 400 }
      );
    }

    const newComment = new Comments(
      null,
      Number(userId),
      tmdbId,
      type,
      comment,
      null,
      0,
      season ?? null,
      episode ?? null
    );

    const result = await repository.create(newComment);

    return NextResponse.json(result.toJSON(), { status: 201 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}