"use client";

import { useEffect, useState } from "react";
import { createAvatar } from "@dicebear/core";
import { adventurer } from "@dicebear/collection";
import { FaThumbsUp, FaComment } from "react-icons/fa";
import "@/styles/commentlist.css";
import { useAuthContext } from "@/app/providers";

type Comment = {
  comment: {
    commentId: number;
    userId: number;
    comment: string;
    date: string;
    likesNumber: number;
    season: number | null;
    episode: number | null;
    tmdbId: number | null;
    media_type: string;
  };
  userdata: {
    name: string;
    avatar: string;
    commentsNumber: number;
    likedNumber: number
  };
  liked?: boolean;
};
type MovieCommentSectionProps = {
  movieId: string | number;
};

export default function MovieCommentSection({ movieId }: MovieCommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showUserProfile, setShowUserProfile] = useState(false);

  const { user, loading, refreshUser } = useAuthContext();


  const fetchComments = async () => {
    const res = await fetch(
      `/api/comments?id=${movieId}&mediaType=movie`
    );

    if (res.ok) {
      const data = await res.json();

      const sortedData = data.sort(
        (a: Comment, b: Comment) =>
          new Date(b.comment.date).getTime() - new Date(a.comment.date).getTime()
      );

      await fetchIfLiked(sortedData);
    }
  };
  const fetchIfLiked = async (commentsData: Comment[]) => {
    const updatedComments = await Promise.all(
      commentsData.map(async (item) => {
        const res = await fetch(
          `/api/comments/likes?commentId=${item.comment.commentId}`
        );

        if (!res.ok) {
          return {
            ...item,
            liked: false,
          };
        }

        const data = await res.json();

        return {
          ...item,
          liked: data.liked,
        };
      })
    );
    setComments(updatedComments);
  };
  // Kommentare laden
  useEffect(() => {
    fetchComments();
  }, [movieId]);


  // Kommentar absenden
  const handleAddComment = async () => {

    if (!user) {
      setError("⚠️ You need to create an account or log in before commenting.");
      return;
    }

    if (!newComment.trim()) return;

    setError("");

    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        comment: newComment,
        tmdbId: movieId,
        type: "movie",
      }),
    });

    if (res.ok) {
      setNewComment("");
      await fetchComments();
    }
  };

  // User-Profil laden
  const handleShowUserProfile = (username: string) => {
    const foundUser = comments.find((e) => e.userdata.name === username);

    if (foundUser) {
      setSelectedUser(foundUser.userdata);
      setShowUserProfile(true);
    }
  };

  return (
    <div className="comments-section mt-8 max-w-[1600px] mx-auto px-5">
      <h3 className="text-xl font-bold mb-4">💬 Comments</h3>

      {/* Eingabe */}
      <div className="flex flex-col gap-2 mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Write a comment..."
            maxLength={90}
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg bg-[#1a1a1a] text-white outline-none focus:ring-2 focus:ring-[goldenrod]"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddComment();
              }
            }}
          />
          <button
            onClick={handleAddComment}
            className="bg-[goldenrod] hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-semibold cursor-pointer"
          >
            Post
          </button>
        </div>
        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
      </div>

      {/* Kommentare */}
      <div className="space-y-3 max-h-[500px] overflow-y-auto comments-list">
        {comments.length === 0 ? (
          <p className="text-gray-400">No comments yet. Be the first!</p>
        ) : (
          comments.map((c, idx) => {
            // const liked = c.likes?.includes(user?.username || "");

            return (
              <div
                key={idx}
                className="p-3 bg-[#1a1a1a] rounded-lg border border-gray-700 flex items-center justify-between gap-3"
              >
                <div
                  className="w-10 h-10 rounded-full border border-yellow-500 flex-shrink-0 cursor-pointer"
                  onClick={() => handleShowUserProfile(c.userdata.name)}
                  dangerouslySetInnerHTML={{
                    __html: createAvatar(adventurer, { seed: c.userdata.avatar, size: 40 }).toString(),
                  }}
                />

                {/* Text */}
                <div className="flex-1">
                  <p
                    className="text-sm text-gray-400 cursor-pointer"
                    onClick={() => handleShowUserProfile(c.userdata.name)}
                  >
                    <span className="font-semibold">{c.userdata.name}</span> • {new Date(c.comment.date).toLocaleString()}
                  </p>
                  <p className="text-white mb-2">{c.comment.comment}</p>
                </div>

                {/* Like Button */}
                <button
                  disabled={!user}
                  onClick={async () => {
                    if (!user) return;

                    const res = await fetch("/api/comments", {
                      method: "PUT",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        commentId: c.comment.commentId,
                      }),
                    });

                    if (res.ok) {
                      await fetchComments(); // damit likesNumber aktualisiert wird
                    }
                  }}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md text-sm transition cursor-pointer 
                    ${c.liked ? "bg-yellow-600 text-black" : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    }`}
                >
                  <FaThumbsUp /> {c.comment?.likesNumber || 0}
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* User Profile Modal */}
      {showUserProfile && selectedUser && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-[#111] text-white rounded-2xl p-6 w-[400px] shadow-2xl relative">
            <button
              onClick={() => setShowUserProfile(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6 text-center text-[goldenrod]">User Profile</h2>

            <div className="flex flex-col items-center gap-4">
              <div
                className="w-20 h-20 rounded-full border-2 border-[goldenrod]"
                dangerouslySetInnerHTML={{
                  __html: createAvatar(adventurer, {
                    seed: selectedUser.avatar,
                    size: 80,
                  }).toString(),
                }}
              />
              <p className="text-lg">
                <span className="font-semibold text-[goldenrod]">Username:</span> {selectedUser.name}
              </p>
              {selectedUser.email && (
                <p className="text-lg">
                  <span className="font-semibold text-[goldenrod]">Email:</span> {selectedUser.email}
                </p>
              )}

              {/* <div className="mt-6 w-full">
                <h3 className="text-xl font-semibold text-center text-[goldenrod] mb-4">Activity</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center bg-[#1a1a1a] rounded-xl p-4 border border-gray-700">
                    <FaComment className="text-[goldenrod] text-2xl mb-2" />
                    <p className="text-2xl font-bold text-[goldenrod]">{selectedUser.commentsNumber || 0}</p>
                    <p className="text-sm text-gray-400">Comments</p>
                  </div>
                  <div className="flex flex-col items-center bg-[#1a1a1a] rounded-xl p-4 border border-gray-700">
                    <FaThumbsUp className="text-[goldenrod] text-2xl mb-2" />
                    <p className="text-2xl font-bold text-[goldenrod]">{selectedUser.likesNumber || 0}</p>
                    <p className="text-sm text-gray-400">Likes</p>
                  </div>
                </div>
              </div> */}
              <div className="mt-6 w-full">
                <h3 className="text-xl font-semibold text-center text-[goldenrod] mb-4">Activity</h3>
                <div className="grid grid-cols-1 gap-4 justify-items-center">
                  <div className="flex flex-col items-center bg-[#1a1a1a] rounded-xl p-4 border border-gray-700 w-full max-w-[220px]">
                    <FaComment className="text-[goldenrod] text-2xl mb-2" />
                    <p className="text-2xl font-bold text-[goldenrod]">{selectedUser.commentsNumber || 0}</p>
                    <p className="text-sm text-gray-400">Comments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
