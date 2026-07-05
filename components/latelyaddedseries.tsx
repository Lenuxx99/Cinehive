"use client"
import { div } from 'framer-motion/client';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import useRecentlyViewed from "@/hooks/AddRecently";
import { useAuthContext } from "@/app/providers";

const imgUrl = (
    path?: string,
    size: "w342" | "w500" | "w780" | "original" = "w342"
) => (path ? `https://image.tmdb.org/t/p/${size}${path}` : "/placeholder.png");

type StoredItems = {
    data: any[];
    timestamp: number;
};

type Result = {
    id: number;
    title?: string;
    name?: string;
    overview?: string;
    release_date?: string;
    first_air_date?: string;
    poster_path?: string;
    backdrop_path?: string;
    vote_average?: number;
    media_type?: "movie" | "tv";
    genre_ids?: number[];
    genres: any[];
};

export default function LatelyaddedSeries() {
    const [vidsrc, setVidSrc] = useState<any[]>([]);
    const [movies, setMovies] = useState<any[]>([]);
    const [loadingh, setLoading] = useState(true);
    const [isMouseDown, setIsMouseDown] = useState(false);
    const [hasMoved, setHasMoved] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const scrollRef = useRef<HTMLDivElement | null>(null);
    const { user, loading, refreshUser } = useAuthContext();
    const addRecentlyViewed = useRecentlyViewed(user);
    const [loadedImages, setLoadedImages] = useState<number[]>([]);

    useEffect(() => {
        let cancelled = false;

        const getData = async () => {
            try {
                setLoading(true);

                const res = await fetch("/api/vidsrc/series");
                if (!res.ok) throw new Error("Failed to fetch series");

                const data = await res.json();

                if (!cancelled) {
                    setMovies(data.result || []);
                    setLoading(false);
                }
            } catch (err) {
                console.error("Fehler beim Laden:", err);
                if (!cancelled) setLoading(false);
            }
        };

        getData();

        return () => {
            cancelled = true;
        };
    }, []);



    /** Speichern */
    const handleAdd = async (item: Result) => {
        const newItem = { ...item, type: "TV" };
        addRecentlyViewed(newItem);

    };

    /** Scroll Buttons */
    const scroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return;
        const { clientWidth } = scrollRef.current;
        const scrollAmount = direction === "left" ? -clientWidth * 0.8 : clientWidth * 0.8;
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    };
    /** Dragging (Desktop + Mobile) */
    const handleDown = (clientX: number) => {
        if (!scrollRef.current) return;
        setIsMouseDown(true);
        setHasMoved(false);
        setStartX(clientX - scrollRef.current.offsetLeft);
        setScrollLeft(scrollRef.current.scrollLeft);
    };

    const handleMove = (clientX: number, e?: Event) => {
        if (!isMouseDown || !scrollRef.current) return;
        const x = clientX - scrollRef.current.offsetLeft;
        const walk = (x - startX) * 1.5;

        if (Math.abs(walk) > 5) {
            e?.preventDefault?.();
            setHasMoved(true);
            scrollRef.current.scrollLeft = scrollLeft - walk;
        }
    };

    const handleUp = () => {
        setIsMouseDown(false);
        setTimeout(() => setHasMoved(false), 50);
    };
    const [skeletonCount, setSkeletonCount] = useState(8);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setSkeletonCount(2); 
            } else {
                setSkeletonCount(8); 
            }
        };

        handleResize(); // beim ersten Laden
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);
    return (
        <section className="section gallery overflow-hidden relative select-none">
            <h2 className="section-heading mb-4">Recently Added TV Shows</h2>

            {loadingh ? (
                <div className="gallery-grid">
                    {Array.from({ length: skeletonCount }).map((_, i) => (
                        <div
                            key={i}
                            className="animate-pulse bg-gray-700 rounded-xl h-[280px] w-full"
                        ></div>
                    ))}
                </div>
            ) : (
                <div className="relative group max-w-[1600px] mx-auto">
                    {/* Left Button */}
                    <button
                        onClick={() => scroll("left")}
                        className="scroll-btn left-0"
                        aria-label="Scroll left"
                    >
                        <ChevronLeft className="w-8 h-8" />
                    </button>

                    {/* Right Button */}
                    <button
                        onClick={() => scroll("right")}
                        className="scroll-btn right-0"
                        aria-label="Scroll right"
                    >
                        <ChevronRight className="w-8 h-8" />
                    </button>

                    {/* Scrollbarer Bereich */}
                    <div
                        ref={scrollRef}
                        className="scroll-container"
                        onMouseDown={(e) => handleDown(e.pageX)}
                        onMouseMove={(e) => handleMove(e.pageX, e.nativeEvent)}
                        onMouseUp={handleUp}
                        onMouseLeave={handleUp}
                        onTouchStart={(e) => handleDown(e.touches[0].clientX)}
                        onTouchMove={(e) => handleMove(e.touches[0].clientX, e.nativeEvent)}
                        onTouchEnd={handleUp}
                    >
                        <div className="scroll-track">
                            {movies.map((it: Result, i: number) => {
                                if (!it.poster_path || it.poster_path.trim() === "") return null;
                                const href = `/serie/${it.id}-1-1#discover`

                                const title = it.title || it.name || "Untitled";
                                const src = imgUrl(it.poster_path || it.backdrop_path, "w342");
                                const year = it.first_air_date || it.release_date;

                                return (
                                    <Link
                                        href={href}
                                        draggable={false}
                                        onClick={(e) => {
                                            if (hasMoved) e.preventDefault();
                                            else handleAdd(it);
                                        }}
                                        key={`${it.media_type}-${it.id}-${i}`}
                                        className="poster-item"
                                        aria-label={title}
                                    >
                                        <div className="poster-wrapper">
                                            <Image
                                                draggable={false}
                                                src={src}
                                                alt={title}
                                                width={200}
                                                height={300}
                                                className={`poster-img transition-opacity duration-500 ${loadedImages.includes(it.id) ? "opacity-100" : "opacity-0"
                                                    }`}
                                                placeholder="blur"
                                                blurDataURL="/placeholder.png"
                                                onLoad={() =>
                                                    setLoadedImages((prev) => [...prev, it.id])
                                                }
                                            />
                                            <div className="overlay">
                                                <div className="play-icon">▶</div>
                                                <div className="info">
                                                    <p className="meta">
                                                        {it.genres?.map((g) => (
                                                            <span key={g.id} className="genre">
                                                                {g.name}
                                                            </span>
                                                        ))}
                                                    </p>
                                                    {/* <p className="overview">
                            {(it.overview && it.overview.slice(0, 100)) ||
                              "No description..."}
                            ...
                          </p> */}
                                                    {/* <button className="watch-btn">▶ Watch Now</button> */}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-2 text-sm text-center flex flex-col gap-1 items-center truncate overflow-hidden text-ellipsis">
                                            <span
                                                className="block max-w-[180px] text-gray-200 font-medium"
                                                title={title} // Tooltip beim Hover
                                            >
                                                {title}
                                            </span>
                                            <div className="flex justify-center items-center gap-2 text-gray-400 text-xs mt-1">
                                                <span>{year ? year.slice(0, 4) : "—"}</span>
                                                <span>•</span>
                                                <span className="flex items-center gap-1 text-yellow-500 font-medium">
                                                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                                                    {it.vote_average ? it.vote_average.toFixed(1) : "—"}
                                                </span>
                                                <span>•</span>
                                                <span className="px-2 py-0.5 rounded-md bg-gray-700 text-gray-200 text-xs">
                                                    TV
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}