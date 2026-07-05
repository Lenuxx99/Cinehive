"use client"
import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import Link from "next/link"
import Image from "next/image"
import '../styles/otherseries.css';
import { useAuthContext } from "@/app/providers";
import useRecentlyViewed from "@/hooks/AddRecently";

type Results = {
    title?: string;
    name?: string;
    poster_path: string,
    release_date: string,
    media_type: string,
    overview: string,
    vote_average: string,
    id: number,
}
type StoredItems = {
    data: Results[];
    timestamp: number;
};
const imgUrl = (path?: string, size: "w342" | "w500" | "w780" | "original" = "w342") =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : "/placeholder.png";


const YouMayLike = ({ serieId }: { serieId: string | number }) => {
    const [MoviesList, setMoviesList] = useState<any[]>([]);
    const [allGenres, setAllGenres] = useState<any[]>([]);
    const { user, loading, refreshUser } = useAuthContext();
    const addRecentlyViewed = useRecentlyViewed(user); 
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [mayLikeRes, genresRes] = await Promise.all([
                    fetch(`/api/maylike?id=${serieId}&type=series`),
                    fetch(`/api/fetchgenre?type=series`),
                ]);

                if (!mayLikeRes.ok) throw new Error("Failed to fetch maylike");
                if (!genresRes.ok) throw new Error("Failed to fetch genres");

                const [mayLikeData, genresData] = await Promise.all([
                    mayLikeRes.json(),
                    genresRes.json(),
                ]);

                setMoviesList(mayLikeData);
                setAllGenres(Array.isArray(genresData) ? genresData : []);
            } catch (err) {
                console.error("Fehler beim Laden:", err);
                setMoviesList([]);
                setAllGenres([]);
            }
        };

        fetchData();
    }, [serieId]);
    const handleAdd = async (item: Results) => {
        addRecentlyViewed(item);
    };

    return (
        <section className="section gallery1">
            <h2 className="section-heading1">You may also like</h2>

            {!MoviesList || MoviesList.length === 0 ? (
                <div className="gallery-grid1">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div
                            key={i}
                            className="animate-pulse bg-gray-700 rounded-xl h-[280px] w-full"
                        ></div>
                    ))}
                </div>
            ) : (
                <div className="gallery-grid1">
                    {MoviesList.map((it: any) => {
                        const href =
                            it.media_type === "movie"
                                ? `/movie/${it.id}`
                                : it.media_type === "tv"
                                    ? `/serie/${it.id}-1-1`
                                    : "#";

                        const title = it.title || it.name || "Untitled";
                        const src = imgUrl(it.poster_path || it.backdrop_path, "w342");
                        const year = it.first_air_date || it.release_date;

                        return (
                            <Link
                                href={href}
                                onClick={() =>
                                    handleAdd({
                                        title: it.title,
                                        name: it.name,
                                        media_type: it.media_type,
                                        poster_path: it.poster_path,
                                        release_date: it.release_date,
                                        id: it.id,
                                        vote_average: it.vote_average,
                                        overview: ""
                                    })
                                }
                                key={`${it.media_type}-${it.id}`}
                                className="gallery-item"
                                aria-label={title}
                            >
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
                                        <div className="info">
                                            <p className="meta">
                                                {allGenres
                                                    .filter((g) => Array.isArray(it.genre_ids) && it.genre_ids.includes(g.id))
                                                    .map((g) => (
                                                        <span key={g.id} className="genre">
                                                            {g.name}
                                                        </span>
                                                    ))}
                                            </p>
                                            <p className="overview">
                                                {(it.overview && it.overview.slice(0, 100)) ||
                                                    "No description..."}
                                                ...
                                            </p>
                                            {/* <button className="watch-btn">▶ Watch Now</button> */}
                                        </div>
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
                                            {it.vote_average ? it.vote_average.toFixed(1) : "—"}
                                        </span>
                                        <span>•</span>
                                        <span className="px-2 py-0.5 rounded-md bg-gray-700 text-gray-200 text-xs">
                                            {it.media_type === "movie" ? "Movie" : "TV"}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            )}
        </section>
    );
};

export default YouMayLike;