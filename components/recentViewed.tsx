"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, X } from "lucide-react"; 
// import useAuth from "@/hooks/useAuth";
import { useAuthContext } from "@/app/providers";
const imgUrl = (
    path?: string,
    size: "w342" | "w500" | "w780" | "original" = "w342"
) =>
    path
        ? `https://image.tmdb.org/t/p/${size}${path}`
        : "/placeholder.png";

type Item = {
    id: number;
    title?: string;
    name?: string;
    overview?: string;
    poster_path?: string;
    backdrop_path?: string;
    media_type: "movie" | "tv";
    release_date?: string;
    first_air_date?: string;
    vote_average?: number;
    tmdbId: number
};
type StoredItems = {
    data: Item[];
    timestamp: number;
};

export default function Recentviewed() {
    const [ready, setReady] = useState(false);
    // const authUser = useAuth(resetUser);
    const { user, loading, refreshUser } = useAuthContext();

    const [items, setItems] = useState<Item[]>(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("myItems");
            if (stored) {
                try {
                    const parsed = JSON.parse(stored) as StoredItems | Item[];
                    // falls alter Speicher ohne Timestamp -> Array direkt zurückgeben
                    if (Array.isArray(parsed)) {
                        return parsed;
                    }
                    return parsed.data;
                } catch {
                    return [];
                }
            }
        }
        return [];
    });
    const handleRemove = async (id: number | string) => {
        const filtered = items.filter((it) => (it.id ?? it.tmdbId) !== id);
        setItems(filtered);

        if (!user) {
            const entry: StoredItems = {
                data: filtered,
                timestamp: Date.now(),
            };
            localStorage.setItem("myItems", JSON.stringify(entry));
        } else {
            await fetch("/api/users/recently", {                        // hier muss fetch kommen von recently (get /api/recently)
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: id,
                }),
            });
        }
    };

    useEffect(() => {
        setReady(true);
    }, []);

    // beim Laden
    useEffect(() => {
        if (!user) {
            const stored = localStorage.getItem("myItems");
            if (stored) {
                try {
                    const parsed = JSON.parse(stored) as StoredItems;
                    setItems(parsed.data);
                } catch {
                    setItems([]);
                }
            }

        } else {
            const getData = async () => {
                const response = await fetch("/api/users/recently");

                if(!response){
                    console.log("fail to load data");
                    setItems([]);
                }

                const data = await response.json();
                setItems(data);
            }
            getData();
        }
    }, [user, setItems]);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const hash = window.location.hash;
            if (hash) {
                setTimeout(() => {
                    const el = document.querySelector(hash);
                    if (el) {
                        el.scrollIntoView({ behavior: "smooth" });
                    }
                }, 100);
            }
        }
    }, []);
    return (
        <main>
            {ready && items.length > 0 && (
                <section className="section gallery" id="recentlyviewed">
                    <h2 className="section-heading">Recently viewed</h2>

                    <div className="gallery-grid" style={{ marginBottom: "20px" }}>
                        {items.map((it: any, index) => {
                            const href =
                                it.media_type || it.type === "tv"
                                    ? `/serie/${it.tmdbId || it.id}-1-1#discover`
                                    : it.media_type === "movie"
                                        ? `/movie/${it.tmdbId || it.id}#discover`
                                        : "#";

                            const title = it.title || it.name || "Untitled";
                            const src = imgUrl(it.poster_path || it.backdrop_path || it.backdrop, "w342");
                            const year = it.first_air_date || it.release_date || it.year;
                            const type = it.media_type || it.type
                            const rating = it.rating || it.vote_average
                            return (
                                <div
                                    key={`${it.media_type || it.type}-${it.tmdbId || it.id}-${index}`}
                                    className="relative gallery-item"
                                >
                                    {/* Button oben rechts */}
                                    <button
                                        onClick={() => handleRemove(it.tmdbId || it.id)}
                                        className="absolute top-2 right-2 bg-black/60 hover:bg-red-600 rounded-full p-1 z-10 cursor-pointer"
                                        aria-label="Remove"
                                    >
                                        <X className="w-4 h-4 text-white" />
                                    </button>

                                    <Link href={href} aria-label={title}>
                                        {/* Poster + Overlay */}
                                        <div className="poster-wrapper">
                                            <Image
                                                src={src}
                                                alt={title}
                                                width={300}
                                                height={440}
                                                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 200px"
                                                className="poster-img"
                                                placeholder="blur"
                                                blurDataURL="/placeholder.png"
                                            />
                                            <div className="overlay">
                                                <div className="play-icon">▶</div>
                                            </div>
                                        </div>

                                        {/* Untere Infos */}
                                        <div className="hidden sm:block mt-2 text-sm">
                                            <span className="block text-gray-200 font-medium truncate">
                                                {title}
                                            </span>
                                            <div className="flex items-center gap-2 text-gray-400 text-xs mt-1">
                                                <span>{year ? year.slice(0, 4) : "—"}</span>
                                                <span>•</span>
                                                <span className="flex items-center gap-1 text-yellow-500 font-medium">
                                                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                                                    {rating && Number(rating) != 0
                                                        ? Number(rating).toFixed(1)
                                                        : "—"}
                                                </span>
                                                <span>•</span>
                                                <span className="px-2 py-0.5 rounded-md bg-gray-700 text-gray-200 text-xs">
                                                    {type === "movie" ? "Movie" : "TV"}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}
        </main>
    );
}
