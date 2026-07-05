import { NextResponse } from "next/server";
import { CommentsLikesRepository } from "@/repositories/CommentsLikesRepository";

const repository = new CommentsLikesRepository();

export async function GET(request: Request) {
  const userId = request.headers.get("x-user-id");
  const { searchParams } = new URL(request.url);

  const commentId = searchParams.get("commentId");

  if (!commentId) {
    return NextResponse.json(
      { message: "commentId required." },
      { status: 400 }
    );
  }


  let liked = false;

  if (userId) {
    liked = await repository.getUserLike(Number(userId), Number(commentId));
    console.log(liked)
  }
  
  return NextResponse.json(
    {
      liked,
    },
    { status: 200 }
  );
}