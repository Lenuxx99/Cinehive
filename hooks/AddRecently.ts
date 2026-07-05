"use client";
import { useCallback } from "react";

export default function useRecentlyViewed(authUser: any) {
  const addRecentlyViewed = useCallback(async (item: any) => {
    try {
      if (!authUser) {
        const stored = localStorage.getItem("myItems");
        const parsed = stored ? JSON.parse(stored) : { data: [] };

        const alreadyExists = parsed.data.some((existingItem: any) => existingItem.id === item.id);

        if (alreadyExists) {
          return;
        }

        const updated = [item, ...parsed.data];
        localStorage.setItem("myItems", JSON.stringify({ data: updated }));
        return;
      }

      await fetch("/api/users/recently", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: item.name || item.title,
          type: item.type || item.media_type,
          release: item.first_air_date || item.release_date,
          rating: item.vote_average,
          backdrop: item.poster_path || item.backdrop_path,
          id: item.id,
        }),
      });
    } catch (error) {
      console.error("Failed to save recently viewed:", error);
    }
  }, [authUser]);

  return addRecentlyViewed;
}