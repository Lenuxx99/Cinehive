"use client"

import { useState, useEffect } from "react"
import Link from 'next/link';
import Image from 'next/image';
import '../styles/search_box.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { useRouter } from 'next/navigation';
import { Star } from "lucide-react";
import { useAuthContext } from "@/app/providers";
import useRecentlyViewed from "@/hooks/AddRecently";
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
};

type StoredItems = {
    data: Item[];
    timestamp: number;
};

export default function Search_box() {

    const [userInput, setUserInput] = useState("");
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [loadingh, setLoading] = useState(false)
    const router = useRouter();
    const [debouncedValue, setDebouncedValue] = useState(userInput);
    const { user, loading, refreshUser } = useAuthContext();
    const addRecentlyViewed = useRecentlyViewed(user);
    const [loadedImages, setLoadedImages] = useState<number[]>([]);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(userInput);
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [userInput]);

    useEffect(() => {
        if (!userInput) return;

        if (!debouncedValue) {
            setSearchResults([]);
            return;
        }

        const fetchData = async () => {
            setLoading(true);
            try {
                const data = await fetch(`/api/search?userinput=${userInput}&page=1`);
                const searchData = await data.json();
                setSearchResults(searchData.results.slice(0, 5));
            } catch (error) {
                console.error("Fehler beim Abrufen der Daten:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [debouncedValue]);


    useEffect(() => {
        const handleClickOutsideSidebar = (event: any) => {
            if (!event.target.closest(".results") && searchResults) {
                setSearchResults([])
            }
        };

        document.addEventListener("click", handleClickOutsideSidebar);

        return () => {
            document.removeEventListener("click", handleClickOutsideSidebar);
        };
    }, [searchResults]);

    const searchEvent = () => {
        if (userInput.trim() !== "") {
            router.push(`/search?userinput=${encodeURIComponent(userInput)}`);
        } else {
            const inputField = document.getElementById("search-input");
            if (inputField) {
                inputField.focus();
            }
        }
    }

    const handleAdd = async (item: Item) => {
        addRecentlyViewed(item);
    };

    return (
        <div style={{ width: "100%" }}>
            <div className="search-bar">
                <input
                    type="text"
                    maxLength={70}
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            searchEvent();
                        }
                    }}
                    placeholder="Search for Movies, TV Shows..."
                    className="search-input"
                    id="search-input"
                    autoComplete="off"
                />

                <button className="search-button" onClick={searchEvent}>
                    <FontAwesomeIcon icon={faSearch} />
                </button>
            </div>

            {loadingh ? (
                // Skeleton Loader
                <div className="results">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div
                            key={i}
                            className="result-item animate-pulse flex gap-4 p-2 rounded-lg bg-gray-800"
                        >
                            <div className="w-[50px] h-[75px] bg-gray-700 rounded-md"></div>
                            <div className="flex flex-col gap-2 flex-1">
                                <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                                <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                // Ergebnisse
                searchResults.length > 0 && userInput !== "" && (
                    <div className="results">
                        {searchResults.map((result, index) => (
                            <Link
                                key={index}
                                onClick={() =>
                                    handleAdd({
                                        title: result.title,
                                        name: result.name,
                                        media_type: result.media_type,
                                        poster_path: result.poster_path,
                                        release_date: result.release_date,
                                        id: result.id,
                                        vote_average: result.vote_average
                                    })
                                }
                                href={result.media_type === "movie" ? `/movie/${result.id}` : `/serie/${result.id}-1-1`}
                                className="result-item"
                                style={{
                                    textDecoration: "none",
                                    color: "inherit",
                                    textAlign: "start",
                                }}
                            >

                                <Image
                                    src={
                                        result.poster_path
                                            ? `https://image.tmdb.org/t/p/w500${result.poster_path}`
                                            : "/placeholder.png"
                                    }
                                    width={300}
                                    height={440}
                                    alt={result.title}
                                    className={`movie-image transition-opacity duration-500 ${loadedImages.includes(result.id) ? "opacity-100" : "opacity-0"
                                        }`}
                                    onLoad={() =>
                                        setLoadedImages((prev) => [...prev, result.id])
                                    }
                                />
                                <div className="flex flex-col gap-2">
                                    <p className="movie-title">{result.title ? result.title : "untilted"}</p>
                                    <ul className="search-infos">
                                        <li><span>{result.release_date ? result.release_date : "—"}</span></li>
                                        <span className="flex items-center gap-1 text-yellow-500 font-medium">
                                            <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                                            {result.vote_average ? result.vote_average.toFixed(1) : "—"}
                                        </span>
                                        <li>
                                            <span className="px-2 py-0.5 rounded-md bg-gray-700 text-gray-200 text-xs">
                                                {result.media_type === "movie" ? "Movie" : "TV"}
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </Link>
                        ))}
                    </div>
                )
            )}


        </div>

    );
}